# Product Ticket: controlled-paired-nodes-950 (Nodes page: controlled, paired, or both; autobyteus-950)

## Identity And Scope

- Ticket / request ID: `controlled-paired-nodes-950`; package `autobyteus-950-controlled-node-actions`; Task autobyteus-950
- Requested by: Solution Designer (run `solution_designer_9a251f95a3bb4457bc9fd6d1161a4fb0`), for the user, 2026-12-25
- Request and requirements: `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-950-controlled-node-actions/tickets/in-progress/autobyteus-950-controlled-node-actions/` (`product-design-request.md`, `requirements-doc.md` SR-003, `investigation-notes.md`)
- Mode: Product Experience Design (changes the accepted Nodes page)
- Status: `Completed`

### Decision questions

1. How a row shows "controlled" and "paired" so that they are not mistaken for each other, and whose node it is.
2. What the user sees when a paired node becomes controlled and moves.
3. Which actions each kind of row has; Open and Remove easy to find.
4. How Unpair and Remove say what ends and what stays.

### Constraints and non-goals

- REQ-001…005 and AC-001…007 stand. English and Chinese, glossary words, narrow and wide page.
- Non-goals: how pairing works, the Found lists' content, Phone Setup, the shared folder extension.
- The user's own computer name and address (in his screenshot) are in no file here.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch (removed after integration): `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/controlled-paired-nodes-950` / `design/controlled-paired-nodes-950`
- Accepted design base: `c3321680` (`origin/personal`)
- Source pin: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@1ef51a4a18` (read only)
- Baseline check, 2026-12-25: `NodeRow.vue`, `NodeList.vue`, `NodeChangeDialog.vue`, `AddNodePanel.vue` and their texts in the reference compared with the source pin. Inside this scope the rows, their texts and dialogs are the same. The source is ahead in three things this design does not touch: the "allow the local network" question before a one-click Pair of a controlled node and the choice among several addresses in an access code (autobyteus-944), and the texts of the Found lists. No baseline refresh requested; the implementation keeps those.
- Runtime: dev server on `127.0.0.1:3950`, started from this worktree. State is in the browser; a reload keeps the starting state and resets what was clicked.

## Mock data origin

Invented by hand: node names (workshop-pc, cellar-nas, render-box, attic-server, lab-pc, erin-pc, den-mac, Invoices), addresses in `192.0.2.x` and `100.88.x.x`, node IDs, accounts at `example.com`, the example access code. No real node, account, key, code or log.

## Status history

- 2026-12-25 opened from `origin/personal@c3321680`; baseline check: no refresh.
- 2026-12-25 round 1 built and clicked through at 1440, 1100, 768 and 390 px, English and Chinese. Captures: `review-captures/round-1/` (not normative). Sent to the Solution Designer.
- 2026-12-25 Solution Designer's review of round 1 (`product-design-review.md` in the request's folder): PD-1…PD-5, conditions on B-1 and B-5. All applied in round 2; captures `review-captures/round-2/`. Sent back to the Solution Designer.
- 2026-12-25 Solution Designer satisfied with round 2 and shows it to the user. B-6 (no "Not reachable" note under a stopped computer) taken back at its word: today's note stays; follow-up F-4. Pictures R2-01…05 and R2-27…30 retaken.
- 2026-12-25 round 3 requested: the logic stays, the look is not clean enough beside the approved Agent Runtimes page (PD-6…PD-10). Rebuilt as quiet columns, compared with that page at 1440 and 390 px, clicked through again. Captures `review-captures/round-3/`. Sent to the Solution Designer.
- 2026-12-25 Solution Designer: round 3 passes and goes to the user. Two corrections made: PD-11 (a false note for about 0.8 s after Unpair, measured by recording the row's text every 15 ms; gone, also after Unpair and Pair again) and PD-12 (where the code is made).
- 2026-12-25 the user, through the Solution Designer: the design is approved when the Solution Designer's review finds its logic consistent. That review found five rare cases, PD-13…PD-17; all made. Every row walked with each of its actions in seven starting states; what is not fully true went to the Solution Designer.
- 2026-12-25 approved: the Solution Designer's review passed at `0545fc43` under the user's rule. PD-16 narrowed: Remove is hidden on a computer made here only in this computer's own window; the reference follows. Final pictures `VIS-01…44` taken, all new.

## Open: tell `node-connect-start-952`

Not delivered on 2026-12-25: neither its designer's run nor its Solution Designer's run was active. Whichever design is integrated second takes these over:

- `nodes.nodeCode.way.appText`, both languages, as in this ticket's catalogs (PD-12). Its worktree still has "In an AutoByteus that controls it: …" in both catalogs and in its `ui-ux-spec.md`.
- Its notices in the form of this ticket's `ui-ux-spec.md`, section "Notices of `node-connect-start-952` in this row".
- Its Connect needs no access code for a Docker node on this computer. The Remove dialog's second line, "To add it again, you need a new access code.", is then not true for such a node.

## What the reviews changed

The pictures of the three rounds are in the repository's history, commit `0545fc43`, folder `review-captures/`.

### Round 2

Its logic and words of asking to pair stay. Marks, icons and the "Ends, Stays, To undo" table are replaced by round 3.

| ID | Change |
| --- | --- |
| PD-1 | "A teammate's node" is gone. The row says whose node it is only when that is known |
| PD-2 | "Asking to pair", "Pair with another node", waiting and declined: true also for his own second computer |
| PD-3 | One "To undo" for Unpair on a paired-only row |
| PD-4 | The Control form's help names both ways to make a code |
| PD-5 | Rows for a computer made With AutoByteus, running and stopped |
| B-5 | Without the user's own account, an account is shown as a fact and Control stays |

### Round 3

The logic of round 2 stays; the look is new. The measure is the approved Agent Runtimes page (`tickets/done/runtime-accounts-redesign-498/visual-references/VIS-02-several-en-1440.png`); R3-01 and R3-02 stand both pages side by side.

| ID | Change |
| --- | --- |
| PD-6 | Each fact once: the list's title says "controlled" or "paired"; the rows have no such mark |
| PD-7 | A healthy row is two lines, 72 px high (about 180 before). Column headings carry the labels, so "Server", "Update automatically" and its explanation do not repeat |
| PD-8 | No filled marks and no icons. One small dot per row; blue words do something, dark grey words end something |
| PD-9 | Unpair and Remove: a title and two short lines |
| PD-10 | Only a problem, an update or something he just did adds a line, in one form for all: a small coloured dot, the words, the link |

### After round 3

| ID | Change |
| --- | --- |
| PD-11 | After his own Unpair the row goes straight to "Not paired Pair", without the note "{name} has paired with this node…". Rule: "Notes while a pairing changes" |
| PD-12 | How to get a code, first way: "In its own AutoByteus window: Nodes → This node → Create access code" |
| PD-13 | A browser window has no list of the app, so it does not say "You don't control these nodes." |
| PD-14 | Unpair on a node that needs connecting: "It stays in your list. Connect it before you pair it again." |
| PD-15 | A row in Paired nodes that was paired before the update has Unpair, so it can leave the list |
| PD-16 | A computer made here has no Remove: the app adds a running one again by itself. Delete in Computers ends it and takes its row away |
| PD-17 | Paired nodes, empty: "No other paired nodes." |
| Walk 1 | Unpair on a controlled node that does not answer (also a stopped computer): "You still control it. Pair it again when it answers.", as Pair is grey until then |
| Walk 2 | Controlled nodes, empty, in a browser window: not "No nodes yet", as he may have some in the app |


## Integration And Cleanup

- Integration: `Completed` 2026-12-25. `personal` fast-forwarded from `c3321680` to `504f8957`, on the remote and in the canonical checkout.
- Check from the default branch: opened through the left panel's Nodes; Control with a code, the move, Unpair, Pair and Remove of workshop-pc work.
- Cleanup: port 3950 stopped, worktree and branch `design/controlled-paired-nodes-950` removed.
