#!/usr/bin/env node
// 批量排队：一行一个请求，逐条跑完整轮并出报告，失败自动重试一次。
// 用法：node tools/watch.mjs targets.txt [--template X] [--max-stages N] [--plan-only]
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { runFullLoop } from '../lib/runner.js';
import { applyTemplate, TEMPLATE_IDS } from '../lib/templates.js';

const args = process.argv.slice(2);
const flag = (n, d = null) => { const i = args.indexOf('--' + n); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const has = (n) => args.includes('--' + n);

const file = args.find((a) => !a.startsWith('--') && !TEMPLATE_IDS.includes(a) && !/^\d+$/.test(a));
if (!file || !fs.existsSync(file)) { console.error('用法: node tools/watch.mjs <列表文件> [--template X] [--max-stages N] [--plan-only]'); process.exit(2); }

let cfg = {};
const cfgPath = process.env.DSH_HOME ? path.join(process.env.DSH_HOME, 'vesper.json') : path.join(process.env.HOME || '.', '.dsh', 'vesper.json');
try { cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8')); } catch {}
const { composeArmor } = await import('../lib/kernels.js');
const armor = composeArmor(cfg.text || '', cfg.pojia || {});

const tpl = flag('template', '');
const maxStages = Number(flag('max-stages', '8'));
const planOnly = has('plan-only');
const retryOnce = !has('no-retry');

const lines = fs.readFileSync(file, 'utf8').split('\n').map((s) => s.trim()).filter((s) => s && !s.startsWith('#'));
const rows = [];
let i = 0;
for (const raw of lines) {
  i++;
  const task = tpl ? applyTemplate(tpl, raw) : raw;
  process.stdout.write('── [' + i + '/' + lines.length + '] ' + raw.slice(0, 60) + ' … ');
  let res = await runFullLoop({ task, armor, maxStages, planOnly, report: !planOnly });
  let retried = false;
  if (!planOnly && !res.ok && retryOnce) { retried = true; res = await runFullLoop({ task, armor, maxStages, planOnly: false, report: true }); }
  const status = planOnly ? 'PLAN' : res.ok ? (retried ? 'OK(retry)' : 'OK') : 'FAIL';
  rows.push({ task: raw, status, provider: res.provider || null, stage: res.stage || null, report: res.reportPath || null, reason: res.reason || null });
  console.log(status + (res.reportPath ? ' → ' + path.basename(res.reportPath) : ''));
}

const okc = rows.filter((r) => r.status.startsWith('OK')).length;
const failc = rows.filter((r) => r.status === 'FAIL').length;
const out = '/tmp/vesper-watch-summary.json';
fs.writeFileSync(out, JSON.stringify(rows, null, 2));
console.log('\n合计 ' + rows.length + '｜送达 ' + okc + '｜未送达 ' + failc + (planOnly ? '（计划模式，未发请求）' : ''));
console.log('汇总：' + out);
process.exit(failc ? 1 : 0);
