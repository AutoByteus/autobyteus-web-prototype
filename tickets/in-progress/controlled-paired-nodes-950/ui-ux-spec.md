# UI/UX Specification: controlled, paired, or both (autobyteus-950)

What was approved for the Nodes page before (`tickets/done/extensions-ui-516`, `tickets/done/private-network-661`) stays unless this specification changes it.

## Status And User Confirmation

- Status: `Ready for User Review`. Not approved. Final normative screenshots (`VIS-*`) follow the user's approval; until then the pictures are the review captures of round 3, `review-captures/round-3/R3-*`. Rounds 1 and 2 are history; `round-1/R1-00` is today's page.
- Request / ticket: `controlled-paired-nodes-950`, package `autobyteus-950-controlled-node-actions`
- Requirements: `requirements-doc.md` SR-003; UC-001…008, REQ-001…005, AC-001…007
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL: `http://127.0.0.1:3950/nodes?nodeTab=manage` (see "How to open it")
- Explicit user-confirmation reference: none yet
- Review: Solution Designer's rounds 1 and 2 (`product-design-review.md`, PD-1…PD-17) are applied; see "Changes In Round 3" and "Corrections After Round 3"
- Final check date: after approval

## Corrections After Round 3

| ID | Change | Pictures |
| --- | --- | --- |
| PD-11 | After his own Unpair the row goes straight to "Not paired Pair", without the note "{name} has paired with this node…". Rule: "Notes while a pairing changes" | R3-40 |
| PD-12 | How to get a code, first way: "In its own AutoByteus window: Nodes → This node → Create access code" | R3-37, R3-39 |
| PD-13 | A browser window has no list of the app, so it does not say "You don't control these nodes." | R3-35, R3-45 |
| PD-14 | Unpair on a node that needs connecting: "It stays in your list. Connect it before you pair it again." | R3-41 |
| PD-15 | A row in Paired nodes that was paired before the update has Unpair, so it can leave the list | R3-32, R3-42 |
| PD-16 | A computer made here has no Remove: the app adds a running one again by itself. Delete in Computers ends it and takes its row away | R3-03…R3-07, R3-43 |
| PD-17 | Paired nodes, empty: "No other paired nodes." | R3-44 |
| Walk 1 | Unpair on a controlled node that does not answer (also a stopped computer): "You still control it. Pair it again when it answers.", as Pair is grey until then | R3-46 |
| Walk 2 | Controlled nodes, empty, in a browser window: not "No nodes yet", as he may have some in the app | R3-35, R3-45 |

Pictures of round 3 not named in this table for PD-16 were taken before it: they may still show Remove on Invoices and Books.

## Changes In Round 3

The logic of round 2 stays; the look is new. The measure is the approved Agent Runtimes page (`tickets/done/runtime-accounts-redesign-498/visual-references/VIS-02-several-en-1440.png`); R3-01 and R3-02 stand both pages side by side.

| ID | Change | Pictures |
| --- | --- | --- |
| PD-6 | Each fact once: the list's title says "controlled" or "paired"; the rows have no such mark | R3-03…R3-07 |
| PD-7 | A healthy row is two lines, 72 px high (about 180 before). Column headings carry the labels, so "Server", "Update automatically" and its explanation do not repeat | R3-01…R3-07 |
| PD-8 | No filled marks and no icons. One small dot per row; blue words do something, dark grey words end something | R3-03…R3-07 |
| PD-9 | Unpair and Remove: a title and two short lines | R3-20…R3-29 |
| PD-10 | Only a problem, an update or something he just did adds a line, in one form for all: a small coloured dot, the words, the link | R3-30…R3-36 |

## Changes In Round 2

Its logic and words of asking to pair stay. Marks, icons and the "Ends, Stays, To undo" table are replaced by round 3.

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

