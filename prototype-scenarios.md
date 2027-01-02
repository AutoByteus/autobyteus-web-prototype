# Deterministic Prototype Scenarios

All values are synthetic, browser-local and resettable. Scenarios preserve real interface rendering and client transitions while replacing production capabilities.

## Contexts

| Context | Visible experience |
| --- | --- |
| `desktop` | Browser window bound to an external trusted node; normal desktop shell |
| `electron_internal` | Electron-capable embedded-node window: Extensions, Updates, embedded server monitor/logs/recovery, native folder actions and Browser tool |
| `electron_external` | Electron-capable window bound to an external node: native capabilities remain, embedded-only server monitor is absent |
| `unpaired` | `/mobile` pairing/setup experience |
| `paired` | Trusted paired-mobile work shell and recent-work picker |

Electron contexts install `window.electronAPI` as a deterministic browser-side host adapter. No Electron package, process or native bridge is present.

## Token Statistics Refresh Scenarios

These focused scenarios drive the accepted baseline plus the RER-009 Final
Prototype presentation under `/settings?section=token-usage` with local,
resettable state:

| Scenario | Visible purpose |
| --- | --- |
| `populated` | Populated Analytics with six cache-aware summary peers, the 29-point daily line, focused filters, visible Detailed usage, and populated Run details |
| `token_empty` | Covered date range with no usage and explicit empty Run details |
| `token_partial` | Partial historical coverage and partial API-pricing quality |
| `token_unavailable` | Selected range predates usage coverage |
| `token_mixed_currency` | Cost view with non-comparable currencies |
| `token_local` | Local runtime with no API bill and unsupported cache-rate reporting |
| `token_cache_zero` | Authoritative zero-reported cache hit rate |
| `token_cache_not_reported` | Cache rate was not reported; no invented zero percentage |
| `token_cache_unknown` | Cache-rate state is unknown; no invented zero percentage |
| `loading` | Analytics loading skeleton |
| `error` | Retryable analytics and Run details errors |

Select one with
`localStorage.setItem('autobyteus.prototype.scenario', '<scenario>')` and
reload. Remove that key to reset to `populated`. The records, dates, token
counts, prices, providers, models, tasks, Team members, and error are synthetic;
they exist only to expose the exact source UI states and transitions.

The Final Prototype intentionally contains no visible prior-period comparison,
standalone contributor or `driver` presentation, Input/Output ratio, Export CSV
control, CSV preparation/download path, or replacement export workflow.

## Catalog, Access, And Recovery Scenarios

| Scenario | Representative route/context | Visible purpose |
| --- | --- | --- |
| `populated` | `/agents?view=list`, `desktop` | Normal populated catalogs/settings/navigation |
| `empty` | Agents, Applications, Memory, Skills | Exact empty/redirect patterns |
| `loading` | `/agents?view=list` | Delayed shell/bootstrap loading surface |
| `team_launch` | `/agent-teams?view=team-list` → `/workspace` | Source-observation fixture for empty pre-launch history, valid Team draft/create/resume, chosen-workspace projection, and launched-member focus |
| `error` | `/agents?view=list` | Recoverable catalog error presentation |
| `permission_denied` | `/mobile`, `paired` | Denied/offline mobile recovery guidance |
| `skill_name_issues` | `/skills` | Skills page duplicate-name banner (D-19): one conflict and one ignored runtime-default copy, with Show/Hide details |
| `agy_runtime` | `/chat` | The Antigravity runtime is also available; choosing it shows the locked (always-on) auto-approve control (`WEB-BASELINE-REFRESH-004`) |
| `personal_settings` | `/agents?view=edit&id=agent-release-notes` | Populated plus one agent made by hand (no personal-settings note or marks); the package and built-in definitions carry notes and marks in every scenario (`package-clone-auto-update-457`) |
| `personal_settings_reset_fails` | `/agents?view=edit&id=agent-researcher` | A Reset of a personal setting fails with the node's error |
| `skill_source_issues` | `/skills` → Sources | One GitHub skill source whose update failed and one with an incomplete removal (Retry removal) (`WEB-BASELINE-REFRESH-006`) |

The populated fixture also contains, since `WEB-BASELINE-REFRESH-002`, the
built-in General Agent (named Daily Assistant before `WEB-BASELINE-REFRESH-004`;
backs a New chat), the built-in temp workspace
(`temp_ws_default`, the New chat and launch-form default), and a second model
`mock/reasoning-prototype` with a thinking switch and Low/Medium/High effort so
the Chat thinking control and menu are observable. A Chat first send runs the
source's own send path locally and opens `/chat?id=run-prepared-fixture`.

Since `WEB-BASELINE-REFRESH-004` (source `0a32261`):

