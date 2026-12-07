# Hermes Go-To

An agent-first sidebar for [Hermes Agent](https://github.com/NousResearch/hermes-agent) Desktop.

Instead of one long list of chats, the left side lists **your agents**. Click an agent and its
**bot chat** sits at the top with **all of that agent's chats** below it. Everything else
(All chats, Inbox, Connections, Hermes Market, Library, Routines, Settings) lives in one
**Go-To** menu, so the sidebar stays usable in landscape and on small windows.

![Hermes Go-To: the agent list beside a chat](docs/images/overview-light.png)

<sub>Screenshots show made-up sample agents. They are the real plugin rendered by `npm run demo`.</sub>

| One agent: bot card and its chats | Chats in their own column |
| --- | --- |
| <img src="docs/images/agent-view.png" alt="An agent's bot card with New chat and Settings, and its chats grouped by day" width="320"> | <img src="docs/images/two-columns.png" alt="Agent list and the selected agent's chats side by side" width="520"> |

| Filter and view | Go-To menu | Scheduled reports |
| --- | --- | --- |
| <img src="docs/images/filter.png" alt="Filter popover: show, sort, row density and options" width="260"> | <img src="docs/images/goto-menu.png" alt="Go-To menu listing All chats, Inbox, Connections, Hermes Market, Library, Routines and Settings" width="260"> | <img src="docs/images/bell.png" alt="Bell popover listing scheduled reports with unread dots" width="260"> |

| Reorder mode | Dark theme, detailed rows |
| --- | --- |
| <img src="docs/images/reorder.png" alt="Reorder mode with drag handles and up and down arrows" width="300"> | <img src="docs/images/overview-dark.png" alt="Agent list in a dark theme with detailed rows" width="520"> |

## Features

- **Agent list**: every agent on the connection, with avatars, a "new activity" dot,
  a working spinner, and a "needs you" marker.
- **Agent view**: bot card (one click back to the agent's main chat), New chat, Settings,
  and the agent's chats grouped Today / Yesterday / This week / Earlier. Searchable.
- **Pinned chats** open in place without leaving the agent list. Pin from any chat row.
- **Pinned agents**: right-click an agent (or drag it) to pin it.
- **Reorder** agents, pinned chats and whole sections: drag, the arrow buttons in
  *Reorder* mode, or Alt+Up / Alt+Down on a focused agent.
- **Filter and view** (funnel button): show All / New / Working / Needs you; sort by
  My order / Recent / A-Z; Compact, Comfortable or Detailed rows.
- **Chats in their own column**: when the sidebar is dragged wider than about 520 px,
  the agent list and the selected agent's chats sit side by side.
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

(`~/.hermes` on macOS and Linux, `%USERPROFILE%\.hermes` on Windows), then turn on
**Hermes Go-To** in **Capabilities > Plugins**. The first time it is enabled, the Agents tab is
brought to the front of the sidebar. The classic Chats list stays one tab (or one Go-To item) away.

To remove it, turn it off in Capabilities > Plugins, or delete the folder.

## What it reads and stores

- It reads the agent roster, each agent's saved chats, live session status and the Inbox
  through the Desktop plugin SDK, over the window's existing connection. It sends nothing
  anywhere else and has no network code of its own.
- Chat lists are read from saved history, so opening an agent does not start that agent's backend.
- Preferences (order, pins, filters, density, read markers, and the titles of pinned chats)
  are kept in the plugin's own local storage on this machine.

## Develop

```sh
npm test          # unit tests for src/core.mjs (Node 20+)
npm run build     # writes desktop/plugin.js from src/
npm run demo      # serves demo/ at http://127.0.0.1:4317/demo/ with sample data
```

`demo/` renders the built plugin outside Hermes with a stand-in SDK and sample agents
(`?theme=dark`, `?width=620`, `?density=detailed`). It is only for screenshots and is not part of the plugin.

`src/core.mjs` is pure state logic with no imports. `src/app.mjs` holds the views and data adapter.
The build inlines core into one file, because the Desktop loader allows only the SDK and React as imports.
Commit the rebuilt `desktop/plugin.js` with any source change; CI checks that it matches.

## License

Apache-2.0. See [LICENSE](LICENSE).
