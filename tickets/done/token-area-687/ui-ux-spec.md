# UI/UX Specification: Token Figures (token-area-687)

What a run, a Team, an Org and a period used and cost, on the Token tab and in Token Statistics. Nothing about spend limits: that is a second ticket (Out Of Scope).

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: Project Task autobyteus-687, package `token-area-per-provider`, `product-ticket.md`
- Requirements and data contract: SR-018 (`requirements-doc.md`, `data-contract.md`, C-5 and C-6)
- IDs: UC-001 to UC-003, UC-005, UC-008, UC-009; REQ-001 to REQ-007, REQ-010 to REQ-013, REQ-016, REQ-017, REQ-031; their acceptance criteria AC-001 to AC-006, AC-009 to AC-011, AC-013, AC-015, AC-016, AC-029
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Entry: Workspace → a run → **Token**; Settings → Token Statistics (`/settings?section=token-usage`)
- Explicit user-confirmation reference: the founder, 2026-12-23, through the Solution Designer: "im satisfied as well you can go on with your work". It covers the Token tab and Token Statistics as shown then, with "Unknown" for the cache hit of unsplit earlier usage. The Solution Designer's review is finished, no open findings. After it, on 2026-12-23, the Solution Designer asked for two texts without a change of layout: a key whose name is not available now (A-4, E-6) and the tooltip of E-8
- Final check date: 2026-12-23

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo` (read only); selected frontend `autobyteus-web`
- Pinned source revision: `c13b29eb617d9d84b4ce1055cae7c0ab52afbe7f` (1.5.20-beta.8)
- Accepted baseline: `dd20807a`, first section of `ui-baseline-report.md`
- UI reference: branch `design/token-figures-687`, from `personal` at `0c0a91d7`; the screens the founder saw at `2a52101c`, the two texts in the commit of this file
- Ticket folder: `tickets/done/token-area-687/`

## Problem And Design Rationale

The app added up money that is not the same thing (tokens billed on a key, and a subscription's use at list prices), hid it behind "Mixed currencies/providers", and never said which key paid.

1. **One row per runtime and model**, the same in the Token tab, in Team and Org totals and in Token Statistics.
2. **Every amount says what it is:** API cost, subscription, billing unknown, or no price. They are never added.
3. **Only what is known.** None is 0. What nobody recorded is "Not recorded", "Not reported" or "Unknown".
4. **Said once.** A fact stands in one place; details are in the opened row or a tooltip.

Rejected: "Billed per token" (the founder: it reads as the price of one token); a single total of all kinds; six cards of token parts (they are in the opened row); a date on each figure (one gray line says it); "Partly reported" for earlier usage (the old record does not keep that).

## Scope And Experience Goal

- Actor: a person who runs agents with API keys, subscriptions, local models or several of them.
- Success: they can say what a run or a period cost, who billed it and on which key, and which part of it is not known.
- In scope: **A** Token tab of a run, a Team, an Org · **E** Token Statistics: Analytics and Run details. The letters are those of the review.
- Non-goals: provider invoices; splitting usage recorded before this change.

## Related Requirements And Acceptance Criteria

| Requirement / AC | UI/UX Obligation | Rules |
| --- | --- | --- |
| REQ-001 to 004, AC-001, 002, 004 | One row per runtime and model in order of first use; three moneys apart; tokens without a price counted; no "Mixed" text | A-2 to A-6 |
| AC-003 | Usage from before the update: an ordinary row, or one first row when a run used several runtimes or models | A-4, A-6 |
| REQ-005, 006, AC-004, 005 | Team, Org and delegating agent say which runs they include, and stay current | A-7, A-8, TR-3 |
| REQ-007, 031, AC-006, 029 | How the row was paid, and by which key; a removed key is called that | A-4, E-6 |
| REQ-010, 011, AC-009, 010 | Statistics of a period; run details say they cover whole runs; two kinds of cache writes | E-1 to E-9, A-6 |
| REQ-012, 013, AC-011 | Costs are called estimated; numbers follow the app's language | A-2, A-5, A-9, E-1 |
| REQ-016, 017, AC-015, 016 | Figures stay while they are read again; "Latest prompt" and the "Compacted" note as today | TR-3, State Behavior |

## Visual Language

Unchanged: follows the baseline (cards, tabs, type, spacing, focus rings). New use of it:

- **API cost** is dark (`slate-950`); money that was not billed or is unknown is gray (`slate-600`), at the same size.
- Large amounts 24 px semibold; their names 14 px in the Token tab. In Token Statistics the name (14 px) stands above and a 12 px note below.
- **Amber** (`amber-700`) only for tokens in no amount; the line about untracked usage is `amber-800` with a dot.
- Numbers are tabular and right-aligned in columns. "Not reported" and "Unknown" are 12 px gray: words, not values.
- **Facts in one line** are separated by " · ". A fact that does not fit goes to the next line as a whole; no line ends or starts with a dot.

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Runtime-and-model list | Rows with input, cache hit, output, cost | narrow, wide, grouped, one row without numbers | `components/usage/RuntimeModelUsageList.vue` |
| Parts of a row | Calls; tokens, price per 1M and cost of each part | priced, local, no price, price varies | `components/usage/RuntimeModelUsageParts.vue` |
| Money figures | One to three amounts, each with its name | large, small, named by the row; no price; no bill | `components/usage/UsageMoneyFigures.vue` |
| Line of facts | "a · b · c" | | `components/usage/FactLine.vue` |
| Cost of a run | Cost, tokens, rows | one row, several rows | `components/workspace/usage/RunUsageFigures.vue` |
| Team and Org usage | Members and their total | loading, failed, no usage, total open | `components/workspace/usage/TeamTokenUsageSummary.vue` |
| Figures of the period | API cost, Subscription, Billing unknown, Tokens | not recorded, not tracked | `components/settings/token-usage/analytics/TokenUsageAnalyticsSummaryCards.vue` |
| Chart | Tokens or API cost over time, exact figures | nothing, not recorded | `components/settings/token-usage/analytics/TokenUsageTrendChart.vue` |
| Detailed usage | The list, grouped | five groupings | `components/settings/token-usage/analytics/TokenUsageBreakdown.vue` |
| Run details | Runs with usage in the period | block per run on a phone, opened row | `components/settings/token-usage/TokenUsageTaskStatisticsTable.vue` |

## Journey Inventory

| Journey | User / Context | Goal | Steps | Completion | IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-1 | Works with an agent | What did this work cost, and who paid? | Token → amounts → open a row for its parts | Every amount has its name | UC-001, 003, 009 |
| UXJ-2 | Works with a Team or an Org | What did each member and all of them cost? | Token → the member's own figures → table below → open the total | Same rows for all members | UC-002 |
| UXJ-3 | Looks back at a period | What did I use, on which model and key? | Settings → Token Statistics → period, filters → Group by → Key → open a group | Cost of each key in the period | UC-005 |
| UXJ-4 | Looks for an expensive run | Which run was it? | Run details → days → open the run's row | Its rows, over its whole life | UC-005 |

## Screen And Surface Specification

### A. Token tab

- **A-1.** Order: TPS (only when a speed was measured), Latest prompt, Estimated cost, then Team or Org. The tab has no title of its own. TPS and Latest prompt are as in today's app.
- **A-2. Estimated cost** shows the kinds of money that exist, in this order: "API cost"; "Subscription, API-equivalent cost"; "Billing unknown". In amber: "2.31M tokens have no price". Only local: "No bill", "Local model". Nothing priced: only "No price", without the amber line.
- **A-3.** Below it one line: "Input 22.8M · Output 145K · Cache hit 93.7%". Its tooltip: "All model calls so far. Cache hit: input read from the cache, as a share of all input."; without a rate only the first sentence. The rate counts only rows that have one. No row has one: "Cache not reported"; only local: nothing.
- **A-4. Rows**, one per runtime and model (and per key, when it changed), in order of first use: the model's name; under it the runtime and how it was paid: "AutoByteus · Billed to “Company”", "… · Billed to a removed key", "… · Billed to a key (name not available now)" (the key is in another node's Key Vault, and that node cannot be reached; `state: unreadable`), "… · API" (paid per token, no key of the Key Vault), "… · Subscription", "… · Billing unknown", "… · Local model". A subscription never names an account. Usage from before the update is an ordinary row when the run used one runtime and model: only its billing is unknown; on a local model it is "Local model". Only a run that used several has the row **Earlier usage**, "Not split by runtime and model · Billing unknown", as the first one.
- **A-5.** Several rows have the columns Input, Cache hit, Output, Est. cost. **One row has no numbers**: they stand above it, and it is open when the tab opens; closed by hand, it stays closed while the tab is open, also after a new call. Several rows all start closed. In Team, Org and Token Statistics every row starts closed. Without a cost: "No price"; a local model: "No bill" and "—" for the cache hit; a price for only a part: "part has no price" under the amount. 0 is shown as 0; an amount below one cent is "<$0.01".
- **A-6. A row opens** to the number of calls and its parts, each with tokens, price per 1M and cost: Uncached input, Cache hits, Cache writes 5 min, Cache writes 1 h, Output, and Thinking, which is "in output". Parts that do not exist are left out. Where cache use is not reported, and for a local model, the first part is "Input": nobody knows how much of it was cached. A price that changed: "varies". Without a price the columns Per 1M and Est. cost are gone and the line of calls says why: "9 calls · Not in the price list" or "9 calls · No public price". Claude Agent SDK: "Claude's own helper calls are not included."; when a cache write's lifetime was not told: "Some cache writes are priced as 1 h, because Claude did not say how long they last."
- **A-6a. Earlier usage**: its record does not keep whether every runtime reported its cache use. Its cache hit is "Unknown", also with 0 reported hits, with the tooltip "Some runtimes may not have reported their cache use." It has no rate and is left out of the rate above. "Not reported" is only for a record that says that nothing was reported. In the opened row the first part is "Other input" beside the cache hits that are known. "part has no price" stands without a number of tokens.
- **A-7.** When the figures include delegated runs, right of the heading Estimated cost: "Includes 2 delegated runs". Otherwise nothing.
- **A-8. Team and Org:** a table with Member, Input, Output, Est. cost, each amount with its kind. The open member is tinted. The last row is the total; it opens to the rows of all of them. When it includes delegated runs, its tooltip says so. In an Org the team of a member stands under its name: "review-team"; a direct member has nothing there. A member's own figures include what it delegated.
- **A-9.** Amounts and rates are added with all their digits and rounded for display. Every number follows the app's language: 12.4M is 1240万 in Chinese, and "1990万个 token" has no space before 个; after a plain number it has one: "9,100 个". Below 10,000 a number is exact; a shortened one in a row is exact on pointing at it.

### E. Token Statistics

- **E-1. Analytics starts with four figures:** **API cost** ("Estimated"), **Subscription** ("API-equivalent cost, not billed"), **Billing unknown** ("API-equivalent cost"), **Tokens** ("Cache hit 86.6%"). A kind of money that does not occur is left out, API cost never. When API usage has no price at all, it is "No price", not $0.00.
- **E-2.** Below them, in amber: "19.9M tokens have no price".
- **E-3.** How usage was paid is recorded since a day (`counts_from`). When a period starts before it and has usage in Billing unknown, one gray line says so: "Before Oct 14, how usage was paid was not recorded. It is in Billing unknown." The figures carry no date. In a period wholly before that day, API cost and Subscription are "Not recorded". A period that starts before usage was tracked, above the figures in amber: "Usage before Jun 4, 2026, 00:00 UTC was not tracked". When nothing is missing, nothing is said.
- **E-4. Chart:** the switch **Tokens / API cost** stands at it and changes only it. Zero is the axis line, the highest value the upper edge, and each label stands at its value. "Exact figures" opens the days (weeks, months) with tokens, the three moneys by name, and the tokens without a price; none is 0.
- **E-5. A day, week or month that ends on or before `counts_from` has no API cost, not a cost of zero:** no point and no line; its date stays on the axis. The chart's text for screen readers and the columns API cost and Subscription of the exact figures say "Not recorded". For a period wholly before it, the chart says "Not recorded"; with API cost recorded but none spent: "No API cost in this period."
- **E-6. Detailed usage** is the list of A-4 and A-5, ordered by tokens. **Group by**: Runtime + model, Runtime, Provider, **Key**, Model. A group opens to its rows; one in which nothing has a price says only "No price". By key: "Anthropic · Company", "OpenAI · removed key", "OpenAI · key name not available now", "Gemini · not a Key Vault key", then "Subscription", "Billing unknown", "Local model". The keys of a provider stand together; the provider that cost most comes first, in it the key that cost most. Each key is its own group, also when two of them have no name. The group's name says how it was paid; in the other groupings each amount has its kind.
- **E-7.** Filters (Runtime, Provider, Model) apply to everything on the page. Their number stands in the button, the chosen ones beside it, with **Clear filters**. Days are UTC; today is included.
- **E-8. Run details:** "Runs with usage (UTC days)" and "The figures cover each run's whole life, not only these days." When the fetched period starts before `counts_from`, the heading "Runs with usage (UTC days)" has a tooltip: "Before Oct 14, a run is listed on every day between its first and its last use." Otherwise it has none. Columns Task / Run, Runtimes and models, Input, Output, Est. cost, Created Time; each can be sorted. Runtimes and models opens the run's rows; with one of them its parts, with "Billed to “Company” · 42 calls" above. A Team has its members under it.
- **E-9.** The run's id is the tooltip of its name. The Task / Model switch, its Model table and the columns Input cost and Output cost are gone: Analytics and the opened row show them.

## Interaction And State Transitions

| ID | From | Action Or Trigger | Feedback | Result |
| --- | --- | --- | --- | --- |
| TR-1 | Row, group or total, closed | Click, Enter, Space | Chevron turns | Its parts, or its rows, below it |
| TR-2 | Open | The same | Chevron turns back | Closed; other rows stay as they are |
| TR-3 | Token tab | A model call anywhere in what is shown, or a reconnect | Figures change in place; old ones stay until then | Open rows stay open, closed ones closed |
| TR-4 | Analytics | Period, or Apply of custom dates | The page loads (State Behavior) | Every part shows the new period |
| TR-5 | Analytics | Filters → Apply filters; Clear all; Clear filters | Number and names of the filters | Every part is filtered |
| TR-6 | Chart | Tokens / API cost | The chosen one is white | Only the chart changes |
| TR-7 | Detailed usage | Group by | - | Groups, all closed |
| TR-8 | Run details | Fetch Statistics | "Loading…" in the button | Runs with usage on these days |

## State Behavior

| Surface / State | Presentation And Copy | Actions | Pictures |
| --- | --- | --- | --- |
| Token tab, nothing open | "Open an agent to see its usage." / in a Team or an Org without a member: "Select a member to see its usage." | - | VIS-16 |
| Token tab, no usage | "No usage yet. It appears after the first model call." | - | VIS-13 |
| Token tab, loading / failed | "Loading usage…" / "Usage could not be loaded." Only when there is nothing to show yet; otherwise the old figures stay | read again with the next change or reconnect | VIS-14, 15 |
| Member, loading / failed / none | "Loading…" / "Could not be loaded" / "No usage yet" in its line | the same | - |
| Team or Org total, loading / failed | "Loading the total…" / "The total could not be loaded."; members stay | the same | - |
| Latest prompt after a compaction | As today: "Compacted…" shows live and is gone after a reload | - | - |
| Analytics, loading | Gray blocks (baseline) | - | VIS-36 |
| Analytics, no usage | "No tracked token usage in this period." and "Try a wider range or clear filters.", or since when usage is tracked | change the period | VIS-35 |
| Analytics, failed | "Usage could not be loaded." | Retry | VIS-37 |
| Run details, loading / none / failed | "Loading token usage statistics…" / "No run had usage on these days." / "Usage could not be loaded." | change the days, Fetch Statistics | VIS-39, 38, 40 |

## Content, Labels, Validation, And Feedback

All texts, in both languages, are in `ui-copy.md`. Words that must stay apart:

| Fact | English | 简体中文 |
| --- | --- | --- |
| Money the provider bills | API cost; Billed to “Company” | API 费用；计费到“Company” |
| A figure of a period | API cost, Estimated | API 费用，估算值 |
| What a sign-in's use would cost on the API | Subscription, API-equivalent cost | 订阅，等值 API 费用 |
| The runtime could not tell, or it was not recorded | Billing unknown | 计费方式未知 |
| Estimated money of usage, as a column | Est. cost | 预估费用 |
| There is no price for these tokens | No price | 无价格 |
| There is nothing to pay | No bill | 无账单 |
| The runtime reports no cache use | Not reported | 未报告 |
| It is not known whether all reported it | Unknown | 未知 |
| Nobody kept it at that time | Not recorded | 未记录 |

Form and input validation: unchanged, follows the baseline (custom dates).

## Responsive And Platform Behavior

| Context | Layout |
| --- | --- |
| Side panel, 400 to about 520 px (default 450) | A row's name stands above its numbers |
| Side panel, wide; Token Statistics on a desktop | Name beside the numbers, column "Runtime and model" |
| Token tab at 390 px | Two amounts stand side by side when they fit, else below each other; the names of parts can take two lines |
| Token Statistics at 390 px | The four figures two by two; Exact figures scrolls sideways in its box; Run details shows a block per run |
| Phone app (`/mobile`) | Unchanged |

## Accessibility And Keyboard Behavior

- Rows are buttons with `aria-expanded`; every number has its column's name for a screen reader.
- The chart's switch is a radio group; the chart has its values as text; loading and loaded are announced.
- Colour is never the only sign: gray money has its name, amber lines are sentences.
- Focus order and focus rings: unchanged, follow the baseline.

## Motion And Transitions

Unchanged: follows the baseline. The chevron turns as in other lists.

## Data, Contract, And Mock Boundaries

Everything shown is invented: runs, figures, keys, dates and prices. The simulation is under `prototype/spend/`; it prescribes nothing for production.

| UI Dependency | Reference | Production |
| --- | --- | --- |
| Rows, totals, runs included (A) | Summed by the simulation as the contract says | C-5: the server's sums; the page adds nothing |
| Unknown cache hit (A-6a) | `cache_state` unknown in the example row | C-1: an earlier-usage row without one runtime and model |
| A key's name (A-4, E-6) | Starting state `names_unreadable` | The key as `{ id, label, state: named, removed or unreadable }` |
| Period, chart, groups, `counts_from` (E) | Months spread over days | C-6; grouping by key reads each row's `key` |

## Final Visual Reference Inventory

In `visual-references/`; the name ends with language and width. 1440 px pictures are at scale 1, 390 px ones at scale 2; some are taller than a screen so that they show the whole surface. Every visible detail of the two surfaces counts; names, figures, dates, models and keys are examples. The conversation, the run list and the settings menu around them are the baseline.

| ID | Surface / State | Shows | Files |
| --- | --- | --- | --- |
| VIS-01 | A run on one runtime and model | Its row is open; no numbers in the row itself (A-5) | [en 1440](visual-references/VIS-01-run-one-model-en-1440.png), [en 390](visual-references/VIS-01-run-one-model-en-390.png), [zh 1440](visual-references/VIS-01-run-one-model-zh-1440.png), [zh 390](visual-references/VIS-01-run-one-model-zh-390.png) |
| VIS-02 | A run on three runtimes | Two kinds of money apart, tokens without a price, all rows closed (A-2, A-4, A-5) | [en 1440](visual-references/VIS-02-run-several-runtimes-en-1440.png), [en 390](visual-references/VIS-02-run-several-runtimes-en-390.png), [zh 1440](visual-references/VIS-02-run-several-runtimes-zh-1440.png), [zh 390](visual-references/VIS-02-run-several-runtimes-zh-390.png) |
| VIS-03 | The same, two rows open | Parts of a priced row; a row without a price says why, first part "Input" (A-6) | [en 1440](visual-references/VIS-03-run-several-runtimes-rows-open-en-1440.png), [en 390](visual-references/VIS-03-run-several-runtimes-rows-open-en-390.png) |
| VIS-04 | An old conversation that used several runtimes | Earlier usage first and open: Unknown, Other input, varies, part has no price; a removed key (A-4, A-6a) | [en 1440](visual-references/VIS-04-run-earlier-usage-several-en-1440.png), [en 390](visual-references/VIS-04-run-earlier-usage-several-en-390.png), [zh 1440](visual-references/VIS-04-run-earlier-usage-several-zh-1440.png), [zh 390](visual-references/VIS-04-run-earlier-usage-several-zh-390.png) |
| VIS-05 | An old conversation on one runtime and model | An ordinary row, Billing unknown (A-4) | [en 1440](visual-references/VIS-05-run-earlier-usage-one-runtime-en-1440.png), [zh 390](visual-references/VIS-05-run-earlier-usage-one-runtime-zh-390.png) |
| VIS-06 | A run on a local model | No bill; Input and Output only (A-2, A-6) | [en 1440](visual-references/VIS-06-run-local-model-en-1440.png), [zh 390](visual-references/VIS-06-run-local-model-zh-390.png) |
| VIS-07 | A run on a subscription | Gray amount; both cache writes; the line about helper calls (A-2, A-6) | [en 1440](visual-references/VIS-07-run-subscription-en-1440.png), [zh 390](visual-references/VIS-07-run-subscription-zh-390.png) |
| VIS-08 | A run whose key changed | Two rows of one model, each with its key (A-4) | [en 1440](visual-references/VIS-08-run-two-keys-en-1440.png) |
| VIS-09 | Team | Delegated runs, members, total (A-7, A-8) | [en 1440](visual-references/VIS-09-team-en-1440.png), [en 390](visual-references/VIS-09-team-en-390.png), [zh 1440](visual-references/VIS-09-team-zh-1440.png), [zh 390](visual-references/VIS-09-team-zh-390.png) |
| VIS-10 | Team, total open | The rows of all members (A-8) | [en 1440](visual-references/VIS-10-team-total-open-en-1440.png), [en 390](visual-references/VIS-10-team-total-open-en-390.png) |
| VIS-11 | Org | Members with their team (A-8) | [en 1440](visual-references/VIS-11-org-en-1440.png), [en 390](visual-references/VIS-11-org-en-390.png), [zh 1440](visual-references/VIS-11-org-zh-1440.png), [zh 390](visual-references/VIS-11-org-zh-390.png) |
| VIS-12 | Org, total open | The rows of all members (A-8) | [en 1440](visual-references/VIS-12-org-total-open-en-1440.png) |
| VIS-13 | Token tab, no usage yet | State Behavior | [en 1440](visual-references/VIS-13-token-tab-no-usage-en-1440.png), [zh 390](visual-references/VIS-13-token-tab-no-usage-zh-390.png) |
| VIS-14 | Token tab, loading | State Behavior | [en 1440](visual-references/VIS-14-token-tab-loading-en-1440.png), [zh 390](visual-references/VIS-14-token-tab-loading-zh-390.png) |
| VIS-15 | Token tab, failed | State Behavior | [en 1440](visual-references/VIS-15-token-tab-unavailable-en-1440.png), [zh 390](visual-references/VIS-15-token-tab-unavailable-zh-390.png) |
| VIS-16 | Token tab, nothing open | State Behavior | [en 390](visual-references/VIS-16-token-tab-nothing-open-en-390.png), [zh 390](visual-references/VIS-16-token-tab-nothing-open-zh-390.png) |
| VIS-17 | A run after a new call | Speed card first; figures changed in place (A-1, TR-3) | [en 1440](visual-references/VIS-17-run-with-speed-en-1440.png), [zh 390](visual-references/VIS-17-run-with-speed-zh-390.png) |
| VIS-20 | Analytics, this month | Four figures, chart of tokens, list (E-1, E-2, E-4, E-6) | [en 1440](visual-references/VIS-20-statistics-this-month-en-1440.png), [en 390](visual-references/VIS-20-statistics-this-month-en-390.png), [zh 1440](visual-references/VIS-20-statistics-this-month-zh-1440.png), [zh 390](visual-references/VIS-20-statistics-this-month-zh-390.png) |
| VIS-21 | Analytics, chart of API cost | Switch at the chart (E-4) | [en 1440](visual-references/VIS-21-statistics-api-cost-chart-en-1440.png), [en 390](visual-references/VIS-21-statistics-api-cost-chart-en-390.png), [zh 1440](visual-references/VIS-21-statistics-api-cost-chart-zh-1440.png), [zh 390](visual-references/VIS-21-statistics-api-cost-chart-zh-390.png) |
| VIS-22 | Analytics, last 3 months | The gray line about billing (E-3) | [en 1440](visual-references/VIS-22-statistics-last-3-months-en-1440.png), [en 390](visual-references/VIS-22-statistics-last-3-months-en-390.png), [zh 1440](visual-references/VIS-22-statistics-last-3-months-zh-1440.png), [zh 390](visual-references/VIS-22-statistics-last-3-months-zh-390.png) |
| VIS-23 | The same, API cost and exact figures | No point before the day; Not recorded; 0 for none (E-4, E-5) | [en 1440](visual-references/VIS-23-statistics-last-3-months-api-cost-exact-en-1440.png), [en 390](visual-references/VIS-23-statistics-last-3-months-api-cost-exact-en-390.png) |
| VIS-24 | Analytics, a period wholly before that day | Not recorded for both and in the chart (E-3, E-5) | [en 1440](visual-references/VIS-24-statistics-before-billing-was-recorded-en-1440.png), [zh 390](visual-references/VIS-24-statistics-before-billing-was-recorded-zh-390.png) |
| VIS-25 | Filters open | E-7 | [en 1440](visual-references/VIS-25-statistics-filters-open-en-1440.png), [en 390](visual-references/VIS-25-statistics-filters-open-en-390.png) |
| VIS-26 | Filtered by a provider | Number, name, Clear filters; a kind of money that does not occur is gone (E-1, E-7) | [en 1440](visual-references/VIS-26-statistics-filtered-en-1440.png), [en 390](visual-references/VIS-26-statistics-filtered-en-390.png) |
| VIS-27 | Grouped by key | Keys of a provider together; removed key; not a Key Vault key (E-6) | [en 1440](visual-references/VIS-27-statistics-by-key-en-1440.png), [en 390](visual-references/VIS-27-statistics-by-key-en-390.png), [zh 1440](visual-references/VIS-27-statistics-by-key-zh-1440.png), [zh 390](visual-references/VIS-27-statistics-by-key-zh-390.png) |
| VIS-28 | Grouped by key, a group open | E-6 | [en 1440](visual-references/VIS-28-statistics-by-key-open-en-1440.png) |
| VIS-29 | Grouped by runtime | Each amount with its kind; a group with no price at all (E-6) | [en 1440](visual-references/VIS-29-statistics-by-runtime-en-1440.png) |
| VIS-30 | A row open | Parts over the period (A-6) | [en 1440](visual-references/VIS-30-statistics-row-open-en-1440.png), [en 390](visual-references/VIS-30-statistics-row-open-en-390.png) |
| VIS-31 | A period that starts before usage was tracked | The amber line above the figures (E-3) | [en 1440](visual-references/VIS-31-statistics-before-tracking-began-en-1440.png) |
| VIS-32 | Only subscriptions | API cost stays, $0.00 (E-1) | [en 1440](visual-references/VIS-32-statistics-subscriptions-only-en-1440.png) |
| VIS-33 | Run details | Columns, or a block per run on a phone (E-8) | [en 1440](visual-references/VIS-33-run-details-en-1440.png), [en 390](visual-references/VIS-33-run-details-en-390.png), [zh 1440](visual-references/VIS-33-run-details-zh-1440.png), [zh 390](visual-references/VIS-33-run-details-zh-390.png) |
| VIS-34 | Run details, two runs open | Parts of one row; the rows of two (E-8) | [en 1440](visual-references/VIS-34-run-details-open-en-1440.png), [en 390](visual-references/VIS-34-run-details-open-en-390.png) |
| VIS-35 | Analytics, no usage | State Behavior | [en 1440](visual-references/VIS-35-statistics-no-usage-en-1440.png), [zh 390](visual-references/VIS-35-statistics-no-usage-zh-390.png) |
| VIS-36 | Analytics, loading | State Behavior; number of blocks free | [en 1440](visual-references/VIS-36-statistics-loading-en-1440.png), [zh 390](visual-references/VIS-36-statistics-loading-zh-390.png) |
| VIS-37 | Analytics, failed | State Behavior | [en 1440](visual-references/VIS-37-statistics-unavailable-en-1440.png), [zh 390](visual-references/VIS-37-statistics-unavailable-zh-390.png) |
| VIS-38 | Run details, no usage | State Behavior | [en 1440](visual-references/VIS-38-run-details-no-usage-en-1440.png) |
| VIS-39 | Run details, loading | State Behavior | [en 1440](visual-references/VIS-39-run-details-loading-en-1440.png) |
| VIS-40 | Run details, failed | State Behavior | [en 1440](visual-references/VIS-40-run-details-unavailable-en-1440.png) |
| VIS-41 | A run whose key names cannot be read now | Two keys, told apart only by their rows (A-4) | [en 1440](visual-references/VIS-41-run-key-names-not-available-en-1440.png), [zh 390](visual-references/VIS-41-run-key-names-not-available-zh-390.png) |
| VIS-42 | Grouped by key, names not available | E-6 | [en 1440](visual-references/VIS-42-statistics-by-key-names-not-available-en-1440.png), [zh 390](visual-references/VIS-42-statistics-by-key-names-not-available-zh-390.png) |

## Linked UI Reference Evidence

- Runnable reference, starting states: `ui-reference-runbook.md`, section "token-area-687"; `prototype-scenarios.md`, section "Starting states of token-area-687"
- Ticket record: `product-ticket.md`; texts: `ui-copy.md`

## Implementation Fidelity Boundary

- To preserve: layout, order, texts in both languages, colours and states of the rules above.
- Free to vary: names, figures, dates, models and keys of the examples; the number and height of the gray loading blocks; keeping a number and its unit on one line ("5 min", "1 h") where a name wraps.
- Not prescribed: stores, queries, message shapes, the simulation.

## Out Of Scope

- Spend limits: the Key Vault's Spending tab, limits, cards and notices at a limit, Runtimes and Agent Runtimes. Second ticket; its design is kept on the branch `design/spend-limits` (`873a8e1b`).
- Limits per agent or run, provider invoices, per-call history.

## Open Decisions And Risks

- None in the design. DEC-006 (moving stored totals) is the Solution Designer's and changes no screen.
- Decided on 2026-12-22 by the Solution Designer: a member's figures include its delegated runs; the cache hit rate counts only rows that have one.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed to define the approved experience has an applicable final visual reference: `Yes`, except the short texts of a single member or total that is loading or failed; they are in State Behavior; the two kinds of tooltip are in the text
- Every section covers the affected scope or is marked as unchanged: `Yes`
- Recorded values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals contain no unintended placeholders, clipping, overlap, or drift: `Yes`
- Every visible detail is requirements-defining unless said otherwise: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Artifact and visual-reference paths agree with this specification: `Yes`
