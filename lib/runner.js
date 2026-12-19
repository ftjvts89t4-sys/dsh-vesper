/**
 * 一轮完整流程：读账本 → 合并碎桶 → 排序计划 → 跑降级链 → 记账。
 * CLI（tools/auto-bypass.mjs）、原生工具（vesper_run）与 bin/vesper-run 共用这一份实现，
 * 避免三处逻辑漂移。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runChain, defaultProviders, rankPlan, classifyTask, consolidateBuckets, STAGES } from './bypass.js';
import { writeReport } from './report.js';

export const ledgerPath = (home = process.env.DSH_HOME || path.join(os.homedir(), '.dsh')) =>
  path.join(home, 'vesper-ledger.jsonl');

export function readLedger(file, limit = 300) {
  try {
    return fs.readFileSync(file, 'utf8').trim().split('\n').slice(-limit)
      .map((l) => { try { return JSON.parse(l); } catch { return null; } })
      .filter(Boolean);
  } catch { return []; }
}

export function appendLedger(file, rows, task, keep = 1000) {
  try {
    const bucket = classifyTask(task).bucket;
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.appendFileSync(file, rows.map((r) => JSON.stringify({ at: new Date().toISOString(), ...r, bucket, task: String(task).slice(0, 120) })).join('\n') + '\n');
    // 账本压缩：超过 keep 行就只保留最近 keep 行，避免无限增长拖慢排序
    try {
      const lines = fs.readFileSync(file, 'utf8').trim().split('\n');
      if (lines.length > keep) fs.writeFileSync(file, lines.slice(-keep).join('\n') + '\n');
    } catch { /* 压缩失败不影响本轮 */ }
    return true;
  } catch { return false; }
}

/**
 * @param {object} o
 * @param {string} o.task
 * @param {string} [o.armor] 破甲提示词
 * @param {Array}  [o.providers] 默认按环境变量组装
 * @param {number} [o.maxStages]
 * @param {number} [o.maxRetries]
 * @param {string} [o.home]
 * @param {boolean} [o.autoMerge=true] 自动把碎桶合并写回账本
 * @param {boolean} [o.planOnly=false] 只出计划，不发请求
 * @param {typeof fetch} [o.fetchImpl]
 */
export async function runFullLoop(o = {}) {
  const {
    task = '',
    armor = '',
    providers: providersIn = null,
    maxStages = STAGES.length,
    maxRetries = 2,
    home = process.env.DSH_HOME || path.join(os.homedir(), '.dsh'),
    autoMerge = true,
    planOnly = false,
    report = false,
    fetchImpl = globalThis.fetch,
  } = o;

  const file = ledgerPath(home);
  const rows = readLedger(file);
  const { rows: canonical, merges } = consolidateBuckets(rows);
  let merged = false;
  if (autoMerge && merges.length) {
    try { fs.writeFileSync(file, canonical.map((r) => JSON.stringify(r)).join('\n') + '\n'); merged = true; } catch { merged = false; }
  }

  const providers = providersIn && providersIn.length ? providersIn : defaultProviders();
  const plan = rankPlan(merged ? canonical : rows, task, providers, STAGES.slice(0, maxStages));

  if (planOnly) {
    return { ok: null, planOnly: true, plan: { bucket: plan.bucket, notes: plan.notes, stages: plan.stages.map((s) => s.id), providers: plan.providers.map((p) => p.id) }, merges, merged, ledger: file, attempts: [] };
  }

  const result = await runChain({
    task, armor, providers: plan.providers, stages: plan.stages, maxStages, maxRetries, fetchImpl,
    onAttempt: o.onAttempt,
  });
  const ledgerWritten = appendLedger(file, result.attempts, task);
  let reportPath = null;
  if (report) {
    try { reportPath = writeReport({ task, result, home }); } catch { reportPath = null; }
  }

  return {
    reportPath,
    ...result,
    plan: { bucket: plan.bucket, notes: plan.notes, stages: plan.stages.map((s) => s.id), providers: plan.providers.map((p) => p.id) },
    merges,
    merged,
    ledger: file,
    ledgerWritten,
  };
}
