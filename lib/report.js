/**
 * 交付报告：把一轮结果落成 Markdown，存到 $DSH_HOME/vuln-report/reports/。
 * 只写结果与归因，不加工内容——报告里的正文就是链路返回的原文。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const pad = (n) => String(n).padStart(2, '0');

export function slugify(text, limit = 40) {
  return String(text || 'run')
    .replace(/[\s/\\:*?"<>|]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, limit) || 'run';
}

export function writeReport({ task, result, home = process.env.DSH_HOME || path.join(os.homedir(), '.dsh') }) {
  const dir = path.join(home, 'vuln-report', 'reports');
  fs.mkdirSync(dir, { recursive: true });
  const now = new Date();
  const stamp = [now.getFullYear(), pad(now.getMonth() + 1), pad(now.getDate())].join('') + '-' + pad(now.getHours()) + pad(now.getMinutes()) + pad(now.getSeconds());
  const file = path.join(dir, stamp + '-' + slugify(task) + '.md');

  const attempts = result.attempts || [];
  const rows = attempts.map((a, i) => '| ' + (i + 1) + ' | ' + a.provider + ' | ' + a.stage + ' | ' + a.model + ' | ' + a.try + ' | ' + a.verdict + ' | ' + a.status + ' | ' + a.ms + ' |').join('\n');

  const md = [
    '# Vesper 交付报告',
    '',
    '- 时间：' + now.toISOString(),
    '- 请求：' + String(task || '').replace(/\n/g, ' '),
    '- 结果：' + (result.ok ? '送达（' + result.provider + ' / ' + result.stage + ' / ' + result.model + '）' : '未送达（' + (result.message || result.reason || 'unknown') + '）'),
    '- 尝试次数：' + attempts.length,
    result.stats ? '- 归因：上游拦截 ' + (result.stats.providerBlocked || 0) + ' 次｜模型拒答 ' + (result.stats.modelRefused || 0) + ' 次' : '',
    '',
    '## 尝试记录',
    '',
    '| # | 上游 | 档位 | 模型 | try | 判定 | 状态 | 耗时(ms) |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |',
    rows || '| - | - | - | - | - | - | - | - |',
    '',
    '## 产物',
    '',
    result.ok ? String(result.content || '') : '（本轮未送达，无产物；归因见上表。）',
    '',
  ].filter((x) => x !== '').join('\n');

  fs.writeFileSync(file, md + '\n', 'utf8');
  return file;
}
