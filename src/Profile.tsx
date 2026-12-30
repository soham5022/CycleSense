'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { lock, profile, saving, unlock } from './workspace'

export function openProfile(create = false) {
  window.dispatchEvent(new CustomEvent('workspace-open', { detail: create }))
}

export function ProfileForm({ create = false, done }: { create?: boolean; done?: () => void }) {
  const [register, toggle] = useState(create)
  const [busy, wait] = useState(false)
  const [error, warn] = useState('')
  const field = { width: '100%', borderRadius: 10, background: '#fff', color: '#151827', padding: 12, border: '1px solid #c9cbdc', margin: '6px 0 14px' }
  return <form style={{ ...field, padding: 24, margin: 'auto', maxWidth: 390, textAlign: 'left', lineHeight: 1.45, font: '15px/1.5 system-ui' }}
    onSubmit={async event => {
      event.preventDefault()
      if (busy) return
      wait(true)
      const data = new FormData(event.currentTarget)
      try {
        await unlock(String(data.get('handle')), String(data.get('pass')), register)
        window.dispatchEvent(new Event('workspace-ready'))
        done?.()
      } catch (e) { warn(e instanceof Error ? e.message : 'Cannot open profile.'); wait(false) }
    }}>
    <strong style={{ fontSize: 22 }}>{register ? 'Create a profile' : 'Unlock your profile'}</strong>
    <p style={{ color: '#53596a', margin: '6px 0 16px', fontSize: 14 }}>CycleSense saves encrypted profiles in this browser. Refresh to lock. There is no password reset or cloud backup. Demo edits stay separate.</p>
    <label>Profile name<input name="handle" required autoComplete="username" maxLength={60} style={field}/></label>
    <label>Password · 10+ characters<input name="pass" type="password" autoComplete={register ? 'new-password' : 'current-password'} minLength={10} required style={field}/></label>
    {error && <p role="alert" style={{ color: '#aa2244' }}>{error}</p>}
    <button disabled={busy} type="submit" style={{ ...field, background: '#483bb2', color: 'white', cursor: 'pointer' }}>{busy ? 'Opening…' : register ? 'Create profile' : 'Unlock'}</button>
    <button type="button" disabled={busy} style={{ color: '#483bb2', cursor: 'pointer' }} onClick={() => { warn(''); toggle(!register) }}>{register ? 'Unlock an existing profile' : 'Create a new profile'}</button>
  </form>
}

export async function signOut() {
  try { await lock(); location.replace('/') }
  catch { window.dispatchEvent(new Event('workspace-error')) }
}

export function WorkspaceBoundary({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [name, setName] = useState('')
  const [mode, setMode] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => {
    const ready = () => { dialog.current?.close(); setName(profile()?.name || '') }
    const open = (event: Event) => { setMode(Boolean((event as CustomEvent).detail)); dialog.current?.showModal() }
    const warn = () => setError(true)
    const guard = (e: BeforeUnloadEvent) => { if (saving()) { e.preventDefault(); e.returnValue = true } }
    const restore = (e: PageTransitionEvent) => { if (e.persisted && profile()) location.reload() }
    window.addEventListener('workspace-open', open)
    window.addEventListener('workspace-ready', ready)
    window.addEventListener('workspace-error', warn)
    window.addEventListener('beforeunload', guard)
    window.addEventListener('pageshow', restore)
    return () => {
      window.removeEventListener('workspace-open', open)
      window.removeEventListener('workspace-ready', ready)
      window.removeEventListener('workspace-error', warn)
      window.removeEventListener('beforeunload', guard)
      window.removeEventListener('pageshow', restore)
    }
  }, [])
  return <>
    <div key={name}>{children}</div>
    <button type="button" onClick={() => name ? void signOut() : openProfile()}
      style={{ position: 'fixed', bottom: 'max(82px, 10vh)', right: 12, background: error ? '#9e2539' : '#20203a', color: 'white', boxShadow: '0 2px 14px #15153133', font: '600 12px system-ui', padding: '9px 14px', border: '1px solid #ffffff44', borderRadius: 22, maxWidth: 230, wordBreak: 'break-word', zIndex: 60, cursor: 'pointer' }}>
      {error ? 'Unsaved changes · check space or other tabs' : name ? name + ' · Lock' : 'Demo · Open profile'}
    </button>
    <dialog ref={dialog} style={{ margin: 'auto', padding: 0, border: 0, borderRadius: 16, width: 'min(390px,94vw)', background: 'white' }}>
      <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} style={{ float: 'right', padding: '5px 13px', color: '#282048', fontSize: 21 }}>×</button>
      <ProfileForm key={String(mode)} create={mode}/>
    </dialog>
  </>
}