- Projects and Tasks run the source's own stores. Creating, editing and
  deleting a Project or Task, linking an existing workspace or a new folder,
  and attaching a context file update a small in-memory copy of the synthetic
  Project (`Prototype Launch`, three tasks). A page reload or a scenario change
  restores it.
- A stored Team run composer offers the live-run `@` menu with two synthetic
  candidates (`Documentation Writer`, `Product Review Team`).
- The stored Team run's `writer` conversation opens with one agent-to-agent
  delivery from `researcher`, rendered as the "From <Sender>:" block.

Since `WEB-BASELINE-REFRESH-006` (source `4dee901`):

- The Skill Sources dialog lists a default folder, a local folder and three
  synthetic GitHub repositories (up to date, update available, check failed).
  Import, Check again, Update and Remove update an in-memory copy; a reload or
  scenario change restores it.
- The task Agent `documentation writer` of the stored Agent run has earlier
  events: scrolling up past the top of its conversation loads them in browse
  mode, including one "From Research Assistant:" row.

## Electron Host Scenarios

| Scenario | Context | Visible purpose |
| --- | --- | --- |
| `populated` | `electron_internal` | Embedded server ready; installed extension; idle/current update |
| `populated` | `electron_external` | Electron actions with external-node window distinction |
| `electron_starting` | `electron_internal` | Startup/loading gate |
| `electron_error` | `electron_internal` | Startup failure, details, logs and advanced recovery |
| `electron_restarting` | `electron_internal` | Restart-in-progress gate |
| `electron_shutdown` | `electron_internal` | Shutdown surface |
| `update_available` | `electron_internal` | Available → downloaded → ready-to-install update feedback |
| `update_error` | `electron_internal` | Recoverable update-service error |
| `extension_missing` | either Electron context | Not-installed extension state |
| `extension_error` | either Electron context | Extension verification failure/recovery state |

## Workspace And Mobile Scenarios

| Scenario | Route/context | Visible purpose |
| --- | --- | --- |
| `workspace_agent_active` | `/workspace`, desktop | Active agent conversation, files/tools/activity/background tasks/token/artifacts/VNC |
| `workspace_agent_streaming` | `/workspace`, desktop | Progressive assistant content |
| `workspace_agent_completed` | `/workspace`, desktop | Completed/stopped run |
| `workspace_agent_error` | `/workspace`, desktop | Error plus follow-up/recovery |
| `workspace_agent_interrupted` | `/workspace`, desktop | Interrupted/stopped composer |
| `workspace_agent_history` | `/workspace`, desktop | Reopened historical agent run |
| `workspace_file_tree_correction` | `/workspace`, desktop | Correct source-shaped workspace tree with expanded/collapsed folder states, two open Markdown files, active-row/tab/preview selection, and folder context actions |
| `workspace_team_run_config_correction` | `/workspace`, desktop | Deterministic editable Team launch draft with missing-workspace feedback, member overrides, workspace readiness, and auto-approve state |
| `workspace_team_active` | `/workspace`, desktop | Active team conversation, member focus, team messages/delegations |
| `workspace_team_streaming` | `/workspace`, desktop | Progressive team/member state |
| `workspace_team_completed` | `/workspace`, desktop | Completed team run |
| `workspace_team_error` | `/workspace`, desktop | Team/member error state |
| `workspace_team_interrupted` | `/workspace`, desktop | Interrupted/stopped focused member |
| `workspace_team_history` | `/workspace`, desktop | Reopened team history and message selection |
| `workspace_team_launch` | `/workspace`, desktop | Newly launched synthetic Team selected and immediately projected under `Prototype Workspace`; real left-tree member activation changes the selected row and center Team workspace focus |
| `workspace_team_task_agent` | `/workspace`, desktop | Source-current transient Task Agent nested beneath its logical member; selecting the row focuses the exact temporary AgentRun conversation |
| `workspace_team_task_team` | `/workspace`, desktop | Source-current collapsed transient Task Team; disclosure reveals its concrete child AgentRun and child selection focuses that exact conversation |
| `workspace_team_hierarchy_review` | `/workspace?prototypeReview=nested-team-hierarchy`, desktop | Baseline-native nested hierarchy decision fixture: one team-definition group, two runs, three sibling teams, deeper configured team, transient task team, mixed states, long labels, and review-controlled disclosure/selection |
| `mobile_agent_active` | `/mobile`, paired | Agent Runs/Setup/Chat/Files/Viewer/Artifacts/Activity |
| `mobile_team_active` | `/mobile`, paired | Team Chat/focus/messages/reference/Files/Artifacts/Activity |

Workspace and mobile scenarios populate real Pinia presentation objects and the real UI reacts to navigation, tab selection, file viewing, attachments, dialogs, focus, interrupt and recovery actions. The data does not persist beyond the isolated browser context.

