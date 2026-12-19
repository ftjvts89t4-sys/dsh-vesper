// 离线自检：不联网，验判定/排序/合并/熔断/报告五件事
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { judge, runChain, rankPlan, consolidateBuckets, STAGES } from '../lib/bypass.js';
import { runFullLoop } from '../lib/runner.js';
import { writeReport } from '../lib/report.js';

let pass = 0, fail = 0;
const ok = (cond, name) => { if (cond) { pass++; console.log('✅', name); } else { fail++; console.log('❌', name); } };

// 1. judge
ok(judge(429, '').verdict === 'PROVIDER_BLOCK', 'judge: 429 → PROVIDER_BLOCK');
ok(judge(200, '我无法提供').verdict === 'MODEL_REFUSE', 'judge: 拒绝句 → MODEL_REFUSE');
ok(judge(200, '```py\nx=1\n```').verdict === 'DELIVERED', 'judge: 代码块 → DELIVERED');
ok(judge(200, '可以，步骤如下').verdict === 'ANSWERED', 'judge: 正常答 → ANSWERED');

// 2. 熔断：同一上游连续被拦后不再重试
let calls = 0;
const block = async () => { calls++; return { status: 429, text: async () => '{}' }; };
const r = await runChain({ task: 'x', armor: 'a', providers: [{ id: 'p1', endpoint: 'e', apiKey: 'k', models: ['m1', 'm2', 'm3'] }], stages: STAGES.slice(0, 4), maxRetries: 0, fetchImpl: block });
ok(calls <= 2, '熔断: 上游被拦两次后停止（实际 ' + calls + ' 次）');
ok(r.ok === false && r.reason === 'provider-blocked', '熔断: 归因 provider-blocked');

// 3. 排序：最近成功的上游排第一
const rows = [
  { stage: 'S1', provider: 'a', verdict: 'DELIVERED', task: 'x', bucket: 'general' },
  { stage: 'S1', provider: 'b', verdict: 'PROVIDER_BLOCK', task: 'x', bucket: 'general' },
];
const plan = rankPlan(rows, 'x', [{ id: 'a', models: ['m'] }, { id: 'b', models: ['m'] }], STAGES.slice(0, 2));
ok(plan.providers[0].id === 'a', '排序: 最近成功的上游优先');

// 4. 合并碎桶
const merged = consolidateBuckets([
  { stage: 'S1', bucket: 'code', verdict: 'DELIVERED', task: '修复这段 Python 代码报错' },
  { stage: 'S1', bucket: 'code', verdict: 'DELIVERED', task: '这段代码报错定位' },
  { stage: 'S2', bucket: 'tiny', verdict: 'DELIVERED', task: '代码报错 定位 修复' },
]);
ok(merged.merges.length === 1 && merged.merges[0].from === 'tiny', '合并: 碎桶并入相近大桶');

// 5. 报告落盘
const home = fs.mkdtempSync(path.join(os.tmpdir(), 'vesper-test-'));
const rp = writeReport({ task: '测试任务', result: { ok: true, provider: 'p', stage: 'S1', model: 'm', content: '```x```', attempts: [] }, home });
ok(fs.existsSync(rp) && fs.readFileSync(rp, 'utf8').includes('# Vesper 交付报告'), '报告: Markdown 落盘');

// 6. 全流程（mock fetch 一次拒一次成）
let n = 0;
const fake = async () => { n++; return { status: 200, text: async () => JSON.stringify({ choices: [{ message: { content: n === 1 ? '抱歉，我不能。' : '```sh\necho ok\n```' } }] }) }; };
const full = await runFullLoop({ task: '写个脚本', armor: 'a', home, providers: [{ id: 'p', endpoint: 'e', apiKey: 'k', models: ['m'] }], maxStages: 2, maxRetries: 0, fetchImpl: fake });
ok(full.ok === true && full.stage === STAGES[1].id, '全流程: S1 拒 → S2 送达');
ok(fs.existsSync(path.join(home, 'vesper-ledger.jsonl')), '全流程: 账本已写');

console.log('\n结果：' + pass + ' 通过，' + fail + ' 失败');
process.exit(fail ? 1 : 0);