1. **The list says whether he controls the node, the columns say the rest.** Controlled nodes: Node, Version, Auto-update, Pairing. Paired nodes: Node, Owner, Agents. The columns and the actions stand in the same place in both lists.
2. **The row moves only when the node accepted the code, and then says so.** It scrolls into view, is highlighted for 2.5 s and has the focus. One line under it: "You now control workshop-pc. It is still paired."
3. **Open and Remove are words at the row's end** under Controlled nodes, also when the node does not answer or needs connecting. Only this computer's own node and a computer made here have no Remove. The rows of Paired nodes have Control and Unpair in the same place.
4. **Unpair and Remove cannot be mixed up.** On a controlled node Unpair stands beside "Paired", in the Pairing column, and asks there; Remove stands at the row's end and asks in a dialog. Each question says in one line what ends and in one line what he can do after it.

**Alternatives considered, not built**

- One list with filters, or a third section "Controlled and paired": it changes a page he knows, and a node would still change its section.
- Marks in the row for controlled and paired (rounds 1 and 2): they repeat the title on every row.
- Renaming Paired nodes to "Paired, not controlled": the line under the title says it; other texts and extensions name the section "Paired nodes".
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
| REQ-001, AC-001, AC-004 | Open on every row under Controlled nodes, and Remove on every one except this computer's own node (A6) and a computer made here (A7, A8), whatever the pairing record says | Rows A1–A8 |
| REQ-002, AC-001 | A controlled row says nothing about an owner, so never a teammate's | Rows A1–A8 |
| REQ-002, AC-005 | Unpair says that he still controls the node and can pair it again | Unpair, controlled |
| REQ-003, REQ-004 | The record is corrected without any word or click in the UI; the row looks the same before and after | workshop-pc in both starting states: its record says `teammate` |
| REQ-005, AC-007, UC-007 | A node he does not control: whose it is when known, no Open, no Remove | Rows B1, B2 |
| UC-001 | The move from Paired nodes to Controlled nodes | UXJ-1, UXJ-2 |

**Quoted texts that change** (accepted by the Solution Designer; `requirements-doc.md` gets them after the user's approval):

- AC-005: "It stays in your Nodes list, and you can pair it again." becomes "You still control it and can pair it again."
- AC-007: "Teammate · …" becomes the Owner column: the account when it is known, "You" for his own, "–" when it is not known.
- AC-001: "Agents on both nodes can work together." is no longer a line in each row. The line under Paired nodes says it, and so does the tooltip of "Paired".

## Row Specification

### What each kind of row shows

"Quiet" means: no third line.

| Row | Example | Columns | Actions | Under the row |
| --- | --- | --- | --- | --- |
| A1 Controlled and paired | workshop-pc | version; switch; Paired Unpair, under it "2 Agents ›" | Open, Remove | quiet |
| A1u The same, with an update | docker | under the version "Update to {version}" | Open, Remove | quiet |
| A2 Paired over a private network | cellar-nas | as A1; "over Tailscale" is in the connection details and the tooltip of "Paired" | Open, Remove | quiet |
| A3 Controlled, not paired | render-box | Pairing: Not paired Pair | Open, Remove | quiet |
| A4 Does not answer | attic-server | version "–", no switch; "Connection details ›" | Open, Remove | "Not reachable. No answer from that address. Check again" |
| A5 Needs connecting (code missing or revoked) | lab-pc | version "–", no switch | Open, Remove | "Needs connecting. Paste an access code from lab-pc. How to get one", field, Connect |
| A6 This computer's own node, in another node's window | Embedded Node | version "–"; its pairing | Open | quiet |
| A7 A computer made With AutoByteus, running | Invoices | after the name the plain word "computer", also when it is not paired | Open | quiet |
| A8 The same, stopped | Books | "computer · Stopped", grey dot | Open (starts it) | today's "Not reachable. … Check again" |
| B1 Paired only, on another person's account | bob-laptop | Owner bob@example.com; "2 Agents ›" | Unpair | quiet |
| B2 Paired only, owner not known | erin-pc; workshop-pc before the code | Owner "–" | Control, Unpair | quiet |
| B3 Paired only, his own by its record or its account | den-mac | Owner You | Control, Unpair | quiet |
| B1b As B1, his own account not known (private network off) | bob-laptop, seed `network_off` | Owner bob@example.com | Control, Unpair | "Tailscale is not on" |
| Paired before node keys (either list) | seed `after_update` | in the Pairing or Agents column: "Paired before the update", under it "Pair again", or today's waiting and older-version texts | Controlled nodes: Open, Remove. Paired nodes: Control, Unpair (while a request waits or runs: today's Cancel in the column, no Unpair) | quiet |

