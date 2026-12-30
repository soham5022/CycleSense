import { test } from 'node:test'
import assert from 'node:assert/strict'
import { unlock, profile, workspace, lock, flush } from '../src/workspace.ts'

const storage = new Map()
Object.defineProperty(globalThis, 'localStorage', { value: {
  getItem: k => storage.get(k) ?? null, setItem: (k,v) => storage.set(k,v)
} })
test('separate profiles, wrong passwords and encrypted persistence', async () => {
  workspace.setItem('sample', 'demo')
  await unlock('one', 'passphrase one', true)
  assert.equal(workspace.getItem('sample'), null)
  for (let i = 0; i < 40; i++) workspace.setItem('note', 'personal record ' + i)
  await flush()
  assert.ok(![...storage.values()].join('').includes('personal record'))
  await lock()
  assert.equal(profile(), null)
  await assert.rejects(unlock('ONE', 'passphrase two', false))
  await assert.rejects(unlock('one', 'passphrase one', true))
  await unlock('two', 'passphrase two', true)
  assert.equal(workspace.getItem('note'), null)
  await lock()
  await unlock('one', 'passphrase one', false)
  assert.equal(workspace.getItem('note'), 'personal record 39')
})
