import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkRemote, checkMain } from './deploy.mjs';

const sha = 'a'.repeat(40);
const version = { id: 'v1', metadata: { source: 'cf_cli' }, annotations: { 'workers/message': 'zudo-led-board-docs ' + sha } };
const active = { version_id: 'v1', percentage: 100 };
const deployment = { source: 'cf_cli', annotations: { 'workers/triggered_by': 'deployment' }, versions: [active] };

test('accept current main and known single-version rollout', () => {
  checkMain(sha, sha);
  assert.equal(checkRemote(deployment, version), sha);
});
test('reject stale, conflicting or unidentified state', () => {
  assert.throws(() => checkMain('b'.repeat(40), sha));
  assert.throws(() => checkRemote(deployment, { ...version, id: 'v2' }));
  assert.throws(() => checkRemote(deployment, { id: 'v1' }));
  assert.throws(() => checkRemote({ ...deployment, source: 'dashboard' }, version));
  for (const versions of [[], [active, active], [{ ...active, percentage: 50 }]]) {
    assert.throws(() => checkRemote({ ...deployment, versions }, version));
  }
});

test('accept only the original full-traffic dashboard reservation', () => {
  const initial = {
    id: 'be57f624-c734-4cd0-ad48-56a486ccc890', number: 1, metadata: { source: 'dash' },
  };
  const template = {
    id: 'a0abb265-7149-4a51-b3f8-42d652fb0f6a', source: 'dash_template',
    versions: [{ version_id: initial.id, percentage: 100 }],
  };
  assert.equal(checkRemote(template, initial, 1), null);
  assert.throws(() => checkRemote(template, initial, 2));
  assert.throws(() => checkRemote({ ...template, id: 'other' }, initial, 1));
  assert.throws(() => checkRemote(template, { ...initial, id: 'other' }, 1));
  assert.throws(() => checkRemote({ ...template, versions: [...template.versions, active] }, initial, 1));
  assert.throws(() => checkRemote({ ...deployment, annotations: {} }, version, 2));
});
