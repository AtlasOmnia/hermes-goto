# Agent Deck, by Atlas Omnia

An agent-first sidebar plugin for [Hermes Agent](https://github.com/NousResearch/hermes-agent) Desktop.
An independent community plugin, not made by Nous Research.

Three columns: **your agents**, then the selected agent's **bot chat** with **all of its chats**,
then the conversation. Hermes's own places (All chats, Inbox, Connections, Hermes Market, Library,
Routines, Settings) live in one **Go-To** menu, and plugins live in an **Apps** menu beside it,
so the sidebar stays usable in landscape and on small windows.

![Agent Deck: agents, the selected agent's chats, and the conversation](docs/images/overview-light.png)

<sub>Screenshots show made-up sample agents. They are the real plugin rendered by `npm run demo`.</sub>

| Two-column mode | Filter and view | Go-To menu |
| --- | --- | --- |
| <img src="docs/images/agent-view.png" alt="An agent's bot card with New chat and Settings, and its chats grouped by day" width="250"> | <img src="docs/images/filter.png" alt="Filter popover: show, sort, row density and options" width="250"> | <img src="docs/images/goto-menu.png" alt="Go-To menu listing Agents, All chats, Inbox, Agents page, Connections, Hermes Market, Library, Routines and Settings" width="250"> |

| Apps menu | Scheduled reports | Reorder mode |
| --- | --- | --- |
| <img src="docs/images/apps-menu.png" alt="Apps menu listing saved plugin pages, Add this page and Manage plugins" width="250"> | <img src="docs/images/bell.png" alt="Bell popover listing scheduled reports with unread dots" width="250"> | <img src="docs/images/reorder.png" alt="Reorder mode with drag handles and up and down arrows" width="250"> |

**Dark theme, detailed rows:**

![Agent list in a dark theme with detailed rows](docs/images/overview-dark.png)

## Features

- **Agent list**: every agent on the connection, with avatars, a "new activity" dot,
  a working spinner, and a "needs you" marker.
- **Chats column**: the selected agent's bot card (one click back to its main chat), New chat,
  Settings, and its chats grouped Today / Yesterday / This week / Earlier. Searchable.
  Turn off *Chats in their own column* to get a two-column layout where clicking an agent
  slides to its chats instead.
- **Pinned chats** are Hermes's own pins (the same ones the classic Chats list shows), from every
  agent, as one compact line each in every row density. They open in place without leaving the
  agent list. Pin or unpin from any chat row.
- **Pinned agents**: right-click an agent (or drag it) to pin it.
- **Reorder** agents, pinned chats and whole sections: drag, the arrow buttons in
  *Reorder* mode, or Alt+Up / Alt+Down on a focused agent.
- **Filter and view** (funnel button): show All / New / Working / Needs you; sort by
  My order / Recent / A-Z; Compact, Comfortable (default) or Detailed rows.
- **Apps menu** for plugins: every other sidebar tab (such as Bots) is listed there, plus the
  plugin pages you save with *Add this page* (open the page, then pick it from Apps; remove with x).
  Plugins can't list each other's pages, so pages are added this way. *Manage plugins* opens
  Capabilities > Plugins.
- **Tucked tab strip**: the sidebar's tab strip is hidden while the agent list is showing; opening
  another tab from Apps or Go-To brings it back, so the Agents tab is one click away. Turn off
  *Open sidebar tabs from Go-To* in the filter menu to keep the strip.
- **Bell**: unread count from the scheduled-reports Inbox, with a quick list and
  *Mark all read*.
- **Mark all read** (double check) clears the new-activity dots.
- Optional: tuck Connections, Library and Routines out of the sidebar rail into Go-To.

## Requirements

- Hermes Desktop **0.23.6 or newer** (tested on 0.23.6).
- The **classic** interface. In **Settings > Appearance**, turn **Redesigned interface** off.
  The redesigned interface draws its own sidebar and does not show this plugin's pane yet.

## Install

**Install link** (opens Hermes, shows the exact commit for review, then installs and enables):

```
hermes://plugin/install?repo=AtlasOmnia/hermes-goto&enable=1
```

**Manual install**: copy `desktop/plugin.js` from this repo to

```
<HERMES_HOME>/desktop-plugins/hermes-goto/plugin.js
```

(`~/.hermes` on macOS and Linux, `%USERPROFILE%\.hermes` on Windows). It is on as soon as it is
installed (you can switch it off in **Capabilities > Plugins**). The first time it loads, the
Agents tab is brought to the front of the sidebar. The classic Chats list is one Go-To item away.

**Web view** (a browser pointed at a Hermes host): install the plugin on the host. Each browser
keeps its own view settings (agent order, pinned agents, filters), and signing in to the web view
again can reset them. Pinned chats come from Hermes, so they are never lost.

To remove it, turn it off in Capabilities > Plugins, or delete the folder.

Agent Deck was first published as "Hermes Go-To". Its plugin id, folder name (`hermes-goto`) and
saved settings are unchanged, so an existing install keeps working.

## What it reads and stores

- It reads the agent roster, each agent's saved chats, live session status and the Inbox
  through the Desktop plugin SDK, over the window's existing connection. It sends nothing
  anywhere else and has no network code of its own.
- Chat lists are read from saved history, so opening an agent does not start that agent's backend.
- Preferences (order, pins, filters, density, read markers, and the titles of pinned chats)
  are kept in the plugin's own local storage on this machine.

## For plugin authors: list your pages in Apps

Plugins can't read each other's sidebar links through the SDK, so Go-To offers a small hand-off.
Publish your pages on a shared object and they appear under **Apps > Pages** (hidden while your
plugin is switched off):

```js
register(ctx) {
  const apps = (globalThis.__hermesGoToApps ||= {})
  apps['my-plugin'] = [{ path: '/my-page', label: 'My page', codicon: 'calendar', plugin: 'my-plugin' }]
  ctx.onDispose?.(() => delete apps['my-plugin'])
}
```

To keep your page out of the classic sidebar at the same time, also register a
`sidebarNav.prefs` contribution with `hide: ['my-plugin:<nav id>']`.

## Develop

```sh
npm test          # unit tests for src/core.mjs (Node 20+)
npm run build     # writes desktop/plugin.js from src/
npm run demo      # serves demo/ at http://127.0.0.1:4317/demo/ with sample data
```

`demo/` renders the built plugin outside Hermes with a stand-in SDK and sample agents
(`?theme=dark`, `?density=detailed`, `?columns=2`). It is only for screenshots and is not part of the plugin.

`src/core.mjs` is pure state logic with no imports. `src/app.mjs` holds the views and data adapter.
The build inlines core into one file, because the Desktop loader allows only the SDK and React as imports.
Commit the rebuilt `desktop/plugin.js` with any source change; CI checks that it matches.

## License

Apache-2.0. See [LICENSE](LICENSE).
