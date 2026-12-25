# UI/UX Specification: controlled, paired, or both (autobyteus-950)

What was approved for the Nodes page before (`tickets/done/extensions-ui-516`, `tickets/done/private-network-661`) stays unless this specification changes it.

## Status And User Confirmation

- Status: `Ready for User Review`. Not approved. Final normative screenshots (`VIS-*`) follow the user's approval; until then the pictures are the review captures of round 2, `review-captures/round-2/R2-*`; `round-1/` holds the first round and today's page (`R1-00`).
- Request / ticket: `controlled-paired-nodes-950`, package `autobyteus-950-controlled-node-actions`
- Requirements: `requirements-doc.md` SR-003; UC-001…008, REQ-001…005, AC-001…007
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL: `http://127.0.0.1:3950/nodes?nodeTab=manage` (see "How to open it")
- Explicit user-confirmation reference: none yet
- Review: Solution Designer's round 1 (`product-design-review.md`, PD-1…PD-5) is applied; see "Changes In Round 2"
- Final check date: after approval

## Changes In Round 2

| ID | Change | Pictures |
| --- | --- | --- |
| PD-1 | "A teammate's node" is gone. The row says whose node it is only when that is known | R2-01…R2-08 |
| PD-2 | "Asking to pair", "Pair with another node", waiting and declined: true also for his own second computer | R2-19…R2-26 |
| PD-3 | One "To undo" for Unpair on a paired-only row | R2-15, R2-16 |
| PD-4 | The Control form's help names both ways to make a code | R2-09…R2-12 |
| PD-5 | Rows for a computer made With AutoByteus, running and stopped | R2-01, R2-02, R2-27…R2-30 |
| B-5 | Without the user's own account, an account is shown as a fact and Control stays | R2-31, R2-32 |

## Repository And Baseline Provenance

