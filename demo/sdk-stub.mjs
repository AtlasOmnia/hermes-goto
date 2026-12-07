// Stand-in for '@hermes/plugin-sdk' so the real desktop/plugin.js renders outside Hermes with
// sample data. Used only to make the README screenshots (npm run demo). Not shipped to Hermes.
import { AGENTS, SESSIONS, ACTIVE, INBOX } from './fixtures.mjs'

function atom(value) {
  const subs = new Set()
  return { get: () => value, set(v) { value = v; subs.forEach(f => f(v)) }, listen(f) { subs.add(f); return () => subs.delete(f) } }
}

const state = { focusedStoredSessionId: atom(null), profile: atom('default'), connectionId: atom('local') }
const route = profile => ({ connectionId: 'local', profile, targetProfile: profile, mode: 'local' })

export const host = {
  state,
  async profileRoutes() { return AGENTS.map(a => route(a.name)) },
  async requestProfile(r, method) {
    if (method === 'profiles.list') return { profiles: AGENTS }
    if (method === 'session.active_list') return { sessions: ACTIVE[r.profile] || [] }
    if (method === 'inbox.list') return { items: INBOX[r.profile] || [] }
    if (method === 'session.list') return { sessions: SESSIONS[r.profile] || [] }
    return { ok: true }
  },
  async listPersistedSessions(r, { profile }) { return { sessions: SESSIONS[profile] || [] } },
  async request() { throw new Error('no assets in the demo') },
  async openSession(id) { state.focusedStoredSessionId.set(id); window.dispatchEvent(new CustomEvent('demo:open', { detail: id })) },
  newChat() {},
  navigate() {},
  revealPane() {},
  notify() {},
  sessions: { pin() {} }
}

export const SIDEBAR_NAV_PREFS_AREA = 'sidebarNav.prefs'
export const PALETTE_AREA = 'palette'
const SWATCHES = ['#2f81f7', '#a371f7', '#db6d28', '#1f883d', '#bf3989', '#0969da', '#9a6700', '#cf222e']
export function profileColor(name) {
  let h = 0
  for (const ch of String(name)) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return SWATCHES[h % SWATCHES.length]
}
