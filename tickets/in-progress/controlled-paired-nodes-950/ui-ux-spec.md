# UI/UX Specification: controlled, paired, or both (autobyteus-950)

What was approved for the Nodes page before (`tickets/done/extensions-ui-516`, `tickets/done/private-network-661`) stays unless this specification changes it.

## Status And User Confirmation

- Status: `Ready for User Review`. Not approved. Final normative screenshots (`VIS-*`) follow the user's approval; until then the pictures are the review captures `review-captures/round-1/R1-*`.
- Request / ticket: `controlled-paired-nodes-950`, package `autobyteus-950-controlled-node-actions`
- Requirements: `requirements-doc.md` SR-003; UC-001…008, REQ-001…005, AC-001…007
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL: `http://127.0.0.1:3950/nodes?nodeTab=manage` (see "How to open it")
- Explicit user-confirmation reference: none yet
- Final check date: after approval

## Repository And Baseline Provenance

- Source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo`, `autobyteus-web`, Nodes → Manage Nodes, pinned `origin/personal@1ef51a4a18`
- UI reference: branch `design/controlled-paired-nodes-950`, base `c3321680`
- Ticket folder: `tickets/in-progress/controlled-paired-nodes-950/`
- Baseline: `ui-baseline-report.md` plus the accepted design changes. Baseline check: `product-ticket.md`.

## Problem And Design Rationale

**What confused the user.** A row said "Paired" twice, in green, and never said "controlled": that word was only in the section's title. "Teammate · peer only" was wrong for his own computer. Open and Remove were two grey icons at the far right, so he could not tell that they were missing.

**The four answers**

1. **Two halves with the same form.** Left: control, whose node it is, and what control gives (server version, updates). Right: pairing, and what pairing gives (the agents). Each half starts with one mark that is always there, also when the answer is no: `Controlled` or `Not controlled`; `Paired` or `Not paired`. Control has a key and is blue; pairing has the pairing icon and is green. The place is the same in both lists, so he can compare rows by looking down one column.
2. **The row moves only when the node accepted the code, and then says so.** It scrolls into view, is highlighted for 2.5 s and has the focus. One line under it: "You now control workshop-pc. It moved here from Paired nodes and is still paired."
3. **Open and Remove are words**, top right, on every node this app controls, also when it does not answer or needs connecting. The other actions stand after the fact they change: `Unpair` after Paired, `Pair` after Not paired, `Control` after Not controlled.
4. **Unpair and Remove answer the same three questions**: Ends, Stays, To undo.

**Alternatives considered, not built**

- One list with filters, or a third section "Controlled and paired": it changes a page he knows, and a node would still change its section.
- Renaming Paired nodes to "Paired, not controlled": the marks in the row say it now; other texts and extensions name the section "Paired nodes".
- One sentence per row ("You control this node, and it is paired"): he would have to read each row instead of seeing it.
- A question "Is this node yours?" when it moves: a non-goal (DEC-001, DEC-003).

## Scope And Experience Goal

- Actor: the owner in his desktop app; also the owner in a browser window, or in another node's window.
- Goal: see at once, for each node: controlled or not, paired or not, whose, and what he can do.
- In scope: the rows and leads of Controlled nodes and Paired nodes; the Unpair question; the Remove dialog; the change from paired to controlled, by Add node and by Control on the row.
- Non-goals: how pairing works, the Found lists' content, Phone Setup, the shared folder extension.

## Related Requirements And Acceptance Criteria

| ID | UI/UX obligation | Where |
| --- | --- | --- |
| REQ-001, AC-001, AC-004 | Open and Remove on every row under Controlled nodes, whatever the pairing record says | Rows A1–A6 |
| REQ-002, AC-001 | A controlled row says "Your node", never a teammate's | Rows A1–A6 |
| REQ-002, AC-005 | Unpair says that the node stays in the list | Unpair, controlled |
| REQ-003, REQ-004 | The record is corrected without any word or click in the UI; the row looks the same before and after | workshop-pc in both starting states: its record says `teammate` |
| REQ-005, AC-007, UC-007 | A teammate's node: whose it is, no Open, no Remove | Rows B1, B2 |
| UC-001 | The move from Paired nodes to Controlled nodes | UXJ-1, UXJ-2 |

**Two quoted texts change** (same meaning; `requirements-doc.md` needs the new words):

- AC-005: "It stays in your Nodes list, and you can pair it again." becomes Stays: "You still control it, and it stays in Controlled nodes." and To undo: "Pair it again with one click."
- AC-007: "Teammate · …" becomes the mark "Not controlled" with "A teammate's node" or "bob@example.com's node".
- AC-001: "Agents on both nodes can work together." is no longer a line in each row. It is the lead of Paired nodes, and the tooltip of the mark Paired.

## Row Specification

### What each kind of row shows

| Row | Example | Left: control | Right: pairing | Top right |
| --- | --- | --- | --- | --- |
| A1 Controlled and paired | workshop-pc | `Controlled` Your node; server version, update | `Paired` Unpair; agents | Open, Remove |
| A2 Same, paired over a private network | cellar-nas | as A1 | `Paired` over Tailscale, Unpair; agents | Open, Remove |
| A3 Controlled, not paired | render-box | as A1 | `Not paired` [Pair] | Open, Remove |
| A4 Controlled, does not answer | attic-server | `Controlled` Your node | `Paired` Unpair; Connection details | Open, Remove; below: "Not reachable. …" [Check again] |
| A5 Needs connecting (code missing or revoked) | lab-pc | `Needs connecting` Your node | `Paired` Unpair; agents | Open, Remove; below: the access-code notice, unchanged |
| A6 This computer's own node, in another node's window | Embedded Node | `Controlled` Your node | as its pairing | Open |
| B1 Paired only, a teammate's, account known | bob-laptop | `Not controlled` bob@example.com's node | `Paired` over Tailscale, Unpair; agents | none |
| B2 Paired only by address, a teammate's by its record | erin-pc | `Not controlled` A teammate's node, Control | `Paired` Unpair; agents | none |
| B3 Paired only, his own by its record | den-mac | `Not controlled` Your node, Control | `Paired` Unpair; agents | none |
| B4 Paired only, on his own account, record says teammate | — | `Not controlled` On your account, Control | `Paired` over Tailscale, Unpair | none |
| Paired before node keys (either list) | seed `after_update` | as its list | `Paired before the update` [Pair again], and today's waiting and older-version texts | as its list |

### Whose node it is, in this order

1. The app has an entry for it (Controlled nodes): **Your node**.
2. Its record says `own`: **Your node**.
3. Its record has an account that is not the owner's: **{account}'s node**.
4. Its record has the owner's account: **On your account**.
5. Otherwise: **A teammate's node**.

### The marks

| Mark | Icon | Background / text | Tooltip |
| --- | --- | --- | --- |
| Controlled | key | blue-50 / blue-700 | This AutoByteus can open it, change its settings and update it. |
| Needs connecting | key | amber-50 / amber-800 | This AutoByteus has no access to it now. Paste a new access code below. |
| Not controlled | key | slate-100 / slate-600 | This AutoByteus cannot open it or change its settings. |
| Paired | pairing | emerald-50 / emerald-700 | Agents on both nodes can work together. |
| Not paired | pairing | slate-100 / slate-600 | none |
| Paired before the update; {provider} is not on | none | amber-50 / amber-800 | none |

- The control mark appears once the desktop has said whether it holds the access. No mark is shown that then changes.
- A mark is 13 px, weight 500, radius 6 px, padding 2 × 8 px, icon 14 px. The text after it is 13 px slate-600.

### The actions

| Action | Look | Shown when | Click |
| --- | --- | --- | --- |
| Open | bordered button, icon and word, 32 px high | in Controlled nodes, where the app can open windows | opens the node's window, as today |
| Remove | quiet button, trash icon and word, red on hover | in Controlled nodes, not on this computer's own node | the Remove dialog |
| Unpair | blue link after the pairing text | paired | the question below the row; the link is hidden while it is open |
| Pair / Pair again | bordered button, 28 px high | controlled and not paired / paired before the update | as today |
| Control | blue link after the owner's text | in Paired nodes, in a desktop window, unless the node is on someone else's account | the access-code form below the row |

- The name is still clicked to rename it. The agents' toggle and Connection details are as today.
- The note "Agents here can't work with … yet" is not shown any more: "Not paired" says it.

## Journey Inventory

| Journey | Start | End | Pictures |
| --- | --- | --- | --- |
| UXJ-1 Control on a paired row | workshop-pc in Paired nodes, paired by request | in Controlled nodes, still paired | R1-06…R1-10, R1-17, R1-20 |
| UXJ-2 Add node with the code of a paired node | the same | the same | R1-23, R1-24 |
| UXJ-3 Unpair, then pair again | workshop-pc controlled and paired | paired again; it never left Controlled nodes | R1-11, R1-13, R1-14, R1-18, R1-21 |
| UXJ-4 Open | workshop-pc controlled | its window | R1-15 |
| UXJ-5 Remove | workshop-pc controlled | in no list | R1-12, R1-16, R1-19, R1-22 |

### UXJ-1

1. `Control` on the row in Paired nodes. Below the row: "Is workshop-pc yours? Paste its access code. You get one on workshop-pc under Nodes → This node → Create access code." The field has the focus. Button Control, disabled while the field is empty; Cancel; under the field "It then moves to Controlled nodes and stays paired."
2. A wrong code: red border and today's error under the field ("This is not an access code. …", a code for another node, a used or expired code). The row stays where it is and the code stays in the field.
3. A good code: "Connecting to workshop-pc as its owner…". The row stays in Paired nodes until the node accepted the code.
4. Accepted: the row is in Controlled nodes, in view, highlighted for 2.5 s, with the focus and the green line (`role="status"`). The green line goes when he leaves the page or unpairs.

### UXJ-2

The code is recognized while it is in Add node: "This code is for workshop-pc, which is already paired. It moves to Controlled nodes and stays paired." Then as steps 3 and 4.

## Interaction And State Transitions

| ID | From | Action | Feedback | Result |
| --- | --- | --- | --- | --- |
| TR-1 | Paired only | Control | form below the row, focus in the field | — |
| TR-2 | TR-1 | Control with a good code | "Connecting to … as its owner…" | Controlled and paired; row moved (UXJ-1, step 4) |
| TR-3 | TR-1 | refused code | red error under the field | unchanged |
| TR-4 | TR-1 | Cancel or Esc | form closes, focus back on Control | unchanged; not while connecting |
| TR-5 | Paired | Unpair | question below the row, focus on Cancel | — |
| TR-6 | TR-5 | Unpair | "Unpairing…" in place of the link | controlled: `Not paired` [Pair], same place; else the row leaves Paired nodes |
| TR-7 | TR-5 | Cancel or Esc | question closes, focus back on Unpair | unchanged |
| TR-8 | Controlled | Remove | dialog, focus on Remove (as today) | removed: in no list, and unpaired |
| TR-9 | TR-8, node does not answer | Remove | today's list of steps with what failed, and Close | removed here; the text says that this node is still registered there |

## Content

### Leads

| Place | English | Chinese |
| --- | --- | --- |
| Controlled nodes | Your nodes. You can open them, change their settings and update them. | 你的节点。你可以打开它们、更改设置并更新它们。 |
| Paired nodes | Agents on these nodes and on this node can work together, but you don't control them. Paired nodes that you control are in the list above. | 这些节点与本节点上的智能体可以协作，但你不控制它们。你控制的已配对节点在上方列表中。 |
| Paired nodes, empty | No paired nodes that you don't control. | 没有你不控制的已配对节点。 |

### Unpair and Remove

| Question | Ends | Stays | To undo |
| --- | --- | --- | --- |
| Unpair {name}? — controlled | Agents on the two nodes stop working together. | You still control it, and it stays in Controlled nodes. | Pair it again with one click. |
| Unpair {name}? — a teammate's | Agents on the two nodes stop working together. / It leaves Paired nodes. | The node itself, with everything on it. | Ask to pair again. Its owner accepts. |
| Unpair {name}? — his own, not controlled | the same two | the same | Ask to pair again, and accept on {name}. |
| Remove {name} from this AutoByteus? — paired | You no longer control it. / Agents on the two nodes stop working together. | The node itself, with everything on it. | Add it again with a new access code, then pair it. |
| — not paired | You no longer control it. | the same | Add it again with a new access code. |
| — needs connecting | It leaves Controlled nodes. (and the pairing line when paired) | the same | as above |

All texts, with the Chinese ones, are in `localization/messages/{en,zh-CN}/privateNetworkNodes.ts`: `nodes.row.*`, `nodes.takeControl.*`, `nodes.change.*`, `nodes.nodeCode.readPaired`, `nodes.sections.*Lead`, `nodes.sections.pairedEmpty`.

### Form And Input Validation

The access-code field uses the checks and messages of Control in the Found lists (`useAddWithAccessCode`), when the button is clicked. No new message.

## Responsive And Platform Behavior

Widths are those of the Nodes card, not the window.

| Card width | Layout |
| --- | --- |
| 40rem and more (window from about 1030 px with the left panel open) | name and actions on the first line; the two halves side by side, equal |
| 36rem to 40rem | name and actions on the first line; control above pairing |
| under 36rem (phone width) | name, then Open and Remove, then control, then pairing |

- Desktop app, any node's window: as described.
- A browser window: the app's own list does not exist there, so every paired node is `Not controlled`, without `Control` (R1-33).

## Accessibility And Keyboard Behavior

- Tab order in a row: name, Open, Remove, Control, the update controls, Unpair or Pair, the agents' toggle.
- Accessible names carry the node's name: "Open workshop-pc", "Remove workshop-pc", "Unpair workshop-pc", "Control workshop-pc".
- After the move the focus is on the row itself (`tabindex="-1"`); Tab goes on to its name.
- Marks are words with an icon; colour is never the only sign.
- The Unpair question is an `alertdialog` with its title as its name.

## Motion And Transitions

The row scrolls into view smoothly and its blue highlight fades (700 ms, the product's own). With reduced motion the scroll is immediate and the spinners stand still.

## New Or Changed Components

Traceability only.

| Component | Change |
| --- | --- |
| `components/settings/nodes/NodeRow.vue` | the row's grid, the two halves, the actions |
| `NodeControlIcon.vue`, `NodeEndsStays.vue`, `NodeTakeControl.vue` (same folder) | new: key icon; the Ends, Stays, To undo lines; the access-code form |
| `NodeChangeDialog.vue`, `AddNodePanel.vue` | Remove's text; the hint for a paired node's code |
| `stores/nodeListStore.ts`, `composables/useAddWithAccessCode.ts` | the row waits, moves, scrolls, takes the focus |

## Behaviors The Product Does Not Have Yet

| ID | Behavior | Rests on |
| --- | --- | --- |
| B-1 | `Control` with an access-code form on a row in Paired nodes | the same composable as Control in the Found lists. A code with several addresses: as decided in autobyteus-944 |
| B-2 | The row stays in Paired nodes until the node accepted the code | today the entry is added first and taken back when the code is refused; the row would jump to Controlled nodes and back, and the form with its error would be lost |
| B-3 | Scroll, focus, highlight and the green line after the move | the highlight exists; the rest is this window's own state, nothing is stored |
| B-4 | Add node recognizes the code of a paired node before the click | the node's ID is in the code and in the peer record |
| B-5 | "On your account" for a row whose record says teammate | the peer record's account and the private network's own account |

If B-1 is not wanted now: leave out the link; nothing else depends on it.

## Data, Contract, And Mock Boundaries

- The reference simulates the nodes, the desktop's entries and the access check in the browser.
- workshop-pc's record says `teammate` and is not corrected in the reference. This shows REQ-001 and REQ-002; the correction (REQ-003) has no UI.
- Names, addresses, versions and numbers of agents are illustrative.
- The reference does not have the source's newer "allow the local network" question before a one-click Pair, nor its choice among a code's addresses (autobyteus-944). They stay as in the product.

## How To Open It

1. Open `http://127.0.0.1:3950/nodes?nodeTab=manage` (from the worktree: `npx nuxt dev --host 127.0.0.1 --port 3950`). The first load takes about 20 s.
2. In the page's console, then it reloads:

