import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadArchive } from '../src/source.mjs';

const anchors = [
  [
    "筐池",
    "lot-42",
    "depositCents",
    1500
  ],
  [
    "运输交接",
    "HB",
    "toConfirmed",
    null
  ],
  [
    "回收",
    "RC",
    "pool",
    "RF-301"
  ],
  [
    "回收",
    "RD",
    "pool",
    "RF-301"
  ]
];
const source = fileURLToPath(new URL('../src/source.mjs', import.meta.url));

test('按原样读取不同资料类别的记录值', async () => {
  const groups = await loadArchive();
  for (const [group, id, field, expected] of anchors) {
    assert.deepEqual(groups.get(group)?.get(id)?.[field], expected, `${group}/${id}/${field}`);
  }
});

test('资料入口能按发布方原编号找回同一条记录', () => {
  const [group, id, field, expected] = anchors[0];
  const result = execFileSync(process.execPath, [source, group, id], { encoding: 'utf8' });
  const details = JSON.parse(result);
  assert.equal(details.id, id);
  assert.deepEqual(details.facts[field], expected);
});

test('未知编号返回失败而不使用其他资料替代', () => {
  const [group] = anchors[0];
  assert.throws(() => execFileSync(process.execPath, [source, group, '__missing__'], {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']
  }), error => error.status === 1 && error.stderr.includes('找不到编号'));
});
