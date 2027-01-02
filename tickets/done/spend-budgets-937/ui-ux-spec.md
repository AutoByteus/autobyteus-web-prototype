# UI/UX Specification: Organizations And Their Monthly Budgets (spend-budgets-937)

A provider's organization has a key, or none for now, and a monthly budget. Agents stop when it is nearly used.

**Two parts, as in the requirements.** Each rule below names its part.

| Part | What | Built |
| --- | --- | --- |
| **A** | Organizations and their keys: the API keys tab, the card for a key, Agent Runtimes, the names in the Token tab and Token Statistics | Delivered as autobyteus-1097 in 1.5.24-beta.9 |
| **B** | Budgets and spending: the tabs Budgets and Spending, the stop, the warning, Model Routing | Task autobyteus-1098 |

The pictures show both parts together. **Part A alone has the tabs as today (API keys, Others, Sharing) and no word of budgets or spending.** Everything else in the pictures of part A applies as it is shown.

## Status And User Confirmation

- Status: `Approved`, both parts
- Request / ticket: Project Task autobyteus-937, package `spend-budget-per-key`, `product-ticket.md`
- Requirements and data contract: part A SR-016, part B SR-023 (`requirements-doc.md`, `data-contract.md`); compared with SR-023 on 2027-01-02, nothing on the pages differs
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Entry: Settings → Key Vault (`/settings?section=vault`, `&tab=budgets`, `&tab=spending`)
- Explicit user-confirmation reference: the founder, 2027-01-02, recorded in `requirements-doc.md` SR-016: "now you will review the UI validates the logical consistencies, whether your data model actually can drive the business correctly ... if you don't find any problem, it's one automatic approval from my side." The Solution Designer's review of the pages ended with nothing open (UI-F-001 to UI-F-009). He then looked at the pages himself. Spending: "Spending is good one". Budgets: "I cannot update the limits on this page, on the budget page"; corrected as UI-F-010, and then: "I see now I see what it means thanks that works". The Solution Designer found nothing more and passed the approval on, for `8c7fcb01`
- Final check date: 2027-01-02

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo` (read only); selected frontend `autobyteus-web`
- Pinned source revision of these screens: `c13b29eb617d9d84b4ce1055cae7c0ab52afbe7f` (section `token-area-baseline-refresh-687` of `ui-baseline-report.md`)
- Accepted baseline: `d89e77ed`; the default branch `personal` at `83086760` is merged in
- UI reference: the approved pages at `8c7fcb01`, integrated into `personal`; the later commits only add documents
- Ticket folder: `tickets/done/spend-budgets-937/`

## Problem And Design Rationale

One record was both who pays and the secret. When a key expired, its name, its choice and a limit on it went too. And nothing stopped agents before a provider's balance was empty.

1. **The organization is the row, the key is a field in it.** A key is exchanged by typing over it, as before. Removing the key leaves the row; removing the row is a second step.
2. **One place for each budget.** The monthly budget is in Budgets, which shows no month. One month is in Spending, which changes only the current month.
3. **Said once.** The provider's name stands once for its organizations. The form in Spending says "Only January 2027"; no line carries a mark that says where its budget comes from.
4. **The app's own look.** The same field, buttons, tables and tabs as the pages around them. A page the founder knows gets a new control only when a new function needs it.
5. **The card says why and offers what helps.** At a budget that is "Change budget", because Continue would fail again.

Rejected by the founder:

| Rejected | His words |
| --- | --- |
| A mark under a budget, "same as December" | "I think this makes the UI not clean" |
| A word "Change" in the key's field | "Earlier our UI is cleaner ... just copy paste and save. That's it" |
| A choice "Every month / Only January" in the form of a month | "the budget seems to be a per month budget, kind of really confusing. Is there a global monthly budget UI" |
| A budget that belongs to a key | "The budget should not be bonded to the key" |

Rejected in review: a budget on the API keys tab (the page is about keys); a link "Only this month" in the form of Budgets (beside Save it read as a way of saving, and lost what was typed); what is left of the budget on Model Routing (beside the provider's balance it would read as money there).

## Scope And Experience Goal

- Actor: the owner, who pays one or several accounts of a provider, and whose agents call models with their keys.
- Success: he exchanges an expired key and loses nothing; he says once how much each organization may cost a month; no agent spends more without him.
- In scope: **K** API keys · **B** Budgets · **S** Spending · **C** the card, the warning and the switch in a conversation · **R** Agent Runtimes and Model Routing · **T** Token tab and Token Statistics.
- Non-goals: Out Of Scope.

## Related Requirements And Acceptance Criteria

| Part | Requirement / AC | UI/UX Obligation | Rules |
| --- | --- | --- | --- |
| A | REQ-108, AC-116, 117, 111, UC-023, 024 | Key and organization are removed in two steps; a new key is typed over the old one | K-3 to K-7 |
| A | REQ-109, AC-110, 114, UC-022 | After the update the page looks as before, with "Organization"; a vault that can't be read says so, as today | K-1, State Behavior |
| A | REQ-111, AC-118, 119, UC-025, 026, 027 | Add, use, rename; what is missing or taken is said in place | K-2, K-8 to K-10 |
| A | REQ-112, AC-116, 120, UC-028, 029 | "No key" in amber where it is in use; the card names provider and organization; a connected node sees the same | K-5, K-11, C-5, R-1 |
| A | REQ-113, AC-121 | "Organization" for who pays, "key" for the secret, in both languages | Content; `ui-copy.md` |
| A | REQ-114, AC-122, UC-030 | Usage names the organization; grouping by it | T-1, T-2 |
| B | REQ-101, 102, 110, AC-101, 106, 112, UC-010 | Budgets: one line for each organization, no month | B-1 to B-7 |
| B | REQ-107, 110, AC-102, 107, 108, 113, UC-013 | Spending: a click changes this month only, and says so | S-4 to S-7 |
| B | REQ-103, 104, 105, AC-104, 105, UC-020, 021 | Budget, spent and left of a month; earlier months to read | S-1 to S-3, S-8 |
| B | REQ-106, UC-011 | One warning in the conversation | C-4 |
| B | AC-101, AC-102, UC-012 | The card at the stop, and how the conversation goes on | C-1 to C-3, TR-9 |
| B | REQ-022 to REQ-027, UC-014, 015 | The provider's own limit; switch by itself; Runtimes; Model Routing | C-3, C-6, C-7, R-1 to R-4 |
| B | REQ-115, AC-033 | Back to Workspace returns to the conversation | C-8, TR-9 |
| B | REQ-116, AC-125 | The pages as in the pictures | Inventory |

## Visual Language

Unchanged: follows the baseline (type, spacing, fields, buttons, tabs, focus rings; `settingsStyles.ts`, `vaultStyles.ts`). Its use here:

- **Tables without a frame:** heads 12 px medium gray (`gray-500`) with one line below (`gray-200`); text 14 px; a line (`gray-200`) between providers, none between the organizations of one.
- **Budgets and Spending** are at most 48 rem wide. Amounts are right-aligned with tabular digits. Every amount that can be changed is a blue link (`blue-700`, medium): both in Budgets, the budget in Spending. An amount in the color of the text is only to read.
- **Columns from 42 rem of table width:** provider 9 rem, organization takes the rest; Budgets 9 rem for each amount, Spending 8 rem.
- **Amber** (`amber-700`, medium) only where agents are stopped or the organization in use has no key. In use: the green mark as today, amber (`amber-50`, `amber-800`) without a key.
- **Money:** whole budgets without cents ("$100"), everything spent or left with cents ("$96.00"). Below zero "-$0.42" in the table, "$0.42 over" in a sentence.
- **Facts in one line** are separated by " · "; a fact that does not fit goes to the next line as a whole, without a dot (the baseline's `FactLine`).

### New Or Changed Components

The location is for tracing only.

| Part | Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- | --- |
| A | Organizations of a provider | Label, key, in use / Use, Remove | one, several, without a key, asked before removing, connected node | `components/settings/vault/VaultKeyList.vue` |
| A | Key field | As today; also empty for an organization without a key | dots, typed, being tested, refused | `VaultKeyField.vue` |
| A | New organization | Label and key | first one of a provider, a further one | `VaultKeyNewRow.vue` |
| B | Budgets tab | The monthly budget of each organization | loading, failed, none, lines | `VaultBudgetsTab.vue` |
| B | Spending tab | One month | the same; this month, earlier month | `VaultSpendingTab.vue` |
| B | Line | Of both tabs | closed, open, stopped, no limit | `VaultSpendingRow.vue` |
| B | Budget form | Two amounts | every month; one month | `VaultBudgetForm.vue` |
| A, B | Card of a failed turn | C-1 to C-3, C-5, C-6 | budget, provider's limit, key | `components/conversation/segments/TurnFailureSegment.vue` |
| B | Notice | C-4 | wide, phone | `SystemTaskNotificationSegment.vue` |

## Journey Inventory

| Journey | Part | Starting State | Goal | Steps | Completion | IDs |
| --- | --- | --- | --- | --- | --- | --- |
| UXJ-1 | A | A key has expired | Go on with a new one | API keys → the provider → type over the dots → Save | Same organization, in use as before | UC-023 |
| UXJ-2 | A | The new key is not there yet | The old one must go | Remove key → Remove key → later a key in the empty field → Save | In between "No key"; then as before | UC-023, AC-116 |
| UXJ-3 | A | He has a second account | Use it | Add organization → label, key → Save → Use | New runs use it | UC-025, 026 |
| UXJ-4 | B | Organizations without a budget | Say what each may cost a month | Budgets → click the amount → two amounts → Save | Every month has it | UC-010 |
| UXJ-5 | B | A conversation is stopped, he has paid in more | Go on today | Change budget → January's amounts → Save → Back to Workspace → Continue | The same conversation goes on; February has the monthly budget | UC-012, 013 |
| UXJ-6 | B | - | See what earlier months cost | Spending → the month | Each organization's spending and its budget then | UC-021 |

Other ways: Cancel or Esc at any step changes nothing. What is refused is in Form And Input Validation, what fails in State Behavior.

## Screen And Surface Specification

### K. API keys (part A)

- **K-1.** As today, with these changes. A provider's rows are its organizations. From two rows on, open new ones counted, they have the heads "Organization" and "API key" (GitHub: "Token"); a single one has none. Under 34 rem of list width there are no heads.
- **K-2. A row:** the label (click it to rename it) with "Added Dec 26, 2026" below; the key; "In use" or **Use**; the removing link. The row's one link names what goes: **Remove key** where there is a key, **Remove** where there is none.
- **K-3. The key's field is the app's own, without any new control:** 16 dots for a saved key; with the focus "Enter new API key"; typing brings **Save** in the place of "In use" or Use; Save or Enter saves; Esc brings the dots back. Nothing moves while this happens.
- **K-4. Remove key asks in the row:** "Remove the key of “Company”?", below it only what else happens (in use; on other nodes), then **Remove key** in red and Cancel. After it: the message "Key of “Company” removed.", the row stays, and the empty field has the focus.
- **K-5. Without a key** the row says "No key" below the label: amber where it is in use, gray otherwise. "In use" stays and is amber. It has an empty field and no Use, because it can't be chosen.
- **K-6.** A key entered while none is in use, and no other organization there has one, puts its organization in use.
- **K-7. Remove** (no key) asks "Remove the organization “Private”?", then **Remove** in red and Cancel. It is gone from every list. If it was in use: "No key in use. Choose one.", when another one has a key.
- **K-8. Add organization is always there** where one can be added, also while rows are open, as the app has it since autobyteus-912. Each click opens one more row at the end: label ("Company, Private, …"), key, Save, Cancel, with the cursor in its label. The rows are independent: saving or cancelling one, and Remove key or Remove in a saved one, leave the others and what was typed in them alone. Leaving the provider drops them. No button for another node's vault, Ollama, Gemini's Vertex project and a custom provider.
- **K-9. A provider without any** has the button and one open row "Default". The last open row there has no Cancel, so there is always one. The first one saved is in use, whichever row it was. After the last organization is removed, the row "Default" is there again, when no other row is open.
- **K-10.** Qwen also has its base URL and is tested before it is saved; Vertex AI Search has its path; Gemini's two ways and the web search services work by the same rules.
- **K-11. A node that uses another node's vault** shows its organizations to choose only: label, the day it was added or "No key", In use or Use. No fields, no adding, no removing. An organization that was removed there: "The organization used here was removed from Work. Choose another one."
- **K-12. On a phone** the row is label, key over the full width, then "In use" or Use at the left and the removing link at the right; Add organization below all rows, also the open ones, full width.

### B. Budgets (part B)

- **B-1.** The fourth tab, after Sharing. Columns Provider, Organization, Monthly budget, Agents stop at. No month stands anywhere, and no sentence explains the page.
- **B-2. One line for each organization** of a provider of models, also one without a key and one that was never used. Providers by name, their organizations as in API keys. The provider's name stands once.
- **B-3.** Monthly budget: "$100", or "No limit". Agents stop at: "$4 left", "$0 left"; empty without a budget.
- **B-4. A click on either amount opens the form below the line,** with the cursor in the field of that amount and its content selected. When the form is open, the click moves the cursor there. The form: Monthly budget and Agents stop at with "$" before and "left" after the amount, Save, Cancel. Save closes it. Several lines can be open. Cancel, Esc and Save return the focus to the amount that was clicked, or to "No limit" when the budget is gone.
- **B-5. It counts for every month from this one on** that has no budget of its own; earlier months keep theirs. Both fields empty: no limit from now on.
- **B-6.** When the budget is emptied, the stop amount goes too; it comes back when a budget is typed again. An empty stop amount with a budget is $0.
- **B-7.** When this month has its own budget, a message says after saving: "Saved. January 2027 keeps its own $300."
- **B-8.** Gemini's two ways are one provider here; with organizations in both, the line says which: "Company (AI Studio)".

### S. Spending (part B)

- **S-1.** The fifth tab. Above the table the month; from the second counted month on a list to choose from, newest first. The month in which counting began says since when: "Counted from Dec 25, 2026".
- **S-2.** Columns Provider, Organization, Budget, Spent, Left; the same lines at the same places as in Budgets.
- **S-3. Left** has a second, small line: "stops at $4" in gray, or "stopped" in amber when agents are stopped. Nothing there when the stop amount is $0. Without a budget: "No limit" and nothing under Left.
- **S-4. A click on this month's budget opens the form:** the title "Only January 2027", Budget, Agents stop at, Save, Cancel, and the link "Monthly budget: $100" (or "No limit").
- **S-5.** When the month has no budget of its own, its fields are empty and show the monthly amounts in gray. Typing makes a budget of its own; emptying both gives the month the monthly one again. With one field empty, the gray amount counts.
- **S-6. The link "Monthly budget"** opens Budgets with the form of this organization. What was typed is not saved.
- **S-7.** The table shows no difference between a budget of the month and the monthly one.
- **S-8. An earlier month** is only read: budget then, spent, no Left.
- **S-9.** One gray line below (12 px): "Estimated. Not counted: images, speech, video, other nodes and 1.91M tokens without a price."; without such tokens "… video and other nodes."
- **S-10. On the first of a month (UTC)** the page shows the new month by itself: $0.00 spent, the monthly budgets.

### C. In a conversation

- **C-1. Stopped by the budget (B).** "Stopped by your DeepSeek budget"; below it one line: "Company · $96.00 of $100 spent in January · $4.00 left · free again Feb 1" (on a new line "Free again Feb 1"). Then the router's line as today, and **Change budget** (main button), **Switch model**. No Continue, because it would fail again. The amounts are those of the moment of the stop.
- **C-2. Free again (B):** when this organization may spend again, by a changed budget, a new month or another organization in use, Continue takes the place of Change budget, and "free again" goes. The card reads this when it is shown and when its window gets the focus. Until it is known the place of the button is empty but kept.
- **C-3. Nothing else can run (B):** Switch model says "No other model can run now."
- **C-4. The warning (B):** once, when 80 % of what may be spent is spent, in each running conversation that uses the organization. A light notice, "Budget almost used": "Anthropic · Company · $77.01 of $100 spent in January · $22.99 left · stops at $5", then the link Change budget. Without "stops at" when that is $0.
- **C-5. The key was removed (A):** "The key of Anthropic “Company” was removed", "Key Vault: this node", "Enter a new key or choose another one in the Key Vault, then continue."; Continue, Switch model, Open Key Vault. A refused key: "Anthropic refused the key of “Company”". The other cards for a key are as today; their line of facts names "Anthropic · Company".
- **C-6. The provider's own limit (B):** "Anthropic usage limit reached"; "Company · Resets at Feb 1, 01:00 AM", or without a date "Company · check your balance at Anthropic". The router's line, Continue, Switch model, Open Key Vault. When no organization of the Key Vault paid: "Check your balance at …" alone. The provider's raw text is not shown.
- **C-7. Switched by itself (B):** the notice of today with the reason "Your DeepSeek budget stopped the agent."
- **C-8. Change budget** opens Spending with this month's form of that organization; **Open Key Vault** opens that provider's keys. **Back to Workspace** then returns to the same conversation (B; today it opens the workspace page).
- **C-9. On a phone** the card has Switch model as its main button and no Change budget or Open Key Vault, and the warning has no link: the phone has no Key Vault.

### R. Agent Runtimes and Model Routing

- **R-1. DeepSeek Harness** names the organization: "DeepSeek · Company". Without a key, in amber: "DeepSeek · Company · No key" and **Open Key Vault** (A). Stopped: "DeepSeek · Company · Stopped by your budget" and **Change budget** (B).
- **R-2. Model Routing → Runtimes (B):** the provider's name with the organization in use, "DeepSeek · Company"; below it (for DeepSeek Harness under the head "Spend", with "Company") "Stopped by your budget" in amber when it is, and "$96.00 of $100 spent this month", or "$5.12 spent this month" without a budget. What is left of the budget is not said. The provider's balance stays as it is.
- **R-3. Blocked (B):** the provider's own limit "Blocked by Kimi: …", with a date "Blocked by Kimi until …: …". In the opened list of models each block has its line: "Blocked until Feb 1, 01:00 AM (your budget)". The router's own problem says "your budget" in the same place.
- **R-4. Small cleanups there (B):** the head "Usage limits" in place of "Limits"; "Not reported" and "Unknown: …" below a head do not repeat it; a runtime paid by a key has no empty "Usage limits".

### T. Token tab and Token Statistics (part A)

- **T-1.** Rows say who paid, as today: "Billed to “Company”"; "Billed to a removed organization"; "Billed to an organization (name not available now)".
- **T-2. Group by → Organization** takes the place of Key: "Anthropic · Company", "Anthropic · removed organization", "… · name not available now", "Gemini · not a Key Vault key"; then Subscription, Billing unknown, Local model. Order and amounts as today. Usage from before and after the update is one group.

## Interaction And State Transitions

| ID | Part | From | Action Or Trigger | Feedback | Result |
| --- | --- | --- | --- | --- | --- |
| TR-1 | A | Saved key | Type, Save or Enter | Button busy; "Anthropic key saved." | Dots; same label and use |
| TR-2 | A | Saved key | Remove key → Remove key | "Key of “Company” removed." | No key; the empty field has the focus |
| TR-3 | A | No key | Type, Save | As TR-1 | Key there; K-6 |
| TR-4 | A | No key | Remove → Remove | "“Private” removed." | Gone; K-7 |
| TR-5 | A | Not in use | Use | "Anthropic now uses “Private”." | New runs use it; running ones keep their key |
| TR-6 | B | Budgets, line | Click, two amounts, Save or Enter | Form closes; B-7 when it applies | Every month without its own budget |
| TR-7 | B | Spending, line of this month | The same | Form closes, Left is new | This month only |
| TR-8 | B | Spending, form | "Monthly budget: $100" | Budgets, the line open and in view | Back leads to where he was before Spending |
| TR-9 | B | Stopped conversation | Change budget → Save → Back to Workspace | The same conversation, now with Continue | Goes on |
| TR-10 | B | Any page open | The first of a month, UTC | Spending shows the new month; Budgets does not change | Stopped agents can go on |
| TR-11 | B | Form of January still open in February | Save | "January 2027 has ended. Nothing was saved."; the page and the form show February | He can save for February |

A change of tab adds no step to Back. A link that names an organization opens its line once; coming back to the tab does not open it again.

## State Behavior

| Part | Surface / State | Presentation And Copy | Actions | Pictures |
| --- | --- | --- | --- | --- |
| A | Vault can't be read | As today: the red box in place of the tabs | as today | - |
| A | None in use, another one has a key | "No key in use. Choose one.", amber | Use | VIS-009 |
| A | Connected, the vault can't be reached | As today | as today | - |
| B | Loading | "Loading budgets…" / "Loading spend…" | - | - |
| B | Failed | "The budgets could not be loaded." / "The spend could not be loaded." | Retry | VIS-028 |
| B | No organizations | "No organizations yet. Add one in API keys." | - | VIS-027 |
| B | No budget at all | "No limit" in every line | click | VIS-026 |
| B | Day of the update | One month, not a list; "Counted from …"; $0.00 | - | VIS-047 |
| B | Over the budget | Left "-$0.42", "stopped" | - | VIS-040 |
| B | Connected node | Its own budgets for the organizations of the other node's vault; can be changed here | - | VIS-029 |
| A, B | Long label | Breaks inside its column | - | - |

## Content, Labels, Validation, And Feedback

Every text in both languages, with its part: `ui-copy.md`.

- **Words:** *Organization* is who pays, *key* is the secret. In Chinese 机构, because 组织 is the Agent Org and 账号 a runtime's account.
- A label stands as the owner wrote it, after its provider where that is not said already: "Anthropic · Company". Quotes only inside a sentence.
- "Budget" in Spending, "Monthly budget" in Budgets. "Usage limit" is only what a provider or a plan sets.
- Months are written out with the year on the pages ("January 2027"), without it on the card.

### Form And Input Validation

Checked on Save. Nothing is saved, and the line goes when he types. In a budget's form the wrong field gets the focus; in API keys the line stands in its own row.

| Part | Field | Required | Rule | Exact Message |
| --- | --- | --- | --- | --- |
| A | Label | yes | not empty | "Enter a label." |
| A | Label | | not used at this provider, whatever case or spacing | "“Company” already exists. Enter another label." |
| A | Key | yes | not empty | "Enter the API key." (GitHub "Enter the token.") |
| A | Base URL, serving config path | yes | as today | as today |
| B | Budget, Monthly budget | no | $0.01 to $1,000,000; "1,000", "200.50" and "$50" are read; "abc", "0", "1,5" are not | "Enter an amount from $0.01 to $1,000,000, or nothing." |
| B | Agents stop at | no | $0 or more and below the budget; without a budget empty | "Enter an amount below the budget." |
| B | Form of a month | | the month has not ended | "January 2027 has ended. Nothing was saved." |

## Responsive And Platform Behavior

The tables follow their own width, not the window's, because the settings menu stands beside them.

| Width | Layout | Pictures |
| --- | --- | --- |
| Table from 42 rem | The provider has its own column | VIS-020, 040 |
| Narrower | The provider's name stands above its organizations; columns become narrower in steps (Budgets 6.25 rem for each amount; Spending 6, 4.5 and 4.25 rem) | VIS-030, 048 |
| Window under 1024 px | Buttons and fields 44 px high, 16 px text in fields, as today | VIS-031, 049 |
| Window under 640 px | The five tabs stand closer (1.125 rem) and all fit at 390 px; below that the row scrolls and the chosen tab comes into view (B) | VIS-030, 034 |
| Form | The two fields side by side, Save and Cancel, then the link; they wrap as whole parts | VIS-031, 049 |

## Accessibility And Keyboard Behavior

- Target: the product's present level.
- **Tabs:** arrow keys move and choose, as today.
- **An amount that can be changed** is a button with `aria-expanded` and the name "$100. Change the budget for DeepSeek Company", in Budgets "… the monthly budget for …" and for the stop amount "Agents stop at $4 left. Change it for DeepSeek Company".
- **Opening a form** puts the focus into the field of the clicked amount and selects it; opened by a link, into the budget. Enter saves, Esc closes; the focus returns to the amount that was clicked.
- **A provider's name that stands once** is hidden from screen readers; each line says provider and organization itself.
- **Errors** are `role="alert"` and described at the field (`aria-invalid`, `aria-describedby`); messages are `role="status"`.
- The key's field says "Saved" in place of the dots; the removing links say what and whose: "Remove key: Company".
- Colour is never alone: "stopped", "No key" and "In use" are words.
- Contrast on white: `gray-500` 4.8 : 1, `amber-700` 5.0 : 1, `blue-700` 6.7 : 1. Gray amounts inside empty fields use the product's placeholder colour (`gray-400`, 2.5 : 1), as in every form; the monthly budget also stands beside them in the link.

## Motion And Transitions

None new.

## Data, Contract, And Mock Boundaries

| Data | UI Reference | In The Product |
| --- | --- | --- |
| Organizations, keys, budgets | Invented, in this browser's storage | `data-contract.md`, sections 2, 3 and 5 |
| Spent, left, state | Calculated by the simulated server | `OrganizationSpend`, from the server; the page calculates nothing and only rounds |
| The stop, the warning, the provider's refusal | Simulated when a message is sent in an invented conversation | The checks and messages of `data-contract.md`, sections 5 and 6 |
| A new month | The day is set in the browser's storage | UTC calendar months |
| Model answers, the router's suggestion | Invented | As today |

## Final Visual Reference Inventory

In `visual-references/`, file name `VIS-<number>-<name>.png`. Window 1440 × 819, phones 390 × 844 (two pixels for each), unless noted. English, unless the name says Chinese.

**Binding is everything that is visible, except:** organizations, labels, amounts, dates, models, conversations and the sidebar's contents, which are invented; and in the pictures of part A the tabs Budgets and Spending.

| Visual ID | Part | Shows | Rules |
| --- | --- | --- | --- |
| VIS-001 keys-two-organizations | A | Two rows with heads, one in use | K-1, K-2 |
| VIS-002 keys-one-organization | A | One row without heads | K-1 |
| VIS-003 keys-new-key-typed | A | Save in the place of "In use" | K-3 |
| VIS-004 keys-add-organization, 016 keys-several-rows-open | A | One new row; two, one of them typed | K-8 |
| VIS-005 keys-first-organization, 017 keys-phone-first-organization | A | A provider without any | K-9 |
| VIS-006 keys-remove-key-question | A | Asked before the key goes | K-4 |
| VIS-007 keys-key-removed | A | No key, in use, empty field, message | K-4, K-5 |
| VIS-008 keys-remove-organization-question | A | Asked before the organization goes | K-7 |
| VIS-009 keys-none-in-use | A | "No key in use. Choose one." | K-7 |
| VIS-010 keys-qwen-without-key | A | Key and base URL | K-10 |
| VIS-011 keys-connected-node | A | Another node's vault, one without a key | K-11 |
| VIS-012 keys-phone, 013 keys-phone-key-removed, 014 keys-phone-add | A | The same on a phone | K-12 |
| VIS-015 keys-chinese | A | Chinese, one without a key | K-5 |
| VIS-020 budgets | B | The tab | B-1 to B-3 |
| VIS-021 budgets-form, 022 budgets-form-no-limit | B | The form, with and without a budget | B-4 |
| VIS-035 budgets-form-from-stop-amount | B | The form opened by the stop amount: the cursor is there | B-4 |
| VIS-023 budgets-amount-refused, 024 budgets-stop-refused | B | Both refusals | Validation |
| VIS-025 budgets-saved-january-keeps-its-own | B | The message | B-7 |
| VIS-026 budgets-none-set, 027 budgets-no-organizations, 028 budgets-not-loaded, 029 budgets-connected-node | B | States | State Behavior |
| VIS-030 budgets-phone, 031 budgets-phone-form, 034 budgets-phone-320 (320 × 844) | B | Phone | Responsive |
| VIS-032 budgets-chinese, 033 budgets-phone-chinese | B | Chinese | |
| VIS-040 spending | B | This month: below, stopped, over, no limit | S-1 to S-3, S-9 |
| VIS-041 spending-form, 042 spending-january-has-its-own, 043 spending-form-no-monthly-budget | B | The form of a month | S-4 to S-6 |
| VIS-044 spending-earlier-month | B | December, to read | S-8 |
| VIS-045 spending-next-month-begins, 046 spending-month-ended | B | February 1 | S-10, TR-11 |
| VIS-047 spending-first-day | B | The day of the update | State Behavior |
| VIS-048 spending-phone, 049 spending-phone-form | B | Phone | Responsive |
| VIS-050 spending-chinese, 051 spending-phone-chinese | B | Chinese | |
| VIS-060 card-stopped-by-budget, 062 card-can-continue | B | Before and after the budget is changed | C-1, C-2 |
| VIS-063 card-provider-limit, 071 card-provider-limit-with-date | B | The provider's limit | C-6 |
| VIS-064 card-nothing-to-switch-to | B | No other model | C-3 |
| VIS-065 card-key-removed | A | The card for a key | C-5 |
| VIS-066 notice-budget-almost-used, 070 notice-chinese | B | The warning | C-4 |
| VIS-067 switched-by-itself | B | The switch's reason | C-7 |
| VIS-068 card-phone, 069 card-chinese | B | Phone, Chinese | C-9 |
| VIS-080 agent-runtimes-stopped | B | DeepSeek Harness, stopped | R-1 |
| VIS-081 agent-runtimes-no-key | A | DeepSeek Harness, no key | R-1 |
| VIS-082 model-routing-runtimes, 086 model-routing-blocked-models (both 1440 × 1500), 083 model-routing-runtimes-phone | B | Runtimes | R-2 to R-4 |
| VIS-084 token-statistics-by-organization, 085 token-statistics-removed-organization | A | Grouped by organization | T-2 |

Number 061 is not used.

## Linked UI Reference Evidence

- Runnable UI reference: `corepack pnpm dev --port <port>` in the design repository; entry as above. Conversations: `/chat?id=run-tk-prices` (stopped), `run-tk-tender` (the next message is answered by the chosen starting state), `run-tk-contracts` (provider's limit), `run-tk-switched`; the phone at `/mobile`
- Starting states: `prototype-scenarios.md`, section "Starting states of spend-budgets-937"
- Run instructions: `ui-reference-runbook.md`
- Ticket record with every case checked: `product-ticket.md`

## Implementation Fidelity Boundary

- To preserve: the rules, texts and pictures above; for part A the app's present key field and row as they are, except where K-1 to K-12 say otherwise.
- Not prescribed: components, stores and the simulation in the reference; test IDs.
- May vary: what the inventory names as invented.
- **Where this specification says nothing, the app's present state counts, not the reference.** The app moved on after the source pin. Compared with `origin/personal` at `6db0e7a26c` on 2027-01-02, the reference still has the older state of three things this design does not change: the message after another runtime account is chosen (Agent Runtimes), "partly priced" for older usage whose unpriced tokens are not known (Token tab, Token Statistics), and the shown names of applications (Key Vault → Others). Some text keys have other names in the app, such as `usage.column.key`, here `spend.column.key`.

## Out Of Scope

- A total over all organizations; budgets for a run, an agent or a Project; other nodes' spending; limits at the provider; changing a budget on the phone; a budget for a month to come; several keys for one organization.

## Open Decisions And Risks

- None.
- Not checked: TypeScript types of the reference (the checker crashes inside TypeScript in this repository). The pages were checked in the browser.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed has a final visual reference: `Yes`; loading is one line of text and has none
- Every section covers the affected scope or is marked: `Yes`
- Recorded values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality: `Yes`
- Every visible detail is requirements-defining unless named otherwise: `Yes`
- Mocked boundaries are explicit: `Yes`
- Artifact and visual-reference paths agree with this specification: `Yes`