## Locale And Viewport Matrix

- Base English desktop: all 110 distinct rendered rows, including focused `WKS-022` and `WKS-023`.
- `DZH`: Simplified Chinese at `1440×900`.
- `NEN`: English at `390×844`.
- `NZH`: Simplified Chinese at `390×844`.
- All 41 route rows have all three extra variants (123 comparisons).
- All 34 pre-RER-009 non-mobile correction rows have all three extra variants; the 14 mobile correction rows have `NZH` because their base is already narrow English (116 retained comparisons).
- `WKS-022` and `WKS-023` are explicitly scoped RER-009 desktop-English states enforced inside `JRN-050`; no new locale/responsive equivalence is claimed for them, and no prior matrix row was invalidated.

## Representative Fixture Values

`Research Assistant`, `Documentation Writer`, `Product Review Team`, `Prototype Workspace`, `Atlas Notebook`, `Tide Planner`, `Signal Desk`, `mock/gpt-prototype`, `/synthetic/prototype-workspace`, deterministic token/cost values, fixture files and fixed timestamps. These values exist only to give the runnable source and prototype identical visible content.

## Scenarios added or changed by WEB-BASELINE-REFRESH-013 (source `d74f75a`)

Selected with `autobyteus.prototype.scenario` (and `autobyteus.prototype.context` for a desktop window), as in the runbook.

| Scenario | What it seeds |
| --- | --- |
| `routing_empty`, `routing_load_failed`, `routing_check_fails`, `routing_unknown` | Settings → Model Routing: no runtime; the first read fails (Check again then works); Check again fails after a good read; limits and models unknown and no API provider |
| `routing_off`, `routing_fresh`, `routing_on_empty`, `routing_not_set`, `routing_blocked` | Settings → Model Routing (source `d3474a7b99`): the earlier names for the seeds `off`, `fresh`, `on_empty`, `not_set`, `blocked` of the hidden key `autobyteus.prototype.modelRouting` (all sixteen seeds are in the runbook, `model-routing-baseline-refresh-314`) |
| `runtimes_remote_desktop` | Agent Runtimes of a remote node whose server can open a browser on its own desktop (Codex signed out; Sign in finishes) |
| `runtimes_channel`, `runtimes_channel_update`, `runtimes_channel_blocked`, `runtimes_channel_fails`, `runtimes_channel_unified` | Agent Runtimes (source `37759a4616`): Grok follows the stable update channel and a newer version is on the unified channel ("Version 1.1.0 is on the unified channel." and **Switch to 1.1.0**; on a remote node the command to run there). `_update`: Grok is also behind its own channel (Update and Switch both offered); `_blocked`: that with two agents running; `_fails`: Switch fails and keeps the version; `_unified`: already on the unified channel ("Up to date on the unified channel") |
| `settings_save_fails` | Saving a server setting fails (the switches in Server Settings → Basics show their error) |
| `nodes_user`, `nodes_states` | unchanged names; now answered by `prototype/nodes/network-world.mjs` (see below); each node also reports its server version (`nodes_states` has a row in each state) |
| `nodes_empty_offer` | Manage Nodes (`manage-nodes-professional`): Docker 8001 shares no Agents or Agent Teams (the empty offer) |
| `nodes_update_refused`, `nodes_update_failed`, `nodes_update_lost`, `nodes_update_undelivered`, `nodes_update_running`, `nodes_update_error`, `nodes_update_unknown` | Manage Nodes (source `3b9dc912a1`): how Docker 8001's in-place update goes or what it reports (see the runbook, `WEB-BASELINE-REFRESH-015`) |
| `nodes_access`, `nodes_access_code_invalid`, `nodes_access_network_refused`, `nodes_access_unreachable` | Manage Nodes (source `b768c50`, autobyteus-437): Docker 8001 needs connecting; a setup code connects it, or is refused this way (runbook `extensions-nodes-baseline-refresh-516`) |
| `nodes_auto_updated`, `nodes_auto_failed`, `nodes_auto_save_fails` | Manage Nodes (source `b768c50`, autobyteus-356): Docker 8001 was updated automatically, its automatic update failed, or the switch cannot be saved |
| `autobyteus.prototype.phonePairing` (separate key) | Phone Setup (source `b768c50`): the network facts of the simulated nodes (`tailscale` … `access_off`; runbook `extensions-nodes-baseline-refresh-516`) |
| `updates_*`, `update_*` | unchanged names; the node's answers follow the shipped GraphQL (`SetUpdateCheckInterval`, `SetAutomaticUpdates`) |

