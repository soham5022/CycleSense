// Workspaces are local to this browser. Only the unlocked tab holds the key.
const prefix = 'CycleSense:workspace:v1:'
const utf8 = new TextEncoder()
const encode = (bytes: Uint8Array) => {
  let binary = ''
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192))
  return btoa(binary)
}
const decode = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0))
const random = (size: number) => crypto.getRandomValues(new Uint8Array(size))
type State = { id: string; birth: number; data: Record<string, string> }
let state: State = { id: '', birth: 0, data: {} }
let pending = Promise.resolve()
let save: (() => Promise<void>) | undefined
let failure = false
let queued = 0

export function profile() {
  return state.id ? { id: state.id, name: state.id, email: 'Device profile', createdAt: new Date(state.birth).toISOString() } : null
}

export async function unlock(name: string, pass: string, create: boolean) {
  const id = name.trim().toLowerCase()
  if (state.id) throw Error('Lock the open profile first.')
  if (!id || id.length > 60 || pass.length < 10) throw Error('Use a profile name and at least 10 password characters.')
  if (!crypto.subtle) throw Error('Open on HTTPS or localhost.')
  const slot = prefix + id
  const original = localStorage.getItem(slot)
  if (create && original !== null) throw Error('Profile already exists on this device.')
  if (!create && !original) throw Error('No matching profile on this device.')
  const envelope = original ? JSON.parse(original) : { salt: encode(random(16)) }
  const material = await crypto.subtle.importKey('raw', utf8.encode(pass), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey({
    name: 'PBKDF2', salt: decode(envelope.salt), iterations: 600000, hash: 'SHA-256'
  }, material, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
  const params = { name: 'AES-GCM', additionalData: utf8.encode(slot) }
  let next: State = { id, birth: Date.now(), data: {} }
  if (original) {
    try {
      const bytes = await crypto.subtle.decrypt({ ...params, iv: decode(envelope.iv) }, key, decode(envelope.body))
      next = JSON.parse(new TextDecoder().decode(bytes))
    } catch { throw Error('Wrong password or unreadable profile.') }
  }
  let previous = original
  const persist = async () => {
    const iv = random(12)
    const body = await crypto.subtle.encrypt({ ...params, iv }, key, utf8.encode(JSON.stringify(next)))
    const value = JSON.stringify({ salt: envelope.salt, iv: encode(iv), body: encode(new Uint8Array(body)) })
    const commit = () => {
      if (localStorage.getItem(slot) !== previous) throw Error('Profile changed in another tab.')
      localStorage.setItem(slot, value)
      previous = value
    }
    if (navigator.locks) await navigator.locks.request(slot, commit)
    else commit()
  }
  if (create) await persist()
  state = next
  save = persist
  failure = false
}

function changed() {
  const persist = save
  if (!persist) return
  queued++
  pending = pending.then(persist).then(() => { failure = false }, () => {
    failure = true
    window.dispatchEvent(new Event('workspace-error'))
  }).finally(() => { queued-- })
}
export const workspace = {
  getItem(k: string) { return Object.hasOwn(state.data, k) ? state.data[k] : null },
  setItem(k: string, v: string) {
    if (workspace.getItem(k) !== v) { state.data[k] = v; changed() }
  },
  removeItem(k: string) { delete state.data[k]; changed() },
  clear() { state.data = {}; changed() }
}
export function saving() { return Boolean(queued || failure) }
export async function flush() {
  do { await pending } while (queued)
  if (failure) throw Error('Save failed. Check storage space and other tabs.')
}
export async function lock() {
  await flush()
  save = undefined
  state = { id: '', birth: 0, data: {} }
}