```js
Object.entries({ 'autobyteus.prototype.scenario': 'nodes_user', 'autobyteus.prototype.context': 'electron_internal', 'autobyteus.localization.preference-mode': 'en', 'autobyteus.prototype.nodePairs': 'all' }).forEach(([k, v]) => localStorage.setItem(k, v)); location.reload()
```

- `nodePairs` = `all`: every kind of row. `paired_first`: workshop-pc is paired and not controlled yet, for the journeys.
- Chinese: `autobyteus.localization.preference-mode` = `zh-CN`.
- Paired before the update: remove `nodePairs`, set `autobyteus.prototype.pairing` = `after_update`.
- Tailscale is not on: `autobyteus.prototype.extensions` = `network_off` with `nodePairs` = `all`.
- Example access code for workshop-pc (invented):

```text
abps_eyJub2RlSWQiOiJzcnZfdzBya3NoMHBQY0QzczFnblE3UmYyTG05UGRadDRXbkszeCIsImFkZHJlc3MiOiIxOTIuMC4yLjIwOjI5Njk1Iiwic2V0dXBDb2RlIjoiRVhBTS1QTEUwLUMwREUiLCJleHBpcmVzQXQiOiIyMDk5LTAxLTAxVDAwOjAwOjAwLjAwMFoifQ
```

## Final Visual Reference Inventory

After approval. Review captures are in `review-captures/round-1/`; `R1-00` is today's page.

## Findings Outside This Scope

- F-1: "Asking to pair" and "Pair with someone else's node" speak only of other people's nodes, also when he pairs his own second computer. That is the first step of the user's own case.
- F-2: Add node ignores a typed name when the node is already paired: the peer's name stays.
- F-3: The "Needs connecting" text says "does not control … yet" also when the access was revoked.

## Open Decisions And Risks

- The user's approval. B-1 to B-5 need the Solution Designer's feasibility check.
