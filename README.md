# Agent Deck, by Atlas Omnia

An agent-first sidebar plugin for [Hermes Agent](https://github.com/NousResearch/hermes-agent) Desktop.
An independent community plugin, not made by Nous Research.

Three columns: **your agents**, then the selected agent's **bot chat** with **all of its chats**,
then the conversation. Hermes's own places (All chats, Inbox, Connections, Hermes Market, Library,
Routines, Settings) live in one **Go-To** menu, and plugins live in an **Apps** menu beside it,
so the sidebar stays usable in landscape and on small windows.

Works in both the **redesigned interface** (drawn with its own look) and the **classic** one.
In the redesign the agent list sits in the app's left menu, under its buttons, so the window has
three columns at most: the menu with your agents, the selected agent's chats, and the
conversation. Folding the menu leaves just the agents' avatars. Turn off *Agents in the left menu*
in the filter menu to put the list back beside the menu.
When the window is too narrow for three columns, the agents and an agent's chats share one
column: click an agent to see its chats, and *All agents* goes back.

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
- **Chats column**: the selected agent's card with **Main chat** (one click back to it), New chat,
  Settings, its pinned chats, then its chats grouped Today / Yesterday / This week / Earlier.
  Searchable.
- **Fits the window**: the chats get their own column only while the conversation keeps at least
  560 px. Below that, clicking an agent slides to its chats in the same column. Turn off
  *Chats in their own column* to always use one column.
- **Pinned chats** are Hermes's own pins (the same ones the Chats list shows). Each agent's pins
  sit above its chats. Turn on *Pinned chats in the agent list* in the filter menu to also list
  every pin at the top of the agent list. Pin or unpin from any chat row. Agent Deck remembers
  each pin and unpin you make here, because Hermes can only save pins for the window's own agent
  and can put an old pin back when it starts.
- **Pinned agents**: right-click an agent (or drag it) to pin it.
- **Reorder** agents, pinned chats and whole sections: drag, the arrow buttons in
  *Reorder* mode, or Alt+Up / Alt+Down on a focused agent. Up / Down / Home / End move between
  agents.
- **Agent Deck button**: a button on the redesign's rail (a row in classic's Chats list) brings
  the agent list back from anywhere, including Go-To > *All chats*.
- **Filter and view** (funnel button): show All / New / Working / Needs you; sort by
  My order / Recent / A-Z; Compact, Comfortable (default) or Detailed rows.
- **Go-To** holds Hermes's own places: All chats, Group chats (group and bot-to-bot chats),
  Inbox, Manage agents, Connections, Hermes Market, Library, Routines and Settings.
- **Apps menu** for plugins. In the redesign, every plugin page on the app's rail moves into Apps
  on its own, with its icon (turn off *Move plugin pages into Apps* to keep them on the rail).
  In classic, other sidebar tabs (such as Bots) are listed, plus pages you save with
  *Add this page*. *Manage plugins* opens the plugin list.
- **Tucked tab strip** (classic): the sidebar's tab strip is hidden while the agent list is
  showing; opening another tab from Apps or Go-To brings it back, so the Agents tab is one click
  away. Turn off *Open sidebar tabs from Go-To* in the filter menu to keep the strip.
- **Bell**: unread count from the scheduled-reports Inbox, with a quick list and
  *Mark all read*.
- **Mark all read** (double check) clears the new-activity dots.
- Optional: tuck Connections, Library and Routines out of the sidebar rail into Go-To.

## Requirements

- Hermes Desktop **0.23.6 or newer**. Classic was tested on 0.23.6. The redesigned interface was
  tested in the browser web view of a Hermes build from December 2026 (`28e99c8`). Older
  redesign builds did not show plugin panes.
- In the redesign, Agent Deck takes the place of the app's own chat list beside the rail. The
  rail itself stays; Cmd+B (or *Hide chats*) folds Agent Deck away with that side.
- Below 1024 px the redesign puts the side panel in a sheet: open it with *Show chats* and pick
  its **Agents** tab. Clicking an agent there opens its chat and closes the sheet.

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