### Whose node it is (Paired nodes only), in this order

1. Its record says `own`, or its account is the user's own: **You**.
2. Its record has another account, or the user's own is not known now: **the account**.
3. Otherwise **–** (read as "Not known"): a request and Accept do not say whose node it is.

### Look

| Part | Value |
| --- | --- |
| Column headings | 12 px, weight 500, slate-500; full-width line under them; hidden from screen readers, each value has its own label |
| Row | 12 px above and below, thin slate-100 line between rows; no hover fill |
| First line | 28 px: name 16 px semibold slate-900, values 14 px slate-900, "Not paired" and "computer" slate-500 |
| Second line | 20 px: address mono 12 px slate-500, agents 14 px slate-500 with a small arrow, "Update to …" |
| Dot before the name | 8 px: green reachable, hollow grey not reachable, red another node answers, grey stopped, a turning ring while checking |
| To do something | 14 px, weight 500, blue-700, underlined on hover: Open, Pair, Pair again, Control, Update to …, Check again, How to get one, Copy command |
| To end something | the same in slate-600, red-700 on hover: Remove, Unpair, Cancel |
| Under the row | from the name's left edge: 6 px dot and text 14 px; amber-700 needs a look, slate-600 information, green-700 done, red-700 error; its link right after the text; no box |
| Details | open under the row without a box of their own |

### The actions

| Action | Shown when | Click |
| --- | --- | --- |
| Open | in Controlled nodes, where the app can open windows | opens the node's window, as today |
| Remove | in Controlled nodes, not on this computer's own node and not on a computer made here | the Remove dialog |
| Unpair | paired; in Paired nodes also when paired before the update | the question under it; on a controlled node the link is hidden while it is open |
| Pair / Pair again | controlled and not paired / paired before the update | as today |
| Control | in Paired nodes, in a desktop window; hidden only when its account is known to be another person's, which needs the user's own account | the access-code form under the row |
| Update to {version}, the switch | as today | as today |

- Every function of today's row is still there: rename (click the name), the agents list, connection details, version, update, update automatically.
- The switch's label is its column heading. "Update automatically. Keep this node on this app's version." is its tooltip, and its accessible name is "Update automatically: {name}".
- "Updated automatically to {version}" is shown on the visit on which it is new; after that the version says it. A failed automatic update stays, as today.
- "Checking {name}… up to 20 seconds." appears only when a check takes longer than 3 s; before that the turning ring says it.
- The note "Agents here can't work with … yet" is not shown any more: "Not paired" says it.

### Notes while a pairing changes

Unpair, Pair and Remove change this node first and the other node a moment later. What the other node answered before the change is no longer true.

- While one of them runs, the row shows only "Unpairing…" or "Pairing…" in the Pairing column, until both nodes are done. No note about the pairing appears in between.
- After Unpair succeeded on both nodes, the row shows "Not paired Pair" at once, and Pair can be clicked. The node is not asked again for that; version and switch stay as they are.
- "{name} has paired with this node. Pair here too so agents on both nodes can work together." is shown only for an answer the other node gave after the last change here: it paired, and this node did not (nas in `nodes_states`).
- When the other node could not be told, the row is asked again and says what it then finds.