- Source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo`, `autobyteus-web`, Nodes → Manage Nodes, pinned `origin/personal@1ef51a4a18`
- UI reference: branch `design/controlled-paired-nodes-950`, base `c3321680`
- Ticket folder: `tickets/in-progress/controlled-paired-nodes-950/`
- Baseline: `ui-baseline-report.md` plus the accepted design changes. Baseline check: `product-ticket.md`.

## Problem And Design Rationale

**What confused the user.** A row said "Paired" twice, in green, and never said "controlled": that word was only in the section's title. "Teammate · peer only" was a guess from how the pair was made, and wrong for his own computer. Open and Remove were two grey icons at the far right, so he could not tell that they were missing.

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
- In scope: the rows and leads of Controlled nodes and Paired nodes; the words of Asking to pair and of pairing by address (no change to the flow); the Unpair question; the Remove dialog; the change from paired to controlled, by Add node and by Control on the row.
- Non-goals: how pairing works, the Found lists' content, Phone Setup, the shared folder extension.

## Related Requirements And Acceptance Criteria

| ID | UI/UX obligation | Where |
| --- | --- | --- |
| REQ-001, AC-001, AC-004 | Open and Remove on every row under Controlled nodes, whatever the pairing record says | Rows A1–A8 |
| REQ-002, AC-001 | A controlled row says "Your node", never a teammate's | Rows A1–A8 |
| REQ-002, AC-005 | Unpair says that the node stays in the list | Unpair, controlled |
| REQ-003, REQ-004 | The record is corrected without any word or click in the UI; the row looks the same before and after | workshop-pc in both starting states: its record says `teammate` |
| REQ-005, AC-007, UC-007 | A node he does not control: whose it is when known, no Open, no Remove | Rows B1, B2 |
| UC-001 | The move from Paired nodes to Controlled nodes | UXJ-1, UXJ-2 |

**Quoted texts that change** (accepted by the Solution Designer; `requirements-doc.md` gets them after the user's approval):

- AC-005: "It stays in your Nodes list, and you can pair it again." becomes Stays: "You still control it, and it stays in Controlled nodes." and To undo: "Pair it again with one click."
- AC-007: "Teammate · …" becomes the mark "Not controlled", with "bob@example.com's node" when the account is known, and nothing about the owner when it is not.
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
| A7 A computer made With AutoByteus, running | Invoices `computer` | as A1 | as A1 | Open, Remove |
| A8 The same, stopped | Books `computer` Stopped, grey dot | `Controlled` Your node | `Paired` Unpair; Connection details | Open (starts it), Remove |
| B1 Paired only, on another person's account | bob-laptop | `Not controlled` bob@example.com's node | `Paired` over Tailscale, Unpair; agents | none |
| B2 Paired only, owner not known (paired by request, by address) | erin-pc; workshop-pc before the code | `Not controlled` Control | `Paired` Unpair; agents | none |
| B3 Paired only, his own by its record | den-mac | `Not controlled` Your node, Control | `Paired` Unpair; agents | none |
| B1b As B1, while his own account is not known (private network off) | bob-laptop, seed `network_off` | `Not controlled` bob@example.com's node, Control | `Paired` over Tailscale, "Tailscale is not on", Unpair; agents | none |
| B4 Paired only, on his own account, record says teammate | — | `Not controlled` On your account, Control | `Paired` over Tailscale, Unpair | none |
| Paired before node keys (either list) | seed `after_update` | as its list | `Paired before the update` [Pair again], and today's waiting and older-version texts | as its list |

A computer made With AutoByteus keeps the label and the state where they are today: after the name, on its line. While it is stopped, starting or stopping, the row has no "Not reachable" note: the state says why it does not answer. When it runs, the row is asked again.

### Whose node it is, in this order

1. The app has an entry for it (Controlled nodes): **Your node**.
2. Its record says `own`: **Your node**.
3. Its record has an account, and it is the user's own: **On your account**.
4. Its record has another account, or the user's own is not known now: **{account}'s node**.
5. Otherwise nothing: a request and Accept do not say whose node it is.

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
| Control | blue link after the owner's text | in Paired nodes, in a desktop window; hidden only when its account is known to be another person's, which needs the user's own account | the access-code form below the row |

- The name is still clicked to rename it. The agents' toggle and Connection details are as today.
- The note "Agents here can't work with … yet" is not shown any more: "Not paired" says it.

## Journey Inventory

| Journey | Start | End | Pictures |
| --- | --- | --- | --- |
| UXJ-1 Control on a paired row | workshop-pc in Paired nodes, paired by request | in Controlled nodes, still paired | R2-06…R2-14; R1-08, R1-09, R1-20 |
| UXJ-2 Add node with the code of a paired node | the same | the same | R1-23, R1-24 |
| UXJ-3 Unpair, then pair again | workshop-pc controlled and paired | paired again; it never left Controlled nodes | R2-17; R1-13, R1-14, R1-18, R1-21 |
| UXJ-4 Open | workshop-pc controlled | its window | R1-15 |
| UXJ-5 Remove | workshop-pc controlled | in no list | R2-18; R1-16, R1-19, R1-22 |

### UXJ-1

1. `Control` on the row in Paired nodes. Below the row: "Is workshop-pc yours? Paste its access code." and, smaller, "Make one on its computer: in AutoByteus under Nodes → This node → Create access code, or for a Docker node with `autobyteus-docker access-code`." The field has the focus. Button Control, disabled while the field is empty; Cancel; under the field "It then moves to Controlled nodes and stays paired."
2. A wrong code: red border and today's error under the field ("This is not an access code. …", a code for another node, a used or expired code). The form has no address field, so it never shows an error about a typed address. The row stays where it is and the code stays in the field.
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

### Asking to pair, and pairing by address

| Place | English | Chinese |
| --- | --- | --- |
| Asking to pair, lead | Accept a node to let agents on both nodes work together. Pairing never gives control of either node. | 接受后，两个节点上的智能体可以协作。配对永远不会给予任何一方控制权。 |
| A request, second line | If you accept, its agents can work with the agents this node shares. | 接受后，它的智能体可以与此节点共享的智能体协作。 |
| Title above Paired nodes | Pair with another node | 与另一个节点配对 |
| Hint | The request is accepted on that node. Pairing never gives control of either node. | 请求在那个节点上接受。配对永远不会给予任何一方控制权。 |
| Waiting (also Pair again) | Waiting to be accepted on that node | 等待在那个节点上接受 |
| Declined | Declined on that node. | 已在那个节点上拒绝。 |
| Allow the local network | … the other node's answer comes back here. … | ……对方节点的答复会发回这里。…… |

- The request's first line is unchanged; it names the account when it is known: "carol-server, added by carol@example.com, wants to pair".
- The local network's empty text names the title above by its new words.
- The Found lists' own texts are not changed (a non-goal).

### Unpair and Remove

| Question | Ends | Stays | To undo |
| --- | --- | --- | --- |
| Unpair {name}? — controlled | Agents on the two nodes stop working together. | You still control it, and it stays in Controlled nodes. | Pair it again with one click. |
| Unpair {name}? — not controlled | Agents on the two nodes stop working together. / It leaves Paired nodes. | The node itself, with everything on it. | Ask to pair again, and accept on {name}. |
| Remove {name} from this AutoByteus? — paired | You no longer control it. / Agents on the two nodes stop working together. | The node itself, with everything on it. | Add it again with a new access code, then pair it. |
| — not paired | You no longer control it. | the same | Add it again with a new access code. |
| — needs connecting | It leaves Controlled nodes. (and the pairing line when paired) | the same | as above |

All texts, with the Chinese ones, are in `localization/messages/{en,zh-CN}/privateNetworkNodes.ts`: `nodes.row.*`, `nodes.takeControl.*`, `nodes.change.*`, `nodes.nodeCode.readPaired`, `nodes.sections.*Lead`, `nodes.sections.pairedEmpty`, `nodes.pairByAddress.*`, `nodes.privateNetwork.requests.agents`.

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
- A browser window: the app's own list does not exist there, so every paired node is `Not controlled`, without `Control` (R2-34).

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
| `NodeChangeDialog.vue`, `AddNodePanel.vue`, `PrivateNetworkCard.vue` | Remove's text; the hint for a paired node's code; one text for every pair request |
| `stores/nodeListStore.ts`, `composables/useAddWithAccessCode.ts` | the row waits, moves, scrolls, takes the focus |

## Behaviors The Product Does Not Have Yet

B-1 to B-5: feasible (Solution Designer, 2026-12-25). B-6 is new in round 2.

| ID | Behavior | Condition |
| --- | --- | --- |
| B-1 | `Control` with an access-code form on a row in Paired nodes | same path as Control in the Found lists; the code must be for this node; the row's address is used when the code names it, else the code's own; no address error |
| B-2 | The row stays in Paired nodes until the node accepted the code | the pairing record is corrected only after that |
| B-3 | Scroll, focus, highlight and the green line after the move | this window's state only |
| B-4 | Add node recognizes the code of a paired node before the click | read from the code; a code that cannot be read shows no hint |
| B-5 | Whose node it is from the account | the user's own account is known only while his private network is on |
| B-6 | A stopped computer shows no "Not reachable" note, and its row is asked again when it runs | today the note stands under "Stopped", and the row waits for Check again |

`Control` on an account's row appears only after the private network was read once, so it does not appear and go away.

The row must be the anchor of its hidden labels (`position: relative`): otherwise the "Needs connecting" notice's hidden label makes the app's frame scroll by some pixels when a row is brought into view.

## Data, Contract, And Mock Boundaries

- The reference simulates the nodes, the desktop's entries and the access check in the browser.
- workshop-pc's record says `teammate` and is not corrected in the reference. This shows REQ-001 and REQ-002; the correction (REQ-003) has no UI.
- Names, addresses, versions and numbers of agents are illustrative.
- A Docker node's code comes from the command on its computer; the reference does not run it.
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
- Tailscale is not on, so his own account is not known: `autobyteus.prototype.extensions` = `network_off` with `nodePairs` = `all`.
- A pair request without an account: remove `nodePairs`, set `autobyteus.prototype.pairing` = `address_request`. Pairing by address that waits: 192.168.1.40:29695 in Paired nodes.
- Books starts with Open; a reload stops it again.
- Example access code for workshop-pc (invented):

```text
abps_eyJub2RlSWQiOiJzcnZfdzBya3NoMHBQY0QzczFnblE3UmYyTG05UGRadDRXbkszeCIsImFkZHJlc3MiOiIxOTIuMC4yLjIwOjI5Njk1Iiwic2V0dXBDb2RlIjoiRVhBTS1QTEUwLUMwREUiLCJleHBpcmVzQXQiOiIyMDk5LTAxLTAxVDAwOjAwOjAwLjAwMFoifQ
```

## Final Visual Reference Inventory

After approval.

## Findings Outside This Scope

Follow-ups of the Solution Designer: F-2, Add node ignores a typed name when the node is already paired; F-3, "Needs connecting" says "does not control … yet" also when the access was revoked. (F-1 came into scope as PD-2.)

## Open Decisions And Risks

- The user's approval. B-6 needs the Solution Designer's word.
