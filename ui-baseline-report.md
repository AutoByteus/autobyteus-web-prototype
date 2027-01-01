# UI Baseline Report

## Scoped refresh `phone-run-screen-baseline-refresh-836-2` (read this first)

**The phone's run screen (`/mobile` → a run) now matches `autobyteus-web` at `ab1bd81e796be4b37a146669301f733964d2ff11`, in English and zh-CN, at 390 px.** Every other surface keeps its pin.

### Status

- Status: `Completed`, a candidate: the ticket worktree's uncommitted changes, no commit by the Bootstrapper. Integration into `personal` follows the Product UI/UX Designer's acceptance.
- Request: Refresh (scoped, explicit, one screen), for the design ticket `phone-fold-composer-836` (autobyteus-836).
- Design repository `/Users/normy/autobyteus_org/autobyteus-web-design`; worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-run-screen-baseline-refresh-836-2`, branch `design/phone-run-screen-baseline-refresh-836-2`, accepted base `63fa11ca`.
- Source: read through `git archive` into a scratch folder; the source checkout was not touched.
- Run (also verified on a clean copy of the worktree):
  ```bash
  corepack pnpm install --ignore-workspace --frozen-lockfile
  corepack pnpm dev --port 4836
  ```
  `http://127.0.0.1:4836/mobile` at 390 px. Chinese: `localStorage.setItem('autobyteus.localization.preference-mode', 'zh-CN')`, reload. Reset: `localStorage.clear()`, reload. The first load after a clean start can be slow or blank while Vite prepares; reload.

**Know before accepting**
1. Both repositories moved while this was done. The app's `origin/personal` is `f9fd7c431a` (12 commits; the only change in `autobyteus-web` is the version number in `package.json`). The design repository's `origin/personal` is `f0201224` (New chat's import hint, `chat-package-hint-1068`). It changed four files this work also changed (`localization/messages/{en,zh-CN}/chat.ts`, `plugins/00.prototype-state.client.ts`, `utils/apolloClient.ts`). A three-way text merge of the four has no conflict; the combined result was not run.
2. The example requests' links read "This address opens only on Home Mac." when the copy is opened at `127.0.0.1` or `localhost`, as the app does for such addresses. Open the copy by the computer's network address to see them as links.
3. Seen in the app and copied as it is: on a review request, the "Not sent…" and "connection was lost…" texts are squeezed into a few letters a line beside **Ask for changes** and **Looks good**.
4. Seen in the app and copied as it is: when the message box grows (recording, longer text), a quiet chat does not move up, so its last line is covered; and the long example conversation opens 12 px short of its last line.
5. A meeting of the accepted fold and the app's new microphone, for a design decision: a tap on the chat folds the box also while recording or transcribing, and nothing then shows that it records. Nothing is lost: the button brings the box back, and a finished text sets the blue dot.

### Reaching the states

| Address (after `/mobile`) | What is there |
| --- | --- |
| `?row=agent:mx-da-0001&screen=run` | A long conversation, the message box, dictation, the ⋮ menu |
| `?row=agent:mx-ptm-0001&screen=run` | The delegation launch card |
| `?row=agent:mx-rua-<key>&screen=run` | Request cards: `newsletter` (every kind finished, the last open), `website`, `prices`, `openday`, `trip`, `speech`, `party`, `logo`, `signin`, `letter`, `heating`, `confirm`, `thanks`, `lamp` |
| `?row=team:mx-tf-team-0001/team_member:mx-tf-member-0002&screen=run` | A Team member's request |
| `?row=org:mx-org-0001/org_agent:mx-org-0001-content_writer&screen=run` | An Org member's request |
| `?row=agent:mx-tf-<limit, other, empty, again, key>-0001&screen=run` | Failed turns; Switch model on `limit` |

Starting states (hidden `localStorage` keys, no control in the UI; set, then reload):

| Key | Values |
| --- | --- |
| `autobyteus.design.dictation` | none: the microphone shows and a recording becomes text after 3 s · `no_mic` (a phone browser) · `transcribe_fails` |
| `autobyteus.design.delegationCard` | none: waiting, Start and Cancel work · `start_fails` · `options_error` · `gone` |
| `autobyteus.design.userRequest.next` | `not_sent` · `unknown` · `slow` (the next answer) |
| `autobyteus.design.userRequest.only` | example keys, comma separated |

### What changed, and how it was checked

Every element was compared with the app (tag, classes, box, text, attributes, font, colours), both given the same conversation. Results: `evidence/phone-run-screen-baseline-refresh-836-2/results.txt`; pictures in `screenshots/` (left the copy, right the app).

| ID | Surface and states | Checked (names in `results.txt`) | Result |
| --- | --- | --- | --- |
| RS-01 | Message box: 44 px microphone and Send, paddings, Context Files, idle, typed, Stop while running, stopping, files dragged over the text, not sent, connection lost; zh-CN | `box-*` | Pass |
| RS-02 | Dictation: starting, recording until Stop, transcribing, the text in the field, a failed transcription; zh-CN for the successful run | section 2 | Pass |
| RS-03 | A phone browser: no microphone | `box-browser-no-mic` | Pass |
| RS-04 | Request cards, open: 16 examples, with a Team and an Org member | `req-*` | Pass |
| RS-05 | Filling, missing answers, Ask for changes, sending, not sent, unknown | `fill-*`, `review-*`, `send-*`, `sending` | Pass |
| RS-06 | Request cards, finished | `done-*` | Pass |
| RS-07 | Opening a run goes to its open request | `req-*-reopen`, `req-*-390` | Pass |
| RS-08 | Delegation launch card: waiting, model picker, Start → starting → started, Cancel, start fails, options unreadable, gone | `deleg-*`, section 2 | Pass |
| RS-09 | Failed-turn cards and Switch model | `failed-*` | Pass |
| RS-10 | Conversation: markdown, thinking, tool cards and a call's details, error details | `rich-*`, `thinking-open`, `tool-details`, `error-details` | Pass |
| RS-11 | Feed: earlier history loading and failing, jump to latest, reading back while messages arrive, following at the end | `rich-history-*`, `rich-jump-latest`, `rich-scrolled-up`, `new-message-*`, `answer-*`, `open-position` | Pass |
| RS-12 | Header, waiting mark, ⋮ menu | `run-menu*`, all cases | Pass |
| RS-13 | Notices around the box: not sent, a mention that failed, a file link that did not open, not reachable | `box-not-sent`, `notice-*` | Pass |

The differences left are sample data (the computer's name, a member's picture), the accepted fold's one class, and two effects of the comparison node (the header's status, and once Stop for Send).

