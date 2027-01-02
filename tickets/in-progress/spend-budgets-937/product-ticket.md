# Product Ticket

## Identity And Scope

- Ticket / request ID: spend-budgets-937 (Project Task autobyteus-937)
- Title: A monthly budget per API key (Settings → Key Vault → Spending)
- Status: `In Progress` (logic check by the Solution Designer, then the founder's review)
- Related requirements revision: `tickets/in-progress/spend-budget-per-key/requirements-doc.md` and `data-contract.md` SR-008, app repository, worktree `autobyteus-937-spend-budgets`
- Critical journey: set a key's monthly budget, or give this month its own; go on with a conversation the budget stopped; see what earlier months cost
- In scope: the Spending tab, the stopped card, the warning before the stop, a blocked key on Agent Runtimes and Model Routing, the phone's card
- Non-goals: a total over all keys, hard limits at the provider, other nodes' spending
- Decided by the founder on 2027-01-02 (DEC-102, DEC-106): "there's a global monthly budget, and that value is carried to every month. And then I can update the every month budget individually." The form has the choice "Every month" / "Only January" (UI-F-004). He had the mark "same as December" under a budget removed (UI-F-003): "I think this makes the UI not clean ... we don't need this."

## Design & Repository Context

- Design repository/root: `autobyteus-web-design`
- Design ticket worktree: `autobyteus-web-design-worktrees/spend-budgets-937`
- Design ticket branch: `design/spend-budgets-937`
- Accepted baseline revision: `d89e77ed` (`origin/personal`)
- Carried over: only the spending part of `design/token-area-687` (`6d1adf32..d6ade045`), changed from a limit to a monthly budget. That branch stays as it is.
- Integration target and result: `personal`, pending
- Runtime isolation record: port 4690, local browser storage only
- Ticket folder: `tickets/in-progress/spend-budgets-937/`

## Delivery

- UI/UX specification and final pictures: after the founder's confirmation
- Runnable UI reference entry point: `/settings?section=vault&tab=spending`
- Starting states: `prototype-scenarios.md`, section "Starting states of spend-budgets-937"
- Checked in the browser on 2027-01-02: see below
- User-confirmation reference: none yet

| Checked | Result |
| --- | --- |
| $100, stops at $4, $96.00 spent | $4.00 left, stopped |
| January gets its own $300, stops at $3 | $204.00 left; February has $100 and $4 again |
| February 1 | $0.00 spent, every key has its monthly budget; set to $104 |
| January seen from February | its own budget and spending |
| The monthly budget emptied; a key without one; an unused key | No limit; $5.12 spent; $0.00 |
| Two keys of one provider; a key over its budget | together; -$0.42 left, stopped |
| A key without a budget, $100/$4 for every month | January and February have it |
| January has its own $300, the monthly budget is set to $120 | January stays $300, a short message says so; February $120 |
| January's own budget emptied | the monthly one again |
| Only January has a budget | February: No limit |
| January's form still open in February, "Only January" saved | "January has ended. Nothing was saved."; the page and the form show February |
| Amount "abc" or 0; stop amount as high as the budget | one line says what to enter; nothing is saved |
| Stopped conversation: Change budget, save, Back to Workspace | the same conversation, now with Continue |
| A conversation stopped in January, opened on February 1 | Continue, no "Free again" |
| Warning at 80 %; stop while working | a notice, which says at what amount agents stop (nothing when no amount is set); the card |
| Model Routing → Runtimes | the spending of its budget, without what is left, so that it can't be taken for the provider's balance |
| The phone: Spending at 390 and 320 px, the stopped card | readable; the card offers Switch model only |
| Chinese | Spending at 390 px; the card, the notice and Runtimes; the phone's card |

The Solution Designer checked cbf4ac82 on 2027-01-02: the logic is right; UI-F-001 (the notice's stop amount) and UI-F-002 (Runtimes) are corrected. He looked at the page while it loads.

The opened lists of models say "Blocked until Feb 1, 01:00 AM (your budget)".

- Mocked boundaries: all keys, amounts and conversations are invented; the server, the month change and the provider's refusal are simulated in the browser.

## Outcome And Handoff

- Remaining product decisions: the founder's confirmation
- Next expected action: the Solution Designer checks the form, then asks the founder to look