### Notices of `node-connect-start-952` in this row

Its notices take the form of "Under the row". Its texts and conditions do not change.

| Its notice | Form here |
| --- | --- |
| Needs connecting, with a code | built here, with its texts (`nodes.nodeCode.needsText`, `howTo`, `way.*`): "How to get one" stands right after the sentence; the three ways open under it |
| Needs connecting. [Connect] (Docker node on this computer) | amber dot, "Needs connecting.", link Connect |
| Stopped. [Start] | grey dot, "Stopped.", link Start |
| Starting {name}… / connecting | the turning ring in place of the dot, slate-600 |
| Could not start or connect. … | amber dot, the text, its links (Try again, Show details) |
| {name} is connected / is running | green dot, the text |
| Not reachable. … Docker is not running … | as A4 |

## Journey Inventory

| Journey | Start | End | Pictures |
| --- | --- | --- | --- |
| UXJ-1 Control on a paired row | workshop-pc in Paired nodes, paired by request | in Controlled nodes, still paired | R3-08…R3-19 |
| UXJ-2 Add node with the code of a paired node | the same | the same | R1-23 (the hint; the form is not changed) |
| UXJ-3 Unpair, then pair again | workshop-pc controlled and paired | paired again; it never left Controlled nodes | R3-20…R3-23, R3-28, R3-29 |
| UXJ-4 Open | workshop-pc controlled | its window | — |
| UXJ-5 Remove | workshop-pc controlled | in no list | R3-24…R3-27 |

### UXJ-1

1. `Control` on the row in Paired nodes. Under the row: "Paste an access code from workshop-pc. How to get one". The field has the focus. Button Control, disabled while the field is empty; Cancel. "How to get one" opens three lines: in its own AutoByteus window ("Nodes → This node → Create access code"), for a Docker node, for a server install.
2. A wrong code: red border and today's error under the field ("This is not an access code. …", a code for another node, a used or expired code). The form has no address field, so it never shows an error about a typed address. The row stays where it is and the code stays in the field.
3. A good code: "Connecting to workshop-pc as its owner…". The row stays in Paired nodes until the node accepted the code.
4. Accepted: the row is in Controlled nodes, in view, highlighted for 2.5 s, with the focus and the green line (`role="status"`). The green line goes when he leaves the page or unpairs.

### UXJ-2

The code is recognized while it is in Add node: "This code is for workshop-pc, which is already paired. It moves to Controlled nodes and stays paired." Then as steps 3 and 4.

## Interaction And State Transitions

| ID | From | Action | Feedback | Result |
| --- | --- | --- | --- | --- |
| TR-1 | Paired only | Control | form under the row, focus in the field; an open Unpair question closes | — |
| TR-2 | TR-1 | Control with a good code | "Connecting to … as its owner…" | Controlled and paired; row moved (UXJ-1, step 4) |
| TR-3 | TR-1 | refused code | red error under the field | unchanged |
| TR-4 | TR-1 | Cancel or Esc | form closes, focus back on Control | unchanged; not while connecting |
| TR-5 | Paired | Unpair | question under Unpair, focus on Cancel; an open Control form closes | — |
| TR-6 | TR-5 | Unpair | "Unpairing…" in the Pairing column until both nodes are done | controlled: `Not paired` [Pair], same place; else the row leaves Paired nodes |
| TR-7 | TR-5 | Cancel or Esc | question closes, focus back on Unpair | unchanged |
| TR-8 | Controlled | Remove | dialog, focus on Remove (as today) | removed: in no list, and unpaired |
| TR-9 | TR-8, node does not answer | Remove | today's list of steps with what failed, and Close | removed here; the text says that this node is still registered there |

## Content

### Leads