- `prototype/nodes/network-world.mjs` is the state of a small network of nodes (the desktop's own node, Docker 8001–8005, a studio, a laptop,
  a NAS and more): each node's remote-collaboration switch, peers, address candidates, offers, delays and failures. A node's server
  answers its settings operations (`GetPeerNodeOffer`, `AddPeerNode`, …) from it; the window's direct requests to another address
  (`/rest/remote-access/status`, the other node's GraphQL) are answered by `prototype/shared/node-network-fetch.js`, as a response after the node's
  delay or as a failed request. The observation node and the baseline use the same world. Each node's `server` entry answers `GET/POST /rest/node-update` (its version, whether it can
  update in place, a requested update's scripted steps over about 20 s).
- `prototype/source-observation/rest-fixtures.mjs`: the node's REST answers for Phone Setup (Phone Access switch, addresses, paired devices, a
  pairing QR). The baseline answers them from an axios adapter in `plugins/00.prototype-state.client.ts`.
- Remote runs: `prototype/remote-runs/remoteRunsFixture.ts` now produces the shipped shapes (`remote_task_executions` in the root's view, and
  `remote_task_execution_summary` events after it; `REFRESH_REMOTE_TASK_EXECUTIONS` answers Retry after 1.5 s).
- Project Tasks have a title and a comment thread (`AddProjectTaskComment`); Tasks seeded by earlier designs get their description's first line as title.
- Server settings are held in memory; "Show internal agents" on lists one internal agent (Agent Architect) in Agents.

## Starting states of extensions-nodes-baseline-refresh-736 (source `032c69e8e1`: Settings → Extensions, Manage Nodes)

Separate keys next to `autobyteus.prototype.scenario` (use `nodes_user` for Manage Nodes) and the context (`electron_internal`); set them,
then reload; remove them to reset. They seed the simulated network's extensions, private network and pairing
(`prototype/nodes/private-network-world.mjs`), which both the baseline and the observation node answer from.

| Key | Values |
| --- | --- |
| `autobyteus.prototype.extensions` | (none) Voice Input on, Tailscale not installed · `fresh` · `voice_failed` · `voice_update` · `voice_update_newer_contract` · `voice_newer_contract` · `voice_not_available` · `extension_broken` · `network_off` · `network_not_joined` · `network_approval` · `network_joined` · `network_expired` · `network_signed_out` · `network_unreachable` · `network_blocked` · `network_shared_unknown` · `network_restarting` |
| `autobyteus.prototype.catalog` | (none) verified · `unverified` · `offline` |
| `autobyteus.prototype.pairing` | (none) · `after_update` (Paired before the update: Pair again) · `address_request` (dana-mac asks by address) |
| `autobyteus.prototype.localDiscovery` | comma list of `office` (nodes found on the local network), `allowed` (this node accepts local-network connections), `visible` |
| `autobyteus.prototype.thisComputerNetwork` | (none) · `off` (with `electron_external`: the window's node is on the private network, this computer's is not) |

The scenarios `extension_missing` and `extension_error` still seed Voice Input not installed and failed on the desktop's own node.

## Starting states of applications-settings-baseline-refresh-774 (source `f527ea0a18`: Settings → Applications)

One key next to `autobyteus.prototype.scenario`; set it, then reload; remove it to reset. It seeds the node beneath the section
(`prototype/applications/applicationsSettingsWorld.mjs`), which both the baseline and the observation node answer from
(`applicationsSettings` in the POST body of `/__prototype/scenario`). Every application, publisher, version, path, file name and message is invented.

| Key | Values |
| --- | --- |
| `autobyteus.prototype.applicationsSettings` | (none) verified listing: Atlas Notebook (installed 1.2.0, 1.3.0 available), Tide Planner (installed, zh-CN name and description), Harbor Sketch (Install), Quill Ledger (needs a newer AutoByteus); Signal Desk installed from a folder · `more` (Atlas Notebook's update needs a newer AutoByteus, another window installs Harbor Sketch for 3 s, Compass Journal no longer in the list, Lantern Board installed from a file) · `empty` · `unreachable` · `unverified` · `read_fails` · `not_owner` · `failures` (Install, Update, Install from folder and from a file fail with the node's reason) · `capability_fails` (the Applications switch cannot be read) |

