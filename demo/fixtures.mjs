// Sample agents, chats and reports for the README screenshots. All names are made up.
const now = Date.now() / 1000
const ago = (h) => now - h * 3600

const spec = [
  ['default', 'Hermes', 'General assistant for everyday questions and tasks.', 0.1],
  ['research', '', 'Finds sources, compares options and writes short briefs.', 0.4],
  ['writer', '', 'Drafts posts, emails and docs in your voice.', 3],
  ['inbox', '', 'Triages email and drafts replies for review.', 0.05],
  ['coder', '', 'Works in your repositories: fixes, tests and reviews.', 0.02],
  ['travel', '', 'Plans trips, watches fares and keeps itineraries.', 26],
  ['finance', '', 'Tracks budgets and prepares the weekly money report.', 50],
  ['home', '', 'Smart-home routines and household reminders.', 75],
  ['fitness', '', 'Training plans and workout logs.', 120],
  ['news', '', 'Morning digest of the topics you follow.', 9],
  ['support', '', 'Answers customer tickets from the help center.', 30],
  ['designer', '', 'Mockups, icons and quick visual checks.', 200]
]

export const AGENTS = spec.map(([name, display, description, h]) => ({
  name,
  display_name: display,
  description,
  model: name === 'coder' ? 'gpt-6' : 'claude-opus-5',
  is_default: name === 'default',
  canonical_session: { id: `${name}-bot`, last_active: ago(h) },
  last_session: { title: '', last_active: ago(h) }
}))

const titles = {
  default: [['Plan the week', 0.1, 24], ['Recipe ideas for Sunday', 20, 12], ['Explain compound interest', 60, 8]],
  research: [['Compare e-bike models under $2k', 0.4, 41], ['Sources on sleep and memory', 5, 33], ['Market size: indoor farming', 30, 57], ['Summarize the solar paper', 90, 19]],
  writer: [['Launch post draft', 3, 46], ['Thank-you note to the team', 28, 9], ['Newsletter: December', 70, 31]],
  inbox: [['Morning triage', 0.05, 88], ['Reply to landlord', 4, 14], ['Unsubscribe sweep', 52, 22]],
  coder: [['Fix flaky login test', 0.02, 132], ['Add dark mode to settings', 2, 97], ['Review PR #42', 6, 18], ['Upgrade to Node 22', 30, 64], ['Speed up the build', 100, 51]],
  travel: [['Lisbon in March', 26, 38], ['Fare alert: NYC to Tokyo', 80, 6]],
  finance: [['Weekly money report', 50, 12], ['Budget for the move', 140, 29]],
  home: [['Holiday lights schedule', 75, 7]],
  fitness: [['10k training plan', 120, 23]],
  news: [['AI digest', 9, 5], ['Climate digest', 33, 5]],
  support: [['Refund policy question', 30, 11]],
  designer: [['App icon variations', 200, 16]]
}

const PINNED = new Set(['writer-0', 'coder-1', 'research-2'])

export const SESSIONS = Object.fromEntries(
  Object.entries(titles).map(([p, rows]) => [p, [
    { id: `${p}-bot`, title: 'Bot Chat', source: 'desktop', message_count: 120, last_active: ago(0.01) },
    ...rows.map(([title, h, n], i) => ({ id: `${p}-${i}`, title, source: 'desktop', message_count: n, started_at: ago(h + 1), last_active: ago(h), pinned: PINNED.has(`${p}-${i}`) ? 1 : 0 }))
  ]])
)

export const ACTIVE = {
  coder: [{ id: 'coder-0', status: 'working' }],
  research: [{ id: 'research-0', status: 'working' }],
  inbox: [{ id: 'inbox-0', status: 'waiting' }]
}

export const INBOX = {
  finance: [{ session_id: 'finance-0', job_name: 'Weekly money report', delivered_at: ago(2), unread: true }],
  news: [{ session_id: 'news-0', job_name: 'Morning AI digest', delivered_at: ago(9), unread: true }],
  travel: [{ session_id: 'travel-1', job_name: 'Fare watch: NYC to Tokyo', delivered_at: ago(30), unread: false }]
}

export const key = p => JSON.stringify(['local', p])

/** Starting preferences: a pinned agent and two pinned chats, last read an hour ago. */
export function seedPrefs() {
  return {
    version: 1,
    installedAt: ago(24 * 30),
    pinnedAgents: [key('default')],
    agentOrder: ['coder', 'inbox', 'research', 'writer', 'news', 'travel', 'finance', 'support', 'home', 'fitness', 'designer'].map(key),
    pinnedChats: [
      { sessionId: 'writer-0', agentKey: key('writer'), title: 'Launch post draft' },
      { sessionId: 'coder-1', agentKey: key('coder'), title: 'Add dark mode to settings' }
    ],
    seen: Object.fromEntries(AGENTS.map(a => [key(a.name), ago(1)])),
    apps: [{ path: '/calendar', label: 'Calendar' }, { path: '/notes', label: 'Notes' }, { path: '/budget', label: 'Budget' }]
  }
}