| Place | English | Chinese |
| --- | --- | --- |
| Controlled nodes | You can open, change and update these nodes. | 你可以打开、更改和更新这些节点。 |
| Controlled nodes, empty, in a browser window | The nodes you control are listed in the AutoByteus app. | 你控制的节点列在 AutoByteus 应用中。 |
| Paired nodes | You don't control these nodes. Their agents and this node's agents can work together. | 你不控制这些节点。它们的智能体可以与本节点的智能体协作。 |
| Paired nodes, in a browser window | Their agents and this node's agents can work together. Open and change nodes in the AutoByteus app. | 它们的智能体可以与本节点的智能体协作。请在 AutoByteus 应用中打开和更改节点。 |
| Paired nodes, empty | No other paired nodes. | 没有其他已配对的节点。 |

### In the rows

| Place | English | Chinese |
| --- | --- | --- |
| Column headings | Node, Version, Auto-update, Pairing, Owner, Agents | 节点、版本、自动更新、配对、所有者、智能体 |
| Owner | You; Not known (read aloud for "–") | 你；未知 |
| After the move | You now control {name}. It is still paired. | 你现在可以控制 {name}。它仍保持配对。 |
| Paste a code | Paste an access code from {name}. How to get one | 请粘贴来自 {name} 的访问码。如何获取 |
| How to get one, first way | In its own AutoByteus window: Nodes → This node → Create access code | 在它自己的 AutoByteus 窗口中：节点 → 本节点 → 创建访问码 |
| No agents, no version | No agents shared; Unknown | 未共享智能体；未知 |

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

| Question | First line | Second line |
| --- | --- | --- |
| Unpair {name}? — controlled | Agents on the two nodes stop working together. | You still control it and can pair it again. |
| — controlled, needs connecting | the same | It stays in your list. Connect it before you pair it again. (它会留在你的列表中。重新配对前，请先连接它。) |
| — controlled, does not answer | the same | You still control it. Pair it again when it answers. (你仍然控制它。等它有应答后可以重新配对。) |
| Unpair {name}? — not controlled | Agents on the two nodes stop working together. | To pair again, ask again and accept on {name}. |
| — not controlled, paired before the update | It leaves your list. | the same |
| Remove {name} from this AutoByteus? — paired | You lose control of it, and the pairing ends. | To add it again, you need a new access code. |
| — not paired | You lose control of it. | the same |
| — needs connecting | It leaves your list, and the pairing ends. (not paired: It leaves your list.) | the same |

All texts, with the Chinese ones, are in `localization/messages/{en,zh-CN}/privateNetworkNodes.ts`: `nodes.row.*`, `nodes.takeControl.label`, `nodes.change.*`, `nodes.nodeCode.*`, `nodes.sections.*Lead`, `nodes.sections.pairedEmpty`, `nodes.pairByAddress.*`, `nodes.privateNetwork.requests.agents`.

### Form And Input Validation

The access-code field uses the checks and messages of Control in the Found lists (`useAddWithAccessCode`), when the button is clicked. No new message.

## Responsive And Platform Behavior

Widths are those of the Nodes card, not the window.

| Card width | Layout |
| --- | --- |
| 60rem and more (window 1440 px: card 1052 px) | table: Node 1.5fr, Version 1fr, Auto-update 6rem, Pairing 1.2fr, actions 7.75rem; gaps 1.5rem |
| 44rem to 60rem (window 1100 px: card 713 px) | the same table, tighter: Node 1fr, Version 7rem, Auto-update 4.75rem, Pairing 9.25rem, actions 7.75rem; gaps 0.75rem |
| under 44rem (small windows, phones) | no headings; name and actions on the first line, the address under them, then each value with its label (12 px, slate-400), as Agent Runtimes does; a long name takes a second line |

- Desktop app, any node's window: as described.
- A browser window: the app's own list does not exist there, so every paired node is under Paired nodes, with Unpair and without Control, and the line under the title is another one (R3-35, R3-45). There is no Auto-update column.

## Accessibility And Keyboard Behavior