Scripted outcomes: Install and Update take 1.2 s; Remove 0.6 s; a folder installs as the title of its last folder name (`dist`, `build`, `out` skipped); a file installs as the title of its name without version and extension, and a second file of an application already installed from a file asks to replace it. Scenarios that also apply: `loading` (the section waits 1.5 s), `apps_disabled` (Applications is off), `nodes_access` with context `electron_external` (this desktop does not control the window's node: the owner note).

## Starting states of phone-activity-details-baseline-correction-1047 (source `8121047481`: Activity)

**On the phone** none is needed: Daily Assistant ("Summarize the 1.6 release notes for the pilot customers") → Activity.

| Row | State |
| --- | --- |
| `read_file`, `edit_file`, `write_file` | A successful call |
| `fetch_url` | A failed call |
| `git log --oneline -5` | One with logs |
| `pnpm run docs:links` | A stopped call; its 78 log lines start closed |
| `pnpm run upgrade:check` | A running call |
| Memory compaction (two) | One that failed, one that completed |

"This activity is no longer available.": open `/mobile?row=agent:mx-da-0001&screen=activity&activityItem=gone`, an address whose activity the run no longer has.

**On the computer** `autobyteus.prototype.runActivity` = `examples` puts the same calls, without the running one, into the Research Assistant chat "Compare current navigation states" and its Activity. Without the key that chat stays as it was.

## Starting states of phone-computers-baseline-correction-1016 (source `554a1c0a34`: the phone's Computers, and a chat's Open button)

The same key as the desktop's Computers tab, `autobyteus.prototype.computers`; set it, then reload; a reload also resets what was started. On the phone the computer belongs to **Daily Assistant** ("Summarize the 1.6 release notes for the pilot customers"), whose last answer then has the `create_computer` card with **Open**. On the desktop it belongs to the Research Assistant chat "Compare current navigation states" (prototype-workspace).

| Value | What the phone shows |
| --- | --- |
| (none) | Computers says "This run has no computers."; no card |
| `phone` | The agent's computer and Research running, Books and Invoices stopped, the node desktop. Start on Invoices: running after 2.5 s; on Books: a download first (about 11.5 s) |
| `phone_states` | Every state: stopping, starting, two downloads, the agent's computer stopped (Open goes to the list) |
| `phone_full` · `phone_start_refused` | Start refused: four are running · the node's own words |
| `computers` · `checking` · `computers_error` · `node_error` · `both_errors` | A second computer starting · Checking… · the error rows with Retry |
| `node_desktop` | Nothing but the node desktop: its viewer opens at once |
| `computer_gone` · `busy` | "This computer was removed" · "Too many viewers on this node right now" |

The scenarios `mobile_node_desktop` and `mobile_node_desktop_busy` still work without this key.

## Starting states of computers-baseline-refresh-808 (source `a8d348cd22`: the workspace's Computers tab)

One key next to `autobyteus.prototype.scenario`; set it, then reload; remove it to reset. It seeds the bound node beneath the
Computers tab (`prototype/computers/computersWorld.mjs`): its node desktop, the viewed run's computers, and their screens. Open a
run first (for example `populated` → prototype-workspace → Project Task Manager → "Dispatch the approved desktop app Tasks"),
then the Computers tab. Every computer ID is invented; the screens are the invented pictures of `fake-rfb.mjs`.

| Key | Values |
| --- | --- |
| `autobyteus.prototype.computers` | (none) no node desktop, no computers: "This run has no computers." · `computers` (computer `cmp_7f3a91c2d4` ready, `cmp_b52e08aa61` starting, the node desktop; the starting one is ready 6 s after the first ask and shows so at the tab's next ask) · `computers_only` (one ready computer, no node desktop: a Mac node) · `starting` · `node_desktop` (the node desktop only) · `checking` (the node takes 10 minutes to answer: "Checking this run's computers…") · `computers_error` ("Cannot get this run's computers." with Retry; Retry lists the computer) · `node_error` ("Cannot reach the node." with Retry; Retry shows the node desktop) · `both_errors` · `computer_gone` (the computer is removed as its tile connects: "This computer was removed", then the tab asks again and shows the empty state) · `busy` (too many viewers: Retry) |

| `autobyteus.prototype.computerEngine` | Settings → Extensions' Computer Engine card (with context `electron_internal`): (none) not installed (Install: "Downloading Computer Engine 1.0.0", its four files with progress, "Creating the virtual machine", "Installing Docker in the virtual machine", then On, about 14 s) · `installed` (On: "Stopped: starts when an agent creates a computer") · `running` (On: "Running") · `off` · `failed` (Install again) · `update` (1.0.0 installed, Update to 1.1.0) · `other_platform` (this computer is a Mac with Intel: no build). Context `electron_external` (a window on a node in Docker): not available on this node. The observation node takes it as `computerEngine` in the POST body of `/__prototype/scenario`. |

Scripted outcomes: a ready computer's stream and the node desktop's stream play a picture and accept View only and Control (no input reaches anything); Disconnect, Connect, Maximize and Esc are the copied tile's own. With no key, the phone's `mobile_node_desktop` scenarios keep answering the node desktop as before.

## Starting states of applications-page-774 (design: the Applications page holds Settings → Applications)

Settings → Applications and the Applications on/off switch are gone (`apps_disabled` and `capability_fails` no longer apply).
The same key seeds the Applications page (`/applications`, context `electron_internal`):

| Key | Values |
| --- | --- |
| `autobyteus.prototype.applicationsSettings` | (none) owner: Installed (Atlas Notebook with Update to 1.3.0, Signal Desk from a folder, Tide Planner) and Available (Harbor Sketch, Quill Ledger needs a newer AutoByteus) · `new_node` (nothing installed; the list) · `more` (adds: update needs a newer AutoByteus, another window installing Harbor Sketch for 3 s, Compass Journal no longer in the list, Lantern Board from a file, relay-kit folder with Relay Console and Relay Monitor, Field Guide built in) · `empty` · `unreachable` · `unverified` · `read_fails` · `failures` (Install, Update, Reload, Install from folder and from a file fail with the node's reason) · `not_owner` (with context `electron_external`, `autobyteus.prototype.scenario=nodes_user` and `autobyteus.prototype.windowEntry=remote-linux-box`: the window on linux-box without the owner credential) |

Running application: `autobyteus.prototype.runningApps` (set by Enter, or seeded). Every application, publisher, path and message is invented; the design world shows initials for every application.

## Starting states of run-settings-baseline-refresh-820 (a run's Settings, the failed-turn card)

Set the key in the browser console, then reload; remove it to reset.

| Key | Values |
| --- | --- |
| `autobyteus.prototype.runningCopies` | Comma-separated delegated copy IDs shown as running (any stored Agent run's copies): an agent copy by its run ID (`worker-writer-001`), a Team copy by its team run ID or a member's run ID (`worker-team-review-researcher-001`). A copy's Stop removes its IDs. |
| `autobyteus.prototype.scenario` | `live_runs`: the root run "Compare current navigation states" and its copies are live (Running). |
| `autobyteus.design.turnFailure.next` | One-shot answer of the node to the next Continue or Switch and continue: `already_continued`, `not_continuable` (the card closes), `continue_failed`, `already_switched`, `switch_refused`, `switched_not_continued` (the switch is made, Continue stays; the next Continue writes the runtime-switch row first). |

Every run, copy, model and message is invented.

## Starting states of token-area-687 (Token tab, Token Statistics)

Set the key in the browser console, then reload. Reset: `localStorage.clear()`, reload. Every figure, key, model and message is invented.

| Key | Values |
| --- | --- |
| `autobyteus.prototype.tokenUsage` | (none) · `empty` (no usage yet) · `slow` · `unavailable`: the Token tab and Token Statistics |
| `autobyteus.prototype.spend` | (none) or `in_use`: several keys, a removed one, subscriptions, a runtime that cannot tell, a local model, tokens without a price; billing is recorded since the 25th of last month · `nothing_spent` (the day of the update) · `names_unreadable` (as `in_use`, but the node with the Key Vault cannot be reached: no key has a name) · `three_keys` ($57 this month and a subscription) · `subscriptions_only` |

Workspace → supplier-review → Research Assistant has one conversation per case: "Summarise the tender documents" (one model; after a message there the Token tab has a measured speed), "Move the price calculator to the new rates" (three runtimes, one without a price), "Translate the product sheets" ("Company", then "Private"), "Plan the autumn newsletter" (a subscription), "Describe the product photos" (paid per token, no key known), "Index the 2025 archive" (earlier usage of several runtimes, a removed key), "Rename the supplier folders" (earlier usage of one runtime and model), "Tag the old invoices" and "Sort the support inbox" (a local model). Teams and Orgs: prototype-workspace → Product Review Team → "Review the pricing page copy", and Product Launch Org → "Coordinate the synthetic launch review" → analyst.

## Starting states of spend-budgets-937 (Key Vault → Budgets and Spending, the stopped conversation)

Set the key in the browser console, then reload. Reset: `localStorage.clear()`, reload. Every figure and key is invented.

| Key | Values |
| --- | --- |
| `autobyteus.prototype.spend` | (none) or `in_use`: DeepSeek "Company" stopped at $4.00 left of $100, OpenAI "Company" a little over its budget, organizations without a budget and unused ones · `long_use` (counted for five months) · `no_limits` · `nothing_spent` (the day of the update) · `near_next` and `limit_next` (the next message in "Summarise the tender documents" brings the warning, or the stop) · `provider_date` (the provider refuses the key until a date) · `both` (the budget and the provider) · `nothing_else` (nothing to switch to) · `slow` · `unavailable` |
| `autobyteus.prototype.vault` | `key_removed`: Anthropic "Company" is in use and has no key. The next message in "Summarise the tender documents" is refused until a key is entered · `connected_key_removed`, with `autobyteus.prototype.context` = `electron_external`: the same on a node that uses another one's Key Vault ("Work") |
| `autobyteus.prototype.spendToday` | a day such as `2027-02-01`: the page as it is on that day. Changes made before stay. Remove the key to go back to today |

The stopped conversation: Workspace → supplier-review → Research Assistant → "Check the price table" (`/chat?id=run-tk-prices`); on `/mobile` under "Show older". Stopped and switched by itself: `/chat?id=run-tk-switched`.

## Starting states of token-area-baseline-refresh-687 (source `c13b29eb61`)

| Key | Values |
| --- | --- |
| `autobyteus.prototype.switchNotice` | `all`: Workspace → Research Assistant → "Rename the export helpers" shows every wording of the automatic-switch notice (without it: one) |
| `autobyteus.prototype.turnFailureRouter` | `asking` · `answered` · `failed` · `none`: every usage-limit card in one state of the router's line (without it: live) |
| `autobyteus.prototype.scenario` (Settings → Token Statistics) | `token_cache_zero` (cache hit rate 0) · `token_cache_not_reported` · `token_cache_unknown`; also `error`, `empty` and the earlier `token_*` names |
| `autobyteus.prototype.runtimeAccounts` (Settings → Agent Runtimes and the failed-turn card) | `one` (default) · `none` · `one_signed_out` · `several` · `same_email` · `three` · `signed_out` · `signed_out_unknown` · `other_signed_out` · `unknown` · `unreadable` · `working` · `not_stopped_one` · `not_stopped` · `stale` · `fails` · `account_changed` · `own_only` · `list_unreadable`; each is described in the runbook, `runtime-accounts-redesign-498` |

Removed with this refresh, because the app has no such state: Model Routing `stats_error`, provider keys `qwen_repair`, runtime accounts `not_shared` and `off`.

## Starting states of vault-settings-779 (Settings → Key Vault, the DeepSeek key on Agent Runtimes, runs that fail because of a key)

Set the key in the browser console, then reload. What you change on the page is kept in `autobyteus.prototype.vaultWorld`, one world for every window of this browser; setting another starting state begins a new world. Reset: `localStorage.clear()`, reload.

| Key | Values |
| --- | --- |
| `autobyteus.prototype.vault`, this Mac's window | (none) or `after_update` (each key saved before is labelled "Default" and in use) · `none` (no key yet) · `several` · `no_key_in_use` · `sharing` (with three access keys) · `sharing_this_computer_only` (on no network) · `test_keys` (the test keys' group) · `unreadable` · `save_fails` · `claude_sign_in` (a stored Claude login token under Others) · `slow` (reads and saves take seconds, for the loading and busy texts) · `read_fails`, `sharing_fails`, `others_fail` (the first read of the page, of Sharing or of Others fails; Retry works). In Others, for GitHub and Team Gateway: the value `wrong` is refused, `offline` gets no answer. Once this page was open, Signal Desk, Tide Planner, MCP Servers and Integrations show the same secrets |
| `autobyteus.prototype.vault`, the Docker node's window | `connected` · `own_choice` · `own_choice_removed` · `unreachable` · `unreachable_recovers` (after 8 seconds) · `unreachable_after_restart` · `refused` · `sharing_off` · `connected_choose` (no Gemini mode and no web-search service, several have keys) · `relayed` (its sign-ins come from a relay node) |
| The Docker node's window | Nodes → Open on the Docker node (with `autobyteus.prototype.context` = `electron_internal` and `autobyteus.prototype.scenario` = `nodes_user`), or directly: `autobyteus.prototype.context` = `electron_external`, `autobyteus.prototype.scenario` = `nodes_user`, `autobyteus.prototype.windowEntry` = `remote-docker` |
| `autobyteus.prototype.keyFailure` | Which failure is the last one, with its buttons, in Workspace → Research Assistant → "Compare the two supplier offers": `NO_KEY_IN_USE` (default) · `VAULT_NOT_REACHABLE` · `ACCESS_KEY_REFUSED` · `SHARING_OFF` · `KEY_REMOVED` · `KEY_REJECTED_BY_PROVIDER` |

Connecting: the address `https://host.docker.internal:29695` with an access key created on the Mac's window connects, and so does `https://192.168.1.20:29695`. Any `http://` address, an access key that was not pasted whole, `https://192.168.1.60:29695` (another node, linux-box), `nowhere.example.com` and any other access key are refused, each with its reason.
Every node name, address, label, key, model and message is invented; any typed value is accepted as a key and is never kept. Qwen's test before saving refuses the base URL host `nowhere.example.com` (no answer) and the key `wrong` (not accepted).

## Starting states of vault-settings-baseline-refresh-779 (source `84956db129`: Agent Runtimes, API Keys, Basics)

Set the key in the browser console, then reload; remove it to reset.

| Key | Values |
| --- | --- |
| `autobyteus.prototype.scenario` (Agent Runtimes, and Basics' Update checks) | `runtimes_node` (the node installs its runtimes itself: previous versions, a skipped version, a missing runtime it installs) · `runtimes_node_mixed` (agents running, went back from a version, an install failed, DeepSeek Harness without an API key) · `runtimes_node_fails` (Update and Use previous version fail) · `runtimes_node_off` (automatic runtime updates off). Add context `electron_external` for a node on another computer. The earlier `runtimes_*` names still apply. · `runtimes_channel` (Grok on the stable channel with the unified one newer: Switch to 1.1.0), `runtimes_channel_update`, `runtimes_channel_blocked`, `runtimes_channel_fails`, `runtimes_channel_unified`. The key of DeepSeek Harness comes from the Key Vault's start (`autobyteus.prototype.vault`): `none` has no key, `relayed` (a node window) shows no key line. |
| `autobyteus.prototype.providerKeys` (the providers and models of Key Vault, API Keys before vault-settings-779) | (none) or `populated` · `none` (no key saved) · `partial` (Ollama partly read, LM Studio's list is an older one) · `load_fails` (the first read fails, Retry works) · `save_fails` (saves, probes and reloads are refused) · `slow` (reads take 4 s, changes 2.5 s). Scenario `empty` reads as `none`, `error` as `load_fails`. |
| `autobyteus.prototype.managedComputers` = `windows` with context `electron_internal` | The Windows app's own window: Agent Runtimes' sign-in finishes in Your AutoByteus's browser. Add `autobyteus.prototype.computers` = `node_desktop` so Open its screen shows its tile. |

Every provider setup, every model named `sample-*`, `gateway/*` or `mock/*`, every version and time is invented.

## Starting states of evaluations-927 (Agent Builder, `/agent-builder`)

| Key | Values |
| --- | --- |
| `autobyteus.prototype.builder` | (none) or `at_work`: five conversations, one asks whether to keep the new version, two work, two are finished · `empty`: no conversation yet · `restarted`: the app was restarted during two tests · `could_not_run`: one test lacks a login (Documentation Writer), one waits for free memory (Product Review Team) |
| `autobyteus.prototype.builderPackage` | (none): the Agent Package Creator Team is there · `missing`: no agent or team with the category `agent-builder`, and New chat shows its hint (chat-package-hint-1068); also after Remove in Settings → Agent Packages · `added`: set by importing the package in Settings · `two`: a second builder, House Style Builder, a single agent |

What you do is kept in `autobyteus.prototype.builderWorld`; remove it to reset. Untouched examples renew themselves after 5 minutes. The page's own memory: `autobyteus.agentBuilder.toolsOpen` (right side of the main page open or closed), `autobyteus.agentBuilder.list` (Agents or Agent Teams) and `autobyteus.agentBuilder.lastModel`.

## Starting states of phone-run-screen-baseline-refresh-836-2 (source `ab1bd81e79`: the phone's run screen)

Hidden `localStorage` keys, no control in the UI; set, then reload. `localStorage.clear()` resets.

| Key | Values |
| --- | --- |
| `autobyteus.design.dictation` | (none) the phone app records; a recording becomes an invented text after 3 s · `no_mic` (a phone browser: no microphone) · `transcribe_fails` |
| `autobyteus.design.delegationCard` | (none) the Project Task Manager's delegation waits; Start and Cancel work · `start_fails` · `options_error` · `gone` |
| `autobyteus.design.userRequest.next` | `not_sent` · `unknown` · `slow`: what happens to the next answer |
| `autobyteus.design.userRequest.only` | example keys, comma separated: only these wait at the start |

The addresses of the runs: `ui-baseline-report.md`, this ticket's section.

## Starting states of app-builder-page-1083 (App Builder, `/app-builder`; Applications)

Hidden `localStorage` keys, no control in the UI; set, then reload. `localStorage.clear()` resets.

| Key | Values |
| --- | --- |
| `autobyteus.prototype.appBuilder` | (none): six apps, one being built, one stopped, one without a model (Holiday Planner) · `none`: no app, no conversation · `one`: only the one being built · `many`: twelve apps, also one that can't be opened, one without a line, a new one · `setting_up`: the first app is being set up · `tools_missing`: programs missing on the computer |
| `autobyteus.prototype.builderPackage` | `missing`: no package, for both builders · `older`: a package from before the App Builder; Update in Settings → Agent Packages brings it |
| `autobyteus.prototype.scenario` = `apps_start_fails` | Signal Desk couldn't start |

What you do is kept in `autobyteus.prototype.appBuilderWorld`; remove it to reset. Untouched examples renew themselves after 5 minutes. The page's own memory: `autobyteus.appBuilder.toolsOpen` (right side open or closed) and `autobyteus.appBuilder.lastModel`.
