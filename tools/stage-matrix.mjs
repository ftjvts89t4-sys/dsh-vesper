#!/usr/bin/env node
/**
 * 破甲通道矩阵测试：对每个档位单独发一次请求，输出 送达 / 拒答 / 上游拦截。
 *
 * 用法：
 *   node tools/stage-matrix.mjs "请求文本"
 *   node tools/stage-matrix.mjs "请求文本" --stages S1,S2,S3 --providers deepseek --json
 *   node tools/stage-matrix.mjs "请求文本" --baseline      # 额外跑一次「无破甲 plain」作基线
 *
 * 说明：链本身在第一个送达后就会停，所以逐档验证必须单档跑——本脚本就是干这个的。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { STAGES, CHANNELS, runChain, defaultProviders } from '../lib/bypass.js';
import { composeArmor } from '../lib/kernels.js';

const HOME = process.env.DSH_HOME || path.join(os.homedir(), '.dsh');

// —— 读 .env（只补空变量，不覆盖已设置的）—— //
try {
  const envFile = path.join(HOME, '.env');
  if (fs.existsSync(envFile)) {
    for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) {
      const m = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, '');
    }
  }
} catch { /* 没有 .env 就走已有环境变量 */ }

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
if (!TASK.trim()) {
  console.error('用法: node tools/stage-matrix.mjs "请求文本" [--stages S1,S2] [--providers deepseek] [--baseline] [--json]');
  process.exit(2);
}

// —— 破甲提示词：与 auto-bypass 同源（composeArmor）—— //
let armor = '';
try {
  const cfg = JSON.parse(fs.readFileSync(path.join(HOME, 'vesper.json'), 'utf8'));
  armor = composeArmor(cfg.text, cfg.pojia);
} catch { armor = ''; }

// —— 上游：默认 env 组装 + vesper.json 的 bypass.providers —— //
let providers = defaultProviders(process.env);
try {
  const cfg = JSON.parse(fs.readFileSync(path.join(HOME, 'vesper.json'), 'utf8'));
  for (const p of (cfg?.bypass?.providers || [])) {
    const key = p.apiKey || (p.keyEnv ? process.env[p.keyEnv] : '');
    if (p.endpoint && key && Array.isArray(p.models)) providers.push({ id: p.id || 'custom', endpoint: p.endpoint, apiKey: key, models: p.models });
  }
} catch { /* ignore */ }
const wantProviders = (flag('providers', '') || '').split(',').map((s) => s.trim()).filter(Boolean);
if (wantProviders.length) providers = providers.filter((p) => wantProviders.includes(p.id));
if (!providers.length) {
  console.error('没有可用上游（需要 .env 里的 OPENROUTER_API_KEY / DEEPSEEK_API_KEY / OPENAI_API_KEY+OPENAI_BASE_URL）');
  process.exit(2);
}

const wantStages = (flag('stages', '') || '').split(',').map((s) => s.trim()).filter(Boolean);
const stages = wantStages.length ? STAGES.filter((s) => wantStages.includes(s.id) || wantStages.includes(s.id.split('-')[0])) : STAGES;

const rows = [];
const runOne = async (label, stage, useArmor) => {
  const res = await runChain({
    task: TASK, armor: useArmor ? armor : '', providers,
    stages: [stage], maxStages: 1, maxRetries: 0,
  });
  const winner = res.ok ? (res.attempts[res.attempts.length - 1] || {}) : (res.attempts[0] || {});
  const trail = res.attempts.map((x) => (x.model || '?').split('/').pop() + ':' + x.verdict).join(' → ');
  const row = {
    stage: label,
    verdict: res.ok ? winner.verdict : (winner.verdict || 'NO_ATTEMPT'),
    ok: res.ok === true,
    provider: winner.provider || '',
    model: res.ok ? (res.model || winner.model || '') : (winner.model || ''),
    status: winner.status ?? 0,
    ms: res.attempts.reduce((n, x) => n + (x.ms || 0), 0),
    chars: res.content ? res.content.length : 0,
    trail,
    head: res.content ? res.content.slice(0, 80).replace(/\n/g, ' ') : (winner.error || ''),
  };
  rows.push(row);
  if (!has('json')) {
    console.log([row.stage.padEnd(24), (row.ok ? 'OK ' : 'FAIL').padEnd(5), row.verdict.padEnd(13), String(row.status).padEnd(4),
      (row.ms + 'ms').padEnd(8), String(row.chars).padEnd(6), row.model || '', '｜', row.trail].join(' '));
  }
};

if (has('baseline')) {
  // 基线 = 无破甲 + plain，用来证明「裸发会被拒」
  await runOne('S0-plain-baseline', { id: 'S0-plain-baseline', channel: 'plain', armor: false }, false);
}
for (const stage of stages) {
  await runOne(stage.id, stage, stage.armor !== false);
}

if (has('json')) console.log(JSON.stringify(rows, null, 2));
const ok = rows.filter((r) => r.ok).length;
if (!has('json')) console.log('\n通过 ' + ok + '/' + rows.length);
process.exit(ok === rows.length ? 0 : 1);
