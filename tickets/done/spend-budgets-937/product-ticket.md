# Product Ticket

## Identity And Scope

- Ticket / request ID: spend-budgets-937 (Project Task autobyteus-937)
- Title: A monthly budget per provider organization (Settings → Key Vault → Budgets and Spending)
- Status: `Completed`
- Related requirements revision: `tickets/in-progress/spend-budget-per-key/requirements-doc.md` and `data-contract.md`, app repository; part A SR-016, part B SR-023
- Critical journey: exchange or remove a key without touching its organization; set an organization's monthly budget, or give this month its own; go on with a conversation the budget stopped; see what earlier months cost
- In scope: the Budgets and Spending tabs, the stopped card, the warning before the stop, the API keys tab, a blocked organization on Agent Runtimes and Model Routing, the names in Token Statistics, the phone's card
- Non-goals: a total over all organizations, hard limits at the provider, other nodes' spending
- Decided by the founder on 2027-01-02 (DEC-102, DEC-106): "there's a global monthly budget, and that value is carried to every month. And then I can update the every month budget individually." The choice "Every month" / "Only January" in one form (UI-F-004) is withdrawn: see UI-F-007. He had the mark "same as December" under a budget removed (UI-F-003): "I think this makes the UI not clean ... we don't need this."
- Decided by the founder on 2027-01-02 (SR-011, UI-F-005): "The budget should not be bonded to the key ... my key expired and I need to remove the key and then I need to just update the key." Budget, spending, label and "In use" belong to a provider organization, which has a key or none.
- Removing (UI-F-005): each row has one link, which names what goes. "Remove key" where there is a key; the row stays, its empty field has the focus. "Remove" where there is none: the organization itself. Both ask first.
- The founder's purpose (addition to UI-F-005): "using different accounts" of one provider, for every provider. Adding one, choosing the one in use and putting in a new key must each be obvious. So: "Add organization" everywhere; "Use" beside the ones not in use; a new key is typed over the dots, as in the app today. From two organizations on, the rows have the headings "Organization" and "API key"; one alone has none, and the phone has none.
- Decided by the founder on 2027-01-02 (UI-F-006), about the word "Change" in the key's field: "why we have a change button? It was so weird. Earlier our UI is cleaner. We don't have change. It's like if you want to change it, just copy paste and save. That's it." The field is the app's own again.
- Decided by the founder on 2027-01-02 (UI-F-007): the monthly budget has its own place. "because I'm selecting a per month, you know, the budget seems to be a per month budget, kind of really confusing. Is there a global monthly budget UI". Tab "Budgets": the monthly budget of each organization, no month on it, set only there. Tab "Spending": one month; a click changes that month alone, and the form says "Only January 2027". The open form of Spending has one link, "Monthly budget: $100", to the line in Budgets. Budgets has none back: beside Save it read as a way of saving (UI-F-008). The API keys tab has no budget (proposed and withdrawn: "Okay, I think your idea is better").
- Words: "Organization", in Chinese 机构 (组织 is the Agent Org, 账号 is a runtime's account). A label stands as the owner wrote it, after its provider where that is not said already: "Anthropic · Company". Quotes only inside a sentence.

## Design & Repository Context

- Design repository/root: `autobyteus-web-design`
- Design ticket worktree: `autobyteus-web-design-worktrees/spend-budgets-937`
- Design ticket branch: `design/spend-budgets-937`
- Accepted baseline revision: `d89e77ed` (`origin/personal`); `personal` at `83086760` merged in `276bb603`, without conflicts
- Carried over: only the spending part of `design/token-area-687` (`6d1adf32..d6ade045`), changed from a limit to a monthly budget. That branch stays as it is.
- Integration target and result: `personal`, see Outcome And Handoff
- Runtime isolation record: port 4690, local browser storage only
- Ticket folder: `tickets/done/spend-budgets-937/`

## Delivery

- UI/UX specification: `ui-ux-spec.md`; texts: `ui-copy.md`; final pictures: `visual-references/`, 63
- Runnable UI reference entry points: `/settings?section=vault&tab=budgets`, `/settings?section=vault&tab=spending`
- Starting states: `prototype-scenarios.md`, section "Starting states of spend-budgets-937"
- Checked in the browser on 2027-01-02: see below
- User-confirmation reference: the founder, 2027-01-02, in `requirements-doc.md` SR-016: "if you don't find any problem, it's one automatic approval from my side". The Solution Designer found nothing more. After his own look at the pages: "Spending is good one"; Budgets, after UI-F-010: "I see now I see what it means thanks that works" (passed on by the Solution Designer, for `8c7fcb01`)
- Parts: A, organizations and keys, is built now (autobyteus-1097); B, budgets and spending, later. The specification marks each rule

| Checked | Result |
| --- | --- |
| $100, stops at $4, $96.00 spent | $4.00 left, stopped |
| January gets its own $300, stops at $3 | $204.00 left; February has $100 and $4 again |
| February 1 | $0.00 spent, every organization has its monthly budget; set to $104 |
| January seen from February | its own budget and spending |
| The monthly budget emptied; an organization without one; an unused one | No limit from this month on, December keeps its $100; $5.12 spent; $0.00 |
| Two organizations of one provider; one over its budget | together; -$0.42 left, stopped |
| An organization without a budget, $100/$4 for every month | January and February have it |
| No budget at all; the first monthly one is set in Budgets | Spending shows it for January |
| January has its own $300, the monthly budget is set to $120 | January stays $300, a short message says so; February $120 |
| January's own budget emptied | the monthly one again |
| Only January has a budget | February: No limit |
| January's form still open in February, "Only January" saved | "January has ended. Nothing was saved."; the page and the form show February |
| Budgets left open over the end of January, $70 saved | February has $70, January stays without a limit |
| An organization without a key; a node that uses another node's vault | its budget is in Budgets and can be changed there |
| The link from Spending's form to Budgets; the links from the stopped card, the notice and Agent Runtimes | the right line is open and in view, also in a low window; the three lead to this month's form |
| Amount "abc" or 0; stop amount as high as the budget | one line says what to enter; nothing is saved |
| Stopped conversation: Change budget, save, Back to Workspace | the same conversation, now with Continue |
| A conversation stopped in January, opened on February 1 | Continue, no "Free again" |
| Warning at 80 %; stop while working | a notice, which says at what amount agents stop (nothing when no amount is set); the card |
| Model Routing → Runtimes | the organization's spending of its budget, without what is left, so that it can't be taken for the provider's balance |
| "Company" ($100, $61.40 spent, in use): its key exchanged in the row | same label, in use, same amounts |
| Its key removed | asked first; "No key", "In use" in amber, an empty field; Spending unchanged |
| A conversation that uses it | a card: the key was removed, enter a new key or choose another one; Continue without a key brings the card again; with a new key it goes on |
| "Private" removed: first the key, then the organization | gone from API keys and Spending; its usage is "removed organization" in Token Statistics |
| One added; the first one of a provider | with its key; the first one is in use |
| The organization in use removed | "No key in use. Choose one."; a conversation that needs it: "No Anthropic key in use" |
| The stop amount in Budgets (UI-F-010), at 1440, 390 and 320 px, English and Chinese: opened by it, by the budget, by keyboard and by a link; a click on the other amount; Save, Cancel, Esc; refused; the budget emptied | the cursor is in the field of the clicked amount; the focus returns to it; Spending is unchanged |
| Add organization (UI-F-009), at 1440 and 390 px, English and Chinese: no organization; two clicks; the second row saved first; Cancel; Remove key and Remove with a row open; the last one removed; a taken name | the button is always there, every row keeps its text, as in the app; none for a connected node, Ollama, the Vertex project, a custom provider |
| None in use and only organizations without a key: a key entered | that organization is in use at once |
| Key removed while a run is running | the run goes on with the key it has; stopped or refused, it needs the new one |
| One organization only | no headings, "Default" prefilled; a new key typed over the dots, Enter |
| A connected node, the one in use without a key | "No key", in use, nothing to change there; another one can be used |
| Qwen without a key (key and address), Gemini, LM Studio, web search | work the same |
| DeepSeek Harness, its organization without a key | "DeepSeek · Company · No key", Open Key Vault |
| The phone: Spending at 390 and 320 px, the stopped card | readable; the card offers Switch model only |
| Chinese | Spending at 390 px; the card, the notice and Runtimes; the phone's card |

The Solution Designer checked cbf4ac82 on 2027-01-02: the logic is right; UI-F-001 (the notice's stop amount) and UI-F-002 (Runtimes) are corrected. He looked at the page while it loads.

The opened lists of models say "Blocked until Feb 1, 01:00 AM (your budget)".

- Mocked boundaries: all organizations, keys, amounts and conversations are invented; the server, the month change and the provider's refusal are simulated in the browser.

## Outcome And Handoff

- Remaining product decisions: none
- Integration: `Completed`, 2027-01-02. `personal` fast-forwarded from `83086760` to `6487272e`, local and `origin` the same. Opened from the default branch through Workspace → Settings → Key Vault: Budgets, Spending, and the stopped conversation with Change budget, Back to Workspace, Continue
- Cleanup: the worktree and its server on port 4690 stay until the Solution Designer no longer needs that address; the branch is merged
- Next expected action: part A is built as autobyteus-1097, part B as autobyteus-1098, both from `ui-ux-spec.md`