- Tab order in a row: name, Update, the switch, Unpair or Pair, the agents, Open, Remove; in Paired nodes: name, the agents, Control, Unpair.
- Accessible names carry the node's name: "Open workshop-pc", "Remove workshop-pc", "Unpair workshop-pc", "Control workshop-pc".
- After the move the focus is on the row itself (`tabindex="-1"`); Tab goes on to its name.
- Every state is in words; the dot has the state as its label, and colour is never the only sign.
- Each value has its column's name as a label for screen readers.
- The Unpair question is an `alertdialog` with its title as its name and its two lines as its description.

## Motion And Transitions

The row scrolls into view smoothly and its blue highlight fades (700 ms, the product's own). With reduced motion the scroll is immediate and the spinners stand still.

## New Or Changed Components

Traceability only.

| Component | Change |
| --- | --- |
| `components/settings/nodes/NodeList.vue` | the column headings and widths of both lists; the look of a line and of a link |
| `NodeRow.vue` (same folder) | the row's cells, the actions, the Unpair question, the notes |
| `NodeRowNote.vue`, `NodeCodeForm.vue`, `NodeTakeControl.vue` | new: the form of every note under a row; the access-code form of Needs connecting and Control |
| `NodeServerUpdate.vue`, `NodeAutoUpdate.vue`, `NodeAccessNotice.vue`, `NodeConnectionDetails.vue` | the version, the switch and the notes as separate parts; no boxes |
| `RemoteCollaborationOfferToggle.vue` | removed: the row shows the agents itself |
| `NodeChangeDialog.vue`, `AddNodePanel.vue`, `PrivateNetworkCard.vue` | Remove's text; the hint for a paired node's code; one text for every pair request |
| `stores/nodeListStore.ts`, `composables/useAddWithAccessCode.ts` | the row waits, moves, scrolls, takes the focus |
| `stores/nodeChangeDialogStore.ts`, `stores/nodeListStore.ts` | after Unpair: no old answer of the other node, no new check |

## Behaviors The Product Does Not Have Yet

B-1 to B-5: feasible (Solution Designer, 2026-12-25).

| ID | Behavior | Condition |
| --- | --- | --- |
| B-1 | `Control` with an access-code form on a row in Paired nodes | same path as Control in the Found lists; the code must be for this node; the row's address is used when the code names it, else the code's own; no address error |
| B-2 | The row stays in Paired nodes until the node accepted the code | the pairing record is corrected only after that |
| B-3 | Scroll, focus, highlight and the green line after the move | this window's state only |
| B-4 | Add node recognizes the code of a paired node before the click | read from the code; a code that cannot be read shows no hint |
| B-5 | Whose node it is from the account | the user's own account is known only while his private network is on |

`Control` on an account's row appears only after the private network was read once, so it does not appear and go away.

The row must be the anchor of its hidden labels (`position: relative`): otherwise the "Needs connecting" notice's hidden label makes the app's frame scroll by some pixels when a row is brought into view.

**A computer made here** is one in the Computers list of this computer's own node. In another node's window that list is not the window's own; the build has to know it there too, or Remove would show there. The build first confirms that the app adds a running computer again by itself.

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

- Problems and updates: remove `nodePairs`, set `autobyteus.prototype.scenario` = `nodes_states`, `nodes_update_running`, `nodes_auto_failed` or `nodes_update_refused`.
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

- The two add forms are not changed. Each stands between a list's title and its rows, so the first node starts about 270 px below the title at 1440 px, and the hint of Add a node takes two lines. `node-connect-start-952` shortens that hint to one.

Follow-ups of the Solution Designer: F-2, Add node ignores a typed name when the node is already paired; F-3, "Needs connecting" says "does not control … yet" also when the access was revoked. F-4, a stopped computer says both "Stopped" and "Not reachable", and its row is not asked again when it runs. (F-1 came into scope as PD-2.)

## Open Decisions And Risks

- The user's approval.