In the copy alone: the fold with the new box; a request's file opens in Files, **Show** opens the computer, a link opens; dictation on the computer's chat; the team's "could not recover" notice; a load of the phone's list, Files, Activity and Applications and of eleven computer pages without page errors. The unreachable-node notice was not shown (its file is the app's own).

### Accepted designs, reconciled

- `phone-fold-composer-836`: the fold stays (`PhoneFoldedComposer.vue`, `usePhoneComposerFold.ts`, its wiring in `AgentEventMonitor.vue`), merged by hand. Its two December designs that were withdrawn are gone: `MobileSettingRowShell.vue` is the app's file, the `.turn-failure-picker` rule is removed, and `MobileRemoteAccessShell.vue` no longer calls `useKeyboardResizesContent`.
- `closed-request-card-1047` and `request-user-action-1016`: the app built them. Where the design's version and the app's differ, the app's is here; the design's own request components, composables, utilities and texts are removed. The example requests stay, driven by the rewritten `prototype/user-requests/`.
- The failed-turn card is now the app's own `TurnFailureSegment.vue`, in place of the variant for phone accounts. In the iOS demo, a signed-out failed turn's card therefore shows its button to the accounts screen, which that variant hid.
- Kept: the design's `worldStatusOf` for a Team member's status, the Builder's missing-package box, the application-owned notice's sample wiring and the reconnect notice.

### Files, simulations, data

- `copied-files-audit.txt`: 70 files byte-identical with the app, 21 that differ (accepted designs, sample wiring, an import path, texts), 18 only in the copy, 15 removed.
- `prototype/dictation/phoneDictation.ts`: the phone app's answer that it records, its recording (an empty sound, no microphone, no permission question) and the node's transcription. `prototype/nodes/private-network-world.mjs` answers the computer's dictation.
- `prototype/delegation-card/pendingRemoteStartWorld.ts`: one held delegation, its options, Start and Cancel.
- `prototype/source-observation/mobile-world.mjs`: the Project Task Manager's chat gained the delegation.
- The request-card contracts of `@autobyteus/agent-presentation-contracts` are vendored.
- All data is invented by hand; nothing was read from a real node, run or person, and no live service is needed. Names, texts, times and numbers are illustrative; labels and status words are the app's. A reload resets the delegation card; the request examples keep their state until `localStorage.clear()`.

### Known gaps

- On the computer, the delegation card's row uses the copy's older run-settings card; the computer was out of scope.
- The phone's own soft keyboards, real recording and a real phone were not tested.

## Correction `phone-activity-details-baseline-correction-1047`

**The phone's Activity (its rows, the details of one row, the way there and back) and the computer's Activity items of a tool call and of a memory compaction now match `autobyteus-web` at `8121047481133c241c7db6618b8fc26bf8b3eb9a`, in English and zh-CN, at 390 px and at 1440 px.** Every other surface keeps its pin.

- Status: `Completed`, a candidate: the ticket worktree's uncommitted changes, no commit by the Bootstrapper. Integration into `personal` follows the Product UI/UX Designer's acceptance.
- Request: Correction of PH-08 and PR-06 (the phone's Activity), three items, for the design ticket `closed-request-card-1047` (package `autobyteus-1047-closed-request-card`). Design repository `/Users/normy/autobyteus_org/autobyteus-web-design`; worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-activity-details-baseline-correction-1047`, branch `design/phone-activity-details-baseline-correction-1047`, accepted base `e7851bae`. The source was read through git (`git archive`); its checkout was not touched.
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm dev --port 4057`; `http://127.0.0.1:4057/mobile` at 390 px → Daily Assistant ("Summarize the 1.6 release notes…") → ⋮ → Activity. The computer's: `prototype-scenarios.md`, `ui-reference-runbook.md` (sections of this ticket).

| Item | What was wrong | Now | Compared with the source (each language) |
| --- | --- | --- | --- |
| COR-1, the phone's rows | No shared summary of the call, a status word for a success, "Show details" in the row, the row not a button | The source's rows: the call's summary, a check icon for a success, icon and word for any other status, the whole row opens its details | 7 lists: top, end, keyboard focus, a call that ends while the list is open, the remaining statuses, a background task opened (2) |
| COR-2, the details of one row | Absent | The source's screen: a successful call, a failed one, one with logs, an edit, a written file, a stopped one (its long Logs start closed), a running one, a compaction that completed and one that failed, "no longer available". Back by ← and by the system's Back returns to the list where it was | 24 cases, with sections closed and opened again, a call that ends or disappears while its details are open, Enter on a row, both ways back |
| COR-3, the computer's items | A stopped call had no note and read "Unknown"; a compaction's number could wrap; label sizes fixed in px | The source's items | 10 panels: closed, all sections open, a stopped call, both compactions, collapsed, highlighted (4), the remaining statuses |

Result: 82 comparisons in both languages and 14 more at the phone's largest text size, **96 of 96 the same in every element** (class, box, text, colours, fonts, aria, focus) and in the address. Of the 96 pairs of pictures 92 are pixel-identical; two differ by 13 pixels of at most 8 of 255 (drawing noise), two show the chat behind Back, which holds another conversation on the comparison side. Evidence: `evidence/phone-activity-details-baseline-correction-1047/` (`results.txt`, `copied-files-audit.txt`, 19 pairs in `screenshots/`, left the copy, right the source). At 1180 px (iPad, landscape) the details take the right pane on both sides. In the copy alone: a reload on open details and ← twice, the details of the Project Task Manager's calls, the demo, and that request_user_action, Accounts, Applications and Computers still open on the phone.

**Files.** Copied from the source: six byte-identical, `MobileActivity.vue` and `MobileActivityDetail.vue` with one import path changed. Merged by hand, because they also carry accepted designs: `useMobileNavigation.ts` (`activityItem`), one line of the iPad layout in `MobilePairedShell.vue`, and the texts in `localization/messages/{en,zh-CN}/workspace.ts`.

**Also corrected, because they stand in the same Activity list:** a background task opens on a tap (`MobileBackgroundTasks.vue`), and the system instructions row (its text size on the phone, and the names AutoByteus, Claude Agent SDK and Codex App Server in it). The computer shows that row too.

**Data.** All of it is invented, by hand, in `prototype/source-observation/mobile-world.mjs`; nothing was read from a real run, no live service is needed, a reload resets it. Tool names, arguments, logs, results, errors and numbers are illustrative; labels and status words are the source's. The rows of the Daily Assistant's Activity are now made from its chat's own cards, with the same ID, as in the product. The chat therefore gained one card (a stopped link check) and two compaction notices. For the computer, `prototype/run-activity/desktopRunActivity.ts` puts the same calls into one stored chat, only while a starting state asks for it.

**Know before accepting**
1. In the app the red line under a stopped call's row says "Tool execution interrupted." although its details show the same as a neutral note. Copied as it is.
2. The statuses Review, Denied, Approved and Parsed, a queued compaction and the system instructions row were compared by placing them on both sides; the example runs do not contain them.
3. For the comparison both sides were given the same list of activities, because the comparison node does not serve the app's newer way of loading a run.
4. Not changed, out of scope: the computer's **Background Tasks** panel above Activity differs from the app (its count, its texts, why a task ended). It needs a correction of its own if a design touches it.

## Correction `phone-computers-baseline-correction-1016`

**The phone's Computers (the way in, the list, the viewer of one computer, its clipboard and full screen) and the Open button on a chat's `create_computer` card now match `autobyteus-web` at `554a1c0a34e575a048332c5f3b2c16540f72a4b6`, in English and zh-CN, at 390 px; the button also at 1440 px.** Every other surface keeps its pin.

- Status: `Completed`, a candidate: the ticket worktree's uncommitted changes, no commit by the Bootstrapper. Integration into `personal` follows the Product UI/UX Designer's acceptance.
- Request: Correction, two items, for the design ticket `request-user-action-1016` (package `autobyteus-1016-request-user-action`). Design repository `/Users/normy/autobyteus_org/autobyteus-web-design`; worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-computers-baseline-correction-1016`, branch `design/phone-computers-baseline-correction-1016`, accepted base `cc9e01d7`. The source was read through git (`git archive`); its checkout was not touched.
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm dev --port 4016`; `http://127.0.0.1:4016/mobile` at 390 px. Starting states: `prototype-scenarios.md`, `ui-reference-runbook.md` (sections of this ticket).

| Item | What was wrong | Now | Compared with the source |
| --- | --- | --- | --- |
| COR-1 | One screen, the node desktop, offered only when the node has one | **Computers** in the ⋮ menu of every chat on the paired node: the list (the chat's own computers, the kept ones, the node desktop) with Start, downloads and refusals; a computer's viewer with zoom in both modes, Control, keyboard, clipboard and full screen; Back goes viewer → list → chat | 31 phone cases in each language: 62 of 62 identical |
| COR-2 | "Open computer", missing on the phone | **Open** / **打开**; on the phone it opens that computer's viewer over the chat, on the desktop the Computers tab. Not offered for a chat on another node | 8 phone cases in each language that start at or test the card or a refused stream: 16 of 16 identical; the button at 1440 px in both languages: identical |

Every element was compared (class, box, text, colours, aria, focus) and the address. Of the 78 pairs of phone pictures 71 are pixel-identical; in the other 7 nothing of the interface differs: the example chat behind the menu (2), the card at another part of a pixel in the chat (4; identical at the same place on a white ground), and 4 pixels by 1 of 255 (1). List: `evidence/phone-computers-baseline-correction-1016/results.txt`; pairs in `screenshots/` (left the copy, right the source). In the copy alone: a reload on an open computer and Back twice, the phone without a connection and Retry, a chat on another node (no Computers), the iPad's right pane, the demo, two fingers in Control, and the picture viewer that shares the zoom.

**Files.** 17 of the source's files: 13 byte-identical, 4 with only an import path changed (`copied-files-audit.txt`). Merged by hand, because they also carry accepted designs: `useMobileNavigation.ts`, `MobilePairedShell.vue`, `MobileRunTargetView.vue`, `utils/desktopStreamClient.ts`, and three texts per language. Removed: `MobileNodeDesktop.vue`, `MobileNodeDesktopClipboard.vue`, `mobileNodeDesktop.ts`.

**Beneath the screens.** `stores/nodeComputersStore.ts` is the source's `managedComputersStore` without what only the desktop's Computer Engine card does; it has its own name because the accepted `shared-folders-808` design uses the source's. `prototype/computers/computersWorld.mjs` answers the list, Start and the screens; `prototype/computers/computerCard.ts` puts the card into one chat on the phone (Daily Assistant) and one on the desktop (Research Assistant). A started computer runs after 2.5 s, one with a download after about 11.5 s; the texts say the real durations.

**Data.** Every computer, ID, name, download, refusal and screen is invented in those files (the kept names are those of `shared-folders-808`); nothing was read from a real node, and none is needed. A reload resets it.

**Kept, no source equivalent:** the folding message box, Applications and Accounts on the phone, the iPad layout, the demo, and the desktop's Computers tab of `shared-folders-808`.

**Know before accepting**
1. The agent's card shows only while a Computers starting state gives the agent a computer (for example `phone`). Without one, Computers is still in the menu and says "This run has no computers."
2. Seen on the way, not changed: the desktop's Computers tab lists computers by name (the accepted design); the app lists them oldest first.
3. For the comparison the source's chat got the same card placed in its open conversation, because the comparison node does not serve the app's newer way of loading a chat. The card itself is the app's own file.
4. The viewer can also show an application's computer in the app; the copy's Applications do not open it (out of scope).
5. The iPhone's and Android's own soft keyboards were not tested; the code that reacts to them is the app's own.

## Scoped refresh `token-area-baseline-refresh-687`

**Settings → Key Vault, Agent Runtimes, Model Routing and Token Statistics, the Token tab (agent, Team, Org), and in a conversation the failed-turn card, the router's line, the Switch model picker and the automatic-switch notice now reflect `autobyteus-web` at `c13b29eb617d9d84b4ce1055cae7c0ab52afbe7f` (1.5.20-beta.8), in English and zh-CN, at 1440 and 390 px width.** Every other surface keeps its pin.

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer for the design ticket `token-area-687` (autobyteus-687). Ticket: `tickets/done/token-area-baseline-refresh-687/product-ticket.md` (the Designer's, untouched).
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, integrates into `personal`, then starts the design ticket from it.
- Know before accepting:
  1. Everything of `runtime-accounts-redesign-498` that the app also has is now the app's own file, on Agent Runtimes and on the failed-turn card. The design's own versions are gone, as the ticket's last scope decision says.
  2. With an Org **member** open, the Token tab was checked in the copy only (see Known gaps).
  3. The app's Chinese text for "LLM models" on a custom provider reads `法学硕士模型` ("Master of Laws models"). It is the app's own text and is copied as it is; it looks like a translation slip worth reporting to Engineering.

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/token-area-baseline-refresh-687` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/token-area-baseline-refresh-687`, dedicated to this ticket.
- Accepted design base: `3c327d02979dc18a8d489e728a86470f076d5a40` (still the newest `origin/personal` on 2026-12-22); worktree `HEAD` is the Designer's `74837051`.
- Source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `c13b29eb61`, read only, through a `git archive` export (the checkout on disk is at another commit and was not moved). On 2026-12-22 `origin/personal` is one commit further (`2adb47d78c`); that commit changes nothing in `autobyteus-web`.
- Run (verified in this worktree):
  ```bash
  corepack pnpm install --ignore-workspace --frozen-lockfile
  corepack pnpm dev --port 4687
  ```
  Review URLs: `http://127.0.0.1:4687/settings?section=vault`, `?section=agent-runtimes`, `?section=model-routing`, `?section=token-usage`, and `http://127.0.0.1:4687/workspace`. The first load after a clean start can be blank while Vite prepares dependencies; reload. Reset: `localStorage.clear()`, reload.
- Starting states: `prototype-scenarios.md` (section of this ticket and the two vault sections) and `ui-reference-runbook.md` (first section). They are hidden keys, with no control in the UI.

### What changed

- **Copied byte-identical from the source: 86 files** (`evidence/token-area-baseline-refresh-687/copied-files-audit.txt`): every component, composable, store, type, GraphQL document and message file of the surfaces above.
- **Merged by hand**, because each also serves accepted design-only work: `stores/activeContextStore.ts`, `stores/llmProviderConfig.ts`, `localization/messages/zh-CN/settings.generated.ts`, `graphql/{queries,mutations}/server_settings_*.ts`.
- **Contracts:** `vendor/autobyteus-agent-presentation-contracts` gained the source's `continue-turn-dtos` and `switchable-models`; nothing else in it changed.
- **Simulation beneath the pages:** `prototype/vault/vaultNode.ts` (answers the Key Vault page's requests), `prototype/runtime-accounts/{accountsWorld,accountsNode,signIns}.ts` (accounts, and the sign-in terminal), `prototype/model-routing/*` (requests, filters), `prototype/turn-failure/*`, `prototype/provider-keys/*`, `prototype/source-observation/*`, with hooks in `utils/apolloClient.ts` and `plugins/00.prototype-state.client.ts`.
- **Example data corrected:** an Org member's token usage was answered as a Team's, so its Token tab said "temporarily unavailable"; a failed read on Token Statistics → Runs showed its message twice, where the app shows it once.
- **Removed, no longer used:** `composables/settings/useVault.ts`, `components/settings/providerApiKey/providerApiKeyGeminiActions.ts`.

### Reconciliation with accepted design changes

- Source wins (the app now implements them): `vault-settings-779`, `model-routing-telemetry-314`, `runtime-account-choice-888`, `runtime-accounts-redesign-498`, and the failed turn's card, account line, "Open Agent Runtimes" and router line. What the example pages do follows the app's texts too: a switch stops the agents that work on the account, a sign-in never changes the account in use, and what can't be stopped or removed says so.
- Starting states dropped because the app has no such state: `runtimeAccounts` = `not_shared`, `off`; `modelRouting` = `stats_error`; `providerKeys` = `qwen_repair`.
- Kept, no source equivalent: the Windows app's own window on Agent Runtimes and its Computers tab, Your AutoByteus, run Settings' design-only parts, the phone designs, and every surface outside this scope.
- Not taken, out of scope: the app's other changes since beta.7 (the phone's Team member settings and terminal, among others). The Org run's new live connection is one of them.

### Mock data origin

Every email, organization, account, key label, provider setup, usage number, cost, decision, time and node is invented in the design's own fixture files; model names are examples from the baseline's own catalog. Nothing was read or copied from a real node, vault, account, vendor or usage log. No typed key is kept. Sign-in never reaches a vendor: its address opens a stand-in page. In the checks the pages made no request outside their own address.

### Inventory and results

Method: the pinned source (served from the export against the observation node, with a disposable adapter that gives it the same invented data) and the design copy side by side in headless Chrome. Every element of the surface was compared: tag, classes, box, own text, value, colours, font, aria state, test id. Per state: `evidence/token-area-baseline-refresh-687/results.txt`.

**1,818 of 1,835 states identical**, each at 1440 or 390 px, in English or zh-CN.

| Surface | States covered | Identical |
| --- | --- | --- |
| Settings → Key Vault: API keys, Others, Sharing | Every tab, form, menu, refusal, busy and failed read; both nodes' windows; custom providers | 700 of 700 |
| Settings → Agent Runtimes | Account lists, Switch, Remove, Add account and its terminal, sign in again, checks, failures, remote and relayed windows, update channels, the DeepSeek Harness key line with each reason | 396 of 396 |
| Settings → Model Routing: Configuration, Decisions, Runtimes | Every starting state, filters, opened requests, switching the router, the time limit, save and read failures | 264 of 272 |
| Settings → Token Statistics: overview, Runs, By model | Ranges, loading, failed, empty, partial, unavailable, currencies, local, cache states | 184 of 184 |
| Token tab: agent, Team, Org | Costs, cache states, over the window, compacted, loading, failed, details open | 92 of 95 |
| Conversation: failed-turn card, router's line, Switch model picker, automatic-switch notice | Every card, account line, refusal, switch outcome and notice wording | 182 of 188 |

The 17 others:

- Model Routing, 8: with the router's model menu open, AutoByteus shows its number of models, 2, in the copy. The comparison node has not read that list, so the app shows no number there. Sample data only.
- Token tab, 3: an Org member (see Known gaps).
- Conversation at 390 px, 6: the position of a hidden element without size; nothing visible differs.

Pixels: all pairs of screenshots were compared too. Where the panels are the same, what is left is noise of a few pixels, the random part of a newly made sample access key, a screenshot taken a moment earlier on one side, a different scroll position, or sample conversation text outside the Token panel.

Walked through in the copy: signed out → Continue stops again → **Open Agent Runtimes** → Switch → "Agents now use …" on the card → Continue works; a usage limit with a second account; **Add account** through the terminal and the stand-in page, kept after a reload; the phone's card, without **Open Agent Runtimes**. Looked at once, without page errors: Notifications, the workspace Terminal, an application's settings, MCP Servers, Integrations, Basics, Chat, Agent Runtimes in the Windows app's own window, the phone's run list.

### Known gaps

- **Token tab of an Org member:** the app opens a stopped Org's member over a new live connection that the comparison's node does not have, so the app's side could not be opened there. The tab itself is the same byte-identical component compared for an agent's run; in the copy it shows the member's numbers. The Org run without a member open was compared and is identical.
- Before this refresh as well: going from a chat to Settings logs one page error (`Cannot assign to read only property 'kind'`). Nothing visible breaks; the store involved was not changed here.
- Not compared: the app shell around the panels, left navigation, and the pages reached by links that are out of scope.
- A type check of the copy reports errors in some of the changed files (the copy's own answering client is typed more narrowly than the app's, and older design files). They were not cleaned up: the pages run, and the copied files are the app's own.
- No tests or check scripts were added; the comparison harness is disposable and lives outside the repository (`~/.cache/ui-baseline/token-687/`).

## Scoped refresh `agent-runtimes-baseline-refresh-498`

**Settings → Agent Runtimes (`/settings?section=agent-runtimes`) now reflects `autobyteus-web` at `37759a46160b9ca8ccb40b86abb4beb7c92b3217`, in English and zh-CN, at 1440 and 390 px width.** Only the states the changed files affect were compared: the update channel name, the newer channel hint and Switch, and the Sign-in / API key choice with its save failure; the rest of the page got one load-and-look pass. Every other surface keeps its pin.

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer for the design ticket `runtime-accounts-498` (autobyteus-498). Ticket: `tickets/in-progress/agent-runtimes-baseline-refresh-498/product-ticket.md` (the Designer's, untouched).
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, integrates into `personal`, then brings it into the design ticket.
- Two things to know before accepting: the ticket's file list was incomplete (the page's two GraphQL documents and `types/keyVault.ts` are needed too, and 16 other Settings files only changed the import path of the shared styles); and the row now takes provider names and the key in use from what the node says, so a few texts differ from the earlier accepted design (see Reconciliation).

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/agent-runtimes-baseline-refresh-498` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/agent-runtimes-baseline-refresh-498`, dedicated to this ticket.
- Accepted design base: `44d4652f3d6ea0dea658189d3c614a6f0b84f5fb` (worktree `HEAD`).
- Source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `37759a46160b9ca8ccb40b86abb4beb7c92b3217` (`origin/personal`, checkout clean; read only, compared through a `git archive` export). Previous pin of this page: `84956db129` (`vault-settings-baseline-refresh-779`). Source commits behind the change: `552ad1183f`, `3a078f9e85`, `deafd36340`, `da871dfc91`, `7772becce3`, `5544672581`.
- Run (verified in this worktree):
  ```bash
  corepack pnpm install --ignore-workspace --frozen-lockfile
  corepack pnpm dev --port 4498
  ```
  Review URL: `http://127.0.0.1:4498/settings?section=agent-runtimes`. The first load after a clean start can be blank while Vite prepares dependencies; reload. Reset: `localStorage.clear()`, reload (state is in memory).

### Scenarios (hidden seeds; no control in the UI)

Browser console, then reload. The full list is in `prototype-scenarios.md`.

| Key = value | What it shows |
| --- | --- |
| `autobyteus.prototype.scenario` = `runtimes_channel` | Grok up to date on the stable channel, version 1.1.0 on the unified channel: the hint and **Switch to 1.1.0** (with `autobyteus.prototype.context` = `electron_external`: the command to run on that node) |
| `runtimes_channel_update` · `runtimes_channel_blocked` | Grok also behind its own channel: Update and Switch both; the same with two agents running (both unavailable, with their reasons) |
| `runtimes_channel_fails` · `runtimes_channel_unified` | Switch fails and keeps the version; Grok already on the unified channel |
| `autobyteus.prototype.vault` = `runtimes_api_key` | Claude and Grok on an API key: "Anthropic key: Work", "Usage is billed to this key."; Grok without a key and **Open Key Vault** |
| `no_key_in_use` · `none` · `save_fails` · `relayed` | No Anthropic key; no key at all; **Couldn't save** under the choice; a node window with no choice (add context `electron_external`) |
| `unreachable_after_restart` · `refused` · `sharing_off` (with `electron_external`) | The reason a remote vault gives no key (press **API key**) |
| zh-CN | `autobyteus.localization.preference-mode` = `zh-CN` |

The earlier `runtimes_*` scenarios work as before.

### What changed

- **Update channel:** "Up to date on the {channel} channel"; a newer channel shows "Version {version} is on the {channel} channel." with **Switch to {version}** on a node this window can change (the switch runs, finishes with "Switched from … to …", or fails with "Couldn't switch. Version … is unchanged." and the vendor output); on a remote node the same hint ends "To switch, run this in a terminal on that node's computer:" with the command. A running check hides the hint until the reading arrives. Switch has its own "unavailable while N agents are running" line.
- **Sign-in / API key:** the choice is saved as a server setting; a failed save shows "Couldn't save" under the choice (the source's own line) and leaves the choice; the key in use, its provider name and the reason there is none now come from the node's `auth` on each runtime; DeepSeek Harness's key label comes from one vault read. The remote note no longer starts with "Status only.".
- **Shared styles:** the source moved them to `components/settings/styles/settingsStyles.ts`; the design has the source's file there (byte-identical) and the other Settings pages import it from there (a one-line path change in 16 files; page appearance is unchanged).
- Copied byte-identical from the source (git blob audit: `evidence/agent-runtimes-baseline-refresh-498/copied-files-audit.txt`): `AgentRuntimeRow.vue`, `AgentRuntimesManager.vue`, `agentRuntimesPresentation.ts`, `useAgentRuntimes.ts`, `types/agentRuntimes.ts`, `types/keyVault.ts`, `graphql/queries/agentRuntimesQueries.ts`, `graphql/mutations/agentRuntimesMutations.ts`, `components/settings/styles/settingsStyles.ts`, both `agentRuntimesSettings.ts` message files.
- Simulation beneath the page (design files): `prototype/source-observation/node-settings-fixtures.mjs` (channels, `SwitchAgentRuntimeChannel`, the node's `auth`), `prototype/vault/vaultRuntimeAuth.ts` (the Key Vault's state answers `auth`, the four choice settings and the DeepSeek key read), `services/keyVaultApi.ts` (the one vault read the page makes), `utils/apolloClient.ts` (two hooks), five scenario names in `prototype/source-observation/fixtures.mjs`. The Key Vault page and the runtime rows read the same simulated vault, so a choice or a key changed on one shows on the other (the rows read again every 10 s, or on reload).

### Reconciliation with accepted design changes

- Source wins: the accepted Key Vault design (`vault-settings-779`) on this page is now the source's own row, and the page differs from the earlier design in these visible ways: provider names come from the node ("Anthropic", "OpenAI", "xAI", "Google AI Studio", not the Key Vault's list names, so Grok reads "No xAI key in use"); a failed save is the source's "Couldn't save" line under the choice; DeepSeek Harness no longer names a vault problem (it says "No DeepSeek key in use"); Switch and the update channel are new.
- Kept: the accepted design's Windows own-window sign-in (sign-in line, **Open its screen** opens the Computers tab on the Your AutoByteus tile; `screenshots/windows-open-its-screen-design-only.png`), and the Key Vault page itself (untouched).
- The failed-turn card's router line stays at its pin, as the ticket says.
- Later (runtime-account-choice-888, 2026-12-21): the Sign-in / API key choice was removed from the design, with its simulation; `runtimes_api_key` is no longer a starting state.

### Mock data origin

Every version (1.0.60, 1.0.62, 1.1.0), command (`synthetic-grok update --channel unified`), key label ("Default", "Work"), node name and vault address is invented, in the design's own fixture files; nothing was read from a real node, vault or vendor. Channel names (stable, unified) and provider names (Anthropic, OpenAI, xAI, Google AI Studio) are constants of the source's server and interface code. No typed key is kept. No live service is needed; the design page made no request outside its own address in the checks.

### Inventory and results

Method: the pinned source (served by `nuxt dev` from a `git archive` export, against the observation node with a disposable stand-in for the node's `auth` and the vault read) and the design copy side by side in headless Chrome, with the same invented data; every element of the Agent Runtimes panel compared (tag, classes, box, own text, value, colours, font, aria state, test id). **94 comparisons, all identical element by element.** Screenshots: 92 pixel-identical, 2 within noise (3 pixels, at most 12/255), none above it. Full table: `evidence/agent-runtimes-baseline-refresh-498/comparison-results.md`; 26 reduced pairs for 13 states in `…/screenshots/`.

| ID | Surface / state | Cases | Result |
| --- | --- | --- | --- |
| CH-01 | Up to date on the stable channel; hint and **Switch to 1.1.0** | `ch-up`, `ch-up-390` | identical |
| CH-02 | Update available and a newer channel: Update and Switch | `ch-update*`, `ch-switch-update*` | identical |
| CH-03 | Agents running: "Switch unavailable…" and "Update unavailable…" | `ch-blocked*` | identical |
| CH-04 | Switch: running (step lines), done, "Up to date on the unified channel" | `ch-switch*`, `ch-unified` | identical |
| CH-05 | Switch fails: "Couldn't switch…", vendor output, Switch again | `ch-switch-fails*` | identical |
| CH-06 | A running check hides the hint until the reading arrives | `ch-check*` | identical |
| CH-07 | Remote node: hint with the command to run there, remote note | `ch-remote*`, `ch-remote-update` | identical |
| AU-01 | Sign-in / API key on installed runtimes; DeepSeek key line | `au-default*`, `au-click*` | identical |
| AU-02 | API key chosen: key in use, "billed to this key"; back to Sign-in | `au-api-key*`, `au-click*` | identical |
| AU-03 | No key in use and **Open Key Vault** (own and remote node) | `au-click-no-key*`, `au-none*`, `au-remote-none*` | identical |
| AU-04 | A remote vault gives no key: unreachable, refused, sharing off | `au-unreachable*`, `au-refused*`, `au-sharing-off*` | identical |
| AU-05 | Save failure: "Couldn't save", choice unchanged | `au-save-fails*` | identical |
| AU-06 | Relayed node: no choice; DeepSeek by sign-in state | `au-relayed` | identical |
| AU-07 | Sign in running and failed beside the choice | `au-sign-in*` | identical |
| RE-01 | The rest, one look each: node installs (3 scenarios, zh-CN and 390), mixed, blocked, update fails, load failed, remote with a desktop | `rest-*` | identical |
| DO-01 | Design only: a choice survives a reload; **Open Key Vault** opens Key Vault at that provider; Windows own window (sign-in line, **Open its screen**); Key Vault, Basics, Updates, Model Routing and API Keys load without page errors | script run, not kept | works |

zh-CN cases: `ch-update`, `ch-blocked`, `ch-switch`, `ch-remote`, `au-api-key`, `au-click`, `au-click-no-key`, `au-save-fails`, `rest-node-mixed`. 390 px cases: `ch-up`, `ch-update`, `ch-blocked`, `ch-remote`, `ch-switch`, `ch-switch-fails`, `ch-check`, `au-default`, `au-api-key`, `au-save-fails`, `au-click-no-key`, `au-remote-none`, `au-sign-in`, `rest-node-mixed`.

Illustrative (domain values, not interface text): versions, commands, key labels, node and vault names, vendor output lines.

### Known gaps

- Not compared: the app shell and left Settings navigation, the Key Vault page behind **Open Key Vault** (its link and target were checked in the design only), and the Computers tab behind **Open its screen** (design only, as before).
- The disabled Switch and choice buttons while a choice is being saved last about 40 ms in the design and were not captured; the code is the source's.
- A vault that cannot be reached but has a remembered key list still shows that key's label on the row (the earlier accepted design's behaviour); the source's row would show whatever the node answers.
- One pair of screenshots (sign-in, 70 pixels, 21/255 at the edges of rounded shapes) differed once and was identical in two reruns with identical unrounded geometry: run-to-run noise.
- No tests or check scripts were added; the comparison harness is disposable and lives outside the repository (`~/.cache/ui-baseline/agent-runtimes-498/`).

## Scoped refresh `vault-settings-baseline-refresh-779` (read this first)

**Settings → Agent Runtimes, Settings → API Keys and Settings → Server Settings → Basics now reflect `autobyteus-web` at `84956db1298a24ed1e60ea487146ec0e62cc8645`, in English and zh-CN, at 1440 and 390 px width.** Every other surface keeps its pin.

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer for the design ticket `vault-settings-779` (autobyteus-779). Ticket: `tickets/in-progress/vault-settings-baseline-refresh-779/product-ticket.md` (the Designer's, untouched).
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, and integrates into `personal`.
- Three things to know before accepting: Basics had two more differences than the ticket lists (the Applications card and the Update checks card; both are included); three wrong starting values on Basics were corrected (see Mock data origin); and Open its screen in the Windows app's own window opens the design's accepted Computers tab, not the source's (see Reconciliation).

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/vault-settings-baseline-refresh-779` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/vault-settings-baseline-refresh-779`, dedicated to this ticket.
- Accepted design base: `f23bac8dfd79dbdc8d02092c071937b899f3fd40` (worktree `HEAD` `2351d358` only adds the ticket).
- Source: `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-779-vault-provider-discussion/autobyteus-web` at `84956db1298a24ed1e60ea487146ec0e62cc8645` (read only, not touched; compared through a `git archive` export).
- Run:
  ```bash
  corepack pnpm install --ignore-workspace --frozen-lockfile
  corepack pnpm dev --port 4779
  ```
  Review URLs: `http://127.0.0.1:4779/settings?section=agent-runtimes`, `…/settings?section=api-keys`, `…/settings?section=server-settings&mode=quick`. The first load after a clean start can be blank while Vite prepares dependencies; reload. Reset: `localStorage.clear()`, reload (state is in memory).

### Scenarios (hidden seeds; no control in the UI)

The full table is in `prototype-scenarios.md` (last section). In short: `autobyteus.prototype.scenario` = `runtimes_node`, `runtimes_node_mixed`, `runtimes_node_fails`, `runtimes_node_off` (new), the earlier `runtimes_*` and `settings_save_fails`; `autobyteus.prototype.providerKeys` = `none`, `partial`, `load_fails`, `save_fails`, `qwen_repair`, `slow`; `autobyteus.prototype.context` = `electron_internal` or `electron_external`; zh-CN with `autobyteus.localization.preference-mode`.

### What changed

- **Agent Runtimes:** a node can install its runtimes itself (Install at its next check, Update, "Use previous version", skipped versions, the install-failed line); DeepSeek Harness with "API key set / not set"; sign-in on a remote node points to the Computers tab; in the Windows app's own window the sign-in finishes in Your AutoByteus's browser, with Open its screen.
- **API Keys:** the source's Qwen form, custom-provider card and editor, and page logic. The page now runs against its own invented node, so every form, save, reload, probe and refusal works. Before, the page showed two invented models and its actions did nothing.
- **Basics:** the source's endpoint cards, Applications card (same texts, renamed message keys) and Update checks card (a node that installs its runtimes itself). Choosing media models, saving web search and the streaming interval now work.
- 24 files are byte-identical to the source; the others are adapted or simulation (`evidence/vault-settings-baseline-refresh-779/copied-files-audit.txt`, by git blob). Adapted interface files: `stores/llmProviderConfig.ts` (the source's, plus the design's earlier five lines for captured snapshots), `stores/updateNotificationsStore.ts` (one line), `stores/windowNodeContextStore.ts` (`isWindowsOwnWindow`), `composables/useOpenNodeDesktop.ts`, and the `settings`, `updateNotifications` and `windowsSetup` message files (only the keys these three surfaces read).
- Left at their pin on purpose: `ServerSettingsManager.vue` (its source changes are in the Advanced tab only), the Advanced tab's setting descriptions, and the Nodes, Docker, NFS, Memory Sync, Updates and Notification Center texts. The web-search card was already identical.

### Reconciliation with accepted design changes

- Source wins on all three surfaces. No accepted design-only change existed on API Keys or Basics.
- Kept beneath Agent Runtimes: the accepted Windows design (windows-own-desktop-792 and windows-sr014-792). The sign-in line and link are the source's; Open its screen opens the conversation view's Computers tab on the design's Your AutoByteus tile. Checked in the design only: it opens and connects (`screenshots/windows-open-its-screen-design-only.png`). The source's own Computers tab is outside this refresh.
- The other screens' model pickers keep their accepted catalog: the API Keys page sets the provider state aside while it is open and puts it back when it closes. Checked: the catalog is unchanged in Model Routing after leaving the page, and a saved key is still there on reopening.

### Mock data origin

Every provider setup, endpoint (`*.example.invalid`), model (`sample-*`, `gateway/*`, `mock/*`), version, count and time is invented, in `prototype/provider-keys/providerKeysWorld.mjs`, `prototype/source-observation/node-settings-fixtures.mjs` and `fixtures.mjs`. Nothing was read from a real node. Provider and runtime names, and the three default media model ids (`gpt-image-1.5`, `gemini-3.8-flash-tts`, `gemini-omni-flash-preview`), are constants of the source's interface code. No typed key is kept, only that one was saved. No live service is needed; the design page made no request outside its own address in the checks.

Corrected starting values on Basics (older design fixtures, impossible or unusual in the product): web search said "Secret changes are unavailable: healthy" (now ready, no provider chosen); the streaming interval was 50 ms, outside its own limits (now the default 500); the four default media models were marked missing from the catalog (now in it).

### Inventory and results

Method: the pinned source, served by `nuxt dev` against the observation node, and the design copy side by side in headless Chrome with the same invented data. Each case compares every element of the Settings panel (tag, classes, box, own text, value, colours, font, aria state, test id). **106 comparisons, all identical.** Screenshots: 91 pixel-identical, 4 within noise (at most 100 pixels, 16/255), 11 above it but not visible: each differs by at most 2/255, or by more than that in at most 11 pixels at an edge; which pairs these are changes from run to run. Full table: `evidence/vault-settings-baseline-refresh-779/comparison-results.md`.

| ID | Surface / state | Cases | Result |
| --- | --- | --- | --- |
| AR-01 | This computer: rows, Update running and finished, blocked while agents run, not installed, check failed | `rt-own*`, `rt-mixed`, `rt-blocked`, `rt-update-fails` | identical |
| AR-02 | Sign in: waiting, failed; on a remote node with a desktop | `rt-signin-fails*`, `rt-remote-desktop*` | identical |
| AR-03 | A node that installs runtimes itself: installing, previous version (running, result), skipped, off, failures | `rt-node-*` | identical |
| AR-04 | Remote node; first load fails, Retry | `rt-remote`, `rt-node-remote*`, `rt-load-failed*` | identical |
| AR-05 | zh-CN and 390 px | `rt-*-zh`, `rt-*-390` | identical |
| AR-06 | Windows app's own window: sign-in line, Open its screen | design only | works; texts are the source's keys; not compared side by side |
| AK-01 | Provider list, key form: empty, typed, saved, refused; no key saved; loading; load failure and Retry | `keys-default`, `keys-save*`, `keys-none`, `keys-loading`, `keys-load-fails*` | identical |
| AK-02 | Models: reload running, done, refused; Ollama and LM Studio found, partial, older list, unreachable | `keys-reload*`, `keys-ollama`, `keys-lmstudio`, `keys-partial*` | identical |
| AK-03 | Gemini: three setups opened, save, activate | `keys-gemini*` | identical |
| AK-04 | Qwen: invalid address, saving, saved, previous setup restored, repair needed | `keys-qwen*` | identical |
| AK-05 | Custom provider: new, probe, changed after the probe, create, details, remove, refusals | `keys-custom*`, `keys-delete-fails` | identical |
| AK-06 | zh-CN and 390 px | `keys-*zh*`, `keys-*390` | identical |
| BS-01 | All cards: this computer, remote node, node that installs runtimes itself (on, off) | `bs-own`, `bs-remote`, `bs-node*` | identical |
| BS-02 | Endpoints: typed, invalid, saved, row added, refused | `bs-endpoint*`, `bs-save-fails` | identical |
| BS-03 | Application runs switch: on, refused; update checks off, automatic updates on | `bs-runs-*`, `bs-updates-off`, `bs-auto-on` | identical |
| BS-04 | Media models (menu, changed, saved), web search (Serper saved, Vertex form), streaming interval (invalid, saved, reset) | `bs-media*`, `bs-search*`, `bs-interval*` | identical |
| BS-05 | zh-CN and 390 px | `bs-*zh*`, `bs-*390` | identical |
| NB-01 | Unchanged neighbours: Model Routing, Advanced, Updates, Agents, Nodes, Notifications, New chat | one load each | load without page errors |

Illustrative (domain values, not interface text): models, versions, endpoints, counts, times and refusal messages of the node.

### Known gaps

- The Windows own-window line (AR-06) was checked in the design only.
- A key saved in API Keys does not change the model pickers or Agent Runtimes' "API key not set"; the product would.
- Not compared: the app shell and the left Settings navigation (the design's own layout), the Computers tab behind Open its screen, and Advanced.
- Odd texts that are the product's own and were copied as they are, for the design ticket: zh-CN "法学硕士模型" for "LLM models" (reads "Master of Laws models") and "主持人" for a server's Host (reads "presenter"); the saved message "VERTEX_EXPRESS was saved." shows an internal name; the Applications card's title and both endpoint cards' descriptions stay English in zh-CN.
- No tests or check scripts were added; the comparison harness is disposable and lives outside the repository (`~/.cache/ui-baseline/vault-779/`).

## Scoped refresh `model-routing-baseline-refresh-314`

**Settings → Model Routing (`/settings?section=model-routing`) now reflects `autobyteus-web` at `d3474a7b99bde735390e9bb724b02dda81df9201`, in English and zh-CN, at 1440 and 390 px width.** That is the header with the Model Routing switch, the status strip, the Auto-approve row, the router's time limit, and the four tabs: Configuration (the router's launch with the app's standard Runtime/Model menu and model settings, Talk to the router), Decisions, Overview and Runtimes, in their states (on, off, never used, router not set, blocked, signed out, model no longer offered, runtime missing, runtimes unreadable, read and save errors, a peer node's window). The source version wins over the earlier design-only page wherever they differ. Every other screen keeps its pin.

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer for the design ticket `model-routing-telemetry-314` (autobyteus-314). Ticket: `tickets/in-progress/model-routing-baseline-refresh-314/product-ticket.md` (the Designer's, untouched).
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, integrates into `personal`, then merges `personal` into `design/model-routing-telemetry-314`.
- Two things to know before accepting (details under Known gaps): at 390 px, with the router's model menu open, some rows of the bottom sheet are drawn up to 1 px apart (cause not found; every measured position and the menu code are identical); and Talk to the router was compared by where it goes, not by the view it opens.

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/model-routing-baseline-refresh-314` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/model-routing-baseline-refresh-314`, dedicated to this ticket.
- Accepted design base: `e068727ad3954ee88df4646f23f31d74098ec106` (worktree `HEAD`).
- Source: `/Users/normy/autobyteus_org/autobyteus-worktrees/model-router-outcome-feedback/autobyteus-web` at `d3474a7b99bde735390e9bb724b02dda81df9201` (read only; the checkout was clean at this commit). Previous pin of this page: `d74f75a51a` (`WEB-BASELINE-REFRESH-013`), then changed by the design ticket `delegated-runtime-model-routing`. The diff between the two pins touched the files listed in the request; all are accounted for below.
- Run (both verified in this worktree; the page loads in English and zh-CN with no page errors):
  ```bash
  corepack pnpm install --ignore-workspace --frozen-lockfile
  corepack pnpm dev --port 4314
  ```
  Review URL: `http://127.0.0.1:4314/settings?section=model-routing`. Reset: reload (state is in memory) and remove the local-storage keys below.

### Scenarios (hidden seeds; no control in the UI)

Browser console, then reload: `localStorage.setItem('autobyteus.prototype.modelRouting', '<seed>')`. Chinese: `localStorage['autobyteus.localization.preference-mode']='zh-CN'`. A peer node's window: `localStorage['autobyteus.prototype.context']='electron_external'`. The earlier `routing_*` scenario names still work for five of them. The Runtimes tab's own states keep their `routing_*` scenarios (`autobyteus.prototype.scenario`).

| Seed | What it shows |
| --- | --- |
| `populated` (default) | On, router Claude Agent SDK / Prototype Sonnet, a month of decisions (opens on Decisions) |
| `off`, `fresh` | Switched off with history kept; never used (nothing recorded) |
| `on_empty` | On, nothing recorded yet |
| `not_set` | On, the router has no runtime or model: switch disabled, "not configured" note |
| `blocked`, `signed_out`, `model_missing`, `runtime_missing`, `unreadable` | The status strip's five problems |
| `status_error`, `decisions_error`, `stats_error` | The first read of that part fails |
| `save_fails` | Every change is refused with a message |
| `peer` | A peer node's window: what other nodes delegated to it |
| `fast_off`, `fast_on` | The router's model is a Codex model with the Fast mode model setting, off / on |

Clicks that change state: the switch, Auto-approve, the time limit, the router's model menu and model settings, Check again, the Overview period and kind rows, Decisions filter, Show more.

### What changed

- Copied byte-identical from `d3474a7b99` (18 files; `evidence/model-routing-baseline-refresh-314/copied-files-audit.txt` lists each by git blob): the nine Model Routing components, `modelRoutingPresentation.ts`, `availableAgentRuntimesPresentation.ts`, the new `modelRouterLaunchControls.ts` and `modelRoutingNames.ts`, `types/modelRouting.ts`, the new `graphql/queries/modelRoutingQueries.ts` and `graphql/mutations/modelRoutingMutations.ts`, and both `modelRoutingSettings.ts` message files (whole files; 10 keys of the earlier page are gone, and nothing outside the page read them).
- Written by hand: `prototype/model-routing/modelRoutingWorld.mjs` (new; the node's answers, below); `utils/apolloClient.ts` (about 30 lines: routes the three reads and five switches to that module; the design's local Apollo stand-in); `prototype/source-observation/node-settings-fixtures.mjs` (one word: `availableRuntimesReport` is exported, so the status can follow the runtimes report).
- Documentation: `ui-reference-runbook.md` (new section; the earlier Model Routing section is superseded for the page), `prototype-scenarios.md`, `mock-boundaries.md`.
- Checked and left as they are: `pages/settings.vue` (its Model Routing entry already equals the source's; the other differences are the design's layout lines), the vendored `autobyteus-agent-presentation-contracts` (the page imports only the runtime-name function and its table is identical; the package differs in other files: input-state, message, switch-model and remote-status DTOs), `utils/ownNodeWindow.ts` (the part the page uses is identical), `ChatModelOptionControl.vue` and `utils/runSettings/modelOptions.ts` (they differ from the source only in how the selected icon name is computed; same icons for the known settings, and the Fast mode on/off pairs differ from the source only by rendering noise), and every message key the page reads outside its own catalog (`runSettings.delegated.*`, `chat.modelOption.*`, `settings.components.settings.NodeManager.currentNodeUnknown`: identical text on both sides in both languages).

### Reconciliation with accepted design changes

- Replaced by the product's own version (source wins): the switch that sat inside Configuration (with its explanation and a peer-node note) is now the header switch, disabled until the router has a runtime and model, with a "not configured" note; the router's runtime and model as two plain selects with their blocked marks is now the app's standard Runtime/Model menu plus the model's thinking and other settings; the status line's "choose a runtime and model" text is gone; the page description is the source's. New message keys in the source, now shown: the Auto-approve row, the router's time limit, the Decisions sources "Agent history" and "Node fallback", the "not configured" note and the signed-out problem sentence; the blocked-router sentence has new wording. Decisions, Overview and Runtimes are the source's components in full.
- Kept (no source equivalent or another surface): the router's conversation (`/chat?id=run-model-router`), the routed rows in run Settings and their "View decision" links, and the Project Task Manager example. They read the earlier design's state (`modelRoutingState.ts`, `modelRoutingFixture.ts`), which this refresh did not change. The page no longer reads that state, so switching Model Routing off on the page does not change those rows (the product would).

### Simulation beneath the UI (no backend)

- `prototype/model-routing/modelRoutingWorld.mjs` answers `modelRoutingStatus`, `modelRoutingDecisions` (by Task, paged, Model Router / Not routed filter), `modelRoutingStatistics` (7 days, 30 days, all) and the five switches (`setModelRoutingEnabled`, `setModelRoutingAutoApprove`, `setModelRoutingTimeLimit`, `setModelRouterLaunch`, `openModelRouterAgent`), with returned fixture data only. Settings live in the page's memory. The status follows the invented runtimes report only far enough that choosing another model in the menu changes it to active or to a problem; there is no validation and no other server rule. A seeded failure carries the text the page shows.
- One module answers both sides of the comparison: the design (through `utils/apolloClient.ts`) and, in the disposable harness, the observation node under the pinned source.
- Not simulated: persistence, the router agent, recording at delegation time.

### Mock data origin

Runtimes, models, limits, balances, times, agents and reasons are invented (`modelRoutingWorld.mjs`, `modelRoutingData.ts`, `node-settings-fixtures.mjs`); "now" is fixed so the times repeat. **One thing to decide:** the Task keys and titles in Decisions (`autobyteus-28` to `autobyteus-34`, such as "Image context files don't reach the model on the first turn") come from the design repository's shared "AutoByteus" project-board fixtures (`prototype/task-keys/taskKeysFixture.ts`), which predate this ticket and read like this product's own backlog. I reused them unchanged, because Decisions links each Task key to that board. I did not check who wrote them. If they should be invented instead, that is a change to the shared board fixtures, outside this ticket.

### Inventory and results

Method: the pinned source (an exact `git archive` export, installed with `pnpm install --filter autobyteus... --frozen-lockfile --ignore-scripts`, served by `nuxt dev` against the observation node, with a disposable harness outside the repository) and the design copy side by side in headless Chrome, UTC, reduced motion, with the same invented data. Per case the driver compared every element of the Model Routing panel (tag, classes, box, own text, colours, font, aria state, test id). **112 comparisons: all identical.** It then compared the screenshots pixel by pixel (111 pairs): 78 identical, 31 differ by at most 100 pixels and 16/255 (rendering noise), and two differ more (see Known gaps). Because the page components are byte-identical copies, this mostly tests what surrounds them: the answers, the shared model controls, the catalogs and the styles. Per-case results: `evidence/model-routing-baseline-refresh-314/comparison-results.md`; screenshot pairs (design and source, palette-reduced): `evidence/model-routing-baseline-refresh-314/screenshots/`; raw logs: `raw/`.

| ID | Surface / state | Cases | Result |
| --- | --- | --- | --- |
| MR-01 | Header and switch: on, off, never used, disabled until configured; click to switch off and on | `d14`, `s-off-*`, `s-fresh-*`, `s-not_set-switch-click-disabled`, `s-off-switch-on`, `s-fresh-switch-on`, `s-fresh-switch-off-then` | identical |
| MR-02 | "Not configured" note and Go to Configuration | `s-not_set-*` | identical |
| MR-03 | Status strip: blocked until (limit named), signed out, model no longer offered, runtime not on the node, runtimes unreadable; Go to Configuration | `s-blocked-*`, `s-signed_out-*`, `s-model_missing-*`, `s-runtime_missing-*`, `s-unreadable-*` | identical |
| MR-04 | Auto-approve on / off; refused save | `d15`, `s-save_fails-auto`, `z-save_fails` | identical |
| MR-05 | Router's time limit | `d16` | identical |
| MR-06 | Configuration: router's launch, the Runtime/Model menu open, Thinking, Fast mode off / on and toggled, no launch yet, blocked router | `d02`, `d18`, `s-*-setup`, `s-fast_*`, `n-fast_on-setup`, `z-fast_on-setup` | identical (390 px menu: see Known gaps) |
| MR-07 | Talk to the router | `d17b` (probe) | same route on both sides; opened view not compared |
| MR-08 | Decisions: Task groups, delegations, launch rows, skipped layers, router failure, teams opened, Model Router / Not routed filter, Show more, the deep link from run Settings, off and inactive notes, empty (on / off), read error | `d03`–`d08`, `s-*-decisions`, `s-on_empty-*`, `s-fresh-*`, `s-decisions_error-dec`, `z-decisions*` | identical |
| MR-09 | Overview: 30 days, 7 days, all time, kind rows opened, empty states, read error | `d09`–`d12`, `s-*-overview`, `s-stats_error-ovr`, `z-overview` | identical |
| MR-10 | Runtimes: rows with limits, models, blocked marks, AutoByteus providers; empty; unknown; first read fails then Check again; Check again fails (notice) | `d13`, `r-*`, `z-runtimes`, `n-runtimes` | identical |
| MR-11 | Tabs: default tab by state, tab URLs, keyboard arrows | `d03`, `d19`, `s-*-default` | identical |
| MR-12 | A peer node's window ("Remote node" line) on Configuration, Decisions, Runtimes (en, zh-CN) | `s-peer-*`, `z-peer-*` | identical |
| MR-13 | 390 px width: Decisions (also opened), Configuration, Overview (kind rows), Runtimes, off / not set / blocked / never used | `n-*`, `z-narrow-*` | identical (DOM); two pixel notes below |
| MR-14 | zh-CN: every tab, the five problems, opened Decisions, never used, on empty, refused save | `z-*` | identical |

Illustrative (domain values, not UI copy): every runtime, model, limit name ("5 hours", "weekly"), balance, time, Task, agent and reason.

### Known gaps

- **390 px, router's model menu open:** `n-model-menu-844` differs from the source in 1,671 pixels (an 85 px band: the divider, "Runtimes" and two of the rows are drawn about 1 px apart). The DOM comparison is identical; I measured all 28 elements of the sheet unrounded (position, line height, font, transform): identical; the menu is the byte-identical `ChatModelMenu.vue`; the desktop menu is pixel-clean. The outer app shell around Settings differs (the design's own Settings layout against the source's default layout); an in-page test that gave the design's wrapper the source's `isolation: isolate` did not change it. The cause is not found. It is a fixed half-pixel-high sheet, so I judge it not visible to a person, but it is a known difference.
- `z-narrow-setup`: 21 pixels at the rounded corners of the "和路由器对话" button (at most 55/255); looks identical.
- **Talk to the router:** both sides go to `/chat?id=run-model-router`. The design opens the earlier design's invented router conversation; the pinned source's observation node has no such run, so its view is empty. The chat view is outside this refresh and was not compared. "Open run" links on Decisions were likewise checked for the link, not for the view they open.
- Not compared (keep their pins): the app shell and left Settings navigation around the page, the other Settings sections (Settings → Agent Runtimes still has its earlier text, for example "VNC Viewer" where the source says "Computers tab"), the router's conversation, run Settings rows and the failed-turn card.
- The page's switches do not feed the run Settings rows or the router conversation (see Reconciliation).
- Task keys and titles in Decisions: see Mock data origin.
- No tests or check scripts were added; the comparison harness and driver are disposable and live outside the repository (`~/.cache/ui-baseline/model-routing-314/`).

## Scoped refresh `phone-run-screen-baseline-refresh-836`

**The phone run screen at `/mobile` (header, conversation feed, failed-turn card and its Switch model form, message box, notices) and New run's Runtime and Model rows now reflect `origin/personal@b8485fcf1bd67ed3160addd48419ec5e629d9bc2`, in English and zh-CN.** The selected frontend is `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only; the request's explicit pin, also `origin/personal` when the work was done). Every other surface keeps its earlier pin, apart from the shared components noted under "Reach beyond the phone".

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer for the design ticket `phone-fold-composer-836` (autobyteus-836). Ticket: `tickets/in-progress/phone-run-screen-baseline-refresh-836/product-ticket.md` (the Designer's, untouched).
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, integrates into `personal`, then merges `personal` into `design/phone-fold-composer-836`.

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/phone-run-screen-baseline-refresh-836` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-run-screen-baseline-refresh-836`, dedicated to this ticket.
- Accepted design base: `826771508d75a322acc9aa68b9f9826b71337909` (worktree `HEAD`).
- Source: `autobyteus-web` at `b8485fcf1b`. Previous pins: the phone `f7b4d68711`, the failed-turn card `631ac539d6`.
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile` (required again: the vendored presentation-contracts package changed), then `corepack pnpm dev --port 4836`, then open `http://127.0.0.1:4836/mobile` at 412x915 (pairs itself). The first load after a clean start can render blank while Vite prepares dependencies; reload.
- Reset: reload (state is in memory); remove the localStorage keys below.

### Scenarios (hidden seeds; no control in the UI)

Open a run from the list: **Daily Assistant** ("Summarize the 1.6 release notes…", the long conversation: tool cards, links, file chips, an error), **Research Assistant** ("Send the pilot invitation email (one time)", "Draft the changelog for 1.6": failed turns), **Release Team** (a team member).

| What to see | How |
| --- | --- |
| Send: waiting in the tray → row, Running, an invented reply, Idle | type and send |
| Stop → "Stopping…" → Idle | Stop while Running |
| Message not sent / outcome unknown | `autobyteus.design.send.next` = `not_sent` or `unknown`, then send |
| Stop fails (message at the top) | `autobyteus.design.stop.next` = `not_sent` or `refused`, then Stop |
| Run not reachable; Team live updates not recovered | `autobyteus.design.stream` = `not_reachable`, or `recovery_exhausted` (team member) |
| Earlier history: loading, then older turns and "jump to latest" | scroll to the top of the long conversation |
| Earlier history fails, then Retry | `autobyteus.design.earlierHistory.next` = `error`, then scroll to the top |
| Failed turn: Continue; Switch model and continue | the Research Assistant failed runs |

Each `…next` seed is used once.

### What changed

The source rebuilt much of the run screen since the two pins: earlier history in the one conversation and the pending tray (autobyteus-688), message never lost silently (540), Stopping (533), platform notices and full messages (585, 83), delegation launch cards (778), tool-card statuses and summaries (590, 609, 654), avatars (669, 674), context files (101, 673), iPad layout and keyboard scroll (738, 019 series), Computers in the run menu (739), phone setting rows and the reused model controls in the failed-turn form (83, 820).

`evidence/phone-run-screen-baseline-refresh-836/copied-files-audit.txt` lists every changed file against `b8485fcf1b` by git blob: 85 identical copies; the rest are these.

Hand merges:
- `components/workspace/agent/AgentEventMonitor.vue`: source, plus the design's reconnect notice and its application notice component.
- `components/run-settings/RunSettingsCard.vue`: source, plus the design's `emptyModelLabel` (applications-page-774).
- `components/mobile/MobileRemoteAccessShell.vue`: the source's 16 px composer font class and keyboard scroll restore. `MobilePairedShell.vue`: two split-layout CSS rules removed (the source now hides the back arrow itself).
- `AgentWorkspaceSurface.vue`, `TeamWorkspaceSurface.vue`, `AgentTeamEventMonitor.vue`: the changed props passed through (desktop wiring).
- `services/highlightService.ts`: only the source's added code grammars (bash, yaml, go and others; without them code blocks showed uncoloured).
- `services/eventMonitor/recentEventMonitorWindow.ts`: source, plus one no-op export the unchanged data layer still calls.
- Vendored `autobyteus-agent-presentation-contracts`: only the new `tool-summary-argument-keys` added (source and built files). The rest of the package keeps its pin, which other surfaces depend on.
- Localization: 21 keys added per language; `mobileNodeDesktop.ts` copied (the view the run menu opens is now titled "Computers", as the menu says).

Stand-in: `services/agentStreaming/earlierHistory.ts` (same exports as the source; invented older turns instead of a node read).

### Reconciliation with accepted design changes

- Kept (no source equivalent): the agent-definition reconnect notice on the composer and its error card; applications-page-774 `emptyModelLabel`, application notice and phone applications; the design's split layout and iOS demo shell edits.
- Replaced by the product's own version (source wins): the failed-turn card and Switch model picker from switch-model-settings-820, notice rows and full-message toggle, follow-own-send on the phone (ios-demo-mode-279 DC-007), the old earlier-history browse control.

### Simulation beneath the UI (no backend)

- `prototype/mobile-runs/phoneRunSimulation.ts` (new, phone only, installed by `plugins/99.phone-run-screen.client.ts`): Send, Stop, not-delivered, stream notices.
- `prototype/mobile-runs/earlierHistoryFixture.ts` (new): older turns.
- `prototype/turn-failure/turnFailureSimulation.ts`: a message to an example member with a failed turn now runs and ends (before, it did nothing).
- `plugins/00.prototype-state.client.ts`: the two new stream-state stores run their own actions.

### Mock data origin

All invented (names, messages, files, `/synthetic/…` paths, `example.com`). Nothing was copied from real content. Values, times and picture content are illustrative.

### Inventory and results

Method: the pinned source (an exact `git archive` export, served by `nuxt dev` against the observation mock node, with a disposable harness outside the repository) and the baseline side by side in headless Chrome, 412x915 unless noted, UTC, reduced motion. The two have different invented data, so the driver copies the baseline's run state (conversation, status, pending and notice fields, run settings; for the Switch form the invented readings) into the source's own stores, then compares every visible element of the run screen: tag, classes, position, size, text, font size, colours, disabled state (spinners excluded). Screenshots: `evidence/phone-run-screen-baseline-refresh-836/<case>-base.png` and `-src.png`.

| ID | Surface / state | Cases | Result |
| --- | --- | --- | --- |
| PR-01 | Long conversation: messages, tool cards, links, file chips, code, media, notices (en, zh-CN, 390 width) | `rich-run*` | identical |
| PR-02 | Tool card tap, Thinking, error details, file chip, ⋮ menu | `tool-card-tap`, `thinking-open`, `error-details`, `file-chip`, `run-menu` | identical |
| PR-03 | Earlier history: loading, failed with Retry, jump to latest | `history-*`, `jump-to-latest` | identical |
| PR-04 | Failed turn's card (en, zh-CN) | `failed-turn*` | identical |
| PR-05 | Switch model form, Runtime and Model sheets (en, zh-CN, 390) | `failed-turn-switch*` | identical |
| PR-06 | Message box: typed, Stop, typed while running, Stopping, pending, queued/held | `composer-*`, `pending-*` | identical |
| PR-07 | Not sent, outcome unknown, not reachable (en, zh-CN) | `composer-not-sent*`, `composer-unknown`, `not-reachable` | identical |
| PR-08 | Team member's run, recovery notice, not sent | `team-*` | identical but for the subtitle's "in <team>", which comes from each run list's own data |
| PR-09 | iPad 1180x820: no back arrow | `ipad-run` | identical (run screen) |
| PR-10 | New run's Runtime and Model rows | `new-run-rows` | identical |

Also clicked through on the baseline (`sim-*.png`): Send and reply, Stop, both send failures, both Stop failures, earlier history load, jump and retry, Continue, Switch and continue, team member send. Regression looks: phone run list, New run, Files and Activity are unchanged from the design base (only the new shell class differs); desktop workspace runs, Agents, Agent Teams, Applications, Settings and Chat load without errors; the reconnect notice still shows (`kept-reconnect-notice-desktop.png`).

### Reach beyond the phone

Conversation, composer and failed-turn components are shared, so the desktop run views now show them at `b8485fcf1b` too. They were load-checked, not compared with the source; the rest of the desktop keeps its pins.

### Known gaps

- Voice input: the source never offers it on the phone, so there is nothing to show there.
- Application-owned run notice: the source does not pass it to the phone run screen, so it no longer appears there.
- The run list, the other phone views (including the body of the Computers view) and New run's other parts keep their pins and were not compared.
- Desktop: a message sent in an existing agent run still gets no reply, as at the design base.

## Scoped refresh `run-section-baseline-refresh-775`

**The docked left panel's run section now reflects `origin/personal@2102e534b943feff01527792b3dc798ce1ac588d`, in English and zh-CN.** That is the run section header (view name and the ⋯ View menu: Runs / Workspaces / Projects), the Runs view, the Workspaces view and the Projects view, their folds, row actions, empty, error and loading states, and the strip's run-entry name, which follows the chosen view. The selected frontend is `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only; the request's explicit pin). Every other surface keeps its earlier pin. This closes the known gap "Run section kept at its pin" (inventory L01–L03 of `applications-baseline-refresh-732` below).

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer. Ticket: `tickets/in-progress/run-section-baseline-refresh-775/product-ticket.md` (the Designer's, untouched).
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, and integrates into `personal`.

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/run-section-baseline-refresh-775` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/run-section-baseline-refresh-775`, dedicated to this ticket.
- Accepted design base: `82677150` (worktree `HEAD`).
- Source: `autobyteus-web` at `origin/personal@2102e534b9`. Previous pin of the run section: the baseline's accepted state (`WEB-BASELINE-REFRESH-015` and the phone refreshes; the source has since replaced the "Workspaces | Projects" tabs with the run section).
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile` (for this check the worktree's `node_modules` is a symlink to `../runs-side-panel-775/node_modules`, same lock, untracked; replace it with an install if that worktree goes), then `corepack pnpm dev --port 4775`, then open `http://127.0.0.1:4775/workspace` (1440×900).
  - Views: the ⋯ menu beside the section's name (Runs, Workspaces, Projects). The choice is kept per node in `autobyteus.leftPanel.runSectionMode.embedded-local`, as in the source.
  - Scenarios (localStorage, then reload): `autobyteus.prototype.scenario` = `populated` (default) or `empty` (no runs); `autobyteus.prototype.runSection` = `''` (default), `history_error` (the history read fails), `history_slow` (the first history read takes 2.5 s). For the comparisons `autobyteus.prototype.designOnlyLayers = off`. zh-CN: `autobyteus.localization.preference-mode = zh-CN`.
- Reset: reload (the run world is in memory); remove the localStorage keys above.

### What the source changed and what was done

The source's run section is `RunSectionPanel` (header + one of three views) over the run-history read model, the server-built run trees (`runTree(run)`) and the run status feed (`/ws/run-status`). Copied unchanged from `2102e534b9` (80 files, audit `evidence/run-section-baseline-refresh-775/copied-files-audit.txt`):
- `components/runList/*` (Runs view); `components/workspace/history/*` (the panel, header, definition groups, Projects tree and sections, Org member tree, delegated rows, team trees, status dots, contracts) — every file of the folder now equals the source; `components/workspace/common/StatusDot.vue` (the background-task mark); `components/common/DefinitionAvatar.vue`; `components/common/ToastContainer.vue` (its icons, which the run section's feedback shows; the design's class-icons did not render).
- The run-history read model: `stores/runHistory{Types,ReadModel,StoreSupport,NavigationProjection,TeamRows,TeamExecutionRows,TeamHelpers,RetiredRuns,LoadActions,WorkspaceHistoryActions,MutationActions,NavigationStoreActions,NavigationPatches,SelectionActions}.ts`, `stores/{runSectionModeStore,topLevelRunSources,projectRunsProjection,projectRunsStore,definitionAvatarStore,teamStreamRecoveryStore,applicationRunOwnersStore}.ts`.
- Composables (`useRunListDisclosure`, `useRunListArchiveOlder`, `useProjectsTreeState`, `useHeldRunStates`, `useRunOpening`, `useWorkspaceHistory{TreeState,SelectionActions,SubjectActions,GroupArchive}`, `useRunHistoryAvatarState`, `runHistory/{orgTreeSelection,useRouteSelectedAgentOrg}`, `applications/useApplicationRunOwner`, `projects/useTaskWorkerTasks`), utils (`runListProjection`, `runTreeProjection`, `runTreeSummary`, `runTreeLiveStatusMerge`, `runTree/*`, `workspaceTeamAggregateStatus`, `workspace/runnableWorkspaceKind`, `runGroupArchiveSummary`), services (`runOpen/teamMountedElsewhereError`, `runStatus/heldRuns`, `runConfigEditing/delegatedRunLiveness`, `delegatedRuns/delegatedRunSubjects`), queries (`runTreeQueries`, `projectRunHistoryQueries`, `definitionAvatarQueries`; `AgentRunHistoryPage` appended to `runHistoryQueries.ts`).
- Localization: `workspaceFolders.ts` (en, zh-CN; registered in each `index.ts`), the source's `runList.*` (shell), `workspace.history.*`/`workspace.agentOrg.history.*` (workspace) entries the design lacked, and `projectsTree.emptyHelp` (now the source's wording). Other keys keep their pins.
- `components/AppLeftPanel.vue` mounts `RunSectionPanel` (the design's `onMounted(ensurePrimaryNavigationReady)` of `applications-page-774` stays); `components/layout/LeftSidebarStrip.vue` names its run entry from `runSectionModeStore` (Runs / Workspaces / Projects), only those lines; its accepted application-tile differences stay.
- Removed, as in the source: `WorkspaceAgentRunsTreePanel.vue`, `WorkspaceTransientExecutionRow.vue` (nothing else used them).
- `stores/runHistoryStore.ts` is the source's, plus two members the design's other surfaces call (`reconcileFocusedTeamMemberProjection`, used by the Team stream; `createWorkspace`, the folder add). `stores/runHistoryTeamMemberInspectionActions.ts` keeps the design's version (a superset).

### Reconciliation with accepted design changes

- `application-full-mode-exit-732` design bits in `WorkspaceHistoryWorkspaceSection.vue` and `runHistoryReadModel.ts` (application folder listing from `prototype/applications/applicationAgentRuns.mjs`, no delete on an application run) were replaced by the source: autobyteus-732 shipped, and the source reads the `application` field of each run from the node.
- `utils/runListProjection.ts`: the design's version differed by a phone comment only; the source's keeps `agentRunRowKey`/`agentRunIdOfRowKey`, which the phone uses.
- `workspace-tree-vs-chooser` (approved, not integrated) shipped in the source and is now the baseline; `flat-run-list-648` (in progress, not integrated) had no accepted layer to keep. Nothing accepted was dropped.
- The phone (`/mobile`) keeps its pin. It shares store IDs with the run section, so the shared stores branch on the route: `stores/runListStore.ts` (desktop: the source's store in `prototype/run-section/sourceRunListStore.ts`; phone: its accepted stand-in), `composables/runHistory/useRunHistorySectionLoad.ts` (desktop: the source's in `prototype/run-section/sourceRunHistorySectionLoad.ts`; phone: its accepted one in `phoneRunHistorySectionLoad.ts`), `stores/runTreeStore.ts` (the phone's peer runs from `mobileRunTreeStore` first).

### Simulation beneath the UI (no backend; every value is invented)

- `prototype/run-section/runSectionWorld.mjs` (new) is the one synthetic run world. `operationFixture` (`prototype/source-observation/fixtures.mjs`) passes every run-section read and mutation through it, so the baseline (`utils/apolloClient.ts`) and the source-side observation node (`mock-node.mjs`) answer alike: workspace and Org history in the node's current shape, the server-built run trees (`GetRunTree`, rows by the pin's `run-tree-view.ts` rules), Project run listings, definition pictures, the added Team/Org runs' configurations and views, archive/delete (the run leaves the lists), the agent-group archive (its idle runs leave), and Stop (the run's agents report offline).
- Statuses: `runStatusSnapshot` answers `/ws/run-status` from the same world: in the baseline `stores/runStatusStore.ts` (the source's store, its socket replaced by a local feed that answers the held runs at once and every 1.5 s); on the source side the harness hook.
- Kept as stand-ins (no stream stack ported): `stores/runTreeStore.ts` (the source's store; the contracts' two runtime helpers in `prototype/run-section/runTreeContract.ts`, since the design's vendored contracts predate run trees), `stores/delegatedRunsStore.ts` (no run is owned by a delegator's view), tree-row selection on the design's `agentRunCollaborationStore`, `agentTeamContextsStore` and `agentOrgContextsStore` (a delegated row is selected and highlighted under its run; the center view is the design's), `getDisplayName` on the design's Team view, an empty `pendingMessages` on the design's `AgentRunState` (the source's pending tray, read by run titles).
- `utils/apolloClient.ts` adds back empty `taskExecutions` on Org trees before the design's vendored schema parses them (the node at the pin sends none; nothing shown reads them), and answers the run section's mutations locally. `plugins/00.prototype-state.client.ts` lets the run section's history reads and row actions run the source's own code, and Stop on a world run (`rs-*`) run the stop's own code (other surfaces keep their scripted stop).

### Mock data origin

Every run, summary, name and time is invented for this refresh or is the baseline's existing synthetic fixture (agents Research Assistant and Documentation Writer, the team Product Review Team, the org Product Launch Org, folders `/synthetic/prototype-workspace` and Temp Workspace, the project Prototype Launch). Added runs: agent runs `rs-run-*` (one running, one whose last turn failed, older ones for Show older), the running team run `rs-team-pricing` (one member with a background task) and the running org run `rs-org-beta` (the existing org's tree under its own IDs). The one definition picture is a generated teal badge (SVG data URL). Nothing was copied from the source's content or a real response. No credentials, live services or production writes. Illustrative values: every run summary, name, count and age; UI-controlled copy is exact.

### Inventory and results

Conditions: Chrome (headless) driven by disposable Playwright scripts kept outside the repository (`~/.cache/ui-baseline/run-section-775/tools`), a fresh browser context per side and case, the same scenario and seed on both sides, timezone UTC, reduced motion, animations frozen for the capture, 1440×900 (1440×1800 for the fully unfolded trees). The pinned source is an exact `git archive` export of `2102e534b9` (`autobyteus-web` and its five contract packages), installed outside the repository and served by `nuxt dev --port 4776` against the observation node (`prototype/source-observation/mock-node.mjs`, port 4391, `PROTOTYPE_SCHEMA_PATH=<export>/generated/graphql.ts`) with a disposable hook in the export's harness only: `/ws/run-status` answered from the run world, and the existing world's Team configuration and Org view answers reshaped to the node's current shape (no task lists). Each case is done as a user does it: the ⋯ menu, the chevrons (only disclosure controls, never a row's open), hover, the row's buttons and the confirmation dialogs. Per case the panel region is compared as pixels (difference > 40 of 255) and as the panel's UI text. Evidence: `evidence/run-section-baseline-refresh-775/<ID>.png` (baseline left, source right), `comparison-results.txt`, `copied-files-audit.txt`.

Result: 45 cases, UI text identical in all, 0 pixels differing in all (a few cases show single antialiasing pixels of a tree line, Δ ≤ 40). No page error on either side.

| ID | Surface / state | Evidence | Result |
| --- | --- | --- | --- |
| RN-01 | Workspaces view: folders folded; unfolded (agent groups with counts and +, TEAMS, ORGS, Temp Workspace) | `R01`, `R02` | pass |
| RN-02 | ⋯ View menu open (VIEW, Runs / Workspaces / Projects, check on the current view); opened and moved through with the keyboard | `R03`, `R04` | pass |
| RN-03 | Runs view: agent, team and org runs newest first, delegated runs nested under their run (agent, team and agent rows with Task summaries, a definition picture and initials), Stop on running runs, ages, Show older (9); Show older open | `R05`, `R06` | pass |
| RN-04 | Projects view: the Project, its agent groups and runs with delegated rows, TEAMS with members | `R07` | pass |
| RN-05 | Every fold open in each view: agent runs, team runs with members, org runs with their members and org team, delegated runs and a delegated team's members; status marks idle / running / error (failed last turn) / background task, the team and org rows' own statuses | `R08`–`R10` | pass |
| RN-06 | Row actions on hover: running run (Stop), failed run (archive, delete), org run; a Workspaces run row | `A01`–`A04` | pass |
| RN-07 | Delete: confirmation dialog, then the run leaves the list; Archive: the run leaves; Stop of an agent, a team and an org run (the run reads stopped, its Stop goes) | `A05`–`A10` | pass |
| RN-08 | Archive older: confirmation, then the older runs leave | `A11`, `A12` | pass |
| RN-09 | Workspaces: Stop a running run; delete an org run (confirmation, done); archive an agent group with a running run ("Stop running runs first." toast), archive a group (confirmation, done) | `A13`–`A18` | pass |
| RN-10 | Empty states: Workspaces ("No runs in any folder yet"), Runs ("No runs yet"), Projects ("No Projects yet") | `S01`, `S02`, `S04` | pass |
| RN-11 | History read fails (Workspaces: the read's error lines above "No runs in any folder yet"; Runs: "Couldn’t load your runs." with Retry); loading (Workspaces "Loading…"; Runs loading row, shown while no run is listed) | `S03`, `S05`–`S07` | pass |
| RN-12 | Strip run entry with the panel collapsed: its name follows the view (Workspaces, Your runs, Projects) | `T01`–`T03`, `comparison-results.txt` | pass |
| RN-13 | zh-CN: unfolded Workspaces and Runs, the menu, Runs empty, history error, the strip's name | `Z01`–`Z06` | pass |
| L01–L03 | Docked left panel on the Applications list (the run section, earlier known gap); the application page and full mode show the same panel component | `L01` | pass |

Quick load-and-look of the unchanged rest (no page errors): `/`, `/workspace`, `/agents`, `/agent-teams`, `/agent-orgs`, `/projects`, `/skills`, `/memory`, `/nodes`, `/integrations`, `/settings`, `/applications` and `/mobile` (the phone's run list keeps its own world).

### Known gaps

- None in the scope. Not simulated: the run and stream stack (run trees are answered whole, statuses by a local feed); opening a run from the run section shows the design's center view, which keeps its pin. A delegated row's open selects and highlights the row; the conversation shown for it is the design's.
- `typecheck`, `lint` and tests were not run (design work). The comparison scripts were disposable and kept outside the repository.

## Scoped refresh `phone-setup-baseline-refresh-792`

**Phone Setup (the Nodes page's Phone Setup tab, the Phones panel, in every state, for the desktop's own node, a Docker node on this computer and a node on another computer) and the Nodes page's local-network visibility and Allow prompt now reflect `origin/personal@631ac539d605f14134c66cd90d0b150687379dfc`, in English and zh-CN.** The selected frontend is `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only; the request's explicit pin, also `origin/personal` when the work was done). Every other surface keeps its earlier pin.

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer for the design ticket `windows-sr014-792` (package `autobyteus-792-windows-computer-engine`, autobyteus-792). Ticket: `tickets/in-progress/phone-setup-baseline-refresh-792/product-ticket.md` (the Designer's, untouched).
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, integrates into `personal`, then merges `personal` into `design/windows-sr014-792`.

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/phone-setup-baseline-refresh-792` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-setup-baseline-refresh-792`, dedicated to this ticket.
- Accepted design base: `0af209a2` (worktree `HEAD`).
- Source: `autobyteus-web` at `origin/personal@631ac539d6`. Previous pin of Phone Setup: `b768c50` (refresh 516); of the local-network visibility and Allow prompt: `032c69e8e1` (refresh 736).
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile` (for this check the worktree's `node_modules` is a symlink to `../windows-sr014-792/node_modules`, untracked; replace it with an install if that worktree goes), then `corepack pnpm dev --port 4792`, then open `http://127.0.0.1:4792/nodes` (1440×900) and the **Phone Setup** tab.
  - Starting state (localStorage, then reload): `autobyteus.prototype.scenario = nodes_user`; `autobyteus.prototype.context = electron_internal` (the desktop's own node, "Home Mac") or `electron_external` (a window on Docker 8001 on this computer; with a `remote_*` phone state, a window on "Office Mac" on another computer); `autobyteus.prototype.phonePairing` = one of the phone states below.
  - Phone states: `tailscale` (served), `tailscale_no_https` (not served), `tailscale_serve_unreadable` (new: Serve cannot be read → the Advanced port caution), `wifi_ask`, `wifi_allowed`, `wifi_new_network`, `wifi_refused` (new: the node refuses this Wi-Fi/LAN until allowed → "Allow and show QR code" before the way is ready; the allow makes the code), `wifi_refused_unconfirmed` (new: it keeps refusing after the allow → "notConfirmed", the allow taken back), `vpn`, `company_address`, `nothing`, `expired`, `no_phones`, `access_off`, `docker_unpublished`; remote: `remote_lan`, `remote_tailscale`, `remote_vpn`, `remote_unreachable`, `remote_nothing`, `remote_wifi_refused`, `remote_wifi_refused_unconfirmed` (new, both).
  - Nodes page: **Manage Nodes** → This node → **Visible on my local network** (seed `autobyteus.prototype.localDiscovery` = `''` asks first, `allowed`, `allowed,visible`); **Pair with someone else's node** with a LAN address such as `192.168.5.40:29695` shows the Allow prompt.
- Reset: reload (state is in memory); remove the localStorage keys above.

### What the source changed and what was done

The source has the phone-setup follow-ups (`e869d08331`, autobyteus-792 D-3…D-6, REQ-011). Copied unchanged from `631ac539d6` (audit `evidence/phone-setup-baseline-refresh-792/copied-files-audit.txt`):
- `components/settings/phone/PhoneWayTab.vue`: the D-6 offer (a Same Wi-Fi/LAN tab whose node refused this network shows the Wi-Fi question and "Allow and show QR code" before the way is ready, with the status line `status.local_network.notAllowedYet`) and the Advanced port caution (`advanced.checkPortFree`).
- `stores/phoneAccessStore.ts`: address checks through the node-identity probe (a "network refused" answer recorded), allow-then-confirm (three re-checks one second apart, then the code, or the allow taken back with `wifi.notConfirmed`), the Tailscale Serve read and port choice, the phone-facing node name.
- `utils/phoneAccess/{phoneConnectionWays, tailscaleServeCommand}.ts`, new `utils/phoneAccess/phoneNodeName.ts`.
- `stores/privateNetworkNodesStore.ts`: a found node's `provider` field, and private-network found nodes without a machine left out (autobyteus-736). Neither shows on these surfaces: the design's `GetFoundNodes` query document (`graphql/queries/privateNetworkNodesQueries.ts`, shared with the Manage Nodes surfaces outside this scope) keeps its pin without `provider`, and the simulated network never reports a found node without a machine.
- `localization/messages/{en,zh-CN}/settings.ts`: the three new phone strings, at the source's positions; every `settings.components.settings.phone.*` line now equals the source's. Other keys keep their pins.
- Already equal, unchanged: `PhonesPanel.vue`, `PhoneCodeBlock.vue`, `ConnectedPhones.vue`, `types/remoteAccess.ts`, `utils/nodeIdentityProbe.ts`, `LocalNetworkVisibility.vue`, `LocalAllowPrompt.vue`, `LocalNetworkFoundCard.vue`.

### Reconciliation with accepted design changes

- No accepted design change covers these files; nothing was preserved or replaced. `components/settings/NodeManager.vue` differs from the source only in a comment and stays.

### Simulation beneath the UI (no backend; every value is invented)

- `prototype/nodes/network-world.mjs` (the existing phone world, extended): five new phone states (above). In the refusal states a node answers requests that reach it at its Wi-Fi/LAN address with 403 `NODE_NETWORK_REFUSED` while that network is not allowed (the keeper: Office Mac for itself, the desktop's own node for this computer's nodes); `*_unconfirmed` keeps refusing after the allow. Office Mac's refusal states: reached at its Tailscale address `100.88.20.20`, LAN `192.168.7.20` (`net-office-lan`). New `tailscaleServeOf`: this computer's Serve configuration (`{ status: 'read', servedPorts: [{ port: 443, localPort: 29695 }] }` once served, nothing served otherwise, `unreadable` in `tailscale_serve_unreadable`), answered at `GET /rest/remote-access/network/tailscale-serve` of the desktop's own node, both from its own window (`prototype/source-observation/rest-fixtures.mjs`) and from another node's window (the world's window request).
- `prototype/shared/install-host-scenario.js`: the two new remote states open on Office Mac at `http://100.88.20.20:29695`.
- Ports are the source's own choice on these facts: 443 for the desktop's own node, 8443 for Docker 8001, 443 for a remote node (which never shows the caution, by the source's rule).

### Mock data origin

Every name, address and network ID is the existing invented phone world (RFC 1918 / CGNAT ranges, `.example` and `.ts.net` names: Home Mac, Docker 8001, Office Mac, `net-home-5g`, `net-office-lan`, `192.168.7.20`, `100.88.20.20`); nothing was copied from the source's content or any real response. The refusal message text is invented and never shown (the UI shows its own copy). Values are illustrative: node and computer names, addresses, phones, the pairing code and QR content.

### Inventory and results

Conditions: Chrome (headless) driven by a disposable Playwright script kept outside the repository (`~/.cache/ui-baseline/phone-setup-792/tools`), a fresh browser context per side and case, the same scenario, window and phone state on both sides, timezone UTC, reduced motion, 1440×1400 (desktop). The pinned source is an exact `git archive` export of `631ac539d6` (`autobyteus-web` and its five contract packages; the export of refresh 820, same pin, re-verified file by file for the scope), served by `nuxt dev --port 4793` against the observation node (`prototype/source-observation/mock-node.mjs`, port 4391) with a disposable harness plugin in the export only: the same simulated desktop shell, a fetch that sends other addresses to the observation node's simulated network (`/__network/request`), and an axios adapter over that fetch. Each case opens `/nodes`, then the Phone Setup tab, as a user does. Per captured step, the Phones panel (or the Nodes page region) is compared as UI text with digits masked, the element signature (tag, classes, size, disabled / checked / selected of every visible element) and pixels. Evidence: `evidence/phone-setup-baseline-refresh-792/` (each image: baseline left, source right; `comparison-results.txt`, `pixel-differences.txt`, `copied-files-audit.txt`).

Result: 88 captured steps in 36 cases; text and element signature identical in all; pixels identical except inside the QR (the code carries its own expiry time) and the Valid-for timer second. One scripted step found nothing to press, on both sides alike (logged as STEP ERROR in `comparison-results.txt`): Office Mac's Tailscale tab has no Advanced fold.

| ID | Surface / state | Evidence | Result |
| --- | --- | --- | --- |
| PS-01 | Own node, Tailscale served: Recommended, Advanced ("Ready"), Show QR code, the code, About this code, Close, History fold, Revoke all confirmation | `E01-*` | pass |
| PS-02 | Own node, not served: Advanced with the command (443), Copy → Copied, no caution | `E02-*` | pass |
| PS-03 | Own node, Serve unreadable: Advanced with the command and the port caution | `E03-*` | pass |
| PS-04 | Wi-Fi question (ready, not allowed), Allow and show QR code → code and the allowed switch, Close, switch off | `E04-*` | pass |
| PS-05 | Wi-Fi allowed (switch on); a new network asks again | `E05-*`, `E06-*` | pass |
| PS-06 | D-6 refusal offer: "This node doesn't accept devices on this Wi-Fi or LAN yet.", the question and "Allow and show QR code" before the way is ready; allow → the code with the allowed switch | `E07-*` | pass |
| PS-07 | D-6 not confirmed: allow → "The node still didn't answer at its Wi-Fi or LAN address, so the network was not kept…", the offer stays; a second try gives the same | `E08-*` | pass |
| PS-08 | VPN code; Company address tab; no network (blocked notice, Company address field, a typed address that does not reach the node) | `E09-*`–`E11-*` | pass |
| PS-09 | Code expired → New code | `E12-*` | pass |
| PS-10 | No phones (empty Connected phones); phone access off → Turn on and show QR code | `E13-*`, `E14-*` | pass |
| PS-11 | Docker 8001 (local_container): Tailscale ready, Advanced command with 8443, no caution; Serve unreadable → caution | `D01-*`, `D02-*` | pass |
| PS-12 | Docker 8001: Wi-Fi question and allow; D-6 refusal offer and allow → code; not confirmed; Wi-Fi allowed; port not published (blocked notice) | `D03-*`–`D07-*` | pass |
| PS-13 | Office Mac (remote): LAN with its code; Tailscale (no Advanced, as the source: a remote node keeps 443 and offers no command); VPN; unreachable; nothing | `R01-*`–`R05-*` | pass |
| PS-14 | Office Mac: D-6 refusal offer and allow → code; not confirmed | `R06-*`, `R07-*` | pass |
| PS-15 | zh-CN: refusal offer, not confirmed, Docker's port caution | `Z01-*`–`Z03-*` | pass |
| NL-01 | Nodes page, Visible on my local network: off → the Allow question → Allow and make visible → on with "Visible as" → off | `N01-*` | pass |
| NL-02 | Visible on my local network with the network already allowed; already visible | `N02-*`, `N03-*` | pass |
| NL-03 | Pair with someone else's node at a LAN address: the Allow prompt ("Accept connections from this network?", Allow and pair, Cancel) → Allow and pair → the address answer | `N04-*` | pass |
| NL-04 | Manage Nodes with a node found on the local network (the found card, the store's changed found list) | `N05-*` | pass |

### Known gaps

- None in the scope. Not simulated: Tailscale, Serve, real network admission and real phone connections; these are scripted facts and answers. `typecheck`, `lint` and tests were not run (design work).

## Scoped refresh `run-settings-baseline-refresh-820`

**A run's Settings (the desktop's Agent Configuration panel and the phone's Settings screen, for a standalone agent, a root Team's member and a delegated copy, running and stopped), the failed-turn card with its Switch model form in every state, and the model menu and thinking control as these surfaces use them now reflect `origin/personal@631ac539d605f14134c66cd90d0b150687379dfc`, in English and zh-CN.**

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer for the design ticket `switch-model-settings-820` (package `autobyteus-820-settings-after-switch`). Ticket: `tickets/in-progress/run-settings-baseline-refresh-820/product-ticket.md`.
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, integrates into `personal`, then merges `personal` into `design/switch-model-settings-820`.
- Handed off before the last evidence was recaptured, at the user's request, so the design ticket is not blocked. Follow-ups, done after the handoff with no finding: the failed-turn card images recaptured (TF-*, `evidence/run-settings-baseline-refresh-820/baseline-only/`), the picker's model menu opened, and the load-and-look pass of the unchanged surfaces listed below.

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/run-settings-baseline-refresh-820` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/run-settings-baseline-refresh-820`, dedicated to this ticket.
- Accepted design base: `cf2251e8406a4f02c963aacdd818d0b516d95889` (worktree `HEAD`).
- Source: `autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@631ac539d6` (read only). Previous pins of these surfaces: the desktop Settings and the thinking rules `1cd1a3a`, the phone `f7b4d68711`; the failed-turn card was the accepted design `turn-failure-error-and-continue`.
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm dev --port 4820`, then open `http://127.0.0.1:4820/workspace` (1440×900) and `http://127.0.0.1:4820/mobile` (412×915).
  - Desktop: left tree **prototype-workspace → Research Assistant → "Compare current navigation states"**, then **Edit Config**. Its delegated copies are in the tree under it: **documentation writer** (an agent copy) and **product review team** (a Team copy with **researcher** and **writer**). A stopped root Team: **Product Review Team** in the same tree.
  - Running copies: `localStorage['autobyteus.prototype.runningCopies'] = 'worker-writer-001,worker-team-review-researcher-001'`, reload (any run's copies; a copy's Stop removes it). Running root run: `localStorage['autobyteus.prototype.scenario'] = 'live_runs'`, reload.
  - Failed-turn runs (left tree, Research Assistant): "Send the pilot invitation email (one time)" (usage limit), "Draft the changelog for 1.6" (another error), "Reconcile the invoice export" (no other model can run), "Rename the export helpers" (failed again). The node's refusals: `localStorage['autobyteus.design.turnFailure.next']` = `already_continued` | `not_continuable` | `continue_failed` | `already_switched` | `switch_refused` | `switched_not_continued`, used once by the next Continue or Switch and continue.
  - Phone: the same failed-turn runs and **Release Team → release_manager** on the run list; any run's **⋮ → Settings**.
- Reset: reload (state is in memory); remove the localStorage keys above.

### What the source changed and what was done

Copied unchanged from `631ac539d6` (43 files, each byte-identical; audit `evidence/run-settings-baseline-refresh-820/copied-files-audit.txt`):
- Settings: `components/run-settings/{RunSubjectCard (new), RunSubjectHeader, RunMembersSection, useRunSettingsPresentation, useRunMemberFacts (new)}`, `utils/runSettings/{runMemberTree, settingsSubject (new)}`, `utils/runStatusDisplay.ts` (new), `services/runConfigEditing/*` (the drafts, the mutation client, `existingRunModelOptionsState.ts` new), `stores/{existingRunConfigEditActions, existingRunModelOptionsActions (new), llmProviderCatalogPublication}.ts`, `composables/useLockedModelOptionsRefresh.ts` (new), `localization/messages/{en,zh-CN}/runSettings.ts`.
- Failed-turn card: `components/conversation/{TurnFailureSwitchPicker, TurnFailureButton (new), segments/TurnFailureSegment}.vue`, `services/runContinuation/{continueTurnTypes, nodeReadingCatalog}.ts` (new), `localization/messages/{en,zh-CN}/turnFailure.ts`.
- Model menu and thinking control: `components/chat/{ChatModelMenu, ChatModelList, ChatThinkingControl, chatThinkingMenu}`, `composables/chat/useChatModelCatalog.ts`, `utils/{llmConfigSchema, llmThinkingConfigAdapter}.ts` (autobyteus-9: an effort-only SDK schema reads as thinking on), `components/workspace/config/ModelConfigSection.vue` and `composables/useModelConfigEditing.ts` (new; autobyteus-789, shared with the phone).
- Phone Settings rows (autobyteus-789): `components/mobile/{MobileSettingRowShell (new), MobileBottomSheet, MobileScreenBar}.vue`, `components/mobile/newRun/{MobileChoiceSheet, MobileTextSheet, MobileModelSettingRows, MobileRuntimeModelRows}.vue`.

Merged (the source's change, adapted where the design's simulation or an accepted layer needs it):
- `components/mobile/views/MobileRunSettings.vue`: the source's file with its three stand-in imports kept (as since phone-baseline-refresh-279); the new status line (`displayedRunStatus`) taken.
- `components/run-settings/ExistingRunSettings.vue`, `RunSettingsCard.vue`, `RunMemberRow.vue`, `components/workspace/config/ExistingRunConfigEditor.vue`: the source's versions plus the accepted `agent-definition-reconnect-ui` notes and `applications-page-774`'s `emptyModelLabel`. `isAgentLive` reads a copy's own status, as the source does (F-62).
- `stores/existingRunConfigStore.ts`, `stores/existingRunConfigResultActions.ts`, `stores/delegatedLaunchDraftStore.ts`, `utils/runSettings/delegatedLaunchRows.ts`, `types/agent/ExistingRunModelConfigDraft.ts`: the source's rules; the copies come from the run's stored view (the design's simulation) instead of the server's run tree, and a copy's Save and Stop go through the design's simulation.
- `stores/llmProviderConfig.ts`, `stores/llmProviderConfigSupport.ts`: the source's catalog reads (`refreshCatalog`, `refreshModelList`, `readRuntimeCatalog`, `refreshing`/`refreshError`); the provider settings page's own actions (`refreshLocalCatalog`, the Gemini setup) keep their pin.
- `components/conversation/AIMessage.vue`, `types/segments.ts`: the accepted turn-failure notice row kept (see Known gaps); the rest at its pin.
- `services/runContinuation/{nodeRuntimeReading, fallbackSuggestionReading}.ts`: stand-ins with the source's exports; they answer the open example run's invented reading and suggestion (`prototype/turn-failure/turnFailureFixture.ts`) instead of querying the node.
- `composables/mobile/useMobileRunOpening.ts` (the phone's stand-in opener): opening a Team unfolds it (see Simulation).
- `utils/apolloClient.ts`: the copies' running seed applied to `GetAgentRunCollaboration`; reset of the saved runtimes.
- `graphql/mutations/{runHistoryMutations, agentTeamRunMutations}.ts`: the source's operations added; the ones the design's other surfaces still use are kept.
- `components/applications/setup/ApplicationTeamLaunchProfileEditor.vue`: one attribute (`narrow-full-width`) so the app's Configure keeps its phone layout now that `RunMembersSection` is the source's.

Removed: `prototype/turn-failure/nodeReadingCatalog.ts` (replaced by the source's `services/runContinuation/nodeReadingCatalog.ts`).

### Reconciliation with accepted design changes

- Source wins where it shipped: the failed-turn card, Continue and Switch model (accepted design `turn-failure-error-and-continue`, shipped as autobyteus-83: the source's card, picker and buttons replace the design's); a focused agent's Settings (autobyteus-366); a delegated copy's own launches and Settings (autobyteus-461); the saved run's model options and the locked menu (autobyteus-9); the phone's setting rows (design `lead-radar-chat-phone-789`, shipped as autobyteus-789).
- Kept (no source equivalent): `agent-definition-reconnect-ui` notes in Settings; `applications-page-774`'s empty model label; the provider settings page at its pin; the phone run list and run screen at their pins (see Known gaps).

### Simulation beneath the UI (no backend; every value is invented)

- Copies: `prototype/delegated-copy-tasks/delegatedCopyTasksFixture.ts`: `withRunningCopies` marks the seeded copies running in any stored Agent run's view, `stopRunningCopies` clears them; `plugins/00.prototype-state.client.ts` sets a stopped copy offline 400 ms after Stop (the source shows Running until the node reports it offline). Saved copy choices keep their runtime (`prototype/source-observation/fixtures.mjs`, `delegatedRuntimeKinds`).
- Model catalog: the source's catalog reads run on the fixture catalog; a refresh shows "Refreshing models…" for 450 ms.
- Failed turn: `prototype/turn-failure/turnFailureSimulation.ts`: `not_continuable` closes the turn (the buttons go); `switched_not_continued` keeps Continue and writes the runtime-switch marker at the next Continue, as the node writes it at the run's next start; `turnFailureFixture.ts` writes the marker with model ids ("Agent runtime changed from Codex App Server (gpt-5.6-sol) to Claude Agent SDK (claude-sonnet-4.5).").
- Phone: `prototype/mobile-runs/mobileRunSettingsStore.ts`: an agent run whose status is Error is a stopped run whose latest turn failed (not held: editable, no stop icon), as the source reads `isActive` from the node; `composables/mobile/useMobileRunOpening.ts`: opening a Team unfolds it, as the source's shared open does, so the opened member reads "· in <Team>".

### Mock data origin

Every value is the design's existing invented world (`prototype/source-observation/fixtures.mjs`, `mobile-world.mjs`, `turnFailureFixture.ts`, `delegatedCopyTasksFixture.ts`); nothing was copied from the source's content or any real run. Run names, agent names, models (`mock/gpt-prototype`, `mock/reasoning-prototype`, `gpt-5.6-sol`, `claude-sonnet-4.5`), messages and times are illustrative. Checked: the changed fixture lines add only states (running, saved runtime, pending marker), no new text.

### Inventory and results

Conditions: Chrome (headless) driven by disposable Playwright scripts under `/tmp/r820` (nothing added to the repository), timezone UTC, reduced motion, 1440×900 (desktop) and 412×915 (phone). The pinned source is an exact `git archive` export of `631ac539d6` (`autobyteus-web` and its five contract packages), served by `nuxt dev --port 4821` against the observation node (`prototype/source-observation/mock-node.mjs`, port 4391) with a disposable hook giving the source the same synthetic world: the run tree (`GetRunTree`, `RUN_TREE_SNAPSHOT`), the run-status socket, a copy's saved settings and model options, the stopped-run Save mutations, and copy Stop. Desktop comparisons: the Settings panel region (pixels) and its text; phone: the Settings screen (pixels, and every visible element's tag, classes, size, disabled and checked state). Evidence: `evidence/run-settings-baseline-refresh-820/` (each pair: baseline left, source right).

| ID | Surface / state | Result |
| --- | --- | --- |
| RS-01 | Desktop, root agent (stopped): subject header, copies hint, Model / Thinking / Tool approval rows | pass: text identical |
| RS-02 | Desktop, agent copy stopped (documentation writer) | pass: identical |
| RS-03 | Desktop, Team copy: coordinator subject (researcher), "This agent \| Team settings" | pass: pixel-identical |
| RS-04 | Desktop, Team copy group (Team settings) | pass: text identical |
| RS-05 | Desktop, Team copy member writer | pass: pixel-identical |
| RS-06 | Desktop model menu open; AutoByteus submenu with Refresh models; Codex list | pass: panel pixel-identical |
| RS-07 | Desktop copy runtime changed: hint and "Unsaved changes: writer · they apply when this run resumes" | pass: pixel-identical |
| RS-08 | Desktop Save: "Saving", "Saved. Changes apply when this run resumes." and the new model (before, 400 ms after and 2.5 s after the click) | pass: pixel-identical |
| RS-09 | Desktop running copy, running Team copy (coordinator, member, group): lock line "Stop this copy to change its model; its next message resumes it on the new model." | pass: pixel-identical |
| RS-10 | Desktop running root run (live_runs), live copy, Team copy member Error | pass: pixel-identical |
| RS-11 | Desktop stopped root Team (Product Review Team): member and group | pass: pixel-identical |
| RS-12 | Desktop model with thinking (mock/reasoning-prototype): Thinking Off, Save bar; thinking menu Off / Low / Medium / High | pass: pixel-identical |
| RS-13 | Desktop copy Stop: Running, then Stopped | pass: pixel-identical |
| RS-14 | zh-CN desktop: root, running copy, member, runtime changed, group | pass: pixel-identical |
| RS-15 | Phone Settings, stopped standalone: subject, Runtime / Model rows, Save | pass: structure identical (run name illustrative) |
| RS-16 | Phone Settings, running copy: stop icon, locked rows; Stop → Stopped, rows editable | pass: structure identical; the status dot differs only by data (baseline idle with background tasks, steady; source working, pulsing) |
| RS-17 | Phone Settings, root Team member (stopped): "Stopped · in <Team>" | pass: structure identical (after the Team unfold fix) |
| RS-18 | Phone model sheet, model with thinking (Thinking switch, Effort row), switch on, Effort sheet (low / medium / high), Save returns to the run | pass: structure identical; pixels differ only at the run name |
| RS-19 | zh-CN phone Settings: running copy and after Stop | pass: structure identical |
| RS-20 | Phone Settings, stopped run whose latest turn failed: "Error", editable rows, no stop icon | baseline only (the source harness cannot set `lastTurnFailed` on the phone); the same rule as the source's `displayedRunStatus` and `isActive` |
| TF-01 | Failed-turn card (usage limit): title, Resets at, guidance, Continue / Switch model, "Show the runtime's message" | baseline only: components byte-identical; text and states as the source's catalogs (`baseline-only/f1…f6`) |
| TF-02 | Switch model: "Looking for models that can run now…", the form (Model, Suggested, explanation, Cancel / Switch and continue), the model menu (Suggested, Runtimes), "Switching…", the marker row, "Continued after an error" | baseline only, as TF-01 |
| TF-03 | Another error: "An Error Occurred", Continue → "Continuing…" | baseline only, as TF-01 |
| TF-04 | No other model: "No other model can run now; continue after the reset." | baseline only, as TF-01 |
| TF-05 | Failed again: two cards, only the latest with buttons | baseline only, as TF-01 |
| TF-06 | The node's refusals: already continued, not continuable (buttons go), continue failed ("Couldn't continue. Nothing changed; try again."), already switched, switch refused ("Couldn't switch: the runtime refused this model. Nothing changed."), switched not continued (Continue stays; the next Continue writes the marker) | baseline only, as TF-01 |
| TF-07 | Phone failed-turn card and the Team member's card | baseline only, as TF-01 |

Unchanged surfaces given a load-and-look pass (shared files changed under them; `baseline-only/look-*.png`), all load and behave as before: New chat's model menu and thinking control, Settings → provider settings, an application's Configure (desktop and phone), the Project Task Manager run with running copies.

### Known gaps

- The source harness could not open a running root Team on the desktop (the run stays "No agent or team run selected"); a running root Team's member is substantiated by identical code (`RunSubjectCard`, `RunSettingsCard`, the same `subjectActive` rule) together with RS-09/RS-10.
- The failed-turn card (TF-*) and RS-20 are shown by the baseline only: the source harness has no failed turn. Their components are the source's, byte-identical.
- The phone run list and run screen stay at their pins: the source now lists a run's delegated copies as rows under it on the phone; the baseline's phone world keeps its own rows. Only the Team unfold on open was taken, because it shows in Settings.
- The desktop's left run tree stays at its pin (it is coupled to the whole run stream).
- `AIMessage.vue` keeps the accepted notice row for a message that is only a platform notice.
- Settings' Error subject reads the open run's context only (`subjectFailed`), as the source does.
- Shared files also change New chat's model menu and thinking control (the source's), not part of this scope's acceptance.

## Scoped refresh `computers-baseline-refresh-808`

**The workspace's right-panel Computers tab (its tab-strip entry and the panel in every state) and Settings → Extensions' Computer Engine card (autobyteus-770, every state, with the shared card changes) now reflect `origin/personal@a8d348cd22fc932225b11786ef79da0436d18fee`, in English and zh-CN.** The selected frontend is `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only; the request's explicit pin, which is also the checkout's `HEAD` and `origin/personal`). The Computer Engine's own copy and page come from the separate repository `/Users/normy/autobyteus_org/autobyteus-extensions` at `ac4ed3ddee3f` (`origin/main`). Every other surface keeps its earlier pin.

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer, for the design ticket `shared-folders-808` (package autobyteus-808-share-any-folder). Extended during the work by the same requester to the Computer Engine card. Ticket: `tickets/in-progress/computers-baseline-refresh-808/product-ticket.md` (the Designer's, untouched).
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, integrates into `personal`, then merges `personal` into `design/shared-folders-808`.

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/computers-baseline-refresh-808` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/computers-baseline-refresh-808`, dedicated to this ticket.
- Accepted design base: `55340628976cf710a191a78fef531cab5841ef0e` (worktree `HEAD`).
- Previous pin of these surfaces: the older right-panel tab "VNC Viewer" (`VncViewer.vue` / `VncHostTile.vue`, hosts from the server settings), and the 736 Extensions world without a Computer Engine.
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm dev --port 4809`, then open `http://127.0.0.1:4809/workspace` (1440×900): open a run in the left tree (prototype-workspace → Project Task Manager → "Dispatch the approved desktop app Tasks"), then **Computers**. The engine: `http://127.0.0.1:4809/settings?section=extensions` in a desktop window (`autobyteus.prototype.context` = `electron_internal`). `package.json`, `pnpm-lock.yaml` and `nuxt.config.ts` are unchanged. Starting states: `ui-reference-runbook.md`, section "computers-baseline-refresh-808", and `prototype-scenarios.md`.

### What the source changed and what was done

Copied unchanged from `a8d348cd22` (every one byte-identical; audit `evidence/computers-baseline-refresh-808/copied-files-audit.txt`):
- Computers tab: `components/workspace/tools/{ComputersPanel,DesktopTile}.vue` (new); `composables/{useRunComputers,useComputerFocus,useDesktopConnection}.ts` (new), `useNodeDesktopAvailability.ts`, `useVncSession.ts`; `utils/{desktopStreamClient,computerToolResult}.ts` (new), `utils/nodeCredentialRefusal.ts`, `utils/nodeEndpoints.ts`, `types/node.ts` (the computer stream's endpoint), `types/novnc.d.ts`; the tab itself: `components/layout/{RightSideTabs,RightSidebarStrip}.vue`, `components/workspace/remote/RemoteRunPanelNote.vue`, `utils/layout/workspaceSurfaceOrder.ts`.
- The phone's VNC Viewer, which shares the session code: `components/mobile/views/MobileNodeDesktop.vue` and `composables/mobile/useDesktopFullScreenDisplay.ts`. Their source change is a rename only (the `DesktopTile.*` keys carry the same text as the old `NodeDesktopTile.*` keys, checked line by line); the phone looks and behaves as before.
- Computer Engine card: `components/settings/ExtensionsManager.vue`, `components/settings/extensions/ExtensionCard.vue`, `graphql/queries/extensionsQueries.ts` (adds `networkKind`), `types/extensions.ts`, `localization/messages/{en,zh-CN}/extensions.ts`. The engine's page: `prototype/extensions/pages/computer-engine/index.html`, a byte copy of `computer-engine/ui/index.html` at `autobyteus-extensions@ac4ed3d`.
- Removed (the source has none of them): `components/workspace/tools/{VncViewer,VncHostTile}.vue`, `utils/vncHosts.ts`, `composables/useNodeDesktopConnection.ts`, `utils/nodeDesktopClient.ts`.

Merged, keeping out-of-scope parts at their pin:
- `composables/useRightSideTabs.ts`: only the tab's label line (`computers: shell.rightTabs.computers`). The source's other changes there (a standalone run's "Messages" tab, autobyteus-565; a tab picked before a run arrives, autobyteus-685) are outside the scope.
- Catalogs: `workspace.ts` (en, zh-CN) swaps the `NodeDesktopTile.*` / `VncViewer.*` keys for the source's `DesktopTile.*`, `ComputersPanel.*` and `ToolCallIndicator.open_computer` lines; `workspace.generated.ts` drops the old VNC Viewer keys; `shell.ts` replaces `shell.rightTabs.vncViewer` with `shell.rightTabs.computers` ("Computers", "电脑"). Every added line is verbatim in the source; other keys keep their pin.

What changed for the user (the source wins):
- The right panel's last tab is **Computers** (was "VNC Viewer"). The panel lists the viewed run's computers, then the node desktop: a ready computer as a tile ("Computer cmp_…", Connecting…, Connected · View only / Control, Disconnect, Maximize and Esc, View only ↔ Control; Connect / Reconnect / Retry after a stream ends; "This computer was removed"); a starting computer as a row ("Starting…"); the node desktop tile ("Node desktop"); "Checking this run's computers…"; "This run has no computers."; "Cannot get this run's computers." and "Cannot reach the node." each with Retry. A starting computer shows as a tile when the tab asks again (the tab reopens, the viewed run changes, a create_computer call settles). A run on another node shows the panel note as before.
- Settings → Extensions lists the **Computer Engine** under the other extensions: Not installed with what Install downloads and the disk it may use (its own description); Installing ("Downloading Computer Engine 1.0.0", "Downloading Lima 2.3.1 (1 of 4)" … with percent, "Creating the virtual machine", "Installing Docker in the virtual machine"), then "Installed and on. Stopped: starts when an agent creates a computer"; On with "Stopped: …" or "Running"; Off (still "Stopped: …", as the node reports it); Failed with Install again; "1.1.0 available" with Update to 1.1.0; not available on this computer (no build for macOS (Intel)); not available on a node in Docker ("This node runs in Docker; Computer Engine works for AutoByteus running directly on a computer."); Show settings (its page: How it works, What it brought to this computer); View log; Remove.
- Shared card change: the Docker sentence now names the extension, so **Your VPN** on a Docker node also reads "This node runs in Docker; Your VPN works for AutoByteus running directly on a computer." (was the VPN-specific sentence). Checked; no other card renders differently.

### Reconciliation with accepted design changes

- No accepted design change touched the Computers tab or the Computer Engine. The design-era Your VPN (`own-vpn-736`, approved) keeps its pin except the shared Docker sentence above; the world now answers `networkKind` (`routed` for Your VPN), which nothing at this pin displays differently.
- The world's contract support follows the source's node (contracts 1–3; the engine is 3). The two "needs a newer AutoByteus" Voice Input starting states moved from contract 2 to 4, so they still show the same state (rechecked: "Voice Input 2.0.0 needs a newer AutoByteus"; "2.0.0 needs a newer AutoByteus" badge).

### Simulation beneath the UI (no backend; every value is invented)

- `prototype/computers/computersWorld.mjs` (new) is the bound node beneath the Computers tab: `GET /rest/node-desktop`, `GET /rest/computers?runId=`, and how each screen's stream starts (the picture, or a close: 4404 `COMPUTER_DESKTOP_UNAVAILABLE` for a removed computer, 4429 too many viewers). Both sides answer from it: the baseline through the `window.fetch` wrapper and the local WebSocket in `plugins/00.prototype-state.client.ts`, the source through the disposable harness. Without a starting state the desktop window's node has no node desktop and the run no computers.
- Screens: `prototype/source-observation/fake-rfb.mjs` gains a second invented picture (`picture: 'computer'`: a light desktop with one window of blocks); the node desktop keeps its picture. noVNC draws it as on a real stream; nothing is streamed, no input reaches anything, no Docker or VM.
- The Computer Engine is one more extension of `prototype/nodes/private-network-world.mjs`: catalog entry, records by starting state, status words, scripted install and update steps (about 13 s), the availability order of the source's node (newer AutoByteus, then container, then platform), seeded log lines. Starting key `autobyteus.prototype.computerEngine` (baseline `localStorage`; observation node `computerEngine` in the POST body of `/__prototype/scenario`), plumbed through `utils/apolloClient.ts`, `prototype/source-observation/fixtures.mjs` and `mock-node.mjs`.

### Mock data origin

- Invented for this baseline: the computer IDs (`cmp_7f3a91c2d4`, `cmp_b52e08aa61`, `cmp_3d9c07e5f2`), the computer's picture, the engine's log lines, download URLs (`downloads.example.com`), the failure's wording after "Could not download Ubuntu 26.04:", timings, the 1.1.0 update. Nothing was taken from a real node, VM or stream.
- UI copy kept exact (not data): the engine's name, description and zh-CN translation, platforms, status words, install-step texts and its page, from its own package; the node's "Downloading <name> <version>".
- No credentials, live services, downloads or production writes. Illustrative values: everything in the first bullet, and the run the tab shows.

### Inventory and results

Comparison conditions:
- Source: the pin's `git archive` (web app, root workspace files, the five contract packages; the two SDK dists built with tsc), `nuxt dev --port 4810` with `BACKEND_NODE_BASE_URL` at the observation node (`mock-node.mjs`, port 4391, the source's `generated/graphql.ts`), and a disposable harness plugin: the same computers world and fake VNC server (byte copies), the same desktop shell mock, other addresses through the observation node's simulated network, axios over that fetch. The source's left panel shows the observation node's schema error (an older known gap), so its viewed run was seeded in its stores the way the source's own e2e fixture does; the baseline's run was opened from the left tree. Only the right panel is compared.
- Baseline: `:4809`.
- Browser: Playwright-core driving system Chrome, headless, a fresh context per side, UTC, reduced motion, the same starting keys on both sides. 1440×900 for the Computers tab, 1440×1100 for Extensions (and 700 wide for E13).
- Compared after each step: the panel's (or the Extensions list's, including the engine page's frame) UI text, and a pixel difference of the right panel below the tab strip (or of the Extensions area and the engine card).
- Evidence: `evidence/computers-baseline-refresh-808/<ID>-<step>.png` (baseline; `-source.png` for 24 representative steps), `comparison-results.txt` (every step), `copied-files-audit.txt`.

| IDs | What | Result |
| --- | --- | --- |
| C01 | A ready computer's tile (connects in View only), a starting computer's row, the node desktop tile; after 6 s and reopening the tab the starting computer is a tile | identical, 0 px |
| C02–C03 | The node desktop only; one computer without a node desktop (a Mac node) | identical, 0 px |
| C04, C05 | Checking…; empty ("This run has no computers.") | identical, 0 px (C05 after the empty-state fix below) |
| C06–C08 | "Cannot get this run's computers." + Retry (lists the computer), "Cannot reach the node." + Retry (shows the node desktop), both rows | identical, 0 px |
| C09 | A computer removed as its tile connects: the tab asks again and shows the empty state | same sequence and end state, 0 px; the tile shows for a moment on both sides; the "removed" overlay is replaced by the refreshed list too quickly to capture on either side |
| C10 | Too many viewers, Retry | identical, 0 px |
| C11 | Disconnect → Connect → Control → View only → Maximize (full window) → Esc | identical, 0 px (the maximized window full-page too) |
| C12–C17 | zh-CN: C01's journey, both error rows, checking, empty, removed, too many viewers | identical, 0 px |
| T01 | The Computers tab-strip entry (label "Computers" / "电脑", last in the strip, selected and unselected) | identical; the baseline's strip also has a "Team" tab because the run opened there has delegated work (data, and the out-of-scope tab logic above), so the strip scrolls differently; the strip is left out of the pixel comparison |
| E01 | Computer Engine not installed; Install through every step to On | identical, 0 px (3 px of antialiasing on one step) |
| E02–E05 | On and stopped, with Show settings (the engine's page in its frame) and Hide; Running; Off and turning it on; Failed with View log | identical, 0 px |
| E06 | Update available → Updating → updated | identical, 0 px |
| E07, E08 | Not available on this computer (macOS (Intel)); a window on a node in Docker (the engine and Your VPN "Not available on this node") | identical, 0 px |
| E09 | Remove: dialog, Esc, Remove again, Removing, back to Install | identical, 0 px |
| E10–E14 | zh-CN: default, installed with its page, Docker node, failed; 700 px wide with an update | identical, 0 px |

Found and fixed during the comparison: without a Computers starting state, the baseline's node-desktop question fell through to the simulated network and showed "Cannot reach the node."; the baseline now answers "no node desktop" there, as the source's node does (C05, C15 rechecked).

Quick load-and-look of what the shared changes touch (baseline): the phone's VNC Viewer (`mobile_node_desktop`: connects, "Connected · View only", the picture), the Voice Input newer-contract states, Settings → Extensions' other cards in every compared step above. No page errors in the scope on either side (the only errors logged came from the driver's own script inside the sandboxed extension frame, on both sides).

### Known gaps

- Outside the scope, the source has moved on, and these keep their pin:
  - The conversation's `create_computer` card and its **Open computer** button (`ToolCallIndicator.vue`), which opens this tab on that computer. The tab's side of it (`useComputerFocus`) is in place; nothing in the baseline asks for it yet.
  - The phone's run menu still names the view "VNC Viewer" (`MobileRunMenu.vue`; the source says "Computers"), and its `MobileRunTargetView.vue`.
  - The right panel's standalone-run "Messages" tab and held tab pick (autobyteus-565/685) in `useRightSideTabs.ts`; the left panel's run section (earlier refreshes' L01–L03).
  - The shipped Your VPN (autobyteus-736) beyond the shared Docker sentence: the design-era version stays.
- Pre-existing, not caused by this refresh: the `workspace_agent_*` starting states (for example `workspace_agent_active`) raise "Cannot read properties of undefined (reading 'trim')" in the left tree (`useWorkspaceHistoryTreeState.ts`, untouched) at page load. Vue then drops queued updates, so the right panel can look stale (the Computers tiles stayed at "Connecting…" while connected). Use `populated` and open a run from the tree, as the runbook says. A separate correction can fix those starting states.
- The design's legacy scripts `prototype/scripts/{capture-correction-parity,validate-chat-interface-entry}.mjs` still name the old `vnc` tab; they are historical evidence and were not run.
- Not simulated: VNC streams, Docker, the virtual machine, downloads, the node's computer manager. These are fixture answers, a synthetic picture and scripted steps.
- As design work, no typecheck, lint or tests were run or added. The comparison scripts, the source export and its harness were disposable, kept outside the repository (`/tmp/r808`), and removed afterwards.

## Scoped refresh `applications-settings-baseline-refresh-774`

**Settings → Applications (every state of the section), the Settings navigation as it shows there, and Server Settings → Basics's Applications card now reflect `origin/personal@f527ea0a18787db8846d74e06645336b7b282f02`, in English and zh-CN.** The selected frontend is `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only; the pin was read with `git archive`, the local checkout is older). `origin/personal` is still `f527ea0a18`. Every other surface keeps its earlier pin.

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer, for the design ticket `applications-page-774` (package autobyteus-774). Ticket: `tickets/in-progress/applications-settings-baseline-refresh-774/product-ticket.md`.
- One decision is left to the Product UI/UX Designer (Known gaps, first item): what the baseline shows when the Applications switch cannot be read.

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/applications-settings-baseline-refresh-774` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/applications-settings-baseline-refresh-774`, dedicated to this ticket.
- Accepted design base: `31b6126ccd56e24714ac80621cfa009e31462fe4`. The worktree `HEAD` is `a5913fc1`, the ticket-opening commit on top of it.
- Previous pin of these surfaces: the older "Application Packages" section (`ApplicationPackagesManager.vue`, navigation entry `application-packages`).
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm dev --port 4775`, then open `http://127.0.0.1:4775/settings?section=applications` (1440×900). `package.json`, `pnpm-lock.yaml` and `nuxt.config.ts` are unchanged. Starting states: `ui-reference-runbook.md`, section "applications-settings-baseline-refresh-774", and `prototype-scenarios.md`.

### What the source changed and what was done

Copied unchanged from `f527ea0a18` (20 files byte-identical; audit `evidence/applications-settings-baseline-refresh-774/copied-files-audit.txt`):
- Screens: `components/settings/ApplicationsManager.vue`; `components/settings/applications/{ApplicationListingCard,ApplicationSelfInstallPanel,ApplicationRemoveDialog}.vue`.
- Logic the UI runs: `stores/applicationListingStore.ts`, `stores/applicationPackagesStore.ts` (replaces the older design copy), `types/applicationListing.ts`, `graphql/{applicationListing,applicationPackages}.ts`, `services/applications/applicationPackageFileClient.ts`.
- Catalogs: `localization/messages/{en,zh-CN}/applicationsSettings.ts` (new, registered in each locale's `index.ts`) and `{en,zh-CN}/package-migration-settings.ts` (the source dropped the old section's keys).
- The Profile entry's section, so the new navigation entry opens what the source opens: `components/settings/profile/ProfileSettings.vue`, `components/common/PersonAvatar.vue`, `composables/useAvatarObjectUrl.ts`, `stores/personProfileStore.ts`, `graphql/{queries/personProfileQueries,mutations/personProfileMutations}.ts`.
- Removed: `components/settings/ApplicationPackagesManager.vue` (the source removed it; nothing else used it).

Merged, keeping out-of-scope parts at their pin:
- `pages/settings.vue` is the source's, except one line: it keeps `layout: 'settings'` instead of the source's `hostNavigation: false` in the default layout (the baseline's default layout is the accepted 732 design version). `layouts/settings.vue` gains `relative`, which is what the source's area around Settings has: without it the section's hidden file input stretched the window and left a blank area to scroll into below the page.
- `localization/messages/{en,zh-CN}/settings.ts`: `settings.page.sections.profile`, `settings.page.sections.applications` (in place of `applicationPackages`) and the `settings.profile.*` keys, by key; every other key keeps its pin.

What changed for the user (the source wins):
- The navigation adds **Profile** at the top and names the section **Applications** (was "Application Packages").
- Settings → Applications ("Install applications"): the signed listing's cards (icon or initial, name and version in the app's language, publisher, description, state pill, "… available" badge) with Install, Update to …, Open and Remove; Installing…/Updating…/Removing…/Working… with progress; Failed with the node's reason and "Version … is still installed"; "needs a newer AutoByteus" for an install or an update; "No longer in the list"; the listing notices (cannot be reached, not verified, both with Try again), the node's read error, the empty listing; **Install it yourself**: From a folder (Install from folder, Working…, done or the node's reason), From a file (the unchecked-application warning, Install, Replace … for an application already installed from a file), the rows installed these two ways with Reload (folders) and Remove; the Remove confirmation (focus on Cancel, Esc cancels; a folder adds "Your folder is not changed."); the owner note (this AutoByteus does not control the node, with the link to Nodes); Applications off, with "Turn it on in Server Settings." opening Server Settings → Basics.
- Server Settings → Basics's Applications card: unchanged code at this pin (`ApplicationsFeatureToggleCard.vue`, `FeatureCapabilityToggleCard.vue` and `ServerSettingsBasicsPanel.vue` were already identical); checked, no difference.

### Reconciliation with accepted design changes

- No accepted design change touched these surfaces. The approved `applications-baseline-refresh-732` world (Atlas Notebook, Tide Planner, Signal Desk) is kept: those are now the applications installed from the listing and from a folder, so the Applications page lists the same three in the same order. Each now has its own package ID (they shared `prototype-app-package`); nothing visible uses it.
- Installing, removing or replacing an application in Settings now adds it to or removes it from the Applications page and its catalog, as the product does.

### Simulation beneath the UI (no backend; every value is invented)

- `prototype/applications/applicationsSettingsWorld.mjs` (new) is the node beneath the section: the signed listing it last read (status and entries), the installed packages (from the listing, a folder or a file), the busy installs, and the catalog the installs make. It answers `GetApplicationListing`, `InstallListedApplication`, `UpdateListedApplication`, `GetApplicationPackages`, `ImportApplicationPackage`, `ReloadApplicationPackage`, `RemoveApplicationPackage`, and `POST /rest/application-package-files` (the file itself is never read). Outcomes are scripted: Install/Update 1.2 s, Remove 0.6 s, a folder 0.6 s, a file 0.7 s; a refused request answers with the node's code (`NODE_ROUTE_NOT_PERMITTED` for the owner note, `APPLICATION_ALREADY_INSTALLED` for Replace).
- Both sides answer from it: the baseline through `utils/apolloClient.ts` (the new operations reject like the real client) and the `window.fetch` wrapper in `plugins/00.prototype-state.client.ts`; the observation node through `prototype/source-observation/fixtures.mjs` and `mock-node.mjs`. `ListApplications` now comes from the world's installs.
- The source's stores run unchanged: `sourceLoadedStores` now includes `applicationListing`, `applicationPackages`, `personProfile` and `applicationsCapability`. The last one was filled from captured snapshots (always on), so "Applications is off" could not show; it now reads its answer, which `apps_disabled` turns off. The primary navigation's Applications entry was rechecked in both states.
- Profile's picture is kept in memory (`GetPersonProfile`, `SetPersonAvatar` in `fixtures.mjs`); it starts without a picture.
- Starting state: `autobyteus.prototype.applicationsSettings` (`more`, `empty`, `unreachable`, `unverified`, `read_fails`, `not_owner`, `failures`, `capability_fails`); with `loading`, `apps_disabled`, and `nodes_access` with context `electron_external` for the owner note when this desktop holds no credential. Reload or a key change resets the world.

### Mock data origin

- Every application name (Atlas Notebook, Tide Planner, Harbor Sketch, Quill Ledger, Compass Journal, Lantern Board, Orbit Notes, Signal Desk), publisher (Sample Studio, Example Labs), description, zh-CN translation, version, folder path, file name, icon (two hand-drawn SVGs) and node message was invented for this baseline; the first three and Signal Desk reuse the 732 world's invented names. Nothing was taken from the source's or any real listing.
- No credentials, live services, downloads or production writes. Illustrative values: all of the above. UI-controlled copy is exact.

### Inventory and results

Comparison conditions:
- Source: the pin's `git archive` (web app, root workspace files, the five contract packages; `application-sdk-contracts` and `application-frontend-sdk` built with tsc), served by `nuxt dev --port 4776` with `BACKEND_NODE_BASE_URL` set to the observation node (`PROTOTYPE_MOCK_PORT=4391 PROTOTYPE_SCHEMA_PATH=<export>/generated/graphql.ts`) and a disposable harness plugin (the same desktop shell mock; other addresses go to the observation node's network).
- Baseline: `:4775`.
- Browser: Playwright-core driving system Chrome, headless, a fresh context per side, UTC, reduced motion, the same starting keys on both sides. Viewport 1440×900, or 1440×1700 for the long list.
- Compared after each step: the section's UI text and a viewport pixel difference.
- Evidence: `evidence/applications-settings-baseline-refresh-774/<ID>-<step>.png` (baseline; `-source.png` for 14 representative steps), `comparison-results.txt` (every step), `copied-files-audit.txt`.

| IDs | What | Result |
| --- | --- | --- |
| S01–S02 | Default: verified listing with an update, an installed one, one to install, one needing a newer AutoByteus; a folder row; the Settings navigation with Profile and Applications | identical (2 px antialiasing) |
| S03 | Loading | identical, 0 px |
| S04 | The Applications switch cannot be read | **differs**, see Known gaps |
| S05 | Applications off, and its link to Server Settings → Basics | identical, 0 px (Basics: see S22) |
| S06–S07 | Owner note: the node refuses the window; this desktop holds no credential (`electron_external`) | identical, 0 px |
| S08–S11 | Listing cannot be reached and not verified (with Try again), the node's read error, empty | identical, 0 px |
| S12 | Update needs a newer AutoByteus; another window installing (Working…, then Installed); no longer in the list; a file row | identical, 0 px |
| S13–S15 | Install; Update; Open (the application's page) | identical (Open: the main area within 4 px; the left panel's run section is the known gap below) |
| S16 | Remove: dialog, Esc, Removing…, removed | identical, 0 px |
| S17–S18 | From a folder (Enter, Working…, installed, Reload, the folder's Remove dialog, removed); from a file (warning, installing, installed, Replace, replaced, Cancel) | identical, 0 px (8 px antialiasing on one step) |
| S19 | Failures: Install, Update (still installed), folder, file | identical, 0 px |
| S20 | zh-CN: default (Tide Planner's own zh-CN name and description), remove dialog, the rarer states | identical, 0 px |
| S21 | 600 px wide (the Update button moves under the description) | identical, 0 px |
| S22 | Server Settings → Basics, the Applications card | the card is identical; the rest of Basics keeps its pin (Known gaps) |
| S23 | Profile (default) | identical, 0 px |

Quick load-and-look of the surfaces the shared changes touch: `/applications` (same three applications), `/workspace` with Applications on and off (the primary navigation's entry follows), Settings → API Keys (the layout change), and the Applications page after a removal in Settings. No page errors. The only differences are the earlier known gaps (run section, the workspace's "Computers" tab).

### Known gaps

- **The Applications switch cannot be read (S04), the Product UI/UX Designer's decision.** In the source the whole window turns into Nuxt's "Error 500" page with the node's message, whether Settings → Applications is opened first or later. The section's own red error box never shows. The cause is app-wide: the source's `plugins/uiErrorCapture.client.ts` keeps Nuxt's first-load error handler for the app's whole life, so any unhandled component error becomes that page. The baseline never carried this plugin; the difference is older than this ticket and not specific to this section. In the baseline the section shows its red error box with the same message. Bringing the plugin over would also turn every harmless error of the design layers into an error page. So it was left out. The alternative is a separate correction that adds it and reviews those layers.
- Outside the scope, the source has moved on, and these keep their pin:
  - Server Settings → Basics: the source removed the "AutoByteus VNC Hosts" card (the cards below it sit higher) and rewords the background-check row ("No account is used. This node's GitHub token is sent only to GitHub, …").
  - The left panel's run section (earlier refreshes' L01–L03) and the workspace's right-panel tab "VNC Viewer" (source: "Computers").
  - Messages showing the person's picture (`UserMessage.vue`, `AgentEventMonitor.vue`): Profile is brought over only so its navigation entry opens the source's section. Its picture upload is not simulated; its default view was compared.
  - Settings stays in the baseline's own `settings` layout. The source renders it in its default layout without the navigation (`hostNavigation: false`). No visible difference was found.
- Not simulated: the signed listing's download and signature check, package unpacking, the owner credential store. These are fixture answers and scripted steps.
- As design work, no typecheck, lint or tests were run or added. The comparison scripts, the source export and its harness were disposable, kept outside the repository (`/tmp`), and removed afterwards.

## Scoped refresh `extensions-nodes-baseline-refresh-736`

**Settings → Extensions (every card state, the Network providers group, the extensions' own pages) and the Nodes page's Manage Nodes tab now reflect `origin/personal@032c69e8e15c3040e8160600bb4aa118b148a30b`, in English and zh-CN.** The selected frontend is `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only). The pin is the one the request named. `origin/personal` has since moved to `127bc64358` and then `d93be6519b`; `git diff --name-only` shows that range touches no file of these surfaces (only the composer, the phone, demo and stream files). The extensions' own pages come from the separate repository `/Users/normy/autobyteus_org/autobyteus-extensions` at `7df8b5c`. Every other surface keeps its earlier pin, including the Nodes page's Memory Sync, Phone Setup, Docker Guide and NFS Guide tabs and the Settings navigation.

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer, for the design ticket `own-vpn-736`. Ticket: `tickets/in-progress/extensions-nodes-baseline-refresh-736/product-ticket.md`. This run continued the interrupted first run's uncommitted work; nothing was reset.
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, merges the advanced design base (`ff58c087`, ticket 749, no overlap) and integrates into `personal`.

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/extensions-nodes-baseline-refresh-736` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/extensions-nodes-baseline-refresh-736`, dedicated to this ticket.
- Accepted design base: `b8408807d1c30e16132cace5280529225a68bd65`. The worktree `HEAD` is `91367bdf`, the ticket-opening commit on top of it.
- Previous pin of these surfaces: `b768c503f9` plus the approved designs `extensions-ui-516` and `private-network-661`.
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm dev --port 4737`, then open `http://127.0.0.1:4737/settings?section=extensions` or `/nodes?nodeTab=manage` (1440×900) in a desktop context. `package.json`, `pnpm-lock.yaml` and `nuxt.config.ts` are unchanged. Starting states: `ui-reference-runbook.md`, section "extensions-nodes-baseline-refresh-736", and `prototype-scenarios.md`.

### What the source changed and what was done

Copied unchanged from `032c69e8e1` (69 files byte-identical; audit `evidence/extensions-nodes-baseline-refresh-736/copied-files-audit.txt`):
- Screens: `components/settings/{ExtensionsManager,NodeManager}.vue`; `components/settings/extensions/{ExtensionCard,ExtensionDialogs,ExtensionPageFrame,PrivateNetworkBlockedNotice,VoiceMicrophonePanel}.vue`; `components/settings/nodes/{AddNodePanel,LocalAllowPrompt,LocalNetworkFoundCard,LocalNetworkVisibility,NodeAccessNotice,NodeChangeDialog,NodeCodePanel,NodeConnectionDetails,NodeJoinFirstNotice,NodeList,NodeRow,PairByAddressPanel,PrivateNetworkCard,ThisNodeCard,ThisNodeControllers}.vue`.
- Logic the UI runs: the stores `extensionsStore`, `voiceInputStore` (with `stores/voiceInput/{localVoiceInput,voiceRecording}.ts`), `privateNetworkNodesStore`, `thisNodeAccessStore`, `nodeAccessStore`, `nodeChangeDialogStore`, `nodeListStore`, `nodeRowStatus`, `nodeStore`, `remoteCollaborationStore`, `remoteCollaborationOffersStore`; `services/api.ts`, `services/extensions/{extensionActionClient,extensionPageBridge}.ts`, `services/nodeCollaboration/*`; `composables/useAddWithAccessCode.ts`; `utils/{accessCode,nodeConnectionErrorText,nodeCredentialRefusal,nodeEndpoints,nodeIdentityProbe,nodeSettingsError,ownerRefusal,privateNetworkMachines,privateNetworkReachability}.ts`; the GraphQL documents for extensions, the private network and remote collaboration; `types/{extensions,node,remoteAccess,voiceInput}.ts`; `shared/nodeAccessTypes.ts`.
- Catalogs: `localization/messages/{en,zh-CN}/{extensions,privateNetworkNodes,nodesPage}.ts`. The design's own `extensionsDesign.ts` keeps four keys used by surfaces outside this refresh (the Docker Guide's design-only "show what access-code prints", and the composer's voice "slow" line). No key is missing.
- The extensions' own pages: `prototype/extensions/pages/{voice-input,private-network-tailscale}/index.html`, byte-identical to `<id>/ui/index.html` at `autobyteus-extensions@7df8b5c`. The baseline serves them in the same sandboxed frame as the product, as a `data:` document.

What changed for the user (the source wins):
- Extensions are named by their provider: "Private Network" is now **Tailscale**, listed under **Network providers**. Each card shows its version, state pill, update badge ("1.1.0 available", "2.0.0 needs a newer AutoByteus"), not-available reason, progress, failure, starting spinner, switch, Show settings, View log and Remove. Catalog notices: unverified (Install off) and offline. Notes: owner only, browser window, and "Voice Input belongs to the computer you work at" in another node's window.
- The extension's settings are its own page in a frame: Voice Input's page (language, installed facts) with AutoByteus's microphone panel and Test Voice Input below it. Tailscale's page covers joining (Sign in, auth key), waiting for approval, the conditions (expired, signed out, unreachable), This machine, My machines and Leave. The "possibly blocked" notice sits above it.
- Manage Nodes: the Private network card reads the installed provider ("On Tailscale · alex@example.com."), with both visibility switches and the local network's allow prompt. Controlled by has Revoke, and Create access code sits on the This node card. Asking to pair; Found on your private network (Pair, Control with its access code, shared machines); Found on your local network (with "Allow and pair"); Pair by address; Paired before the update with Pair again; join first; and the remove dialog, which now reports the credential's revocation.

### Reconciliation with accepted design changes

- `extensions-ui-516` and `private-network-661` (approved, integrated) were implemented by the source together with autobyteus-737. The source wins, so the design's own versions were removed: `stores/privateNetworkStore.ts`, `prototype/extensions/extensionPages.ts`, `prototype/nodes/addWithAccessCode.ts`, `components/settings/extensions/PrivateNetworkFindingPanel.vue` and `components/settings/nodes/NodeCollaborationSwitch.vue` (the old design `stores/extensionsStore.ts` was replaced by the source's). Their starting-state keys keep working, now answered by the new world. Their invented accounts, machines, addresses and timings were kept, so their review evidence still reads the same.
- Kept at their pin, as the request scopes: `DockerNodeStartGuideCard.vue` (with its design-only "show what access-code prints"), `MemorySyncCard.vue`, `NfsGuideCard.vue`, the Phone Setup panel, the Settings navigation, the composer's voice controls (`VoiceInputButton.vue`, `VoiceInputStatusRow.vue`, `VoiceTargetStatus.vue`) and `types/electron.d.ts`, a declaration file only, also used by the Updates surface.

### Simulation beneath the UI (no backend; every value is invented)

- `prototype/nodes/private-network-world.mjs` (new) is attached to the existing network of nodes (`prototype/nodes/network-world.mjs`). It holds each node's extensions and the catalog, Tailscale membership and machines, visibility, found nodes, pair requests and their owners' answers, access codes and controllers, with short scripted delays. Answers are fixture data: GraphQL operations (`GetExtensions`, `InstallExtension`, …, `GetFoundNodes`, `PairWithNode`, …) and REST (the extension pages and actions, `node-access/access-codes`, `owner-credentials`).
- Both the baseline and the source-side observation node (`prototype/source-observation/mock-node.mjs`) answer from it.
  - In the baseline, the local Apollo stub (`utils/apolloClient.ts`) answers the queries. Mutations rejected by the world throw as the real client does (errorPolicy `none`).
  - The `window.fetch` wrapper and the axios adapter answer REST.
  - The iframe `src` override serves the extension pages.
- The source's stores run unchanged (`sourceLoadedStores` now includes `voiceInput`, `privateNetworkNodes` and `thisNodeAccess`; the old `privateNetwork` entry and the scripted `extensions` and `voiceInput` actions are gone).
- The microphone is synthetic: `getUserMedia` returns a generated tone. The source's recorder captures it, and the simulated node's Voice Input transcribes it as "This is a synthetic transcription." Memory → Search keeps its accepted scripted capture. Side effect: the composer's microphone, inert in the earlier baseline, now records and inserts the transcript as the product does.
- The desktop shell mock (`prototype/shared/install-host-scenario.js`) gains `openExtensionPageUrl` and `checkNodeAccess`. It now answers registry changes with `{ snapshot, revocation }` (autobyteus-685 E3-1); a removal revokes the credential through the simulated node.
- The starting-state keys are listed in `prototype-scenarios.md`. The world lives in memory: a reload or a key change resets it.

### Mock data origin

- Every account (alex@, bob@, carol@example.com; dana@other.example), machine name, 100.88.x.x and 192.168.x.x address, node ID, version, log line, auth key pattern, sign-in URL (`login.tailscale.example`) and transcript was invented. Most reuse the invented values of the approved designs `extensions-ui-516` and `private-network-661`. Nothing was copied from a real tailnet, package or user.
- The extensions' names, descriptions, platforms and page texts are the extensions' own UI copy (their packages and the source's catalogs), kept exact.
- No credentials, live services, downloads or production writes. Illustrative values: all accounts, machines, addresses, versions, dates, access codes (each carries its own expiry, so it differs per run), input levels and transcripts. UI-controlled copy is exact.

### Inventory and results

Comparison conditions:
- Source: the pin's `git archive`, served by `nuxt dev --port 4738`, with a disposable harness plugin. The harness installs the same desktop shell mock and sends every request for another address, including the source's own axios clients, to the observation node (`PROTOTYPE_MOCK_PORT=4391 PROTOTYPE_SCHEMA_PATH=<export>/generated/graphql.ts`).
- Baseline: `:4737`.
- Browser: Playwright-core driving system Chrome, headless, with a fresh context per side, UTC, reduced motion and the same starting keys on both sides. The source side ran with Chrome's fake media device. Viewport 1440×900 unless stated.
- What was compared after each interaction: the UI text of the scope's area, including the text inside the extension page's frame (digits masked), and a viewport pixel difference. The out-of-scope left panel is masked.
- Evidence: `evidence/extensions-nodes-baseline-refresh-736/<ID>.png` (baseline; `<ID>-source.png` for 12 representative items) and `comparison-results.txt` (every step's final result).

| IDs | What | Result |
| --- | --- | --- |
| E01–E08 | Default page; Voice Input page; log; remove dialog; switch off; Tailscale install, installed and its page | identical (outside the Settings navigation, see gaps) |
| E09–E28 | Every card state: fresh, failed, update, update needs a newer app, needs a newer app, not available here, provider broken, every Tailscale state from off to restarting, approval then approved, catalog unverified and offline | identical, 0 px |
| E29–E34 | Tailscale journeys: sign in, joined, leave confirm, left, auth key refused, auth key joined | identical, 0 px |
| E35–E41 | Voice Input: updating, updated, language, removing, removed, install again | identical, 0 px |
| E42–E44 | Owner-only note, another node's window, browser window | identical, 0 px |
| E45–E47 | Test Voice Input: recording, transcribing, result | identical; the input level is illustrative |
| E48–E50 | zh-CN (blocked, failed, the full journey of E01–E08) and 700 px | identical |
| N01–N15 | Manage Nodes joined (This node, card, found, lists) and the Private network card in every state | identical, 0 px |
| N16–N25 | Visibility switches and the allow prompt; Revoke; access code; request accepted and rejected | identical; the access code's characters are illustrative |
| N26–N39 | Found on the private and local network: Pair waiting, accepted, declined; Control with a refused code; Pair by address (invalid, older, no node, waiting) | identical, 0 px |
| N40–N52 | Unpair; Pair a controlled node; the remove dialogs and the removal; Pair again; Add a node (bad code, needs connecting, a private-network code before and after joining); join first | identical; Unpair's transitions run about 0.5 s later on the source (harness hops), same sequence and end state |
| N53–N63 | Another node's window with this computer off the network; a request by address and its accept; many nodes; the local network's "Allow and pair"; zh-CN; 700 px | identical, 0 px |

229 of 236 compared steps are identical in text, and their pixels match outside the masked out-of-scope panel. The other 7 are explained in `comparison-results.txt`: the Settings navigation drift, the access code's characters, the input level, Unpair timing, and the pinned tabs. No page error on either side in the scope. Quick load-and-look of the unchanged rest (no page errors): `/workspace`, `/agents`, `/applications`, `/memory` (its voice search still plays the scripted capture), `/settings` (API keys, Updates), the Nodes tabs Memory Sync, Phone Setup, Docker Guide and NFS Guide, a browser window and `/mobile`.

### Known gaps

- Outside the scope, the source has moved on, and these keep their pin:
  - Settings navigation: the source adds "Profile" and renames "Application Packages" to "Applications".
  - Phone Setup (`PhoneWayTab.vue`) and the Docker Guide and NFS Guide copy.
  - The composer's voice controls: the source re-reads Voice Input when the button appears and localizes the "slow" line.
- Not simulated: Tailscale itself, downloads and package checks, the real microphone and speech model, the desktop's credential store. These are fixture answers and scripted steps.
- As design work, no typecheck, lint or tests were run or added. The comparison scripts, the source export and its harness were disposable and kept outside the repository (`/tmp`), and were removed afterwards.

## Scoped refresh `applications-baseline-refresh-732`

**The Applications surfaces now reflect `origin/personal@0ce9abfd1cc66d21e7a6daf675b8eed66a8f373a`.** That covers the Applications list, an application's page with its setup and its own settings, full mode, and the primary navigation of the left panel, collapsed strip and narrow drawer on these routes, in English and zh-CN. The selected frontend is `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only). The pin is the request's explicit constraint. `origin/personal` has since moved to `e46b225c78`, but `git diff --stat` shows that range touches no file of these surfaces. Every other surface keeps its earlier pin. One exception inside the named scope applies: the **run section** of the docked left panel (see "Run section kept at its pin" below).

### Status

- Status: `Completed`, a candidate. The candidate is the ticket worktree's uncommitted changes; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- One decision is left to the Product UI/UX Designer. In the docked left panel, the source's run section ("Workspaces ⋯" with a Runs | Workspaces | Projects menu) replaced the baseline's "Workspaces | Projects" tabs. That panel is shared with the Workspace page and every run screen, which the request keeps at their pin. Bringing it over pulls in the source's run and stream stack, about 290 differing files. So it was left at its pin and recorded as a known gap. It needs its own refresh, which also has to reconcile `workspace-tree-vs-chooser` (approved, not integrated) and `flat-run-list-648` (in progress). These are inventory items L01–L03 below.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer. Ticket: `tickets/in-progress/applications-baseline-refresh-732/product-ticket.md`.
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, integrates into `personal`, and decides on the run-section refresh.

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched).
- Ticket branch and worktree: `design/applications-baseline-refresh-732` at `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/applications-baseline-refresh-732`, dedicated to this ticket.
- Accepted design base: `69f0ad18cdfb22ae332ce7c1b6ef3715abcb69a5`. The worktree `HEAD` is `c3fc54e3`, the ticket-opening commit on top of it.
- Previous pin of these surfaces: desktop `d74f75a51a`.
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm dev --port 4733`, then open `http://127.0.0.1:4733/applications` (1440×900). `package.json`, `pnpm-lock.yaml` and `nuxt.config.ts` are unchanged; the contracts package is a `file:` dependency whose content changed. Entries, applications and starting states are in `ui-reference-runbook.md`, section "applications-baseline-refresh-732".

### What the source changed and what was done

Copied unchanged from `0ce9abf` (47 files byte-identical; audit `evidence/applications-baseline-refresh-732/copied-files-audit.txt`):
- Pages and host: `components/applications/{ApplicationShell,ApplicationSurface,ApplicationIframeHost,ApplicationLaunchSetupPanel}.vue`.
- Setup: `components/applications/setup/{ApplicationAgentLaunchProfileEditor,ApplicationExecutionResourceSlotEditor,ApplicationTeamLaunchProfileEditor,ApplicationTeamMemberOverrideItem,ApplicationWorkspaceRootSelector}.vue`, plus the new `ApplicationConfigurationSection.vue` and `ApplicationConfigurationFieldInput.vue`.
- Shared picker: `components/common/SearchableSelect.vue`. The source removed its folder icons; its only user is the workspace root selector.
- Logic the UI runs:
  - `composables/useApplicationConfiguration.ts` (new) and `stores/applicationStore.ts`;
  - `utils/application/{applicationAssetUrl,applicationHostTransport,applicationLaunchDescriptor,applicationLaunchProfile,applicationSetupGate}.ts`;
  - the new `applicationRestClient.ts` and `applicationSetupHeader.ts`;
  - `graphql/queries/applicationQueries.ts`.
- Catalogs: `localization/messages/{en,zh-CN}/applications.ts`.
- `vendor/autobyteus-application-sdk-contracts/`: `src`, `package.json`, README, LICENSE and tsconfig come from the pin (new `application-configuration.ts` and `application-page.ts`). `dist` was rebuilt with tsc and equals the source checkout's build.
- Removed: `utils/application/applicationLaunch.ts`. The source removed it and nothing imports it.

What changed for the user (the source wins):
- An application's own settings. The setup panel has a settings section with these field kinds: text (with maximum length), number (range and whole-number checks), yes/no, a single choice, a multiple choice, and secrets. A secret can be set, replaced, removed with "Keep it", or shown as not readable. The section also shows the required-field messages, Save/Cancel changes, the save failure, the load failure with Retry, Refresh, and technical details.
- The setup header follows the application's kind:
  - "Launch setup / Saved resource and launch defaults" for resources only;
  - "App setup / Before you start" for settings only;
  - "App setup / Resources and settings" for both.
- Full mode: the page loads after the application's backend is ready ("Starting application…", then "Initializing application…"). The host controls include the panel, details, configure (with the unsaved-changes gate), reload and exit. "Page unavailable" offers Retry.
- Slots: the team slot shows member overrides. The model pickers offer "Refresh models".

### Reconciliation with accepted design changes

- Left navigation (`AppLeftPanel.vue`, `LeftSidebarStrip.vue`, `useShellPrimaryNavigation.ts`): the accepted design changes to the primary navigation, strip and drawer were already shipped by the source. On the Applications routes the comparison found no difference there (L04–L15).
- `components/AppLeftPanel.vue` is the one file of the closure intentionally kept different from the source (DIFFERS in the audit): the difference is the run section.
- `LeftSidebarStrip.vue` and `useShellPrimaryNavigation.ts` differ from the source in two places, and neither shows on these routes:
  - The strip names its run entry from the baseline's projects tree mode; the source uses its run-section mode store. That is part of the run section, and both show "Workspaces" here.
  - The source also hides Integrations in the phone runtime. That runtime has no Applications entry, so this never shows on these routes; it belongs to a `/mobile` refresh.
- No accepted design layer touches the Applications files. The Settings → Applications card (Application Packages) is out of scope and unchanged.

#### Run section kept at its pin (known gap, L01–L03; closed by `run-section-baseline-refresh-775` above)

- What the source shows: "Workspaces" with a ⋯ menu (Runs | Workspaces | Projects), rendered by `RunSectionPanel`.
- What the baseline shows: the "Workspaces | Projects" tabs of its accepted state.
- Why it was not copied:
  - The source's run section cannot render against the baseline's run fixtures (a zod schema error).
  - Its import closure differs in about 290 files across the run and stream stores and the Workspace page.
  - That page keeps its pin under this request.
  - The open designs `workspace-tree-vs-chooser` and `flat-run-list-648` change the same panel.
- Everything else in L01–L03 matches. The rest of the panel (application entries, primary navigation, footer) is equal in text and layout.

### Simulation beneath the UI (no backend; every value is invented)

- `prototype/applications/applicationsWorld.mjs` (new) is the one synthetic world. Both the baseline (through the `window.fetch` wrapper in `plugins/00.prototype-state.client.ts`) and the source-side observation node (`prototype/source-observation/mock-node.mjs`) answer from it.
- It has three applications in the package `prototype-app-package`:
  - **Atlas Notebook** (`sample-app`): resources only. A "Drafting agent" slot, and an optional "Review team" slot with the shared team "Product Review Team".
  - **Tide Planner** (`tide-planner`): settings only. Crew name (required, 40 characters at most), reminder minutes (5–120, whole numbers), weekend planning, planning style, channels, and a service token (required, starts not set).
  - **Signal Desk** (`signal-desk`): both. A "Drafting agent" slot, and the settings desk label (24 characters at most), API key (set) and archive key (not readable).
- Answers are fixture state only. Saving a setting updates the in-memory world. The readiness lines are the copy the UI shows ("… is not set.", "… is required.", "… cannot be read: …"). Each answer the UI asks for comes back as fixture data:
  - `backend/ensure-ready` answers ready;
  - `/page` answers a page path;
  - the page frame loads a small synthetic page as a `data:` URL. It is sandboxed and labelled "Synthetic application page", and it posts the SDK's ready message (`autobyteus.application.ui.ready`, contract version 4).
- The stores `application` and `applicationHost` now run the source's own code in the baseline (`sourceLoadedStores`). Their requests are answered by the world.
- Scenarios (the runbook gives the switch):
  - `populated` (default);
  - `empty` (no applications);
  - `apps_settings_load_fails`;
  - `apps_settings_save_fails` (the save is refused with "The secret vault is not available; the secret was not saved.");
  - `apps_page_unavailable`;
  - `apps_disabled` (no Applications entry).
  The world lives in memory: a reload or a scenario change resets it.

### Mock data origin

- All names, descriptions, slots, settings and values were invented for this refresh. None was copied from a real application package.
- The earlier fixture's application name "Brief Studio" is the name of a real package, so it was replaced by "Atlas Notebook" in `prototype/fixtures/runtime-state.json`, `source-state-snapshots.json` and `prototype-scenarios.md`. Earlier tickets' accepted evidence (`evidence/interactions/`, `evidence/WEB-BASELINE-REFRESH-002/`) still records the old name. It was left as it is because it is history, not something the baseline runs.
- The agent "Documentation Writer", the team "Product Review Team" and the model `mock/gpt-prototype` are the baseline's existing synthetic fixtures.
- No credentials, live services or production writes are involved. Everything resets by changing the scenario.
- Illustrative values: every application, slot, agent, team, model and setting name and value in the inventory below. UI-controlled copy is exact.

### Inventory and results

Comparison conditions:
- Source: the pin's `git archive` with the contracts package, installed outside the repo and served by `nuxt dev --port 4735` with `BACKEND_NODE_BASE_URL=http://127.0.0.1:4734 ENABLE_APPLICATIONS=true`.
- Observation node for the source: `PROTOTYPE_MOCK_PORT=4734 PROTOTYPE_SCHEMA_PATH=<export>/generated/graphql.ts node prototype/source-observation/mock-node.mjs`.
- Baseline: `:4733`.
- Browser: Playwright-core driving system Chrome, headless, with a fresh context per side, UTC, reduced motion, 1440×900 unless stated, and the same scenario on both sides.
- What was compared for each state: the region screenshot (pixel difference), the UI text with digits masked, the element signature (tags and classes of visible elements) and the route.
- Evidence: `evidence/applications-baseline-refresh-732/<ID>.png` shows the baseline on the left and the source on the right. All rows are in `results-latest.json`.

| IDs | What | Result |
| --- | --- | --- |
| A01–A04 | List; the page for each kind (resources, settings, both) | text, structure and route identical; pixels identical (A04: 11 px antialiasing, Δ≤19) |
| B01–B16 | Settings journeys: required empty, number invalid or fractional, secret entry and cancel, saved, cancel changes, remove secret, Keep it, removed and saved, replace, too long, multiple choice, save fails, load fails, refresh, technical details | identical; ≤11 px antialiasing (Δ≤19) in B08–B12, B15, B16 |
| C01–C10 | Full mode: page, panel, details, configure (both, and settings with the unsaved-changes gate), reload, exit, page unavailable, Retry, loading overlay | identical (C04: 17 px antialiasing) |
| D01–D07 | zh-CN: list, settings, both with changes, resources, full configure, page unavailable, saved | identical (D03, D05: antialiasing) |
| E01–E05 | 700 px: settings, list, full panel; empty list; Applications turned off | identical |
| F01–F05 | Team slot, agent and team model pickers open (Refresh models), zh-CN team slot, full configure of resources | identical (antialiasing ≤17 px) |
| L04–L15 | Left navigation: full mode, primary navigation docked, collapsed strip and its tooltip, redock, narrow strip and drawer (into an application), zh-CN strip and navigation, full mode with strip | identical |
| L01–L03 | Docked left panel on the list, an application and full mode | **differs in the run section only** (known gap above; now refreshed and passing in `run-section-baseline-refresh-775`); everything else matches |

No side logged a page error. Quick load-and-look pass of the unchanged rest (no page errors): `/`, `/workspace`, `/agents`, `/agent-teams`, `/agent-orgs`, `/projects`, `/skills`, `/memory`, `/nodes`, `/integrations`, `/settings`, `/settings?section=application-packages` and `/mobile`.

### Known gaps

- The docked left panel's run section is still at its pin (L01–L03). It needs a separate refresh. (Done: `run-section-baseline-refresh-775`.)
- Settings → Applications (Application Packages) was not refreshed (out of scope). Its card still counts "Applications: 1" from its earlier fixture, while the list now has three.
- Not simulated: the secret vault, page tokens, application backends, real application pages and the SDK beyond the ready message. The page frame is a stand-in.
- As design work, no typecheck, lint or tests were run or added. The comparison scripts were disposable and kept outside the repository.

## Scoped refresh `extensions-nodes-baseline-refresh-516`

**Settings → Extensions (the Voice Input card) and the Nodes page's Manage Nodes and Phone Setup tabs now reflect `origin/personal@b768c503f9761242089cdee35e47dc2bf65ab8ea`** (selected frontend `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web`, read only; the pin is the explicit constraint of the request, verified with `git cat-file`; `origin/personal` is now `50af37b59b`, whose range from the pin touches none of these surfaces' files, checked with `git diff --stat`). Every other surface keeps its earlier pin (desktop `d74f75a51a` with the scoped exceptions below, Memory `8430d9ef12`, the phone `f7b4d68711`), including the Nodes page's Memory Sync, Docker Guide and NFS Guide tabs.

### Status

- Status: `Completed`, a candidate: uncommitted changes in the ticket worktree; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer for `extensions-ui-516` (package `autobyteus-516-extensions`, autobyteus-516): UI parity with `b768c50` for the Voice Input card in each state and for `/nodes` Manage Nodes and Phone Setup with its phones list; source wins where it shipped; accepted design-only changes elsewhere preserved.
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, integrates into `personal`, then merges `personal` into `design/extensions-ui-516` (ticket `tickets/in-progress/extensions-nodes-baseline-refresh-516/product-ticket.md`).

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched). Ticket branch / worktree: `design/extensions-nodes-baseline-refresh-516` / `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/extensions-nodes-baseline-refresh-516`, dedicated to this ticket. Accepted design base: `437bad9aa27f6aa20a11cf86c7bd44f5cce27cfb` (worktree `HEAD` the same). Bootstrap candidate: the worktree's uncommitted changes (no commit).
- Previous pins of these surfaces: Settings → Extensions `d74f75a51a`; Manage Nodes `3b9dc912a1` with the approved design `manage-nodes-professional` on top; Phone Setup the approved designs `one-step-phone-pairing` and `phone-setup-remote-node-wording` (design-only panel `PhoneConnectPanel.vue`).
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, `corepack pnpm dev --port 4517`, then `http://127.0.0.1:4517/nodes?nodeTab=manage` or `/settings?section=extensions` (1440×900). `package.json`, `pnpm-lock.yaml`, `nuxt.config.ts` unchanged. Entries and starting states: `ui-reference-runbook.md`, section "extensions-nodes-baseline-refresh-516".

### What the source changed and what was done

Copied unchanged from `b768c50` (UI code; 46 files byte-identical, audit `evidence/extensions-nodes-baseline-refresh-516/copied-files-audit.txt`):
- Extensions: `components/settings/VoiceInputExtensionCard.vue` (the decorative microphone icon removed, autobyteus-320; the language choice typed `auto | en | zh`).
- Manage Nodes: `components/settings/nodes/{NodeRow,NodeChangeDialog,NodeServerUpdate,NodeConnectionDetails,NodeCollaborationSwitch,NodeNoticeIcon,AddNodePanel}.vue`, new `NodeAccessNotice.vue`, `NodeAutoUpdate.vue`; `components/settings/RemoteCollaborationOfferToggle.vue`; the stores `nodeAccessStore` (new), `nodeAutoUpdateStore` (new), `nodeStore`, `nodeRowStatus`, `nodeServerUpdateStore`, `nodeChangeDialogStore`, `remoteCollaborationStore`, `remoteCollaborationOffersStore`; `services/nodeCollaboration/{nodeChangePlan,nodeCollaborationApi,nodeCollaborationConnector,windowNodeCollaborationConnector}.ts`; the GraphQL documents `remoteCollaborationQueries.ts`, `remoteCollaborationMutations.ts`; `shared/{nodeAccessTypes,nodeAutoUpdateTypes,nodeUpdateContract}.ts` (new); `utils/{nodeConnectionErrorText,nodeIdentityProbe,nodeSettingsError}.ts`; the catalogs `nodesPage.ts` (en, zh-CN).
- Phone Setup: `components/settings/NodeManager.vue` (Phone Setup renders `PhonesPanel`), new `components/settings/phone/{PhonesPanel,PhoneWayTab,PhoneCodeBlock,ConnectedPhones}.vue`, `stores/phoneAccessStore.ts`, `utils/phoneAccessRemoteNode.ts`, new `utils/phoneAccess/{phoneConnectionWays,phoneSetupTextKey,tailscaleServeCommand}.ts`, the catalogs `phoneSetupRemoteNode.ts` (en, zh-CN, new; one import and one spread line per locale's `index.ts`, at the source's position).
- `settings.ts` (en, zh-CN): every `settings.components.settings.phone.*` key is the source's (105 keys, checked equal); the retired `PhoneAccessCard.*` / `PhoneSetupGuideCard.*` keys are removed (no file uses them). The other changed keys of the range (About/Updates, Docker Guide, NFS Guide) keep their earlier pin: those surfaces are outside this refresh.
- Removed: `components/settings/phone/PhoneConnectPanel.vue` (the design-only panel; nothing else imports it).

What changed for the user (source wins):
- Extensions: the Voice Input card's header has no microphone badge; the name and description stand alone.
- Manage Nodes: remote collaboration pairs two nodes once (autobyteus-437): the description and the dialog say "Two nodes pair once…" / "Paired nodes share a secret…"; the dialog's steps are "On <node>" (turn on), "On both nodes": "Pair this node with <node> (here it is called "<name>")" with "<node> calls this node "<name>""; a registration made before nodes paired shows "Not paired yet" and the fix **Pair again**; a failed pairing shows the Docker loopback hint without an address to try. Node access (autobyteus-437): a remote row this desktop holds no key for shows the amber "Needs connecting." notice with the setup-code field and **Connect** ("Connecting…", then the row is asked again), the refusals ("The setup code is not valid…", the network refusal, "<node> could not be connected: …"), and no server version; a connected remote row has the **Disconnect** icon. Automatic node updates (autobyteus-356): under the server version, the "Update automatically" switch with "Keep this node on this app's version.", "Updated automatically to <version>" with the New dot, "Automatic update failed. Nothing was changed." with the node's reason, "Couldn't save this setting. Try again."; the row grid keeps capsules and icons aligned across rows (363).
- Phone Setup: the source's Phones panel (autobyteus-395, wording of 426): title, subtitle with the node's name, the Phone access switch in the header, four ways as tabs (Same Wi-Fi or LAN, Tailscale, Your VPN, Company address) with a ready dot and Recommended, each tab's status, button (Show QR code / Allow and show QR code / Turn on and show QR code / Turn on, allow and show QR code), Check again, How it works (open by itself when a way is not ready), Tailscale's Advanced (the `tailscale serve` command with Copy, or "Set up."), the Wi-Fi question and the allowed switch, the Company address field, the code (QR, the way's line, Valid for m:ss, Close, New code after expiry, About this code), the blocked notices, and Connected phones (Revoke, Revoke all with its confirmation, empty, History (N) fold). A node on another computer is named in the wording ("Office Mac is reachable…").

### Reconciliation with accepted design changes

- `manage-nodes-professional` (approved design of Manage Nodes on `3b9dc912a1`): shipped by the source (the capsule switch, the notice icons, the grid); the source version wins in full. The differences were comments, `text-[13px]` → `text-[0.8125rem]`, and the row grid's spacing rule.
- `one-step-phone-pairing` and `phone-setup-remote-node-wording` (approved designs of Phone Setup): shipped by the source, differently in places (the four ways as tabs instead of one recommended way with other options, the code inside the tab, the phones list's wording and History fold); the source version wins on the desktop panel: `PhoneConnectPanel.vue` is replaced by the source's panel. The design's Android start screen (`/android`), the node sheet and the browser pairing page keep their accepted state (`prototype/phone-pairing/phonePairingFixture.ts` still serves them). The design's phone starting-state key `autobyteus.prototype.phonePairing` and its state names are kept and now choose the simulated network's facts (see below).
- No other accepted layer touches these files.

### Simulation beneath the UI (no backend; every value is invented)

- **Phone Setup** (`prototype/nodes/network-world.mjs`, `prototype/source-observation/rest-fixtures.mjs`): the node's REST `GET /rest/remote-access/network` answers each node's report of its computer's network by the phone state: this computer "Home Mac" (Tailscale `100.88.10.10` / `home-mac.tail0c0ffee.ts.net`, LAN `192.168.2.10`, VPN `10.8.0.6`, company address `https://autobyteus.example.com` by state), Docker 8001 in a container on it, "Office Mac" on another computer (`remote_*`). The panel's own address checks (`/rest/remote-access/status` at each candidate) are answered by the simulated network: an address answers with the node's ID when the state says it is reachable (the secure web address only once "served"; Docker's port only when published). The allowed local network is kept per node and network (`PUT …/local-networks/:id`, also from another node's window to the desktop's own node). Settings, status, devices, revoke, revoke all, a pairing session (`sessionId`, expiry 5 minutes, 4 s in `expired`; the QR holds the node's real link shape `<address>/mobile?pairing=<base64url payload>` with an inert invented code) and discard are answered in memory. Phones: Pixel 8 (Tailscale, 2 minutes ago), Galaxy Tab (Wi-Fi, yesterday), Phone (not used yet), 31 revoked phones (some without a recorded way); none in `no_phones`.
- **Node access** (`prototype/shared/install-host-scenario.js`, the simulated desktop shell): `getNodeAccessStates` (embedded connected; every remote entry connected except Docker 8001 in `nodes_access*`; a node added on the page needs connecting, as a new entry has no key), `connectNode` (any code accepted after 0.7 s, or the scenario's refusal), `disconnectNode` (0.4 s), with the change broadcast.
- **Automatic node updates** (same file): the registry field `autoUpdate` (`set-auto-update`; refused in `nodes_auto_save_fails`); the desktop checks a node at once when its switch turns on and, when the node is older and can update in place, asks it to update (the simulated node's scripted update, about 20 s) and follows it every 10 s as the desktop does; `markNodeAutoUpdateRead`, `recheckNodeAutoUpdate` (drops a failure the node has passed). The simulated node now keeps its last update result (C1 `update`) until the next request, as a node does.
- **Pairing** (`network-world.mjs`): `CreatePeerInvite` (the node's switch must be on; a single-use invite), `AcceptPeerInvite` (each node finds the other's address from its own addresses, both register each other `paired: true`; `PEER_INVITE_INVALID`, `PEER_ALREADY_REGISTERED`, `PEER_NAME_TAKEN`, `PEER_UNREACHABLE` with the loopback hint for 8004; 8005's first write fails as before), peers carry `paired`, and availability and offers answer `PEER_NOT_PAIRED` for a registration made before pairing. `nodes_states` gains the peer-only row **lab** (`192.168.2.45`) registered before pairing. `hostPortOf` takes 443 as an `https` address's default port.
- **Voice Input install** (same host file): Install and Reinstall now play the desktop's visible steps (manifest, runtime download 0–100 %, extract, runtime and model preparation; about 6 s, the store polls) before resolving installed. Before this refresh the install ended at once and the installing state was not reachable.
- Wiring: `plugins/00.prototype-state.client.ts` runs the source's `nodeAccess` and `nodeAutoUpdate` stores and `nodeStore.setNodeAutoUpdate` unstubbed, and passes the world to the REST fixture; `utils/apolloClient.ts` answers `CreatePeerInvite` / `AcceptPeerInvite` locally and reads the phone state into the fixture state; `prototype/source-observation/fixtures.mjs` binds an external window to "Office Mac" in the `remote_*` states and lists the new scenarios; `mock-node.mjs` takes `phonePairing` in `/__prototype/scenario`.

### Inventory and comparison (source `b768c50` vs baseline, matched; 1440×900, 1100 px and 700 px for the narrow passes)

Conditions: Chrome (headless) driven by disposable Playwright scripts under `/tmp/r516` (nothing added to the repository), a fresh context per side and state, the same scenario, context and phone state on both sides, timezone UTC, reduced motion. The pinned source is an exact `git archive` export of `b768c50` (`autobyteus-web`, the four contract packages; `autobyteus-application-sdk-contracts/dist` copied from the source checkout), dependencies from the source's lockfile, served by `nuxt dev --port 4518` with a disposable harness plugin in the export only: it installs the same simulated desktop shell (`install-host-scenario.js`), sends the node REST to the observation node (`mock-node.mjs`, port 4391) and forwards requests to other nodes' addresses to the observation node's simulated network (`/__network/request`). Per state the compared region (the Extensions page, the Manage Nodes panel, the change dialog, or the Phones panel) is compared as a screenshot (pixels), UI text with digits masked, element signature (tag and classes of every visible element) and the final route. Evidence: `evidence/extensions-nodes-baseline-refresh-516/` (each image: baseline left, source right; `pixel-differences.txt` per state; `copied-files-audit.txt`). 95 states: text, signature and route identical in all; pixels identical except the QR pattern (the code carries its own expiry time), 2–3 px of antialiasing at an info icon, and the illustrative backend address in a browser window.

| ID | Surface / state | Evidence | Result |
| --- | --- | --- | --- |
| EX-01 | Voice Input installed and enabled; disabled (Disable); error; not installed; Install → installed; the language choice | `E01`, `E03`–`E07` | pass: identical |
| EX-02 | Installing: fetching manifest, downloading, preparing the model; Reinstall | `E11`–`E13`, `E15` | pass: identical |
| EX-03 | Browser window ("only in the desktop app"); narrow 700 px; zh-CN (enabled, error, installing) | `E08`, `E09`, `E02`, `E10`, `E14` | pass: identical |
| MN-01 | Manage Nodes, the small network: This node, collaboration, Add node, a row with server version, Update to, Update automatically, Disconnect | `N01` | pass: identical |
| MN-02 | Every row state (`nodes_states`) incl. lab "Not paired yet" with Pair again; 1440, 1100, 700 px; zh-CN | `N02`, `N21`, `N20`, `N03` | pass (2–3 px antialiasing) |
| MN-03 | Needs connecting: the notice; Connecting…; connected (server version appears); refused code; network refused; not reachable; zh-CN | `N04`–`N09`, `N11` | pass: identical |
| MN-04 | Disconnect → needs connecting; a node added on the page needs connecting | `N10`, `N26` | pass: identical |
| MN-05 | Update automatically: updated (New), failed with reason (en, zh-CN), save fails, on → the update runs, on → "Updated to …" | `N12`, `N13`, `N17`, `N14`–`N16` | pass: identical |
| MN-06 | Update to: progress, done; refused with Copy command | `N22`–`N24` | pass: identical |
| MN-07 | Pairing dialog on Add node (en, zh-CN); done; Docker loopback hint; a restarting node; Pair again on lab and its result | `N25`, `N31`, `N27`, `N28`/`N28b`, `N32`/`N32b`, `N29`, `N30` | pass: identical |
| MN-08 | Browser window (no desktop shell: no access, no automatic updates); external window on Docker 8001 | `N18`, `N19` | pass (address illustrative) |
| PS-01 | Phones: Tailscale ready (Recommended), How it works and Advanced open ("Set up."), not served (command, Copy → Copied) | `P01`–`P04` | pass: identical |
| PS-02 | Company address; VPN; Same Wi-Fi asked, Allow and show QR code → code; allowed with its switch; switch off | `P05`–`P10` | pass (QR pattern) |
| PS-03 | No network (blocked); Docker window; Docker not published (blocked); Docker Advanced (`--https=8443`) | `P11`, `P30`–`P32` | pass: identical |
| PS-04 | Code shown with About this code; expired; New code; Close | `P12`–`P15` | pass (QR pattern) |
| PS-05 | No phones; phone access off; Turn on and show QR code; switch off | `P16`–`P19` | pass (QR pattern) |
| PS-06 | Revoke one; Revoke all confirmation and result; History open | `P20`–`P23` | pass: identical |
| PS-07 | Company address tab not ready; a typed address that does not reach the node; a typed address that does (code); VPN Check again ("Still no VPN found."); keyboard ArrowRight on the tabs; switching tabs | `P24`–`P29` | pass (QR pattern) |
| PS-08 | A node on another computer: reached on LAN, Tailscale, VPN; unreachable; no network; its Tailscale tab | `P33`–`P38` | pass: identical |
| PS-09 | zh-CN (history, Wi-Fi question, code, remote node); narrow 700 px (panel, code); browser window | `P39`–`P45` | pass (QR pattern) |
| RS-01 | The rest of the baseline: Memory Sync, Docker Guide, NFS Guide tabs, Settings, Workspace, Agents, Memory, Integrations, Chat, `/mobile`, `/android` | load-and-look | 12 routes render, no page error |

### Known gaps

- **Not refreshed though the range changed it** (outside this refresh's scope): the Nodes page's Memory Sync tab (`MemorySyncCard.vue`, `memorySyncStore.ts`, its GraphQL documents), Docker Guide (`dockerNodeLauncherCommands.ts`, the `updateAll` command and its strings), NFS Guide (`NfsGuideCard.vue` and its strings), Settings → Updates (`appUpdateStore`, `appUpdateTypes`, the About/Updates strings), and the other changes between the earlier pins and `b768c50`.
- The browser pairing page (`/mobile?pairing=…`), the node sheet and `/android` are the accepted design state, not refreshed; the desktop panel's QR now holds the node's real link shape with an invented code, which the design's pairing page is not asked to read.
- Voice Input's microphone test (Start Test) uses the browser's microphone in both sides; without microphone permission both show "Microphone access is denied…". Real capture and transcription were not validated.
- The automatic update plays in about 20 s (the desktop's first pass after 2 minutes and the hourly pass are not simulated; turning the switch on checks at once, as the source does). Node access codes are not checked: any code connects unless the scenario refuses.
- The QR pattern differs between the sides because the code holds its own expiry time; the timer is a real 5-minute countdown.
- Edits under `prototype/` and `plugins/` are not always picked up by the running dev server; restart it after changing them.
- Node, computer, phone and address names, versions, reasons, setup codes and pairing codes are illustrative. Real pairing, node credentials, node updates, network detection and phone connections were not validated. `typecheck`, `lint` and tests were not run (design work).

---

## Scoped refresh `memory-baseline-refresh-554`

**The Memory page (`/memory`: Browse, an agent's runs, Team and Org detail, the run inspector, Search, Index) and the Agents page's semantic memory card and field now reflect `origin/personal@8430d9ef12385bb77e9ee2f808bc123c891b97b7`** (selected frontend `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web`, read only; the pin is the explicit constraint of the request, verified with `git rev-parse`: `origin/personal` = `HEAD` = `8430d9ef12`, the frontend directory clean). Every other surface keeps its earlier pin (desktop `d74f75a51a` with the scoped exceptions below, the phone `f7b4d68711`).

### Status

- Status: `Completed`, a candidate: uncommitted changes in the ticket worktree; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer for `semantic-memory-view-554` (package `semantic-memory-for-every-agent`, autobyteus-554): bring `/memory` in full and the agent detail's and edit form's semantic memory to UI parity with `8430d9ef12`; source wins where it shipped; keep accepted design-only changes elsewhere.
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, integrates into `personal`, then merges `personal` into `design/semantic-memory-view-554` (ticket `tickets/in-progress/memory-baseline-refresh-554/product-ticket.md`).

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`; not touched). Ticket branch / worktree: `design/memory-baseline-refresh-554` / `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/memory-baseline-refresh-554`, dedicated to this ticket. Accepted design base: `5d46595ab4bbe995050cee124e458a6f041f48f4` (worktree `HEAD` the same). Bootstrap candidate: the worktree's uncommitted changes (no commit).
- Previous pin of these surfaces: `d74f75a51a` (the Memory page also carried the approved design `work-journal-search`; the agent pages the scoped refresh `package-clone-auto-update-457` at `f78b60dddd`).
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, `corepack pnpm dev --port 4555`, then `http://localhost:4555/memory` (1440×900). `package.json`, `pnpm-lock.yaml`, `nuxt.config.ts` unchanged. Entries and starting states: `ui-reference-runbook.md`, section "memory-baseline-refresh-554".

### What the source changed (`d74f75a51a..8430d9ef12`, the scoped files) and what was done

Copied unchanged from `8430d9ef12` (UI code; 39 files byte-identical, audit `evidence/memory-baseline-refresh-554/copied-files-audit.txt`): `pages/memory.vue`; `components/memory/*` (`AgentMemoryDetail`, `CollaborationMemoryDetail`, `MemoryBadges`, `MemoryHome`, `MemoryIndexPanel`, `MemoryInspector`, `MemorySearchPanel`, `MemorySearchResults`, `MemorySpinner` (new), `RawTracesTab`, `WorkJournalTab`, `collaborationMemberTree.ts`); `composables/useMemoryIndexView.ts`; the stores `memoryInspectorStore`, `memoryJournalStore`, `memorySearchStore` (the source's own, no longer the design's scripted stores); `types/memory.ts`, `types/memorySearch.ts` (new); the GraphQL documents `memorySearchQueries.ts`, `memorySearchMutations.ts` (new), `memoryExplorerQueries.ts`; voice input in Search: `components/voiceInput/VoiceTargetStatus.vue` (new), `types/voiceInput.ts`, the catalogs `voiceInput.ts` (new, en and zh-CN, + one import and one spread line per locale's `index.ts`); the catalogs `memory.ts` and `memory.generated.ts` (en, zh-CN); `components/agents/AgentDefinitionDetailSections.vue`, `AgentDefinitionForm.vue`, `AgentSemanticMemoryField.vue` (new), `stores/agentDefinitionStore.ts`, `agentDefinitionQueries.ts`, `agentDefinitionMutations.ts`, `types/personalSettings.ts` (`SEMANTIC_MEMORY`), the catalogs `personalSettings.ts` (en, zh-CN: the editor's note now names semantic memory). Added to existing catalogs: the five semantic memory keys in `agents.ts` (en, zh-CN), at the source's position; the other keys keep their text.

What changed for the user (source wins over the design `work-journal-search` where it shipped):
- Browse: Team cards carry no "Task team" tag (461), Team members are plain members (no "Task · <time>" line); dates and numbers follow the app's interface language (426).
- Search: a microphone in the search box when voice input is available (320): Starting, Recording with Cancel recording, Transcribing; the transcript joins the typed text and waits for Search. "No matches" (amber) when nothing matched; a text match's "Words: …" label; a match's day only when known.
- A result for a run the index knows only by its folder opens a Work Journal-only inspector (`view=folder-inspector`, title = the folder's name, no Raw Traces tab).
- Work Journal: a run without one says "No Work Journal yet. Index your memory to create it." with a link to Index; a run of an imported memory source says "No Work Journal". The raw-trace link at the end of an entry's last line is shown de-emphasised; `[--:--:--]` entries are read as entries.
- Index: an error with Retry when the status cannot be read; a refused Index now / Rebuild shows the node's reason under the steps; the spinner is a still ring under reduced motion (`MemorySpinner`); the Rebuild confirmation's accessible name is localized; the bar's width does not animate under reduced motion.
- Agents: the detail page has a **Semantic memory** card: "On. The agent keeps its reusable knowledge in this folder:" with the folder (selectable), or "Off". The editor has a **Semantic memory** checkbox under Avatar with its help text; for package and built-in agents it carries the Personal mark and Reset like the other personal settings.

### Reconciliation with accepted design changes

- `work-journal-search` (approved design of the Memory page on `d74f75a`): shipped by the source, differently in places; the source version wins everywhere on the page. Its scripted stores (`memorySearchStore`, `memoryJournalStore`: search and the build timer in the store) are replaced by the source's stores; the design's world (`prototype/memory-search/memoryDesignFixture.ts`) is kept and now answers those stores in the server's shapes. No design-only element of the page without a source equivalent remains (every `components/memory` file is the source's); the catalog keys the source dropped (`memory.browse.task_team*`, `memory.browse.filter_button`, `MemoryHome.localRunnableMemory`, …) are used by no other file.
- The Memory world is no longer a design-only layer: `autobyteus.prototype.designOnlyLayers=off` keeps it (the page is the source's now).
- `package-clone-auto-update-457` (scoped refresh of the personal settings): its fixture gains `SEMANTIC_MEMORY` as a third personal setting of the built-in Daily Assistant; its other states are unchanged.
- `agent-definition-reconnect-ui`, `skill-sources-dialog-redesign`, `integrations-page-r2`, the phone and the other accepted layers: untouched (none of their files is in the copied set).

### Simulation beneath the UI (no backend; every value is invented)

- `prototype/memory-search/memoryDesignFixture.ts` is the memory node (`memoryOperation`, answered from `utils/apolloClient.ts`): `memoryIndexStatus` (states `NOT_INDEXED`, `BUILDING`, `READY`, `FAILED`, `MODEL_CHANGED`, the four steps with their units), `startMemoryIndexing` / `rebuildMemoryIndex` (a 400 ms timer advances the steps; the page polls every 2 s as the source does), `memorySearch` (the scripted topics, now with the server's subjects `AGENT`, `TEAM_MEMBER`, `ORG_MEMBER`, `RUN_FOLDER`, its snippet rule: links removed, trimmed, from the first line with a search word, at most three lines; answers by words only while the meaning index was built with another model), and the four Work Journal reads (files with days, a window of lines; null while the runs have no journals or for an imported source). The generated journals follow the pinned server renderer's layout (three header lines, 11-space details, the link at the end of an entry's last line, a day line at each change of day). Answers arrive after 120 ms (several frames), so the source's "Loading the Work Journal…" view lays out between reads as with a real node.
- Lists: no task-team fields, members `CONFIGURED`; a run's "No Work Journal" badge before the index has made the journals; in `memory_imported_source` an imported source "Office Mac (imported)".
- New run: **writer** (`agent_teams/home_lab_team_0c4a7e19/writer_5d2e8b31`), a Team member whose Team record cannot be read, known only by its folder (the server's `nameFromFolder`).
- Scenarios (new): `memory_index_unavailable` (the first status read of a page load fails, Retry reads it), `memory_index_start_fails` (not indexed; Index now is refused with an invented reason), `memory_imported_source`; existing: `memory_not_indexed`, `memory_meaning_running`, `memory_index_failed`, `memory_model_changed`, `memory_search_fails`, `empty`.
- Voice input in Search: `prototype/memory-search/memorySearchVoice.ts` plays the voice store's visible sequence on its own state for the `memory-search` target only (the product records from the microphone and transcribes in the desktop app's extension). Other voice targets keep the baseline's earlier inert stand-in.
- Agents: `prototype/source-observation/personal-settings-fixtures.mjs` gives the built-in Daily Assistant semantic memory as a personal setting (on; built-in value off) and answers the folder as the node does (`<memory>/semantic/<encodeURIComponent(id)>`, the memory folder invented); `plugins/00.prototype-state.client.ts` answers the folder after a Save or create with the box checked. A Save does not make a setting personal (unchanged known gap of `package-clone-auto-update-457`).

### Inventory and comparison (source `8430d9ef12` vs baseline, matched, 1440×900; 1024×768 for the narrow pass)

Conditions: Chrome driven by disposable Playwright scripts under `/tmp/r554` (nothing added to the repository), a fresh context per state, the same scenario on both sides, timezone UTC, the browser's language for en / zh-CN (the app's system locale mode). The pinned source is an exact `git archive` export of `8430d9ef12` (`autobyteus-web` and the four contract packages; `autobyteus-application-sdk-contracts/dist` copied from the source checkout, which builds it), dependencies installed from the source's lockfile, served by `nuxt dev --port 4556` with `BACKEND_NODE_BASE_URL` at the observation node (`prototype/source-observation/mock-node.mjs`, port 4557, the source's `generated/graphql.ts`) and a disposable hook that serves the same memory world (it imports `memoryDesignFixture.ts` itself and answers `memoryOperation` and the lists; the scenario comes from a file). Per state: the page area right of the left panel compared as screenshots (pixel difference), UI text with digits masked, the element signature (tag and classes of every visible element) and the final route.
Evidence: `evidence/memory-baseline-refresh-554/` (each image: baseline left, source right; `pixel-differences.txt` with every pair's differing pixels and the text/signature/route result of each state; `copied-files-audit.txt`; `baseline-only-voice-*.png`). "Identical" below: 0 differing pixels and the same text, signature and route.

| ID | Surface / state (checked now) | Result |
| --- | --- | --- |
| MR-01 | Browse: Agents, Agent Teams (no "Task team" tag), Agent Orgs, populated (`b01`–`b03`) | pass: identical |
| MR-02 | Browse empty (`empty`): the three tabs' empty states (`b04`) | pass: identical |
| MR-03 | Browse filter: a match and no match (`b05`) | pass: identical (1 px: the text caret) |
| MR-04 | An agent's runs, and the Unattributed runs page (`a01`, `a02`) | pass: identical |
| MR-05 | Team detail (runs with member groups, plain members) and Org detail (`t01`, `o01`) | pass: identical |
| MR-06 | Run inspector, Work Journal: the file rail, a closed file, Go to line in a 48,213-line file, Jump to day, "↑ earlier lines" (`i01`–`i05`); trailing raw-trace links de-emphasised | pass: identical |
| MR-07 | Raw Traces tab (`i06`) | pass: identical |
| MR-08 | A Team member's and an Org member's inspector (`i07`, `i08`) | pass: identical |
| MR-09 | Search centered (`s01`); results for a strong cue, screen by screen (`s02`, three screens), `bunny and tortoise`, `域名 自动更新` (`s03`, `s04`) | pass: identical |
| MR-10 | Words notes: none of the words found (amber), some not found (gray) (`s05`, `s06`) | pass: identical |
| MR-11 | A match opens the Work Journal at its lines with the found banner; Match 2 (`s07`, `s08`); a Team member's match (`s10`); a match low in the list opens at the top of the page (`s09b`) | pass: identical |
| MR-12 | A run known only by its folder: the Work Journal-only inspector (`s09`) | pass: identical |
| MR-13 | Search fails (Retry) (`s11`); "No matches" (`memory_model_changed`, words only) (`s12`); not indexed (`s13`); model changed notice (`s14`); meaning index running notice (`s15`) | pass: identical (`s15`: the spinner's phase) |
| MR-14 | Index: up to date; not indexed (Index now); building after Index now; built to "Up to date" after 95 s (`x01`–`x04`) | pass: same text, signature and route; pixels differ only in the spinner's phase, the progress the timer reached and the finish time |
| MR-15 | Index: meaning index running; failed with Try again and after it; model changed, the Rebuild confirmation, rebuilding (`x05`–`x07`) | pass: as MR-14 |
| MR-16 | Index status cannot be read: the error with Retry, then the index (`x08`); Index now refused: the reason under the steps (`x09`) | pass: identical |
| MR-17 | Reduced motion: the still ring (`x10`); the Index tab's badge while building, seen from Browse (`x11`) | pass: identical (`x11`: the percentage the timer reached) |
| MR-18 | No Work Journal yet with the link to Index, and the link (`j01`, `j02`); an imported source's run: "No Work Journal" (`j03`); Browse badges before the build (`j04`) | pass: identical |
| MR-19 | zh-CN: Browse, search with a words note, a match's Work Journal, Index (model changed), No Work Journal yet, Team detail, No matches (`z01`–`z07`) | pass: identical |
| MR-20 | 1024×768: a match's Work Journal (file select instead of the rail), results (`n01`, `n02`) | pass: identical |
| MR-21 | Voice input in Search (desktop window): the microphone, Starting, Recording with Cancel recording, Transcribing, the transcript in the box, cancel, Search (en, zh-CN) | baseline only (`baseline-only-voice-*`): the source harness has no desktop window or microphone; the button and status line are the source's components, the capture is scripted (see Simulation) |
| AS-01 | Agent detail: Semantic memory On with the folder (Daily Assistant), Off (Research Assistant); zh-CN both (`g01`, `g02`, `g08`, `g09`) | pass: identical |
| AS-02 | Agent editor: the Semantic memory field with Personal and "Reset to the built-in setting"; the field off on a package agent; the create form; zh-CN (`g03`, `g04`, `g07`, `g10`); the note under the title names semantic memory | pass: identical pixels and text; the signature differs only in the Runtime select's `disabled:` classes (see Known gaps) |
| AS-03 | Check the box and Save: the detail page shows On with the folder (`g05`); Reset: the box off, the mark gone (`g06`) | pass: identical (`g06`: as AS-02) |
| AS-04 | The rest of the baseline (desktop routes, the phone, the Android start screen), design layers on and off | load-and-look: 16 routes render, no page error |

### Known gaps

- **Not refreshed though the range changed it** (outside this refresh's scope; a decision for the Product UI/UX Designer): `components/launch-config/RuntimeModelConfigFields.vue` (autobyteus-9: the model list's refresh control and the runtime select's locked state; the agent editor shows it, and its Runtime select's `disabled:` classes differ, with no visible difference while it is enabled), `stores/memorySyncStore.ts` and the `memorySyncSettings` catalog (Settings → Memory Sync's per-file failures), the left panel's workspace tree, and the other changes of the range.
- The source side's left panel shows the observation node's run-history answer rejected by the newer source's schema (an error text); it lies outside the compared page area and outside this refresh.
- MR-21 (voice input) is shown by the baseline only. Elsewhere voice targets (composer, Projects) keep the baseline's earlier inert stand-in: their microphone does nothing.
- The index build is accelerated (about 85 s); progress numbers, the spinner's phase and the finish time differ between the sides by timing only.
- A Save of the editor does not make a setting personal (the node decides that in the source); Reset is the scripted outcome.
- Edits under `prototype/` (and `plugins/`) are not always picked up by the running dev server; restart it after changing them.
- Names, IDs, runs, journals, search results, the memory folder, the imported source, the transcript and the reasons in the error states are illustrative. Real memory, real search, the real index and real transcription were not validated. `typecheck`, `lint` and tests were not run (design work).

---

## Scoped refresh `phone-baseline-refresh-279` (the phone; still current for `/mobile`)

**The phone (`/mobile`: the run list and its ⋮, the run screen, its ⋮ menu and views, Settings, the VNC Viewer) now reflects `origin/personal@f7b4d68711a0d0aa11ee3802b1264293d1c4ae8c`** (release 1.5.13; selected frontend `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web`, read only; the pin is the explicit constraint of the request, verified with `git rev-parse`). Every desktop surface keeps its earlier pin (whole frontend `d74f75a51a` and the scoped exceptions listed in the next section). The browser pairing page and the design's Android start screen keep their accepted state.

### Status

- Status: `Completed`, a candidate: uncommitted changes in the ticket worktree; the Bootstrapper made no commit. Integration into the default branch `personal` follows the Product UI/UX Designer's acceptance.
- Request type: Refresh (scoped, explicit), from the Product UI/UX Designer for `ios-demo-mode-279` ("Apple reviews the current build"): bring `/mobile` to UI parity with `origin/personal@f7b4d68711`; source wins where a phone surface shipped since `e4f4b3e176`; keep accepted design-only changes without a source equivalent; desktop stays at its pins.
- Next expected action: the Product UI/UX Designer reviews and accepts, commits, integrates into `personal`, then merges `personal` into `design/ios-demo-mode-279` (ticket `tickets/in-progress/phone-baseline-refresh-279/product-ticket.md`).

### Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`). Ticket branch / worktree: `design/phone-baseline-refresh-279` / `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-baseline-refresh-279`, dedicated to this ticket. Accepted design base: `fc68a7a4d249029d672d6b398b6d6ce2835cbbdc` (worktree `HEAD` the same; the canonical checkout was not touched). Bootstrap candidate: the worktree's uncommitted changes (no commit).
- Previous phone pin: `e4f4b3e1765669cf2c411652770199234ff6c214` (refresh `phone-run-screen-baseline-refresh-506`), then the approved design `phone-conversation-readability-506` on top of it.
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, `corepack pnpm dev --port 4279`, then `http://localhost:4279/mobile` at 412 CSS px. `package.json`, `pnpm-lock.yaml`, `nuxt.config.ts` unchanged. Entries and starting states: `ui-reference-runbook.md`, section "phone-baseline-refresh-279".

### What the source changed (`e4f4b3e176..f7b4d68711`, phone files) and what was done

The diff touches 173 files of `autobyteus-web`; the phone's import closure (from `pages/mobile.vue` and `components/mobile/**`) holds 65 of them. Shipped for the phone: autobyteus-506 built in autobyteus-458 (the phone conversation layout), autobyteus-525 (one phone-wide Text size, the run list's ⋮), autobyteus-534 (three steps, a "Text size" header, Settings last in the run's ⋮), autobyteus-522 (Settings for every run, a run on another node says so), autobyteus-448 (an idle agent with running background tasks), the VNC Viewer's Control-mode Keyboard and Clipboard in the status row, the background tasks' end reasons and the restart reminder's local time.

Copied unchanged from `f7b4d68711` (UI code; 38 files `cmp` identical, audit `evidence/phone-baseline-refresh-279/copied-files-audit.txt`): `MobilePairedShell`, `MobileRemoteAccessShell`, `runList/MobileOnThisPhoneMenu` (new), `runList/MobileRunList`, `runList/MobileRunRow`, `runScreen/MobileRunMenu`, `runScreen/MobileRunTargetView`, `views/MobileBackgroundTasks`, `views/MobileNodeDesktop`; the conversation files `AIMessage`, `UserMessage`, `EventMonitorBrowseAssistantRow`, `SystemTaskNotificationSegment`, `AgentUserInputTextArea`, `assets/css/phone-conversation.css`, `assets/css/phone-text-size.css` (new); `useMobileNavigation`, `useBackgroundTaskPanelView`, the AgentBackgroundTaskView query; the Text size code (`display/fontSize/phoneTextSizeSteps.ts`, `appFontSizeDom.ts`, `stores/appFontSizeStore.ts`); `utils/agentActivityPresentation.ts`, `backgroundTaskEnd.ts`, `restartReminderLocalTime.ts`, `workspaceStatusDotPresentation.ts`, `workspaceTeamAggregateStatus.ts`, `utils/mobile/mobileRunStatusLabel.ts`, `mobileRunSubjectLine.ts`, `mobileRunSettingsScope.ts`; the types `AgentRunState` (the background count), `backgroundTask`, `backgroundTaskView`, `segments`; the catalogs `mobileOnThisPhone` and `mobileSettings` (en, zh-CN). Added to existing catalogs: the two imports per locale and the `workspace.agentActivity.*` keys (existing keys keep their text).

Two files are the source's with a named change:
- `components/workspace/agent/AgentEventMonitor.vue`: the source's, with the design-only `AgentReconnectComposerNotice` re-applied (two lines, as before).
- `components/mobile/views/MobileRunSettings.vue`: the source's template and script unchanged except three imports, which point at `prototype/mobile-runs/mobileRunSettingsStore.ts` (`useExistingRunConfigStore`, `useRunStopAction`, `mobileRunSettingsScope`). The source reads and saves through the desktop's saved-run settings store, which on the desktop of this UI reference keeps its earlier pin.

Shared files that the desktop also renders: the conversation components, `phone-conversation.css` (phone only by its `.phone-conversation` class), `workspaceStatusDotPresentation` (same classes for every status without background tasks), `appFontSizeStore` (the desktop branch unchanged). The desktop's own files from the diff (the workspace tree rows, `StatusDot`, `BackgroundTaskPanel`, `runStatusStore`, the stores and services) were not taken. The source's `plugins/06.appFontSize.client.ts` is represented by its phone branch only (`plugins/06.phone-text-size.client.ts`): the desktop branch is not run, so the desktop keeps its pin.

What changed for the user (source wins): the run list's header has a ⋮ whose menu is **Text size** with three "A" buttons (Standard, Large, Largest); a step applies at once to every phone screen through the root font size, stays chosen on the phone and survives a reload. The run's ⋮ is Artifacts, Files, Messages (members), Activity, VNC Viewer (with a node desktop), **Settings** last, and no Text size block. **Settings** (every run): the subject line with the run's activity; a run the node holds (idle or working) shows the small red stop icon and locked rows; a stopped run's Runtime and Model rows and Save; the node's refusal in its words, with Save off until another choice; a run on another node shows "This run is on <node>. Its runtime and model can be changed only on that node." and no Save. **448**: an idle agent with running background tasks shows "Background task running" / "N background tasks running" with a steady blue dot on its row, its run screen and its Settings; a Team row shows its agents' sum unless busy. **Activity** shows an ended task's end line ("Stopped: it reached its time limit — not a failure of the command" and the two others). **VNC Viewer** in Control: Keyboard and Clipboard sit at the end of the status row. **Another agent's message** shows the desktop's arrow and message line again (the source's version).

### Reconciliation with accepted design-only changes

- `phone-conversation-readability-506` (approved design of autobyteus-506 and autobyteus-458 on `e4f4b3e176`): the source has since shipped both, differently in places; the source version wins everywhere. Replaced: the four-step Text size in the run's ⋮ (Small 15, Standard 17, Large 19, Largest 21 px, conversation only; `composables/mobile/usePhoneTextSize.ts`, deleted) by the source's three steps in the run list's ⋮, scaling every phone screen; the design's Settings screen by the source's (localized words, the remote-run sentence, a held idle run shows the stop icon, the stop through the run's own stop, the refusal in the server's words `'<model>' is not offered by <Runtime> now. Refresh the model list and choose again.` with straight quotes); hiding another agent's message arrow and message line (the source keeps them). Kept because they are the source's too: the 388 px column, the turn header, 17 px Standard at a 1.5 line height, the composer's lower corners. The design's starting state `mobile_settings_refused` is kept as the way to see the refusal.
- `agent-definition-reconnect-ui` (design-only, no source equivalent): preserved (re-applied in `AgentEventMonitor.vue`).
- `one-step-phone-pairing`, the `/android` start screen and its simulated bridge, New run's design catalog of agents: untouched.

### Simulation beneath the UI (no backend; every value is invented)

- `prototype/mobile-runs/mobileRunSettingsStore.ts` (new): the selection is the open run's own config; "the node holds the run" is its status (a Team or Org run by the run's status); Save writes the config back after 300 ms; with `mobile_settings_refused` the first Save is refused in the node's words (`autobyteus-server-ts/src/llm-management/services/run-model-selection-refusal.ts`) and Save stays off until another choice, as the source's store does for a `MODEL_UNAVAILABLE` answer; the stop (400 ms) marks the run, and a Team's or Org's members, stopped; the scope answers `remote` for a run the simulated run tree names as another node's (the UI reference holds a peer's run as a local run underneath).
- `prototype/source-observation/mobile-world.mjs`: background tasks for an idle delegated agent (Agent Package Creator, two running), a Team member (`mx-set-0002-implementation_engineer`, one; its Team row shows the sum), and a fourth task of the rich run stopped at its time limit (`endReason: time_limit`); `backgroundTasksRunningOf(node)` counts the running ones. The rich run (Daily Assistant, idle) has one running task.
- `stores/mobileRunTreeStore.ts`, `utils/mobile/mobileRunListRows.ts`: rows carry `backgroundTasksRunning` where the product reads it: a listed agent run's from its live context in this window (so a listed run shows it after it was opened, as in the source), a delegated row's from the run status, a Team's as the sum by the source's Team rule; a run stopped from Settings shows Stopped.
- `composables/mobile/useMobileRunOpening.ts`: an opened run the node holds shows its status (idle or running; before this refresh only running) and its running background task count, as its stream's status would carry them.

### Inventory and comparison (source `f7b4d68711` vs baseline, matched, 412×915 CSS px, device scale 2; 360×780 for the narrow pass)

Conditions: Chrome driven by disposable Playwright scripts under `/tmp/r279` (nothing added to the repository), a fresh context per state, the same paired session ("Embedded Node"), the same world. The pinned source is an exact `git archive` export of `f7b4d68711` (`autobyteus-web` and the four contract packages, their committed `dist`), served by `nuxt dev --port 4508` with `BACKEND_NODE_BASE_URL` at the observation node (`prototype/source-observation/mock-node.mjs`, port 4507, the source's `generated/graphql.ts`) and a disposable hook serving the same world: run-status answers with background counts, held runs answered as active, the node's model options and Save answers (and the refusal while a flag file exists), the fake VNC server. Where the observation node plays no agent stream, the source side's opened run gets in the page the same synthetic status, count and rich conversation the baseline's simulation gives it ("seeded" below).
Evidence: `evidence/phone-baseline-refresh-279/` (each image: baseline left, source right; `pixel-differences.txt` the differing pixels of each pair; `copied-files-audit.txt`). "Identical" means the difference is only clock-dependent text (ages, times of day) or an animation phase (spinner, pulsing dot).

| ID | Surface / state (checked now) | Result |
| --- | --- | --- |
| PR-01 | Run list with the header ⋮; the "On this phone" menu (Text size header, three steps, Standard chosen); Large chosen; Largest chosen and the menu closed; Largest after a reload | pass: identical (01–05) |
| PR-02 | The run list at Large (rails and indents in rem follow the avatars) | pass: identical (06) |
| PR-03 | Rows' activity: Agent Package Creator "2 background tasks running" (steady blue dot), the Software Engineering Team row with a member's task (blue dot, Team rule), running rows pulsing; the listed Daily Assistant green until opened, blue after | pass: identical (01, 28; dot `data-status="background"`) |
| PR-04 | Run screen of an idle run with one running task: "Background task running", blue dot; its ⋮ (Settings last, no Text size) | pass: identical bar and menu (07, 08; the conversation behind sits at another scroll offset, see PR-05) |
| PR-05 | The rich conversation screen by screen at Standard (5 screens) and Largest (6 screens): the source's `phone-conversation.css`, another agent's message with its arrow and line | pass: pixel-identical (24–27, `pixel-differences.txt`: 0–130 px, the spinner) |
| PR-06 | Activity: four background tasks (Running, Completed exit code 0, Failed exit code 1, Stopped with the time-limit line) above the tool calls | pass: identical (09; times of day differ) |
| PR-07 | Settings of a held run (seeded): subject line with the activity, stop icon, rows locked, Save off | pass: pixel-identical (10) |
| PR-08 | Settings of a stopped run; the Model sheet; a model with settings chosen (Thinking, Advanced, Save on); Save → back to the conversation | pass: pixel-identical (11–15) |
| PR-09 | Save refused (`mobile_settings_refused` / the node's refusal): the red card in the node's words, Save off; then another runtime and model: card gone | pass: pixel-identical (16, 17) |
| PR-10 | Another runtime chosen: the model is cleared ("Choose"), Save off | pass: pixel-identical (18) |
| PR-11 | Stop from Settings: Stopped, the stop icon gone, rows open | pass: pixel-identical (19) |
| PR-12 | VNC Viewer: View only; Control with Keyboard and Clipboard in the status row; the Clipboard sheet | pass: pixel-identical (20, 21; 412 px) |
| PR-13 | 360 px at Largest: the On this phone menu; the VNC Viewer in Control | pass: identical (22, 23) |
| PR-14 | Settings of a run on another node (`docker`): the sentence, no rows, no Save | baseline only (29): the source harness cannot open a peer's run (`/ws/peer-run`), see Known gaps; the screen is the source's component and its scope rule |
| PR-15 | Run screen of a delegated agent with two tasks: "2 background tasks running · in Project Task Manager" | baseline only (30): the source harness does not open a delegated agent's row; the same subject line was compared on PR-04 |
| PR-16 | Unchanged phone surfaces (Files, Artifacts, Messages, New run, connection sheet, run list states) | unchanged files; seen on the way (list, run screen, menus), no page error. Accepted evidence: next section, PH-01…PH-16 |
| PR-17 | Desktop routes `/workspace`, `/chat`, `/agents`, `/agent-teams`, `/settings`, `/nodes`, `/integrations`, `/projects`, `/memory`, `/android` | load-and-look: render, no page error, root font size 16 px and no `data-phone-text-size` |

### Known gaps

- PR-14 and PR-15 are shown by the baseline only (harness limits named in the rows). Both are the source's components; under them only the simulated peer and delegated runs differ.
- After a Save, reopening Settings on the source harness shows the earlier model because the harness does not keep the Save; the baseline shows the saved model, as a node that keeps it does. The source's own result handling was compared up to the return to the conversation (PR-08).
- Opening the Model sheet (Settings and New run) logs `llmStore.refreshCatalog is not a function` in the baseline: the shared model rows call an action the desktop-pinned catalog store does not have (since the previous refresh). Nothing visible differs (the sheets are pixel-identical); the open-time catalog re-read does not happen.
- Team and Org Settings (a member's scope, a Team or Org stop) are simulated and seen on the baseline; the source side was compared on an agent run.
- Edits under `prototype/` are not always picked up by the running dev server; restart it after changing them.
- Names, titles, models, times, counts and the invented desktop picture are illustrative. Real runs, statuses, model lists and saves were not validated. `typecheck`, `lint` and tests were not run (design work).

---

## Scoped refresh `phone-run-screen-baseline-refresh-506` (superseded for the phone by `phone-baseline-refresh-279` above)

**The whole-frontend pin is still `d74f75a51ab7dc47d42a13f33e0f943c3a230ad7`, with the earlier scoped exceptions unchanged (Settings menu and GitHub card `e4bebdc858`, Manage Nodes `3b9dc912a1`, personal settings, update switch and required tools `f78b60dddd`).
The phone (`/mobile`: the run list, the run screen, its ⋯ menu and views, New run, the connection sheet) now reflects `origin/personal@e4f4b3e1765669cf2c411652770199234ff6c214`** (release 1.5.13-beta.7; selected frontend
`/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web`, read only, `HEAD` = `origin/personal` = `e4f4b3e176`, the frontend directory clean). The browser pairing page (`MobilePairingBootstrap`) and the design's Android start screen (`/android`) keep their accepted state.

- Request: Refresh (scoped), selected by the Product UI/UX Designer, ticket `phone-run-screen-baseline-refresh-506`, branch `design/phone-run-screen-baseline-refresh-506`, worktree
  `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-run-screen-baseline-refresh-506`, accepted design base `b017f0881e5e62551a1774dd40f95e00c6d655a4` (worktree `HEAD` the same). Design repository `/Users/normy/autobyteus_org/autobyteus-web-design`.
- Status: `Completed`, a candidate: uncommitted changes in the ticket worktree; the Bootstrapper made no commit; integration into the default branch follows the Product UI/UX Designer's acceptance. Items the source side did not exercise are listed under "Known gaps"; none is a known UI parity difference.
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, `corepack pnpm dev --port 4506`; entries and starting states in `ui-reference-runbook.md` ("phone-run-screen-baseline-refresh-506"). `package.json`, `pnpm-lock.yaml`, `nuxt.config.ts` unchanged.

### What the source changed (range `d74f75a51a..e4f4b3e176` for the phone) and what was done

The baseline's phone was the autobyteus-277 *design* (`MobileRunsScreen`, `MobileRunScreen`, `MobileChat`, `MobileResults`, … driven by `mobileRunTreeStore`). The source shipped the phone as `components/mobile/{runList,runScreen,views,newRun,connection}/*`, `MobilePairedShell`, `MobileBottomSheet`,
`MobileScreenBar` and `pages/mobile.vue` (autobyteus-277, 407, 426, 432, 433, 435, 436, 437, 450, 461, 471, 472, 473), and changed the shared conversation, composer and file-viewer components. Where the source implements a surface the design had made, the source version wins (refresh policy).

Copied unchanged from `e4f4b3e176` (UI code; `cmp` identical; 112 files, audit in the evidence folder): every `components/mobile/**` screen above (the old design screens are deleted), `MobileRemoteAccessShell`, `pages/mobile.vue`; the conversation and viewer components the diff touched
(`UserMessage`, `InterAgentMessageSegment`, `SystemTaskNotificationSegment`, `MarkdownRenderer`, `MessageAttachmentThumbnail`, `FileViewer` and its viewers, `AgentConversationFeed`, `ArtifactContentViewer`, `CollaborationMessageReferenceViewer`, the composer's `ContextFilePathInputArea`/`ContextFileErrorLines`,
`ModelListRefreshControl`, `SearchableGroupedSelect`, `SystemInstructionActivityItem`); the phone's composables (`useMobileNavigation`, `useMobileSubjectRestore`, `useMobileRouteRunSync`, `useMobileRunSetupController`, the file, attachment, download and zoom composables, the node-desktop composables, `useVncSession`,
`useBackgroundTaskPanelView`, `useTargetConversation`, `useRemoteRun*`, `useContextAttachmentComposer`, `useMarkdownSegments`, `useEventMonitorFilePreview`, `useAuthorizedObjectUrl`), their utils and types, `stores/mobileNodeSessionStore`, `stores/mobileRunOpeningStore`, `stores/contextFileUploadStore`,
`stores/agentBackgroundTaskStore`, `types/node.ts` and `utils/nodeEndpoints.ts` (the node desktop's stream endpoint), and the new localization keys (`mobileNodeDesktop.ts`, plus the keys the source added to `agentInput.generated`, `chat`, `workspace`, `workspace.generated`; existing keys keep their text).
Nothing in the data layer of the desktop (run history, streaming, hydration, the run tree) was taken from the new source: the desktop surfaces keep their accepted state. The conversation, composer and file-viewer components are shared with the desktop's run screen, so they now show the source's current version there too.

What changed for the user (from the source, shown by the copied components): the phone is **your runs with their delegated work** (a run row, its Team/agent/peer rows, "Show older (N)", the round "+"); a **run screen** with the status line ("Idle · in <parent>", "Not reachable"), the open run's conversation and composer; the **⋯ menu** (Artifacts, Files, Messages for a Team or Org member, Activity, VNC Viewer when the paired node has a node desktop);
**Activity** with the run's background tasks above its tool calls (autobyteus-473); **Files** (folder tree, search, a file's viewer, node files, message attachments) and **Artifacts**; **Messages** with a reference's full-screen viewer; the **VNC Viewer** (View only / Control, Keyboard, Clipboard, Fit/Fill, Full screen); **New run** (Agent, Folder, Runtime, Model sheets, Thinking, Advanced, Auto approve tools);
the **node sheet** (name, state, check, Switch node in the app, "Unpair from <node>") and the unpair confirmation; "Connected to <node> · Opening your runs…" after pairing; the run list's states (loading, empty, error, node not reachable, Phone access off, the unsupported notice).

### Reconciliation with accepted design-only changes (shared refresh policy)

- `mobile-experience-redesign` (the phone's design layer): its screens are replaced by the source's (the source version wins). Its data (`prototype/mobile-runs/mobileRunsFixture.ts`) is kept as the phone's synthetic world and moved to `prototype/source-observation/mobile-world.mjs` so the observation node can serve the same world to the pinned source.
- `one-step-phone-pairing` (accepted design): the browser pairing page and the Android start screen are untouched (only the session's storage key and shape follow the source's: `autobyteus.remote_access.mobile_session`, `entryId`, `nodeName`). The source's connection sheet already carries the design's **Switch node** (through the app's `window.AutoByteusShell`); the design's `/android` route now installs a simulated bridge
  (`plugins/11.android-shell-bridge.client.ts`), so the sheet shows it in the app and not in a plain tab, exactly as the source does.
- `agent-definition-reconnect-ui` (design-only, no source equivalent): preserved; its two additions to shared files (`AgentReconnectComposerNotice` in `AgentEventMonitor.vue`, `AgentMissingErrorCard` in `ErrorSegment.vue`) were re-applied on top of the source's `AgentEventMonitor.vue` (`ErrorSegment.vue` is unchanged). New run's Agent sheet lists the design layer's catalog agents (about forty) where the source lists only the node's own: that is the accepted design layer, not a parity difference.
- No other accepted design change touches the copied files (checked against `d74f75a` for each overwritten file).

### Simulation beneath the UI (the UI reference has no backend; every value is invented)

- The screens are the source's own components. Under them: `stores/mobileRunTreeStore.ts` (the world's runs as the phone's rows, folds, "Show older"), and stand-ins named like the product's stores and composables, so the copied screens import them unchanged: `stores/runListStore.ts`, `stores/runTreeStore.ts` (which agent runs another node runs),
  `stores/runStatusStore.ts` (the peer Retry), `composables/mobile/useMobileRunTree.ts`, `composables/mobile/useMobileRunOpening.ts` (tap → pending "Opening…" → the run opens through the baseline's own stored-run open → commit or fail), `composables/runHistory/useRunHistorySectionLoad.ts` (the first read answers by the scenario), `services/liveStreamLifecycle/closeAllLiveStreams.ts`,
  `utils/runListProjection.ts` and `utils/mobile/mobileRunListRows.ts` (row types and keys only). The product builds these from the node's run history and the server's run trees and run-status stream; none of that was ported.
- `prototype/source-observation/mobile-world.mjs` (new, plain data and functions): the runs and their trees, the rich conversation (a `Conversation` built in the page: the node's stored run has no such mix), projections of the other runs, Activity, background tasks, a participant's Team messages, file changes (Artifacts), the workspace search, a Team's stored execution tree.
  `prototype/mobile-runs/mobileRunsFixture.ts` answers the node's GraphQL reads for it from `utils/apolloClient.ts` (no longer a design-only layer; `designOnlyLayers` does not switch it off).
- `prototype/mobile-runs/mobileNodeRest.ts`: the node's answers to the phone's credential check, its public status, its node desktop (`/rest/node-desktop`) and a media file, by scenario. `prototype/source-observation/fake-rfb.mjs`: a minimal VNC server (one frame of an invented desktop, no input) played by the local WebSocket (`plugins/00`), so the VNC Viewer connects and shows a picture.
  `prototype/mobile-runs/mobileMessagesView.ts` + a one-line wrap in `stores/activeContextStore.ts`: a member's Messages rows (the product loads them with `collaborationParticipantMessages`).
- `plugins/00.prototype-state.client.ts`: `mobileNodeSession` and `mobileRunOpening` run the source's own code; the phone's screens are routes of one page, so the snapshot of the page is not re-applied on a route change within `/mobile`; the phone reads an opened workspace file and runs the workspace search through the source's own actions; the node desktop's stream is the fake VNC server;
  the seeded session follows the source's storage key. `components/mobile/MobilePairingBootstrap.vue` (the design's pairing page) writes that session and reloads the store.
- Server-side outcomes are scripted: a draft's first send, Retry on a down peer (stays down), the node desktop (View only, never any input), Create run (a draft run on the node).

### Starting-state selection (scenarios)

Set in the browser console, then reload (see the runbook for the list): `localStorage.setItem('autobyteus.prototype.scenario', '<name>')` with `mobile_runs_loading`, `mobile_runs_empty`, `mobile_runs_error`, `mobile_runs_node_offline`, `mobile_phone_access_off`, `mobile_session_revoked`, `mobile_node_desktop`, `mobile_node_desktop_busy`. The default is the populated list with the rich run.

### Inventory and comparison (source `e4f4b3e176` vs baseline, matched, 412×915 CSS px, device scale 2)

Conditions: the same browser (Chrome driven by a disposable Playwright script under `/tmp`, nothing added to the repository), one fresh context per state, the same paired session (node name "Embedded Node"), the same world. The pinned source is an exact `git archive` export of `e4f4b3e176` (`autobyteus-web` and the four contract packages, their built `dist` copied;
scratch `/tmp/r506/src`), served by `nuxt dev --port 4508` against the observation node (`mock-node.mjs`, `PROTOTYPE_MOCK_PORT=4507`, `PROTOTYPE_SCHEMA_PATH=<source>/generated/graphql.ts`) with a disposable hook (`PROTOTYPE_MOCK_HOOK=/tmp/r506/hook/hook.mjs`: it serves the same world as the node's GraphQL answers, run tree rows and `/ws/run-status`, `collaborationParticipantMessages`, file changes, the Team and Org inspections and the fake VNC server).
Compared per component and state: the screenshots side by side and a pixel difference of each pair (a pair is "identical" when the difference is nothing but clock-dependent text: the ages "2m/6h", times of day, a spinner's rotation). Where the source needed a state its node harness cannot play, the way is named in the row.
Evidence: `evidence/phone-run-screen-baseline-refresh-506/` (each image: baseline left, source right; `NN-name.png`; `pixel-differences.txt` has each pair's differing pixels, `copied-files-audit.txt` the byte audit). The rich conversation is set in the page on the source side (the observation node's stored run cannot carry the mix of segment types: `agentContexts` run's conversation, the same `Conversation` object the baseline's open sets).

| ID | Surface / state | Result |
| --- | --- | --- |
| PH-01 | Run list, populated: a run with delegated work (Team, agent, peer Team and agent on `docker`, a Team on `office-mac` that does not answer), an Org with members, "Show older (8)" opened (13 listed runs, full height) | pass: identical (1,559 of 4.28 M px differ: the ages "2m/6h" and the like) |
| PH-02 | Run list states: loading, empty ("No runs yet"), error ("Couldn't load your runs." + Retry) | pass: identical (the source's empty state is shown after setting `runHistory.loading` false in the page: in the observation node its history poll keeps `loading` set, the state itself is the same component; pixel difference 0) |
| PH-03 | Node state: not reachable (banner "Can't reach Embedded Node." + Check), Phone access off, the unsupported-route notice | pass: identical |
| PH-04 | Run screen header: name, status line ("Stopped", "Stopped · in <parent>" for a Team member), the ⋯ menu per target kind (Artifacts, Files, Activity; Messages for a member; VNC Viewer only with a node desktop) | pass: identical (agent run, Team member, Org member; the agent run's conversation sits 24 px lower on the source side only because its conversation was set in the page after the open) |
| PH-05 | The conversation of the rich run, top to bottom (6 screens of 694 px): user message with three attachment chips, think, text, tool-call cards (success, error), terminal, edit-file, write-file, a running terminal card, markdown (headings, numbered and bulleted lists, inline code, three code blocks, table, quote), image, error segment with Show Details, user message, inter-agent message, system task notification, text | pass: pixel-identical (243 px of the spinner differ) |
| PH-06 | The composer: placeholder, Context Files row, send button; "Type a message…" on a draft; typed text; after the first send | pass: identical |
| PH-07 | Run screen "Opening…" and a row that cannot open (a Team on a node that does not answer stays on the list); reload on a run screen restores it | pass: same outcome both sides |
| PH-08 | Activity: background tasks (Running, Completed, Failed, counts, times) above the tool calls (success, error with its text, terminal with Show details, executing) | pass: identical (task times differ by the clock) |
| PH-09 | Artifacts: the list of the run's files; an opened markdown artifact | pass: identical |
| PH-10 | Files: the folder, a subfolder with its breadcrumb, a file's viewer, the search with a result | pass: pixel-identical |
| PH-11 | Messages (a Team member: From/To rows, times, reference files) and a reference's full-screen viewer | pass: identical (times differ by the clock) |
| PH-12 | VNC Viewer: connected, View only (the picture); too many viewers (Retry) | pass: pixel-identical (connected); identical (refused) |
| PH-13 | New run: the form with its defaults, the Agent, Folder and Model sheets, Create run (the draft's run screen), typed message, the first send (the user message shows) | pass: identical, except the Agent sheet's list (design catalog, see reconciliation) |
| PH-14 | Connection sheet (Connected, check icon, Checking…, Unpair from <node>), the unpair confirmation, the pairing screen after Unpair | pass: identical |
| PH-15 | In the Android app: the sheet's "Switch node · N nodes on this phone", the app's node name; Switch node returns to the app's node list | pass: the source's component with a simulated bridge (the real app is native) |
| PH-16 | After pairing: "Connected to <node>" then the run list | pass: the source's component; played on the baseline ("Connected to Office Mac · Opening your runs…", then the list); the source's own pairing needs a real node |
| PH-17 | The rest of the baseline (desktop routes, Android start screen, pairing page) | unchanged: load-and-look pass of ten routes (`/workspace`, `/chat`, `/agents`, `/agent-teams`, `/settings`, `/nodes`, `/integrations`, `/projects`, `/memory`, `/android`), no page error |

### Known gaps

- The reachable peer run's screen (the remote chip beside the run name, the other node's name in the composer placeholder) and the unreachable peer's notice with Retry are shown by the baseline only: the pinned source opens a peer's run on the peer-run stream (`/ws/peer-run`), which the observation node does not play. Both are copied components (`RemoteNodeChip`, `RemoteRunNotice`, `useRemoteRunView`).
- An Org member's run screen was compared at its menu (Artifacts, Files, Messages, Activity). The source harness shows its own invented Org rows, whose "in <Org>" parent line did not appear for the harness's ids; the baseline shows the line. The Org member opens as a Team member in the baseline (the same screens).
- Not exercised on the source side, because they are copied components with nothing simulated under them that differs: the VNC Viewer's Control mode, Keyboard, Clipboard, Fit/Fill and Full screen; the PDF and image zoom in the file viewer, Download; the composer's upload progress and refusals; a file a conversation names opening in the Files screen. The fake VNC server plays View only and a picture; it takes no input.
- The pairing page is the design's, not the source's (`MobilePairingBootstrap`); it was out of this refresh's scope.
- The agent catalog of New run's Agent sheet (design layer) and the Org rows' invented ids are illustrative. Names, titles, times, counts, the invented desktop picture and the media picture are illustrative.
- The simulated run list, trees, statuses and opens are not the product's run history, run tree store or run-status stream; none of those was validated.
- `typecheck`, `lint` and tests were not run (design work).

---

## Scoped refresh `package-clone-auto-update-457` (read this first)

**The whole-frontend pin is still `d74f75a51ab7dc47d42a13f33e0f943c3a230ad7`; the Settings menu and GitHub card still reflect `e4bebdc858`, Manage Nodes `3b9dc912a1`. Three
surfaces now reflect `origin/personal@f78b60dddd0d1a3db97dfbf8b4bced3b61549010`** (release 1.5.13-beta.2; selected frontend
`/Users/normy/autobyteus_org/autobyteus-worktrees/package-clone-auto-update-457/autobyteus-web`, read only, `HEAD` = `f78b60dddd`, no uncommitted frontend change): (1) the Agents, Teams and
Orgs editors' personal settings, (2) the automatic-update switch and update notifications of Agent packages and Skill sources, (3) the Integrations required-tools row. Everything outside them is
unchanged. Everything below this section still describes the earlier pins.

- Request: Refresh (scoped), ticket `package-clone-auto-update-457`, branch `design/package-clone-auto-update-457`, worktree
  `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/package-clone-auto-update-457`, accepted design base `0341b3af9f1eca8b557765fea6a6ac00739edbae` (worktree `HEAD` `d1ed2987`, the ticket-open commit).
  Design repository `/Users/normy/autobyteus_org/autobyteus-web-design`.
- Status: `Completed`, a candidate: uncommitted changes in the ticket worktree; the Bootstrapper made no commit; integration into the default branch follows the Product UI/UX Designer's acceptance.
- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, `corepack pnpm dev --port 4570`; entries and scenarios in `ui-reference-runbook.md` ("package-clone-auto-update-457"). `package.json`, `pnpm-lock.yaml`, `nuxt.config.ts` unchanged.

### What the source changed (range `d74f75a51a..f78b60dddd`, the scoped files) and what was done

Copied unchanged from `f78b60dddd` (UI code; `cmp` identical to the source file): `components/definitions/PersonalSettingsNote.vue`, `PersonalSettingMark.vue` (new), `components/agentOrgs/AgentOrgPersonalSettings.vue` (new),
`components/agents/AgentDefinitionForm.vue`, `AgentDetail.vue`, `AgentDefinitionDetailSections.vue`, `components/agentTeams/AgentTeamDefinitionForm.vue`, `components/agentOrgs/AgentOrgExperience.vue`,
`components/launch-config/DefinitionLaunchPreferencesSection.vue` (the runtime/model mark and Reset; a consumer the request did not name), `composables/usePersonalSettingReset.ts`, `types/personalSettings.ts`,
`localization/messages/{en,zh-CN}/personalSettings.ts` (+ one import and one spread line in each locale's `index.ts`), the three definition stores (`agentDefinitionStore`, `agentTeamDefinitionStore`, `agentOrgDefinitionStore`: the Reset actions) and the six
GraphQL documents they use (`personalSettings`, `personalSettingsBase` fields; the three Reset mutations);
`components/notifications/{AutoUpdateSwitch,NotificationRow,NotificationSection,NotificationCenter}.vue`, `components/skills/SkillSourceRow.vue`, `localization/messages/{en,zh-CN}/updateNotifications.ts`, `stores/updateNotificationsStore.ts`;
`components/integrations/IntegrationToolsRow.vue` (new).
Also copied because the files above need them (the same source change, **not asked for, the app's own switch**, autobyteus-356): `stores/appUpdateStore.ts`, `shared/appUpdateTypes.ts`, `types/electron.d.ts`, `components/layout/SidebarNotificationsEntry.vue`
(counts the automatic outcomes of every kind). `vendor/autobyteus-agent-presentation-contracts` gets the source's `agentRuntimeName` (`src/agent-runtime-names.ts`, `dist/agent-runtime-names.*`, the index export) because `AgentDefinitionDetailSections.vue` and
the store import it (the detail page now says "AutoByteus" where the baseline said `autobyteus`); the package's other change (remote task launches) is not taken.

What changed for the user, from the source:
- Editors (agent, Team, Org) of a definition from a package, and of a built-in agent: one note line under the title ("Tools, skills, avatar and runtime/model are your personal settings on this computer. Package updates keep them." /
  "… Restarts and AutoByteus updates keep them." for a built-in agent / Teams and Orgs: "Avatar and runtime/model …"). A setting that is personal carries a **Personal** mark and a link, **Reset to the package's setting** (built-in agent: **Reset to the built-in setting**), next to
  its label: agent Avatar, Skills, Tools and the Runtime/model block; Team Avatar and Runtime/model; Org Avatar (a mark under the avatar) and, when the runtime/model is personal, a line "Default runtime/model: <runtime> · <model>" with its mark. Reset saves at once, brings the
  package's value back, keeps the user's other unsaved edits, and a failed Reset shows "The setting could not be reset: <reason>" under the note. An agent made by hand has no note and no marks (nor does a create page).
- **The detail pages carry no personal marks in the source** (the diff of `AgentDetail.vue`, `AgentDefinitionDetailSections.vue`, and of the Team and Org detail views shows only the runtime's display name and the removal of broken `i-heroicons` spans of the three buttons); the request's "Personal marks on the detail page" has no source
  counterpart and none was built.
- Notifications: the switch's texts for Agent packages say that personal tools, skills, avatars and runtime/model are kept and the other local changes are replaced with a backup (explanation off/on, the confirmation dialog); `AUTO_UPDATED`/`AUTO_FAILED` rows now count for the sidebar entry for every kind; the time tooltip and layout of a handled row do not wrap. Skill sources' texts did not change.
- Required tools row: the same row as the baseline's own, now one component the Integrations page uses.

Simulation beneath the UI (the UI reference has no backend; every value is invented):
- `prototype/source-observation/personal-settings-fixtures.mjs` (new): which fixture definitions come from a package (Research Assistant, Documentation Writer, Product Review Team, Product Launch Org) or are built in (Daily Assistant), which settings are personal at the start and the
  package's own value that a Reset brings back; the three Reset mutations answer from it; a Reset of an unknown or non-personal setting changes nothing. Used by both the observation node (through `fixtures.mjs`) and the UI reference (`utils/apolloClient.ts`).
- `plugins/96.personal-settings.client.ts` (new): fills the two fields in the Agents, Teams and Orgs stores (the captured route snapshots carry none); any other definition (the design layer's catalog agents) is made by hand and has none.
- `plugins/00.prototype-state.client.ts`: the three Reset store actions run the source's own code (`localActions`) and their results survive navigation (`overlayAfterActions`); `appUpdate.setAutomaticUpdate` runs the source's action; the editor/detail page of another definition id takes the captured shell snapshot of the same page type (the tool catalog loads with it).
- `utils/apolloClient.ts`: the Reset mutations are answered locally; a no-op `cache` (the Org store publishes to the client cache); the resets start again with the scenario. `prototype/shared/install-host-scenario.js`: `setAppUpdateAutomatic` and `automaticUpdate`/`automaticInstallPreparing` in the simulated desktop's update state.
- Scenarios (new, in `scenarioCatalog`): `personal_settings` (Populated plus one more agent, "Release Notes Helper", made by hand), `personal_settings_reset_fails` (Reset answers an error). The notification scenarios (`updates_*`) are the existing ones.
- Server-side outcomes are scripted, not computed: a Save does **not** change which settings are personal (the source's node decides that; see known gaps).

### Reconciliation with accepted design-only changes (shared refresh policy)

- `agent-definition-reconnect-ui` (design-only layer: about forty catalog agents, the Video Team): untouched; its catalog agents are "made by hand" (no note, no marks), as any agent without a package. `AgentDefinitionForm.vue` and the other copied files were byte-identical to `d74f75a` before the copy (no design edit in them).
- `skill-sources-dialog-redesign`, `integrations-page-r2`: untouched, except the tools block of `integrations-page-r2` (below). `SkillSourceRow.vue` (copied; it only formats the check time in the interface language) is used by the redesigned dialog unchanged; the dialog opens and shows the same rows with the layers on.
- `integrations-page-r2` required-tools block: the baseline page was designed without the component, with the same markup inline. Reconciled: `IntegrationDetail.vue` now renders the source's `IntegrationToolsRow` (the inline block is removed, as in the source); a tool of the fixture is `{ tool, found }` (was `{ name, found }`: the component reads `check.tool`), so
  `IntegrationTile.vue` and `prototype/integrations/integrationsDesignFixture.ts` follow. The source's other Integrations changes (the source's own page, store, helper text, import errors) are outside this refresh and not taken; the page keeps its design. The page's tools block is SAME as before the refresh (old HEAD vs now, en and zh-CN).

### Comparison (source `f78b60dddd` vs baseline; details and sample screenshots in `evidence/package-clone-auto-update-457/`)

Conditions: the exact `git archive` of the pin served on :4572 beside the observation node :4573; the baseline on :4570 with design-only data off; fresh 1440×900 contexts (656 for narrow), same scenario, host context, locale. Per component: element tree, text, attributes, classes, geometry relative to the root, 29 computed
style properties. Disposable scripts under `/tmp/r457`; nothing was added to the repository for it.

| ID | Surface / state | Result |
| --- | --- | --- |
| PS-01 | Agent from a package, all four settings personal: note, Avatar / Skills / Tools / Runtime-model marks and Reset links (en, zh-CN, 656) | pass: identical |
| PS-02 | Agent from a package, nothing personal (note only); built-in agent (built-in note and Reset text); agent made by hand (no note); agent create | pass: identical |
| PS-03 | Team from a package (note, Avatar and Runtime/model marks); Team create | pass: identical (en, zh-CN) |
| PS-04 | Org from a package (note, avatar mark, "Default runtime/model" line with mark); Org create | pass: identical (en, zh-CN, 656) |
| PS-05 | Reset of each personal setting (agent tools with an unsaved Name edit kept, avatar, skills, runtime/model; built-in tools; Team avatar, runtime/model; Org avatar, runtime/model): mark gone, package value back | pass: identical |
| PS-06 | Reset fails: "The setting could not be reset: <reason>", unsaved edit kept | pass: identical |
| PS-07 | Agent, Team, Org detail pages (package and built-in agent) | pass: identical (no marks in the source either) |
| AU-01 | Notification Center, Agent packages and Skill sources sections, switch off (waiting rows) (en, zh-CN, 656, browser window) | pass: identical |
| AU-02 | Confirmation dialog for Agent packages and for Skill sources (en, zh-CN), Cancel/Esc | pass: identical |
| AU-03 | Turned on: switch on, then the automatic outcomes arrive (updated; failed with its reason) | pass: identical |
| AU-04 | Switch on with every outcome row (`updates_auto_on`): Updated automatically, Failed with a reason, Waiting; both kinds; en, zh-CN; browser window | pass: identical |
| AU-05 | `updates_outcomes_only` ("1 updated" entry and panel), `updates_off` (no-effect line), switch turned off | pass: identical |
| AU-06 | The app's own switch row (by-product) in the desktop window, on, zh-CN | pass: identical |
| AU-07 | Update checks card (switch off/on, confirmation from the card for both kinds, zh-CN): reads the same switch | pass: identical (hidden `<option>` boxes aside) |
| AU-08 | Skills → Sources dialog rows (SkillSourceRow): populated, `skill_source_issues`, zh-CN | pass: identical |
| RT-01 | Required-tools row: tool found; tool missing + "Check again" ("Checking…", disabled, back); several tools; en, zh-CN | pass: the component is byte-identical to the source's and the page's block is identical to before the refresh |

Quick load-and-look pass of the unchanged surfaces (agent, Team and Org lists, chat, workspace, skills, integrations, Nodes, Settings → Server Settings, About, Updates, Memory, Projects): no page error.
Unchanged in source and not touched (verified identical to the baseline): `AgentPackagesManager.vue`, `SkillSourcesModal.vue`, `UpdateChecksCard.vue`, `AgentList.vue`, `AgentTeamDetail.vue`, `AgentTeamList.vue`, `pages/{agents,agent-teams,agent-orgs,skills,settings}.vue`.

### Known gaps

- **Not refreshed though the range changed it** (other surfaces; a decision for the Product UI/UX Designer): Settings → About / `AutoUpdateSwitch` variant `settings` (the app's switch on the About page, autobyteus-356, `AboutSettingsManager.vue`); `components/settings/nodes/NodeAutoUpdate.vue`
  + `stores/nodeAutoUpdateStore.ts` (automatic update of remote nodes on Manage Nodes); `SystemTaskNotificationSegment.vue`; the source's own Integrations page and store; and all other changes of the range.
- The app's own switch and its automatic outcome rows (autobyteus-356) come with the copied notification files: the switch works in the simulated desktop (accepted, saved), but the app's automatic install and its outcome rows ("Updated automatically", "not retried") have no scripted timeline and were not compared; the simulated app update only plays "Download".
- A Save of an editor does not change which settings are personal (in the source the node decides, so the marks after a Save, and what a package update later does to them, are not simulated). Reset is the only scripted outcome.
- The Agent runtime section of the Notification Center and the Update checks card's runtime lines were not compared (the source harness does not reproduce the desktop's own window, so they do not show there); the baseline's are the accepted ones of `WEB-BASELINE-REFRESH-012`.
- The two new scenarios `personal_settings` and `personal_settings_reset_fails` are for review; the default Populated shows the notes and marks of the fixture's package and built-in definitions (the source shows them for any such definition).

---

## Scoped refresh `WEB-BASELINE-REFRESH-015` (read this first)

**The baseline pin is still `d74f75a51ab7dc47d42a13f33e0f943c3a230ad7` for the whole frontend, with two further scoped exceptions: Settings menu and GitHub card
(`e4bebdc858`, see the next section) and now Nodes → Manage Nodes, which reflects `3b9dc912a14a19029db500c7e6bde1eb30725fd4` (beta v1.5.11-beta.10, branch
`codex/manage-nodes-professional`, checked out read only at `/Users/normy/autobyteus_org/autobyteus-worktrees/manage-nodes-professional/autobyteus-web`).**
The whole-frontend pin did not move. Everything below this section still describes `d74f75a` (or `e4bebdc858` where the next section says so), except Manage Nodes.

- Request: Refresh (scoped), selected by the Product UI/UX Designer, ticket `WEB-BASELINE-REFRESH-015`, branch `design/web-baseline-refresh-015`, worktree
  `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/WEB-BASELINE-REFRESH-015`, accepted design base `2f31380eb93ff5e22f1fc1594ed3c052cb988b2b`
  (worktree `HEAD` `2f31380e`). Design repository `/Users/normy/autobyteus_org/autobyteus-web-design`.
- Status: `Completed` (a candidate: uncommitted changes in the ticket worktree; the Bootstrapper made no commit; integration into the default branch follows the Product UI/UX Designer's acceptance).
- Scope: the Nodes → Manage Nodes surface (`/nodes?nodeTab=manage`) only. `git diff d74f75a51a 3b9dc912a1` touches these UI files of it: `components/settings/nodes/NodeRow.vue`,
  `components/settings/nodes/NodeServerUpdate.vue` (new), `stores/nodeServerUpdateStore.ts` (new), `localization/messages/{en,zh-CN}/nodesPage.ts` (18 new `update.*` strings each).
  What is new for the user: under the row of each remote node this window reaches, its **server version** ("Server 0.0.9-prototype"), an **"Update to <version>"** button
  when the node is older than this app and can update in place, the update's progress (checking, downloading, preparing, restarting), "Restarting…" and "Not reachable.", the result,
  and warning notices (a blocker, a refusal, a failure) with a **Copy command** button where the node needs a new image.
- Not refreshed, though the range changed it (outside the selected surface; it still shows `d74f75a`): the **Docker Guide** tab got one more command (`direct-update-all`, "Update the server in all
  Docker nodes": `utils/dockerNodeLauncherCommands.ts`, `DockerNodeStartGuideCard.*.commands.updateAll.*` strings of `settings.ts`) and the **NFS Guide** tab's texts were shortened
  (`NfsGuideCard`, `settings.ts`). Both tabs are on the same page but are other surfaces; they are a decision for the Product UI/UX Designer (one more refresh request if wanted).
  Also unrefreshed: all other changes of the 454 files in the range.

### What was done

- Copied unchanged from `3b9dc912a1` (byte-identical, checked with `cmp`): `components/settings/nodes/NodeRow.vue`, `components/settings/nodes/NodeServerUpdate.vue`,
  `stores/nodeServerUpdateStore.ts`, `localization/messages/en/nodesPage.ts`, `localization/messages/zh-CN/nodesPage.ts`. No accepted design-only change touches these files (before the copy the baseline's
  `NodeRow.vue` and `nodesPage.ts` were the `d74f75a` ones), so nothing was reconciled and nothing was added to the design.
- `plugins/00.prototype-state.client.ts`: `nodeServerUpdate` joins `sourceLoadedStores` (the source's own store runs; the plugin must not stub its actions), exactly like `nodeList`.
- **Simulation of the node's `GET/POST /rest/node-update`** (the production capability: each node's server reports its version and updates itself in place), in the existing simulated node network
  `prototype/nodes/network-world.mjs` (`windowRequest`, path `/rest/node-update`). The store's own `fetch` goes through the existing `node-network-fetch.js`, so nothing else changed. Each node
  carries a scripted `server` entry (version, whether this app is newer than the node, `available` / `unavailable` / `error` / no endpoint, optional blocker, how a requested update goes). A requested update plays on a
  fixed timeline from the request: checking 0–3 s, downloading 3–7 s, preparing 7–10 s, restarting 10–13 s, then no answer until 19 s, then the node answers with the new version and a
  succeeded result. `failed` stops at 7 s; `lost` stops answering at 13 s for good; `refused` answers HTTP 409 with `NEEDS_NEW_IMAGE`; `undelivered` answers HTTP 500 with no message. No process is started, nothing is
  downloaded, nothing is contacted; state is in memory and a reload resets it.
- This app's version for the offer is the simulated desktop's (`0.1.0-prototype`, `install-host-scenario.js`, unchanged). In a plain browser window (no desktop host) the app has no version, so nodes answer without a target
  and show only "Server <version>" with no offer (same in the source). All versions, notices and messages the node supplies ("Agents are running on this node…", "The download stopped…") are invented and illustrative.
- `prototype/source-observation/fixtures.mjs`: seven new scenario names in `scenarioCatalog` (the observation node and the baseline share the world). `package.json`, `pnpm-lock.yaml`, `nuxt.config.ts`, `tsconfig.json` unchanged.

### Scripted outcomes (the update button; the UI reference has no backend)

- Docker 8001 ("docker") is older than the app in every Nodes scenario: it shows "Server 0.0.9-prototype", **Update to 0.1.0-prototype**, "Same version as this app". Click: "Starting the update…", then
  "Checking the update to 0.1.0-prototype…", "Downloading 0.1.0-prototype…", "Preparing 0.1.0-prototype…", "Restarting…" (twice: while the node still answers, then while it does not), and finally "Server 0.1.0-prototype" with the green
  "Updated to 0.1.0-prototype." (about 20 s in all). A node added after (8003, 8004, 8005) shows "Server 0.1.0-prototype".
- The other scenarios change only Docker 8001's script (below). **Copy command** copies `autobyteus-docker upgrade --all --tag 0.1.0-prototype` and reads "Copied" for 2 s.

### Starting-state selection (scenarios)

Set in the browser console, then reload (remove the keys to reset): `localStorage.setItem('autobyteus.prototype.scenario', '<name>')` and `localStorage.setItem('autobyteus.prototype.context', 'electron_internal')`
(a desktop window on the embedded node; `electron_external` = a window opened on Docker 8001; remove the context key = a browser). Chinese: `localStorage['autobyteus.localization.preference-mode']='zh-CN'`.

| Scenario | Starting state of Manage Nodes |
| --- | --- |
| `nodes_user` | the happy path above (Docker 8001 older, offer, a full update) |
| `nodes_states` | one row in each collaboration state plus each server state: docker (offer), studio ("Server 0.1.0-prototype" only), spare (different node answering: "Server 0.1.0-prototype"), nas (an older server with no update endpoint: "Not reachable."), 8003 (blocker notice in amber, no button), laptop (a node newer than the app: "Newer than this app. Update this app.") |
| `nodes_update_refused` | the click is refused: "The update to 0.1.0-prototype did not happen. This node runs an image that cannot update itself." + Copy command |
| `nodes_update_failed` | the update stops while downloading: "The update to 0.1.0-prototype did not happen. The download stopped before it finished." and the button is offered again |
| `nodes_update_lost` | the node goes away while restarting: "Restarting…"; after 5 minutes "Not reachable. Last known: updating to 0.1.0-prototype." |
| `nodes_update_undelivered` | the request is answered with an error without a message: "… did not happen. HTTP 500" |
| `nodes_update_running` | an update started from another window is already running at page open ("Checking the update to 0.1.0-prototype…"), then the result is shown |
| `nodes_update_error` | the node's update service reports an error: its own message under the version, no button |
| `nodes_update_unknown` | "Server version unknown", no button |

The embedded node's row (This node card) shows no server line (the source has none: `v-if="!row.isEmbedded"`); a row whose node this window does not reach shows none either.

### Inventory and comparison (source `3b9dc912a1` vs baseline, matched)

Conditions: both run in the same browser; each compared state is a fresh 1440×900 same-origin frame (and 656×900 for narrow), same scenario, same simulated desktop context and, for zh-CN, same locale preference; the pinned source is an exact
`git archive` export of `3b9dc912a1` (scratch `/tmp/r015/src`) with a disposable harness plugin that installs the same host bridge and the same node-network fetch, served by the observation node (`mock-node.mjs`) that answers from the same
`network-world.mjs`. Compared per component: the server block's element tree, own text, rectangle relative to its row, 23 computed style properties of every element, titles and disabled state, spinner rotation ignored. "Identical" below means no difference in any of these.

| ID | Surface / state | Result |
| --- | --- | --- |
| NU-01 | Server version + offer (button, "Same version as this app"), 1440 | pass: identical |
| NU-02 | Click: "Starting the update…" (busy button), checking, downloading, preparing, "Restarting…" while answering, "Restarting…" with no answer, result "Updated to …" (green) with the new version | pass: every state identical (the 'starting' instant is one request long and was checked by its markup, which is the copied component's own) |
| NU-03 | Rows of `nodes_states`: version only; different node; no endpoint ("Not reachable."); blocker notice (amber); node newer than the app, 1440 and 656 px | pass: identical |
| NU-04 | Refusal notice with **Copy command**; Copy → "Copied" → "Copy command" after 2 s (the clipboard write stubbed in both frames, because an unfocused frame refuses it), 1440 and 656 px | pass: identical, the copied text is the same |
| NU-05 | Failed update notice + button offered again; undelivered ("HTTP 500"); node error message; "Server version unknown" | pass: identical |
| NU-06 | Update already running at page open, then success | pass: identical |
| NU-07 | Node lost: "Restarting…", then "Not reachable. Last known: updating to …" (the clock of the frame advanced by 6 minutes in both) | pass: identical |
| NU-08 | Browser window (no desktop host): "Server <version>" only; embedded window `electron_external`: no server lines | pass: identical |
| NU-09 | zh-CN: all of the above strings (offer, steps, "无法访问。", "比本应用新。请更新本应用。", refusal and failure notices with "复制命令", success "已更新到 …。") | pass: identical (the node-supplied messages stay English in both) |
| NU-10 | The rest of the Manage Nodes page (This node card, Add node, rows' other parts) | unchanged: `pages/nodes.vue`, `NodeManager.vue`, `NodeList.vue`, `ThisNodeCard.vue`, `AddNodePanel.vue`, `NodeConnectionDetails.vue`, `nodeListStore.ts` and the other node files are byte-identical to `3b9dc912a1`; one load-and-look pass |

Evidence (screenshots, the 717 px browser window: the narrow layout, the same scenario `nodes_states`, English): `evidence/WEB-BASELINE-REFRESH-015/source-3b9dc91-manage-nodes-states-narrow.png` and `baseline-manage-nodes-states-narrow.png`.
Comparison was done in the browser with disposable in-page scripts and a disposable receiver under `/tmp/r015`; nothing was added to the repository for it.

### Run

```bash
corepack pnpm install --ignore-workspace --frozen-lockfile
corepack pnpm dev --port 4960
```

Review URL `http://127.0.0.1:4960/nodes?nodeTab=manage` with `nodes_user` + `electron_internal` (see the scenario table). Source observation (all disposable): `git archive` of `3b9dc912a1` (`autobyteus-web` and the four contract packages, the contract packages rebuilt with `tsc`),
`BACKEND_NODE_BASE_URL=http://127.0.0.1:4963 ENABLE_APPLICATIONS=true nuxt dev --port 4962`, backed by `PROTOTYPE_MOCK_PORT=4963 PROTOTYPE_SCHEMA_PATH=<source>/autobyteus-web/generated/graphql.ts node prototype/source-observation/mock-node.mjs`
(synthetic fixtures only; scenario and context changed with a POST to `/__prototype/scenario`). The source checkout was only read. All processes I started were stopped.

### Known gaps

- Docker Guide's new "Update the server in all Docker nodes" command and the NFS Guide's shortened texts are not refreshed (see Scope).
- The real update takes minutes and depends on the node's image; here it plays in about 20 s and is scripted. Nothing about the production update (download, restart, rollback, the node's starter) was validated.
- The 5-minute wait before "Not reachable. Last known: …" is the source's; it was checked by advancing the frame's clock, not by waiting.
- No other known UI parity difference for the Manage Nodes surface.

---

## Scoped refresh `WEB-BASELINE-REFRESH-014`

**The baseline pin is `d74f75a51ab7dc47d42a13f33e0f943c3a230ad7` for the whole frontend, except two surfaces, which reflect
`e4bebdc8585e070ab63992e4b427c41a11aabfa9` (`origin/personal` as checked out in the selected frontend's worktree
`/Users/normy/autobyteus_org/autobyteus-worktrees/integrations-page`, read only).** The whole-frontend pin did not move. Everything below this
section (the `WEB-BASELINE-REFRESH-013` report) still describes `d74f75a`, except where this section says otherwise.

- Request: Refresh (scoped), selected by the Product UI/UX Designer. Ticket `WEB-BASELINE-REFRESH-014`, branch `design/web-baseline-refresh-014`,
  worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/WEB-BASELINE-REFRESH-014`, accepted design base
  `752b6b816c01350280f87cbd994146b8ff03832b`. Design repository `/Users/normy/autobyteus_org/autobyteus-web-design`.
- Status: `Completed` (a candidate: uncommitted changes in the ticket worktree; the Bootstrapper made no commit; integration into the default branch follows the Product UI/UX Designer's acceptance).
- Scope (only surfaces whose UI files changed in `d74f75a..e4bebdc858` and that a coming design touches):
  1. **Settings → Server Settings → Basics → GitHub card** (`components/settings/GitHubIntegrationCard.vue`, new, mounted in `ServerSettingsBasicsPanel.vue` after the web-search card).
  2. **Settings left menu** (`pages/settings.vue`): the icons beside the section names are gone; the Server Settings sub-list indent moved from `ml-10` to `ml-2`.
- Not refreshed, though the range changed them (the request excluded them): the Server Settings → Advanced table's Save button lost its check icon
  (`ServerSettingsManager.vue`); the NFS Guide card's texts were shortened (`NfsGuideCard`, `settings.ts` NfsGuideCard keys; the Advanced/deferred/limitations
  notes were removed); all other changes of the 341 files in the range (Memory, MCP forms, Tools, voice input removal, and others). These surfaces still show `d74f75a`.

### What was done

- Copied unchanged from `e4bebdc858` (byte-identical, checked with `cmp`): `pages/settings.vue`, `components/settings/GitHubIntegrationCard.vue`,
  `components/settings/ServerSettingsBasicsPanel.vue`, `stores/githubIntegrationStore.ts`, `graphql/queries/githubIntegrationQueries.ts`,
  `graphql/mutations/githubIntegrationMutations.ts`. The 29 `GitHubIntegrationCard.*` strings of `localization/messages/en/settings.ts` and `zh-CN/settings.ts`
  were added (identical to the source's).
- The source's own store runs against the local fixture layer (`githubIntegration` joins `sourceLoadedStores` in `plugins/00.prototype-state.client.ts`;
  `utils/apolloClient.ts` answers the GitHub query and mutations locally).
- New fixture module `prototype/source-observation/github-integration-fixtures.mjs` (hand-written, invented values; no GitHub contact, no vault, no real
  account; in-memory per browser load, reset by a reload and by switching scenario). The account (`synthetic-octocat`), the connection date (20 Aug 2026)
  and the agent names are illustrative. The observation node (`mock-node.mjs`) answers from the same module, so source and baseline show the same outcome.
  `mock-node.mjs` also accepts `PROTOTYPE_SCHEMA_PATH` (the schema file of the source being observed, since the repository's `generated/graphql.ts` is the older pin's).
- `fixtureState`/`applyScenario` reset `state.github`; the plugin's replaced `fetchAllAgentDefinitions` empties the agents in the `empty` scenario (the card's "No agents yet." state).
- `package.json`, `pnpm-lock.yaml`, `nuxt.config.ts`, `tsconfig.json` unchanged.

### Scripted outcomes (the card's actions; the UI reference has no backend)

- Save with a token containing `reject` → "GitHub rejected the token." (red); containing `offline` → "The token could not be checked with GitHub. Try again.";
  any other token → connected as `@synthetic-octocat`, the field clears, "GitHub connected as @synthetic-octocat.", the label becomes "Replace token", Test/Remove and "Connected since …" appear. Enter in the field saves too.
- Test → "The token works: @synthetic-octocat." Remove → "GitHub token removed. The agent choices are kept." and the card goes back to Not connected. Ticking or unticking an agent changes the list (no message).
- Starting states (browser console, then reload; remove the key to reset): `localStorage.setItem('autobyteus.prototype.scenario', '<scenario>')`:
  default = not connected, agents listed; `github_connected` (connected, two agents ticked); `github_load_failed` ("Failed to load the GitHub connection."); `github_test_rejected` (connected; Test shows "GitHub rejected the token.");
  `github_vault_unavailable` (Save and Remove refused: "The secret vault is unavailable, so the token cannot be changed."); `github_agents_fail` (connected; a tick shows "Failed to save the agent choice."); `empty` ("No agents yet.").

### Inventory and comparison (source `e4bebdc858` vs baseline, matched: desktop frame 1440×900, narrow 656 px, English and zh-CN, design-only layers off in the baseline so the agent catalog is the same three invented agents)

| ID | Surface / state | Result |
| --- | --- | --- |
| GH-01 | Settings menu, all 12 items and the Server Settings sub-list (no icons, sub-list indent), 1440 and 656 px, en and zh-CN | pass: row text, rectangles, padding, font, colors identical |
| GH-02 | GitHub card, not connected (title, description, chip, token field, hint, Save disabled, agent list) | pass: component tree, geometry, computed styles identical |
| GH-03 | Card, connected (chip green, "Replace token", Test, Remove, "Connected since", ticks) | pass: identical |
| GH-04 | Save: typed (enabled), busy, rejected token, token check failed, accepted by button and by Enter | pass: every settled state identical; the 5 ms busy snapshot differs only because the observation node answers faster than the baseline's deliberate 40 ms delay (the busy markup is the card's own: spinner, disabled field and button, checked in the baseline) |
| GH-05 | Test (busy "Testing…", passed), Test rejected | pass |
| GH-06 | Remove, replace-typed, agent tick/untick, agents-save failure | pass |
| GH-07 | Load failed; vault unavailable on Save; no agents | pass (after one fix: the baseline's `empty` scenario now empties the agents) |
| GH-08 | zh-CN card text, 656 px card | pass |

Evidence (screenshots, 1440 wide frame, connected state and menu): `evidence/WEB-BASELINE-REFRESH-014/` (`source-e4bebdc-*`, `baseline-*`). Comparison was done in the browser through
same-origin 1440×900 frames (the browser tool's own window is 717 px wide) with disposable in-page scripts; nothing was added to the repository for it.

### Run

```bash
corepack pnpm install --ignore-workspace --frozen-lockfile
corepack pnpm dev --port 4830
```

Review URL `http://127.0.0.1:4830/settings?section=server-settings&mode=quick` (the GitHub card is below the web-search card). Source observation: an exact `git archive` of `e4bebdc858`
(`autobyteus-web` and the contract packages, scratch under `/tmp/r014/src`) served with `BACKEND_NODE_BASE_URL=http://127.0.0.1:4833 nuxt dev --port 4832`, backed by
`PROTOTYPE_MOCK_PORT=4833 PROTOTYPE_SCHEMA_PATH=<source>/autobyteus-web/generated/graphql.ts node prototype/source-observation/mock-node.mjs` (synthetic fixtures only; scenario changed with a POST to `/__prototype/scenario`).
The source checkout was only read. All processes I started were stopped.

### Known gaps

- Surfaces listed under "Not refreshed" show `d74f75a`, not `e4bebdc858`. No other known UI parity difference for the two surfaces.
- With the design-only example layers on (the default), the agent tick list shows the design examples' larger catalog (scrolling at 224 px); illustrative data only.

---

Whole-frontend refresh of the AutoByteus Web current-experience baseline from `origin/personal@9e7a458` to
`origin/personal@d74f75a51ab7dc47d42a13f33e0f943c3a230ad7`, for Product ticket `WEB-BASELINE-REFRESH-013`. The previous report
(`WEB-BASELINE-REFRESH-012`, pin `9e7a458`) is kept in Git history at accepted base `5f5fb4c`.

## Status

- Status: `Completed`
- Request type: `Refresh`
- Refresh request: the Product UI/UX Designer selected `origin/personal@d74f75a51ab7dc47d42a13f33e0f943c3a230ad7` as the single pin for the
  whole selected frontend (previous pin `9e7a45880865912442f4188e6d2a58d99b10a54c`).
- Refresh policy: where the source implements a surface the design had changed, the source wins; accepted design-only changes with no source
  equivalent are preserved (same as `WEB-BASELINE-REFRESH-012`).
- Result:
  - The baseline mirrors `d74f75a` and runs on its own in a browser with synthetic data.
  - New in the source and added: **Settings → Model Routing** ("Agent runtimes now"), the **"Show internal agents"** and **Claude one-hour
    cache** cards (Server Settings → Basics), Project **Task titles and comments**, the **NFS Guide** tab, runs on other nodes in the Workspaces tree
    with their conversation, composer and panel notes, and the remote-node variant of Agent Runtimes (Sign in where a desktop browser can open).
  - Shipped by the source, so its own components replace the design-only ones: `one-nodes-tab` (Nodes → Manage Nodes), `remote-runs-in-tree`
    (remote rows and views) and `update-checks-and-auto-updates` (check intervals, automatic-update switches, outcomes, app check).
  - Changed by the diff and carried: the changed delegated-copy rows (`utils/runSettings/delegatedLaunchRows.ts`), the Token cost breakdown's
    5-minute / 1-hour cache-write rows, the Phone Setup tab's node ID, internal-agent badge on Agent cards, run titles from the stored title.
  - Removed by the source and removed here: Nodes → Remote Collaboration (now inside Manage Nodes), `CurrentWindowNodeCard`,
    `RemoteCollaborationCard`, `RemoteCollaborationPeersSection`, `utils/projects/taskSummary.ts`.
  - Every new or changed surface was compared in the browser against the pinned source, with no known UI parity difference.
- Integration: this is a candidate (uncommitted changes in the ticket worktree, `HEAD` `a01ecb8`, the Product ticket-open commit). The design
  project (`personal`, at `5f5fb4c`) carries it only after the Product UI/UX Designer accepts it and integrates it into the default branch.
- Next expected action: the Product UI/UX Designer reviews the candidate and decides the reference questions below, integrates it into
  `personal`, records that in the baseline ticket; the design `delegated-runtime-model-routing` then merges `personal`.

## Source Identity

- Source project: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo`; selected frontend `autobyteus-web`.
- Governing revision authority: the explicit pin in the request (`origin/personal`). Pinned revision `d74f75a51ab7dc47d42a13f33e0f943c3a230ad7`;
  previous pin `9e7a45880865912442f4188e6d2a58d99b10a54c`. Range `9e7a458..d74f75a`: 407 changed files under `autobyteus-web` (126 added,
  269 modified, 10 deleted, 2 renamed); of the contract packages only `autobyteus-agent-presentation-contracts`,
  `autobyteus-collaboration-stream-contracts` and `autobyteus-team-stream-contracts` changed (remote task executions), and they are updated in `vendor/`.
- The source checkout was neither used for observation nor modified, and nothing was pulled.
- Applicable repository instructions: the superrepo `AGENTS.md`, the design repository `README.md` and `ui-reference-runbook.md`.
- Source observation: an exact `git archive` export of the pin at `/tmp/r013/src/` (`autobyteus-web` and the contract packages), with
  `node_modules` linked read-only to the existing source install, served with
  `BACKEND_NODE_BASE_URL=http://127.0.0.1:4823 ENABLE_APPLICATIONS=true nuxt dev --host 127.0.0.1 --port 4822`, backed by
  `PROTOTYPE_MOCK_PORT=4823 node prototype/source-observation/mock-node.mjs` (synthetic fixtures only).

## Baseline & Repository Identity

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Product ticket: `WEB-BASELINE-REFRESH-013`; branch `design/web-baseline-refresh-013`
- Product-owned target worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/WEB-BASELINE-REFRESH-013`
- Accepted design base revision: `5f5fb4c9d1f0f1c6477653359d3952363ea728a7`. Worktree `HEAD` `a01ecb8` is the Product ticket-open commit.
- Bootstrap candidate: uncommitted working-tree changes; the Bootstrapper made no commit. `package.json`, `pnpm-lock.yaml`, `nuxt.config.ts`
  and `tsconfig.json` are unchanged (design-owned). The source's `xlsx` dependency moved to a vendor tarball; the baseline keeps `xlsx@0.18.5`
  (the viewer's code is unchanged and renders the same).
- Install command: `corepack pnpm install --ignore-workspace --frozen-lockfile`
- Start command: `corepack pnpm dev --port 4820`
- Review URL: `http://127.0.0.1:4820/settings?section=model-routing` and the entries in `ui-reference-runbook.md`, section `WEB-BASELINE-REFRESH-013`
- Built preview: `corepack pnpm build && PORT=4821 HOST=127.0.0.1 node .output/server/index.mjs`
- Framework, language, styling: Nuxt 3, Vue 3, TypeScript, Tailwind (the source's own).
- Scenario selection and reset: local-storage keys `autobyteus.prototype.scenario` (fixture set) and `autobyteus.prototype.context`
  (`desktop`; `electron_internal` = the desktop's own node; `electron_external` = a window opened on Docker 8001). A reload resets all in-memory
  state. Comparison runs set `autobyteus.prototype.designOnlyLayers` to `off` (all design-only data off) or `no-reconnect` (the earlier designs' example data on).
- New scenarios: `routing_empty`, `routing_load_failed`, `routing_check_fails`, `routing_unknown`, `runtimes_remote_desktop`, `settings_save_fails`;
  `updates_auto_on`, `updates_outcomes_only`, `updates_backoff`, `updates_discover`, `update_*` are now listed in the observation node as well.
- Ports used: 4820 (baseline dev), 4821 (built preview), 4822 (source), 4823 (observation node). 3210 and 4781–4790 were not used.
  I stopped only processes I started.

## Experience Boundary

- Included UI boundary: the whole `autobyteus-web` frontend. This refresh worked from the diff.
- Surfaces added or changed by the diff: Settings → Model Routing; Server Settings → Basics (two cards, Update checks with intervals and automatic
  updates); Notification Center (automatic-update switches, outcomes, runtime rows, no-effect and applying notes, confirmation); Settings → Updates
  (automatic check, failure note); Settings → Agent Runtimes (remote node access); Nodes → Manage Nodes (This node card, node list, add form, rows,
  connection details, change address, the change dialog, rename, remove, Docker address hint), Phone Setup, NFS Guide; Workspaces tree rows,
  opened view, composer, right panel notes and Stop for runs on other nodes; Run settings' delegated copies; Agents (Internal badge);
  Projects (Task title, comments, validation, search); Token Statistics cost breakdown.
- Materially different contexts: browser window; the desktop's own node; a window opened on a remote node (Docker 8001); left panel docked,
  collapsed (strip) and in the narrow drawer; zh-CN; 390 px.
- Excluded: Electron, the server, other nodes, real update and runtime mechanisms, real pairing. They are not part of a UI reference.

## UI Experience Inventory

All rows were compared in headless Chrome, source against baseline, under matched viewport, locale, UTC time zone, light theme, reduced
motion and the same synthetic scenario, each side starting fresh. Domain values (names, versions, counts, times, node IDs, offers) are
illustrative synthetic fixtures; UI-controlled text, including the template text around values, is exact.
Evidence: `evidence/WEB-BASELINE-REFRESH-013/flows/` and `matrix/` (source and baseline screenshots, results JSON; `results-latest.json` is the
latest result per ID).

A row passes when the visible text, route and a per-component element probe (tag, role, text, geometry, computed color, background, font size and
weight, disabled) match, the screenshot differs at most by edge anti-aliasing or by a live clock time, the baseline shows no browser error or
non-local request, and the flow's own state is on screen on both sides. The results files also hold first runs that failed and were then fixed; the
result per flow is the latest one.

| ID | Route / surface | Exact obligations | States / operations / outcomes | Scenario / fixture (illustrative values) | Result |
| --- | --- | --- | --- | --- | --- |
| MR-001–014, NAR-001, ZH-001 | Settings → Model Routing | title, description, "Agent runtimes now", node line ("This computer" / "Remote node"), Checked time, Check again, runtime rows with limits (bars, "% left", "resets …"), model lists (count, blocked, context), sign-in note, AutoByteus providers (balance, cannot run, unknown), loading, read error, "Couldn't check again" note, empty text | open; Check again; the first read fails then Check again; Check again fails after a good read; unknown; empty; remote node; 390 px; zh-CN; entry from the Settings menu | default, `routing_*`; invented runtimes, limits, models, balances, times | `Pass` |
| NOD-001–057, NAR-002, NOD-052/053 | Nodes → Manage Nodes | This node card with the collaboration switch and the rules; node list; add form (validation, duplicate, unreachable, slow, not AutoByteus, checking); each row's dot, line, fix button, Agents/Teams counts, offers; Connection details (directions, steps, Check again, change address); the change dialog (turn on, finish, turn off, remove; steps, partial failure, Try again); rename (valid, taken, invalid); remove; Open; the Docker hint and Docker Guide link; the switch off and on | all of the above in `nodes_user` and `nodes_states`; the desktop's own window, the Docker window, a browser; zh-CN; 390 px | the simulated network of nodes `prototype/nodes/network-world.mjs` (invented nodes, addresses, IDs, offers, delays) | `Pass` |
| PHN-001–002, NAR-006, MEM-001, NFS-001, NAR-007, ZH-002 | Phone Setup, Memory Sync and NFS Guide tabs | tab content and the new NFS Guide tab | load; 390 px; zh-CN | default; invented Phone Access settings, addresses and a paired device | `Pass` |
| RUN-010–032, HST-001–003, NAR/RUN-028 | Workspaces tree, run views for runs on other nodes | node chip, titles, "Couldn't reach …", Retry ("Checking …"), expand a remote Team, opened view of a working member (a new tool call and message arrive), idle and offline, composer placeholder and text-only box, panel notes in Files, Terminal, Artifacts and VNC, file path note, send and the answer, send to an unreachable node (error block), Stop (and its failure), Run settings listing local copies only, `@` offers nothing in a remote run | default (design example data), `remote_states`; zh-CN; narrow strip | invented nodes `docker`, `office-mac`, runs, conversations, timings | `Pass` |
| BAS-001–011 | Server Settings → Basics | "Show internal agents" and Claude one-hour cache cards (switch, saving, error), internal agent in Agents with its badge and details, the card order and Update checks width | on, off, save fails, then the Agents list; zh-CN; 390 px | default, `settings_save_fails`; invented Agent Architect | `Pass` |
| UPD-001–044 | Notification Center, Update checks card, Settings → Updates | sidebar pill and tooltip, panel sections (software, runtimes, packages, skills), the automatic-update switch per section, its confirmation (turn on, Cancel, Esc), applying and no-effect notes, outcome rows (updated, failed, waiting for agents), Clear, intervals (saved, refused), GitHub wait, checks off, remote-node and browser windows, the app check rows | `updates_*` (waiting, many, one, off, auto on, outcomes only, backoff, discover), `update_*`; strip and narrow drawer; zh-CN; 390 px | invented packages, skill sources, runtimes, versions, times | `Pass` |
| RTM-030–039 | Settings → Agent Runtimes | node access (own, remote with a desktop browser, status only), Sign in on a remote node and its wording, the existing states | `runtimes_*`, `runtimes_remote_desktop` | invented versions | `Pass` |
| PRJ-001–050, NAR-004, ZH-003 | Projects: board, Task page, Task editor, Temp tasks | Task title (required, validation) and description, comment thread (numbered, times, add, empty), search over titles, delete, the right-panel Projects tab | create, edit, comment, validation, search, delete; zh-CN; 390 px | default; invented Tasks | `Pass` |
| TOK-001–003 | Token Statistics | cost breakdown with 5-minute and 1-hour cache-write rows | analytics, Run details, expanded rows | one invented writer aggregate carries the split | `Pass` |
| MTX-001–088 | Every route and scenario of the earlier matrix, load-and-look | unchanged surfaces still match the pin | 88 captured route and scenario pairs (desktop en; mobile paired and unpaired) | | `Pass` (see note) |

Note on the matrix: MTX-046 differs in two anti-aliased pixels (value 9 of 255). MTX-070 (the `error` scenario) is text and pixel identical; my
strict check reports a failure only because the two sides log their console error lines differently. MTX-017/018 (Applications) first failed because
my source export lacked one contract package build; after fixing the export they pass. Flows reported as `fail` in the results files for
clock times (`Checked 05:08`, `10/26/2026, 5:53:46 AM`, the GitHub wait time) differ only in a live clock value on both sides.

## Journey Inventory

| Journey | Starting scenario | Source and baseline outcome | Evidence | Result |
| --- | --- | --- | --- | --- |
| A node is added and connected (including a node that fails halfway and is finished with Try again) | `nodes_user` | add → confirmation → steps → connected; `8005` stops answering on its first write, then Try again finishes | NOD-015–019 | `Pass` |
| A node is renamed, its address changed, removed | `nodes_user` | rename (valid, taken, invalid), change address (refused, same), remove with the dialog | NOD-027–037 | `Pass` |
| A state of a node is fixed from its row | `nodes_states` | Turn on there, Register this node there, Check again, Turn on | NOD-040–047 | `Pass` |
| A run on another node is opened, answered, stopped, retried | default | open, live update, send and answer, Stop, Retry, unreachable send | RUN-012–025 | `Pass` |
| An automatic update is switched on | `updates_waiting` | switch → confirmation → applying → outcomes (packages; runtimes without confirmation) | UPD-007–010 | `Pass` |
| "Show internal agents" is turned on | default | switch → Agents lists the internal agent | BAS-002–004, BAS-010–011 | `Pass` |
| A Task is created, edited, commented | default | title and description validation → saved → comment added | PRJ-010–025 | `Pass` |
| A remote runtime is signed in | `runtimes_remote_desktop` | Sign in → waiting → signed in | RTM-032–033 | `Pass` |

## Exact Visual Fidelity Comparison

Each flow above is a visual comparison: source and baseline screenshot, element probe and text under the matched conditions listed before the
inventory. Remaining difference: `None`. Raw differences were 0 pixels on all but a few rows; the rest are edge anti-aliasing (at most 19 of 255),
a live clock value, or a transition caught at a different frame (at most a few hundred pixels).

## Implementation Simplifications

| Visible capability | Visible experience preserved | Baseline simulation | Production mechanism intentionally absent |
| --- | --- | --- | --- |
| Other nodes (identity, settings, peers, offers, availability, failures) | every row state, line, step, confirmation, failure text, the Docker hint | `prototype/nodes/network-world.mjs` (in-memory state of all nodes) answered through `utils/apolloClient.ts` and, for direct requests to another address, `prototype/shared/node-network-fetch.js` | any request to a node |
| Runs on other nodes | rows, titles, statuses, views, composer, notes, Stop, Retry | `remote_task_executions` in the Project Task Manager run's view and `remote_task_execution_summary` events (`prototype/remote-runs/remoteRunsFixture.ts`) through the local WebSocket | the delegating node's server |
| Available agent runtimes | limits, models, blocked, unknown | `AvailableAgentRuntimes` from `node-settings-fixtures.mjs` | reading each runtime live |
| Update automation | switches, confirmation, outcomes, intervals, applying | `node-settings-fixtures.mjs` (scripted passes after a few seconds; the product: within about a minute) | background checks, vendor updates |
| Server settings | the two switches and the internal agent | in-memory settings (`fixtures.mjs`) | persistence |
| Phone Setup REST | switch, addresses, devices, QR | `prototype/source-observation/rest-fixtures.mjs` through an axios adapter in `plugins/00.prototype-state.client.ts` | pairing |

- Presentation code reused: all of the source's components, stores, composables, styles, messages and connectors for these surfaces, unchanged.
  A byte audit against the pin: 1122 presentation files are identical; the ones that differ are the Reconnect design-only change (7 component
  files with its hook, 2 localization index files, and its own files) and `utils/apolloClient.ts` (answers the mutations and queries locally).
  `package.json`, `pnpm-lock.yaml`, `nuxt.config.ts` and `tsconfig.json` are design-owned and unchanged.
- Baseline-owned changes in this refresh:
  - New: `prototype/nodes/network-world.mjs`, `prototype/shared/node-network-fetch.js`, `prototype/source-observation/rest-fixtures.mjs`.
  - Updated: `prototype/source-observation/fixtures.mjs` (scenarios, Task titles and comments, server settings, internal agent, network, renamed memory-sync fields),
    `node-settings-fixtures.mjs` (shipped update-automation operations, `AvailableAgentRuntimes`, remote sign-in), `mock-node.mjs` (network, REST,
    the optional comparison hook, change feed), `embedding-fixtures.mjs` (search over titles), `prototype/shared/install-host-scenario.js`
    (entries, `nodeId`), `prototype/shared/token-statistics-refresh-fixture.js` (cache-write split), `prototype/shared/design-only-layers.ts`
    (Reconnect layer on its own), `prototype/remote-runs/remoteRunsFixture.ts`, `prototype/delegated-copy-tasks/delegatedCopyTasksFixture.ts`,
    `prototype/agent-reconnect/agentReconnectFixture.ts`, `prototype/run-settings/launchedOrgFixture.ts` (`remote_task_executions`),
    `utils/apolloClient.ts`, `plugins/00.prototype-state.client.ts`, `plugins/10.prototype-host-bootstrap.client.ts`, `plugins/97.agent-reconnect.client.ts`.
  - Design-only hooks kept on top of the copied source files: Reconnect (the notice and dialog in `AgentEventMonitor.vue`, `ExistingRunConfigEditor.vue`,
    `ExistingRunSettings.vue`, `RunMemberRow.vue`, `WorkspaceHistoryWorkspaceSection.vue`, `WorkspaceStableExecutionRow.vue`, `ErrorSegment.vue`, and the `reconnect`
    messages in both localization indexes); the example data layers are in `prototype/` and `plugins/`, not in the source files. The earlier `remote-runs-in-tree` hooks in source files
    (`useRemoteRun` filters in `AgentWorkspaceView`, `AgentUserInputForm`, `useComposerTarget`, `RightSideTabs`, `AgentRunCollaborationContext`,
    `delegatedLaunchRows`) are gone: the source ships them.
  - Removed design-only or superseded parts: `composables/useNodeText.ts`, `prototype/nodes/nodeWorld.ts`, `prototype/remote-collaboration/offersScript.ts`.
  - Vendor: the three changed contract packages (`src` and `dist`) replaced from the pin.
  - Fixtures: `prototype/fixtures/source-state-snapshots.json` and `runtime-state.json` re-captured from the pinned source on the synthetic node (88 snapshots).
  - Docs: `README.md`, `mock-boundaries.md`, `prototype-scenarios.md`, `ui-reference-runbook.md`.
- No test suite, check script or `validate:*` / `capture:*` script was added. The comparison harness is disposable and lives outside the repository
  (`/tmp/r013/scripts`, `/tmp/r013/hook`); only its screenshots and result files are kept as evidence. I did not run the repository's lint, unit tests or typecheck.
- Mock data origin: every new value is invented and written by hand (nodes, addresses, node IDs, offers, runtimes, limits, models, Task titles
  and comments, internal agent, devices). The 88 snapshots are captured only from the pinned source running on the synthetic node. No real source or
  customer content, credential or live service is used, and a reload resets every in-memory change. I checked the origin of what this refresh
  added; I did not re-audit the older snapshot content beyond that.
- Scripted asynchronous behavior: local answers after 40 ms; each node answers after its own scripted delay (0.3–1.4 s; 20 s for a node that does
  not answer); Retry on a remote run answers after 1.5 s; automatic updates apply 3.5 s after the switch is turned on.
- Browser simulation of host contexts: `electron_internal` and `electron_external` are the synthetic host bridge; no Electron is bundled.
- Retained production store, client, protocol or runtime: none beyond the source's own presentation stores, connectors and services, which run
  against the local fixtures (the node-to-node connector calls the simulated network, not a protocol).

## Validation

- Browser: Google Chrome (headless, playwright-core). Viewports 1440×900 and 390×844; locales en and zh-CN.
- Source observation: as above. Baseline start command: `corepack pnpm dev --port 4820`.
- New and changed surfaces: about 280 paired flows (see the inventory). Found and fixed on the way: the host bridge still used the old node model;
  Phone Setup read a field the source renamed; the Settings → Basics entry changes the left panel's split (the Applications entry is already
  there); server-setting saves answered without the confirmation text; Retry and live updates of remote runs; clock-independent text.
- Unchanged surfaces, load-and-look: the earlier route and state matrix, 88 desktop routes and scenarios, all equal (see the note under the inventory).
- Preserved design-only layers re-run: Reconnect review scripts 7/7; delegated-copy example DCE-001–004; skill-sources dialog review checks 20/20;
  task-keys and part-of example data load with no browser error.
- **Independent run:** the built preview (`pnpm build` exit 0) on `:4821`, with the source and the observation node stopped: 8/8 journeys pass
  (IND-001–008: Model Routing, add and connect a node, a remote run's view, "Show internal agents", a Task comment, Phone Setup, the
  Notification Center, NFS Guide), zero browser errors, zero non-local requests.
- Approved design checks were not re-run and no reference screenshot was changed: finished designs are a record of what the user approved.
  I did put the baseline beside ten approved reference screenshots (`evidence/WEB-BASELINE-REFRESH-013/refcmp/`); see the reference questions.
- Evidence: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/WEB-BASELINE-REFRESH-013/evidence/WEB-BASELINE-REFRESH-013/` (`flows/`, `matrix/`, `refcmp/`,
  `reconnect-preserved/`, `design-only-delegated-copy/`, `design-only/`; about 23 MB).
- Scenario reset and isolation: a fresh browser context and a reset of the observation node's scenario before every flow; a reload resets the baseline.
- Limitations: automatic updates apply after 3.5 s, not within about a minute; "Checked N min ago", relative times and the last-checked times use the real clock on both sides.

## Completion Check

- Selected source boundary and pinned revision are explicit: `Yes`
- Baseline starts independently at the documented URL: `Yes`
- Every distinct selected navigation destination and surface has exact source and baseline evidence: `Yes`
- Every distinct interaction, feedback, and meaningful state pattern is demonstrated at least once: `Yes`
- Every context that materially changes the UI is represented: `Yes`
- Every distinct supported journey and relevant recovery path is runnable with matching visible outcomes: `Yes`
- Desktop and narrow-mobile behavior are validated when applicable: `Yes`
- Interface structure and interactions are real rather than screenshot or hotspot substitutes: `Yes`
- Production capabilities are simulated locally and deterministically: `Yes`
- Production credentials, customer data, live dependencies, and production writes are absent: `Yes`
- UI parity differences remaining: `None`
- Unsubstantiated distinct UI inventory items remaining: `None`
- Mock data follows "Mock data origin" in the shared principles, with the evidence above and no real source or customer content: `Yes`
- UI parity achieved for every item in the recorded distinct inventory: `Yes`

## Refresh Reconciliation

- Previous and new source pins: `9e7a458` → `d74f75a`.
- Surfaces added, changed, or removed by the source diff: see "Experience Boundary" and the status list. Also changed, with no effect on the
  baseline: the Electron updater and main process, the server runtime environment, `client-data-migrations` (a browser-storage key rename the baseline
  does not need: a fresh browser has nothing to migrate), the localization audits and the e2e probes.
- **Accepted design changes superseded by the source version:**
  - `one-nodes-tab`: the source's Manage Nodes components, stores and connector run unchanged. The design's own components, `useNodeText` and the page's
    simulation were removed; its simulation of the network is kept as the world under the source's own code (`network-world.mjs`).
  - `remote-runs-in-tree`: the source's remote rows, views, composer and panel notes run unchanged; the design's component hooks were removed. The design's
    example run (the Project Task Manager with its remote copies) is kept as example data, now in the shipped shapes.
  - `update-checks-and-auto-updates`: the source's Update checks card, automatic-update switches, outcomes and Notification Center run unchanged.
- **Accepted design-only changes preserved:** `agent-definition-reconnect-ui`, and the delegated-copy, task-keys, task-part-of and skill-sources
  example data. All stay off with `designOnlyLayers=off`.
- **Surfaces where it is hard to tell which policy applies** (for Product to decide):
  1. **Approved reference screenshots of the three shipped designs** (`one-nodes-tab` VIS-001–031, `remote-runs-in-tree` VIS-001–021,
     `update-checks-and-auto-updates` VIS-001–037). I did not recapture them. Ten of them were placed beside the shipped surface
     (`evidence/WEB-BASELINE-REFRESH-013/refcmp/*.baseline.png`, same viewport) and I looked at three of them. The pixels differ there because the
     shipped pages have since gained more cards (the Update checks card sits lower in Basics; the Settings menu has the new Model Routing entry), and the
     remote-run tree shows the shipped row layout. I did not check the other seven by eye or compare their wording. Product should decide whether those
     references stay as the design's record or are re-captured on the shipped surfaces.
  2. **Default state of the remote-run example.** Source default data has no remote runs; the baseline keeps the design's example (the Project Task
     Manager run with `docker` and `office-mac` copies) as before, so a reviewer finds the remote rows without setup.
  3. **Applying time.** The design simulated automatic updates after about 3.5 s; the product applies them within about a minute.
  4. Carried over, still open: Reconnect's collaborator case shows on delegated copies.
- Unchanged surfaces given a load-and-look pass: the full route and state matrix (88), mobile, and the host-context routes.

## Known Gaps And Next Action

- Blocked or incomplete UI inventory IDs: none.
- User-facing differences or omissions: none known inside the verified scope.
- Illustrative fixture content or production mechanisms intentionally simplified without changing presentation: see Implementation
  Simplifications. Not simulated: real node-to-node requests, update checks and installs, runtime logins, pairing, status events after a run's snapshot
  other than the scripted ones (carried over).
- Source reachability or evidence limitations: none. The source ran from an exact export of the pin.
- Required correction: none.
- Optional data cleanup: none.
- Recommended next action for `product_ui_ux_designer`: decide the reference questions above, then accept, commit on
  `design/web-baseline-refresh-013`, integrate into `personal`, and record the integration in the baseline ticket.
