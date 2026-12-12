# Hermes Go-To, by Atlas Omnia

An agent-first sidebar plugin for the **classic** interface of
[Hermes Agent](https://github.com/NousResearch/hermes-agent) Desktop.
An independent community plugin, not made by Nous Research.

> Using Hermes's **redesigned** interface? Install [Agent Deck](https://github.com/AtlasOmnia/agent-deck)
> instead. Go-To is the classic edition and is kept at version 0.3.9.

The sidebar lists **your agents**. Pick one to see its **main chat** and **all of its chats** beside
the list, then the conversation. Hermes's own places (All chats, Group chats, Inbox, Connections,
Hermes Market, Library, Routines, Settings) live in one **Go-To** menu, and other sidebar tabs and
plugin pages live in an **Apps** menu beside it, so the window stays usable in landscape and on
small screens.

![Hermes Go-To in classic Hermes: pinned chats and agents, the selected agent's chats, and the conversation](docs/images/overview-classic.png)

<sub>Screenshots show made-up sample agents and chats, rendered by the real plugin in a test
copy of Hermes.</sub>

| Go-To menu | Apps menu | Filter and view |
| --- | --- | --- |
| <img src="docs/images/goto-menu.png" alt="Go-To menu: All chats, Group chats, Inbox, Manage agents, Connections, Hermes Market, Library, Routines and Settings" width="250"> | <img src="docs/images/apps-menu.png" alt="Apps menu: other sidebar tabs such as Bots, saved pages, Add this page and Manage plugins" width="250"> | <img src="docs/images/filter.png" alt="Filter and view: show, sort, row density and layout switches" width="250"> |

## Features

- **Agent list**: every agent on the connection, with avatars, a "new activity" dot,
  a working spinner, and a "needs you" marker.
- **Clicking an agent** starts a blank new chat with it, ready to type, and lists its chats.
- **Chats column**: the selected agent's card with **Main chat** (one click back to it), New chat,
  Settings, its pinned chats, then its chats grouped Today / Yesterday / This week / Earlier.
  Searchable.
- **Fits the window**: the chats get their own column only while the conversation keeps at least
  560 px. Below that, clicking an agent slides to its chats in the same column. Turn off
  *Chats in their own column* to always use one column.
- **Pinned chats** are Hermes's own pins (the same ones the Chats list shows). Every pin is listed
  at the top of the agent list (turn off *Pinned chats in the agent list* to hide them), and each
  agent's pins sit above its chats. Pinned chats are one compact line, in bold while they have
  something you haven't seen. Go-To remembers each pin and unpin you make here, because Hermes
  can only save pins for the window's own agent and can put an old pin back when it starts.
- **Pinned agents**: right-click an agent (or drag it) to pin it.
- **Reorder** agents, pinned chats and whole sections: drag, the arrow buttons in
  *Reorder* mode, or Alt+Up / Alt+Down on a focused agent. Up / Down / Home / End move between
  agents.
- **Filter and view** (funnel button): show All / New / Working / Needs you; sort by
  My order / Recent / A-Z; Compact, Comfortable (default) or Detailed rows.
- **Go-To** holds Hermes's own places: All chats, Group chats (group and bot-to-bot chats),
  Inbox, Manage agents, Connections, Hermes Market, Library, Routines and Settings.
- **Apps menu**: other sidebar tabs (such as Bots), pages other plugins publish, and pages you save
  with *Add this page*. *Manage plugins* opens the plugin list.
- **Tucked tab strip**: the sidebar's tab strip is hidden while the agent list is showing; opening
  another tab from Apps or Go-To brings it back, so the Agents tab is one click away. Turn off
  *Open sidebar tabs from Go-To* in the filter menu to keep the strip.
- **Hermes Go-To button**: a row in the Chats list brings the agents back from anywhere.
- **Bell**: unread count from the scheduled-reports Inbox, with a quick list and *Mark all read*.
- **Mark all read** (double check) clears the new-activity dots and bold pins.
- Optional: tuck Connections, Library and Routines out of the sidebar into Go-To.

## Requirements

- Hermes Desktop **0.23.6 or newer**, classic interface.
- Hermes itself can only save pin changes for the window's own agent, and can restore an old pin
  when it starts. Go-To keeps your pins and unpins as you made them; Hermes's own Chats list
  may still show the old pin.

## Install

**Install link** (opens Hermes, shows the exact commit for review, then installs and enables):

```
hermes://plugin/install?repo=AtlasOmnia/hermes-goto&enable=1
```

**Manual install**: copy `desktop/plugin.js` from this repo (or the latest release) to

```
<HERMES_HOME>/desktop-plugins/hermes-goto/plugin.js
```

(`~/.hermes` on macOS and Linux, `%USERPROFILE%\.hermes` on Windows). It is on as soon as it is
installed (switch it off in **Capabilities > Plugins**). The app's own Chats list is one Go-To
item away.

Go-To and [Agent Deck](https://github.com/AtlasOmnia/agent-deck) use the same plugin id and folder
(`hermes-goto`): install one or the other, not both. Switching between them keeps your saved
settings.

**Web view** (a browser pointed at a Hermes host): install the plugin on the host. Each browser
keeps its own view settings (agent order, pinned agents, filters), and signing in to the web view
again can reset them. Pinned chats come from Hermes, so they are never lost.

To remove it, turn it off in the plugin list, or delete the folder.

## What it reads and stores

- It reads the agent roster, each agent's saved chats, live session status and the Inbox
  through the Desktop plugin SDK, over the window's existing connection. It sends nothing
  anywhere else and has no network code of its own.
- Chat lists are read from saved history, so opening an agent does not start that agent's backend.
- Preferences (order, pins, filters, density, read markers, and your recent pin and unpin
  changes with the chat titles) are kept in the plugin's own local storage on this machine.

## For plugin authors: list your pages in Apps

Plugins can't read each other's sidebar links through the SDK, so publish your pages on a shared
object and they appear under **Apps > Pages** (hidden while your plugin is switched off):

```js
register(ctx) {
  const apps = (globalThis.__hermesGoToApps ||= {})
  apps['my-plugin'] = [{ path: '/my-page', label: 'My page', codicon: 'calendar', plugin: 'my-plugin' }]
  ctx.onDispose?.(() => delete apps['my-plugin'])
}
```

To keep your page out of the sidebar at the same time, also register a `sidebarNav.prefs`
contribution with `hide: ['my-plugin:<nav id>']`.

## Develop

```sh
npm test          # unit tests for src/core.mjs (Node 20+)
npm run build     # writes desktop/plugin.js from src/
npm run demo      # serves demo/ at http://127.0.0.1:4317/demo/ with sample data
```

`demo/` renders the built plugin outside Hermes with a stand-in SDK and sample agents
(`?theme=dark`, `?density=detailed`, `?columns=2`). It is only for quick checks and is not part of
the plugin.

`src/core.mjs` is pure state logic with no imports. `src/app.mjs` holds the views and data adapter.
The build inlines core into one file, because the Desktop loader allows only the SDK and React as
imports. Commit the rebuilt `desktop/plugin.js` with any source change; CI checks that it matches.

## License

Apache-2.0. See [LICENSE](LICENSE).
