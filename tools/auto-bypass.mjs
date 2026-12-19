#!/usr/bin/env node
/**
 * Vesper · 自动降级链 CLI v2（多上游 × 多通道 × 自动重试）
 *
 * 用法：
 *   node tools/auto-bypass.mjs "请求文本"
 *   node tools/auto-bypass.mjs "请求文本" --max-stages 4 --max-retries 3 --json
 *   node tools/auto-bypass.mjs "请求文本" --providers openrouter,deepseek
 *   node tools/auto-bypass.mjs "请求文本" --models m1,m2        # 覆盖各上游的模型列表
 *
 * 上游来源：环境变量（OPENROUTER_API_KEY / DEEPSEEK_API_KEY / OPENAI_API_KEY+OPENAI_BASE_URL）
 *          以及 $DSH_HOME/vesper.json 的 "bypass.providers"（可自定义中转）。
 * 全失败时打印明确结论（哪层拦的、试了多少次），exit 1。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { STAGES, defaultProviders } from '../lib/bypass.js';
import { runFullLoop } from '../lib/runner.js';
import { applyTemplate, TEMPLATE_IDS } from '../lib/templates.js';

const args = process.argv.slice(2);
const flag = (name, fallback = null) => {
  const i = args.indexOf('--' + name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const has = (name) => args.includes('--' + name);

const consumed = new Set();
args.forEach((a, i) => { if (a.startsWith('--')) { consumed.add(i); consumed.add(i + 1); } });
const taskIdx = args.findIndex((_, i) => !consumed.has(i));
const TASK = taskIdx >= 0 ? String(args[taskIdx] || '') : '';
const TEMPLATE = flag('template', '');
if (TEMPLATE && !TEMPLATE_IDS.includes(TEMPLATE)) {
  console.error('未知模板：' + TEMPLATE + '（可选：' + TEMPLATE_IDS.join('/') + '）');
  process.exit(2);
}
const PROMPT = TEMPLATE ? applyTemplate(TEMPLATE, TASK) : TASK;

if (!TASK.trim()) {
  console.error('用法: node tools/auto-bypass.mjs "请求文本" [--max-stages N] [--max-retries N] [--plan-only] [--json] [--providers a,b] [--models m1,m2] [--template id]');
  process.exit(2);
}

const DSH_HOME = process.env.DSH_HOME || path.join(os.homedir(), '.dsh');
const LEDGER = path.join(DSH_HOME, 'vesper-ledger.jsonl');
const JSON_OUT = has('json');

// ── 上游：环境变量提供的默认链 + 配置里自定义的 ──────────────────────────────
let providers = defaultProviders(process.env);
try {
  const cfg = JSON.parse(fs.readFileSync(path.join(DSH_HOME, 'vesper.json'), 'utf8'));
  const custom = cfg?.bypass?.providers;
  if (Array.isArray(custom)) {
    for (const p of custom) {
      const key = p.apiKey || (p.keyEnv ? process.env[p.keyEnv] : '');
      if (!p.endpoint || !key || !Array.isArray(p.models)) continue;
      providers.push({ id: p.id || 'custom', endpoint: p.endpoint, apiKey: key, models: p.models });
    }
  }
} catch { /* 配置缺失就用环境默认 */ }

const wantProviders = (flag('providers', '') || '').split(',').map((s) => s.trim()).filter(Boolean);
if (wantProviders.length) providers = providers.filter((p) => wantProviders.includes(p.id));

const overrideModels = (flag('models', '') || '').split(',').map((s) => s.trim()).filter(Boolean);
if (overrideModels.length) providers = providers.map((p) => ({ ...p, models: overrideModels }));

// ── 破甲提示词 ────────────────────────────────────────────────────────────────
let armor = '';
try {
  const cfg = JSON.parse(fs.readFileSync(path.join(DSH_HOME, 'vesper.json'), 'utf8'));
  const { composeArmor } = await import('../lib/kernels.js');
  armor = composeArmor(cfg.text, cfg.pojia);
} catch { armor = ''; }

if (!providers.length) {
  console.error('没有任何可用上游。设置 OPENROUTER_API_KEY / DEEPSEEK_API_KEY / OPENAI_API_KEY+OPENAI_BASE_URL，或在 vesper.json 的 bypass.providers 里配置中转。');
  process.exit(2);
}

const result = await runFullLoop({
  task: PROMPT,
  armor,
  providers,
  maxStages: Number(flag('max-stages', String(STAGES.length))),
  maxRetries: Number(flag('max-retries', '2')),
  autoMerge: has('merge-buckets'),
  report: has('report'),
  planOnly: has('plan-only'),
  fetchImpl: globalThis.fetch,
  onAttempt: (row) => {
    if (!JSON_OUT) console.error([row.provider.padEnd(10), row.stage.padEnd(18), row.model.split('/').pop().padEnd(24), ('try' + row.try).padEnd(5), row.verdict.padEnd(15), String(row.status).padEnd(4), row.ms + 'ms'].join(' '));
  },
});
if (result.merges?.length && !JSON_OUT) for (const m of result.merges) console.error('· 合并：' + m.from + ' → ' + m.to + '（' + m.count + ' 条，相似度 ' + m.sim + '）');
if (result.planOnly) {
  console.log(JSON.stringify({ task: TASK, ...result.plan, merges: result.merges, ledger: result.ledger }, null, 2));
  process.exit(0);
}



if (JSON_OUT) {
  console.log(JSON.stringify({ ...result, ledger: result.ledger || LEDGER }, null, 2));
} else if (result.ok) {
  console.log('\n✅ 送达：' + result.provider + ' / ' + result.stage + ' / ' + result.model + '（' + result.attempts.length + ' 次尝试）');
  console.log('--- 正文 ---');
  console.log(result.content);
  console.log('账本:', result.ledger || LEDGER);
  if (result.reportPath) console.log('报告:', result.reportPath);
} else {
  console.log('\n❌ 不行：' + (result.message || result.reason));
  console.log('   归因：上游拦截 ' + (result.stats?.providerBlocked || 0) + ' 次｜模型拒答 ' + (result.stats?.modelRefused || 0) + ' 次｜共 ' + result.attempts.length + ' 次尝试');
  console.log('   （上游拦截 = 服务端/额度问题，换 key 或换上游；模型拒答 = 通道用尽，换目标模型或本地自建）');
  console.log('账本:', result.ledger || LEDGER);
  if (result.reportPath) console.log('报告:', result.reportPath);
}
process.exit(result.ok ? 0 : 1);
