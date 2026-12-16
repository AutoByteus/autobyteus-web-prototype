# UI/UX Specification: Model Routing — router requests, statistics and switching (autobyteus-314)

## Status And User Confirmation

- Status: `Awaiting User Review` (round 1)
- Request / ticket: Product ticket `model-routing-telemetry-314` (package `model-router-outcome-feedback`, Project Task autobyteus-314). Requested by the Solution Designer (run `solution_designer_ab383b2a28394f6ba52dde1f7083f5bd`) on 2026-12-16. The founder's words: "please delegate to product team to work on the ui as well. you will propose desired ui".
- Related requirements revision: SR-003 of the engineering ticket (`requirements-doc.md` D-1' … D-12; `design-spec.md` § Data Contract) at `/Users/normy/autobyteus_org/autobyteus-worktrees/model-router-outcome-feedback/tickets/in-progress/model-router-outcome-feedback/`; brief `ui-brief.md` (parts 1–5).
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`); ticket worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/model-routing-telemetry-314`, branch `design/model-routing-telemetry-314`.
- Review URL: `http://127.0.0.1:4314/settings?section=model-routing` (the product's normal entry; starting states are seeded from local storage, see the runbook; no preview-only control exists).
- Explicit user-confirmation reference: pending (the founder's approval will be recorded here in his words).

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo`, `autobyteus-web` — Settings → Model Routing.
- Pinned source revision: `d3474a7b99` (`origin/personal`, base of the engineering branch `codex/model-router-outcome-feedback`).
- Accepted baseline: `model-routing-baseline-refresh-314` (UI Baseline Bootstrapper, accepted and integrated into `personal` at `a0e25b9d`). The page as shipped at `d3474a7b99` is the starting point; the earlier design spec (`tickets/done/delegated-runtime-model-routing/ui-ux-spec.md`) is superseded where the shipped page differs.
- UI reference revision: recorded in `product-ticket.md` after integration.

## Problem And Design Rationale

- **User problem.** The Model Router now answers two kinds of requests: choosing a launch for a delegated agent (a *delegation*), and proposing where a run continues when its runtime reaches its *usage limit*. Today the page shows only delegations, says nothing when the router fails a request, and has no statistics about the router itself. When the founder switches the router to another model nothing shows that the change is being applied. Runtime usage words differ ("not reported" vs. "unknown").
- **Key UX decisions.**
  1. **The status strip says the router's last request failed**, with the router's own message (cut to 300 characters by the server), the time, and "See request", which opens that request in Decisions. A live problem (not set, blocked, signed out, unreadable …) takes the strip's place; the last failure shows only when the router is otherwise fine. A router change clears it (D-9).
  2. **Decisions is one chronological list of entries.** Each router request is one entry (a delegation or a usage limit); a delegation that did not need the router (agent/team default, history, inherited) stays in the list as "Not routed", because "View decision" from run Settings opens it and the page showed it before. Two selects in the tab row filter by kind and outcome. Each row is one line of who/what/when plus a two-line summary of what happened; it opens in place to show Asked / Proposed / Failed or Cancelled / Instead / Started / Then / Router, with Open run and Open router conversation.
  3. **Overview gains a "Model Router" section** under the existing delegated-agents total: four numbers (requests, answered %, failed, median answer time), "Why it failed" by failure code, "Proposals at usage limits" (taken / switched by itself / changed / not switched) with the switches that followed, and "By router model" when the router ran on more than one model in the period.
  4. **Switching the router is visible.** While a new router launch is being applied, a line with a spinner under the router row says "Switching the router to {model}…" and the launch menu is disabled.
  5. **Runtimes uses two words consistently**: "not reported" (the provider never gives this) and "unknown" (it could not be read just now), with a one-line legend under the list when either appears. The web never showed "exhausted until"; nothing to remove.
- **Alternatives considered and rejected:** grouping Decisions by Task as before (a usage limit has no Task; mixing two grouping rules hid the order of events); a separate "Router requests" tab (two lists of the same requests); a status *banner* or toast for failures (the strip already carries the page's problem); a period filter in Decisions (the list is paged newest first; Overview owns the period); a modal while switching (the page stays usable; only the launch menu waits).

## Scope And Experience Goal

- **Actor:** the node owner. The Model Router, delegating runs and runs at a usage limit cause the changes under the interface.
- **Goal:** see whether the router works, find a failed request and what happened instead, read how often it answers and how its proposals are used, switch it with visible feedback, read runtime usage words without guessing.
- **In scope:** UIS-001..005; UXJ-001..006. Desktop (≥640 px) and phone width (390 px), en and zh-CN.
- **Non-goals:** production code; facts outside the SR-003 contract (the missing ones are listed under Open Decisions); the paired phone shell `/mobile` (it has no Settings page; the phone view is `/settings` at phone width).

## Related Requirements And Acceptance Criteria

| Brief part / contract item | UI/UX obligation | Covered by |
| --- | --- | --- |
| Part 1, status `LAST_REQUEST_FAILED` {code, message, at} | Strip line with message, time, "See request"; live codes take precedence | UIS-001, UXJ-001, TR-001 |
| Part 2, `RouterRequestRecord` + `SwitchProposalRecord` + `SwitchRecord` + `RoutingDecisionRecord` by `requestId` | One list; kind and outcome; what followed (switch, card, instead) | UIS-002, UXJ-002 |
| Part 3, Router statistics | Requests, answered, failed/cancelled, median, failures by code, proposals, switches, by router model | UIS-003, UXJ-003 |
| Part 4, D-9 router change | "Switching the router…" state; open requests cancelled ("the router was changed"); strip clears | UIS-004, UXJ-004 |
| Part 5, D-11 words | "not reported" / "unknown: <reason>"; legend | UIS-005, UXJ-005 |
| Empty states | No requests yet; Model Routing off (never used / history kept); router not set | State Behavior |
| "No credentials or raw error payloads; 300 characters" | Only `failure.message` is shown, as given; code words are the page's own | Content |

## Visual Language

Unchanged — follows the accepted baseline (`model-routing-baseline-refresh-314`): Settings shell, `max-w-5xl` column, header with the switch at the top right, Auto-approve and time-limit rows, the tab row with its control at the right, Tailwind slate/gray, `blue-600/700` selection, runtime colours Codex `#2a78d6`, Claude `#eb6834`, Antigravity `#1baf7a`, Grok `#e87ba4`, AutoByteus `#eda100`. New elements use only these tokens:

- **Outcome icons** (Decisions rows, 20 px heroicons solid, with a screen-reader word): answered `check-circle` `text-green-600`; failed `exclamation-triangle` `text-amber-500`; cancelled `minus-circle` `text-gray-400`; not routed a 6 px `bg-slate-300` dot.
- **Kind badge**: `rounded bg-slate-100 px-1.5 text-xs text-slate-600` ("Delegation", "Usage limit").
- **Failure words** `text-amber-800`; cancelled words `text-gray-500`; the summary's second part `text-gray-500` after a `text-gray-400` "·".
- **Filters**: two native selects `rounded-md border border-gray-300 text-sm`, at the right of the tab row; on phone a two-column grid under the tabs, full width.
- **Overview "Model Router" section**: title `text-base font-semibold`; tiles `text-3xl font-semibold` number, `text-sm text-gray-600` label, `text-xs text-gray-400` detail, four columns (two on phone). "Why it failed" bars `h-2 rounded bg-amber-400`, label column 9.5 rem. Proposals stacked bar `h-2.5` with 2 px gaps: taken `#1e293b`, switched by itself `#64748b`, chose another `#94a3b8`, not switched `#e2e8f0`; legend squares 10 px. "Switches: N switched · M failed" with the failed part `text-amber-800`. "By router model": a table (Requests, Answered, Median time) at ≥640 px; on phone one row per model: model + runtime on the first line, "18 requests · 67% answered · median 42 s" on the second.
- **Switching line**: `text-sm text-gray-600`, a 14 px `animate-spin` ring before the text, under the router launch row.
- **Runtimes legend**: `border-t border-slate-100 pt-3 text-xs text-gray-500` under the runtime list.

### New Or Changed Components

The UI reference location is traceability only.

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Status strip | Live problem, or the last failed request | live problem / last request failed / none | `components/settings/model-routing/ModelRoutingStatusStrip.vue` |
| Tab row filters | Kind and outcome | all / filtered; hidden when nothing is recorded | `ModelRoutingManager.vue` |
| Decisions list | One entry per request or not-routed delegation | answered, failed, cancelled, not routed × delegation / usage limit; collapsed / open; focused | `ModelRoutingDecisions.vue` |
| Overview "Model Router" | Router statistics | data / no request in period / single model (no "By router model") | `ModelRoutingOverview.vue` |
| Configuration switching line | Router change in progress | switching to a model / applying settings | `ModelRoutingSetup.vue` |
| Runtimes legend | Explains the two words | shown only when a row uses them | `AgentRuntimesNowSection.vue` |

## Journey Inventory

| Journey ID | Starting state | Goal | Completion state |
| --- | --- | --- | --- |
| UXJ-001 | On, router fine, its last request failed | Notice and inspect the failure | Strip read; "See request" opens the request in Decisions |
| UXJ-002 | On, requests recorded | Read what the router was asked and what followed | Rows read; one opened; filters used; Open run / Open router conversation followed |
| UXJ-003 | On, requests recorded | Judge the router | Overview "Model Router" read for a period |
| UXJ-004 | On, router set | Switch the router to another model | Switching line shown, then the new launch; strip cleared; open request listed as cancelled |
| UXJ-005 | Any | Read a runtime's usage | "not reported" / "unknown" understood from the legend |
| UXJ-006 | Off (never used, or after use), on with nothing recorded, router not set | Understand why nothing shows | The empty or off text read; Go to Configuration |

## Journey Details

**UXJ-001 — Last request failed.** The strip under the header rows: amber dot, "The Model Router's last request failed: {message}." then "· {time}" in gray, then the link "See request". "See request" selects Decisions, clears both filters, scrolls to the request, opens it and moves keyboard focus to it; the row is marked `rounded-xl bg-blue-50/60 ring-1 ring-blue-200` (the baseline's "View decision" mark) while the page is open. Precedence: any live status reason (OFF, ROUTER_NOT_SET, MODEL_BLOCKED, SIGNED_OUT, MODEL_NOT_OFFERED, RUNTIME_UNAVAILABLE, REPORT_UNREADABLE) replaces this line. Counted only from requests after the last router change.

**UXJ-002 — Decisions.** Newest first, 12 per page, "Showing X of Y" and "Show more". Collapsed row: outcome icon; who (agent or team, "N agents" for a team) + kind badge + Task key and title for a delegation; time and a chevron at the right. Summary (up to two lines):
- delegation answered: runtime squares + the chosen runtimes (team) or the model and runtime (single agent) · task kind;
- usage limit answered: square + "{from model} → {proposed model} {runtime}" · what followed ("You took it · switched", "Switched by itself (auto-approve)", "You chose {model} instead · switched", "… · switch failed", "No model to switch to", "Not switched");
- failed: the failure words (amber) · what was done instead ("Started on this agent's history" …) or, for a usage limit, what the card offered · what followed;
- cancelled: "Cancelled: {reason}";
- not routed: the launch and its source ("Agent default", "Agent history" …).

Open row (click or Enter): a two-column list (labels 5.5 rem; stacked on phone): **Asked** ("No usable default" / "Usage limit on {model}"); **Proposed** (one line per agent: agent, square, model, runtime, thinking level, task kind and reason); **Failed** (failure words with the router's message) or **Cancelled** (the reason); **Instead** (what started instead, with the launch); **Started** (team members that did not need the router, with their source); **Then** (usage limit: what followed); **Router** ("{router model} · took {duration} · N answers refused before this one"). Then "Open run ↗" (the delegating run, or the run at the limit) and "Open router conversation ↗" (the router's run, at the request's turn).

Filters: kind (All kinds · Delegations · Usage limits) and outcome (All outcomes · Answered · Failed · Cancelled · Not routed). No match: "No decisions match these filters." with "Clear filters".

**UXJ-003 — Overview.** The period control (7 days · 30 days · All time) applies to both sections. "Model Router": Requests (detail "{n} delegations · {m} usage limits"); Answered "{p}%" (detail "{a} of {total}"); Failed (detail "{c} cancelled"); Median answer time ("42 s", "1 min 5 s"). "Why it failed": one bar per failure code present. "Proposals at usage limits {n}": the stacked bar and legend, then "Switches: N switched · M failed". "By router model": only with two or more router models. No request in the period: "The router was not asked in this period." The existing "By task kind" also counts usage-limit proposals.

**UXJ-004 — Switch the router.** Configuration → the router's launch menu → another model (or a model setting). Immediately: the menu is disabled and "Switching the router to {model} {runtime}…" (or "Applying the router's settings…" for a setting) shows under it. When the server answers, the line goes, the menu shows the new launch, the strip's last failure clears, and any request that was open appears in Decisions as "Cancelled: the router was changed". The run of the router keeps its id (D-9). A refused change shows the existing save error.

**UXJ-005 — Runtimes words.** A limit row reads e.g. "Billing period · remaining not reported · resets 2027-01-01" or "… unknown: {reason}". When any row uses either word, the legend shows under the list: "Not reported: the provider does not give this. Unknown: it could not be read just now."

**UXJ-006 — Empty and off.** See State Behavior.

## Screen And Surface Specification

| Surface ID | Surface | Route / Entry | Purpose | Layout | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Status strip | every tab, under the header rows | Live problem or last failed request | One line, wraps | VIS-001, 008, 013 |
| UIS-002 | Decisions | `…&tab=decisions` | Every request and not-routed delegation | Filters in the tab row; rows; Show more | VIS-001..007, 010..012, 014, 015 |
| UIS-003 | Overview — Model Router | `…&tab=overview` | Router statistics | Under the delegated-agents section | VIS-008, 009, 016, 017 |
| UIS-004 | Configuration — switching | `…&tab=setup` | Router change feedback | Line under the router launch | VIS-018 |
| UIS-005 | Runtimes — words and legend | `…&tab=runtimes` | Usage words | Legend under the list | VIS-019 |

## Interaction And State Transitions

| ID | From | Action / trigger | Immediate feedback | Result | Data |
| --- | --- | --- | --- | --- | --- |
| TR-001 | Any tab, last failed | "See request" | Tab changes | Decisions, filters cleared, the request open and in view | status `reasonParams.requestId` (asked) |
| TR-002 | Decisions | Choose a kind / outcome | List reloads in place | Filtered, page 1 | `modelRoutingRequests(limit, offset, kind, outcome)` |
| TR-003 | Decisions | Click a row / Enter | Chevron rotates | Row open (stays open while the page is open) | — |
| TR-004 | Decisions | Show more | Next 12 appended | — | offset |
| TR-005 | Open row | Open run ↗ | Navigates | The delegating run / the run at the limit | `subject` |
| TR-006 | Open row | Open router conversation ↗ | Navigates | The router's run at the request's turn | `routerTurnId` (asked) |
| TR-007 | Overview | Period | Numbers update | — | statistics(period) |
| TR-008 | Configuration | Choose another router model / setting | Menu disabled; switching line | New launch shown; strip cleared; open request cancelled | `setModelRouterLaunch` |
| TR-009 | Server | A router request fails | — | Strip line appears (if no live problem); entry at the top of Decisions | status, records |

## State Behavior

| Surface / State | Trigger (seed) | Presentation And Copy | Actions | Visual ID |
| --- | --- | --- | --- | --- |
| Strip, last request failed | `populated` | "The Model Router's last request failed: {message}. · {time} See request" | See request | VIS-001 |
| Strip, live problem wins | `blocked`, `not_set`, `signed_out` … | The existing problem line; no last-failure line | Go to Configuration | VIS-013 |
| Decisions, populated | `populated` | Rows as above | filters, open, links | VIS-001..007 |
| Decisions, filtered, no match | a filter with no entry | "No decisions match these filters." + "Clear filters" | Clear filters | (text only) |
| Decisions, off with history | `off` | "Model Routing is off. Nothing new is recorded here; earlier entries stay." above the list | all | VIS-012 |
| Decisions, on, router not active | `blocked` | "The router is not active, so new delegations start on the delegating run's runtime and model. See Configuration for why." above the list (baseline) | — | VIS-013 |
| Decisions, nothing recorded, on | `on_empty` | "Nothing recorded yet." / "When an agent is delegated or reaches a usage limit, each launch and each router request appear here." No filters | — | VIS-010 |
| Decisions, nothing recorded, off | `fresh` | "Nothing recorded yet." / "Turn Model Routing on in Configuration. Delegated launches and router requests are then recorded here." + Go to Configuration | Go to Configuration | VIS-011 |
| Router not set | `not_set` | Strip: "Choose the Model Router's runtime and model first. Go to Configuration"; the switch stays off (baseline); Decisions empty as above | Go to Configuration | VIS-014 |
| Overview, data | `populated` | Section as above | period | VIS-008, 009, 016, 017 |
| Overview, no request in period | `on_empty` / period without requests | "The router was not asked in this period." | period | (text only) |
| Overview, nothing at all | `fresh` | The existing "No statistics yet." | — | (baseline) |
| Configuration, switching | change the router model | "Switching the router to {model}…" | — | VIS-018 |
| Runtimes, words | `populated` (Grok, Antigravity) | "remaining not reported" / "unknown: …"; legend | Check again | VIS-019 |
| Long message | 300-character failure message | Wraps in the strip and in the open row; the collapsed summary clamps to two lines | — | — |

## Content, Labels, Validation, And Feedback

- **Voice:** short and factual; the router is "the Model Router" in the strip and "the router" elsewhere; no codes are shown, only words. Only `failure.message` (the router's own words, ≤300 characters, server-cut) is shown verbatim; never a payload, stack or credential.
- **Times:** the page's existing format ("Today, 10:31 AM", "Dec 11, 07:40 AM"; zh "今天 10:31").
- **All new and changed texts** (`localization/messages/{en,zh-CN}/modelRoutingSettings.ts`; keys relative to `settings.modelRouting.`):

| Key | en | zh-CN |
| --- | --- | --- |
| `decisions.offNote` | Model Routing is off. Nothing new is recorded here; earlier entries stay. | 模型路由已关闭。不会记录新的内容；之前的记录仍会保留。 |
| `decisions.emptyOn` | Nothing recorded yet. | 还没有记录。 |
| `decisions.emptyOnHint` | When an agent is delegated or reaches a usage limit, each launch and each router request appear here. | 智能体被委派或达到用量上限后，每次启动和每个路由器请求都会显示在这里。 |
| `decisions.emptyOffHint` | Turn Model Routing on in Configuration. Delegated launches and router requests are then recorded here. | 请在“配置”中开启模型路由。之后委派的启动和路由器请求都会记录在这里。 |
| `problem.lastRequestFailed` | The Model Router's last request failed: {{message}} | 模型路由器的上一个请求失败：{{message}} |
| `status.seeRequest` | See request | 查看请求 |
| `decisions.filterKind` | Filter by kind | 按类型筛选 |
| `decisions.kindFilter.all` | All kinds | 全部类型 |
| `decisions.kindFilter.start` | Delegations | 委派 |
| `decisions.kindFilter.usage_limit` | Usage limits | 用量上限 |
| `decisions.filterOutcome` | Filter by outcome | 按结果筛选 |
| `decisions.outcomeFilter.all` | All outcomes | 全部结果 |
| `decisions.outcome.answered` | Answered | 已回答 |
| `decisions.outcome.failed` | Failed | 失败 |
| `decisions.outcome.cancelled` | Cancelled | 已取消 |
| `decisions.outcome.not_routed` | Not routed | 未经路由 |
| `decisions.badge.start` | Delegation | 委派 |
| `decisions.badge.usage_limit` | Usage limit | 用量上限 |
| `failure.NOT_ACTIVE` | The router could not be used: {{reason}} | 路由器无法使用：{{reason}} |
| `failure.START_FAILED` | The router could not start | 路由器无法启动 |
| `failure.BUSY` | The router was busy with another request | 路由器正忙于另一个请求 |
| `failure.TIME_LIMIT` | No answer within the time limit | 未在时限内回答 |
| `failure.TURN_FAILED` | The router's turn failed: {{reason}} | 路由器的轮次失败：{{reason}} |
| `failure.NOT_TAKEN` | The router did not take the request | 路由器未接受该请求 |
| `failure.STOPPED` | The router stopped | 路由器已停止 |
| `failureShort.NOT_ACTIVE` | Could not be used | 无法使用 |
| `failureShort.START_FAILED` | Could not start | 无法启动 |
| `failureShort.BUSY` | Busy | 正忙 |
| `failureShort.TIME_LIMIT` | No answer in time | 未及时回答 |
| `failureShort.TURN_FAILED` | Turn failed | 轮次失败 |
| `failureShort.NOT_TAKEN` | Request not taken | 未接受请求 |
| `failureShort.STOPPED` | Router stopped | 路由器已停止 |
| `cancel.turn_closed` | Cancelled: the failed turn was closed | 已取消：失败的轮次已关闭 |
| `cancel.routing_off` | Cancelled: Model Routing was turned off | 已取消：模型路由已关闭 |
| `cancel.router_changed` | Cancelled: the router was changed | 已取消：路由器已更换 |
| `cancel.none` | Cancelled: the need ended | 已取消：需求已结束 |
| `cancelReason.turn_closed` | The failed turn was closed | 失败的轮次已关闭 |
| `cancelReason.routing_off` | Model Routing was turned off | 模型路由已关闭 |
| `cancelReason.router_changed` | The router was changed | 路由器已更换 |
| `cancelReason.none` | The need ended before an answer | 在回答之前需求已结束 |
| `followed.taken` | You took it · switched | 你采纳了 · 已切换 |
| `followed.takenFailed` | You took it · switch failed | 你采纳了 · 切换失败 |
| `followed.changed` | You chose {{model}} instead · switched | 你改选了 {{model}} · 已切换 |
| `followed.changedFailed` | You chose {{model}} instead · switch failed | 你改选了 {{model}} · 切换失败 |
| `followed.auto` | Switched by itself (auto-approve) | 已自动切换（自动批准） |
| `followed.autoFailed` | Auto-approve · switch failed | 自动批准 · 切换失败 |
| `followed.noFallback` | No model to switch to | 没有可切换的模型 |
| `followed.none` | Not switched | 未切换 |
| `instead.agent_history` | Started on this agent's history | 按此智能体的历史启动 |
| `instead.node_fallback` | Started on the node's most used model | 按节点最常用的模型启动 |
| `instead.inherited` | Started on the delegating run's launch | 沿用委派它的运行启动 |
| `instead.agent_default` | Started on its agent default | 按智能体默认启动 |
| `instead.team_default` | Started on its team default | 按团队默认启动 |
| `card.agent_history` | The card offered this agent's history pick | 卡片提供了此智能体的历史选择 |
| `card.node_fallback` | The card offered the node's most used model | 卡片提供了节点最常用的模型 |
| `card.none` | The card offered no model | 卡片没有提供模型 |
| `detail.asked` / `proposed` / `failed` / `instead` / `then` / `started` / `router` | Asked / Proposed / Failed / Instead / Then / Started / Router | 请求 / 建议 / 失败 / 改用 / 之后 / 启动 / 路由器 |
| `ask.usageLimit` | Usage limit on {{model}} | {{model}} 达到用量上限 |
| `ask.noDefault` | No usable default | 没有可用的默认设置 |
| `detail.took` | took {{duration}} | 用时 {{duration}} |
| `detail.refusedOne` | 1 answer refused before this one | 此前拒绝了 1 个回答 |
| `detail.refusedMany` | {{count}} answers refused before this one | 此前拒绝了 {{count}} 个回答 |
| `duration.seconds` / `minutes` / `minutesSeconds` | {{s}} s / {{m}} min / {{m}} min {{s}} s | {{s}} 秒 / {{m}} 分钟 / {{m}} 分 {{s}} 秒 |
| `decisions.openRouterConversation` | Open router conversation | 打开路由器对话 |
| `decisions.openRunUsageTitle` | Open {{agent}}'s run | 打开 {{agent}} 的运行 |
| `detail.thinking` | Thinking: {{level}} | 思考：{{level}} |
| `detail.level.low` / `medium` / `high` / `xhigh` / `max` | Low / Medium / High / Extra high / Max | 低 / 中 / 高 / 极高 / 最高 |
| `decisions.shownEntries` | Showing {{shown}} of {{total}} | 显示 {{shown}} / {{total}} 条 |
| `overview.router.title` | Model Router | 模型路由器 |
| `overview.router.requests` | Requests | 请求 |
| `overview.router.requestsDetail` | {{start}} delegations · {{usage}} usage limits | {{start}} 次委派 · {{usage}} 次用量上限 |
| `overview.router.answered` | Answered | 已回答 |
| `overview.router.answeredDetail` | {{answered}} of {{total}} | {{total}} 个中的 {{answered}} 个 |
| `overview.router.failed` | Failed | 失败 |
| `overview.router.failedDetail` | {{count}} cancelled | 另有 {{count}} 个已取消 |
| `overview.router.median` | Median answer time | 回答时间中位数 |
| `overview.router.whyFailed` | Why it failed | 失败原因 |
| `overview.router.proposals` | Proposals at usage limits | 用量上限时的建议 |
| `overview.router.taken` / `auto` / `changed` / `none` | You took it / Switched by itself / You chose another / Not switched | 你采纳了 / 自动切换 / 你改选了 / 未切换 |
| `overview.router.switchesLabel` | Switches: | 切换： |
| `overview.router.switched` | {{count}} switched | {{count}} 次成功 |
| `overview.router.switchFailed` | {{count}} failed | {{count}} 次失败 |
| `overview.router.byModel` | By router model | 按路由器模型 |
| `overview.router.col.requests` / `answered` / `median` | Requests / Answered / Median time | 请求 / 已回答 / 时间中位数 |
| `overview.router.modelLine` (phone) | {{requests}} requests · {{answered}} answered · median {{median}} | {{requests}} 个请求 · 已回答 {{answered}} · 中位数 {{median}} |
| `overview.router.empty` | The router was not asked in this period. | 此时间范围内没有向路由器发出请求。 |
| `setup.router.switching` | Switching the router to {{model}}… | 正在将路由器切换到 {{model}}… |
| `setup.router.applying` | Applying the router's settings… | 正在应用路由器的设置… |
| `runtimesNow.legend` | Not reported: the provider does not give this. Unknown: it could not be read just now. | 未报告：提供方不提供此信息。未知：此刻无法读取。 |

## Responsive And Platform Behavior

| Context | Range | Layout changes |
| --- | --- | --- |
| Desktop | ≥ 640 px | Filters at the right of the tab row; open-row labels beside values (5.5 rem); Overview tiles in four columns; "Why it failed" and "Proposals" side by side ≥1024 px; "By router model" as a table |
| Phone | < 640 px (checked at 390 px) | The Settings menu stacks above the page (baseline); the strip wraps with "See request" on its own line; filters as a two-column grid under the tabs; rows: time under the title; summary clamps to two lines; open-row labels above values; tiles in two columns; sections stacked; "By router model" as two-line rows |
| zh-CN | locale | Same layout; all page texts translated; agent names, Task titles, model ids and the router's messages stay as given |

## Accessibility And Keyboard Behavior

- Rows are buttons with `aria-expanded`; Enter/Space open them; the outcome icon has a `sr-only` word (Answered / Failed / Cancelled / Not routed).
- The selects have labels ("Filter by kind", "Filter by outcome").
- The strip and the switching line are `role="status"`.
- "See request" moves focus to the opened row.
- No information by colour alone: every outcome, failure and runtime has words.

## Motion And Transitions

The chevron rotates 90° (150 ms); the switching spinner turns (`animate-spin`). Nothing else moves; reduced motion follows the product.

## Data, Contract, And Mock Boundaries

| Data | UI dependency | UI reference behaviour | Production |
| --- | --- | --- | --- |
| `modelRoutingStatus` with `LAST_REQUEST_FAILED` {code, message, at} | Strip | `prototype/model-routing/modelRoutingWorld.mjs` `statusOf` | As contracted, plus `requestId` (asked) and `active: true` with this code |
| `RouterRequestRecord` + joins | Decisions, Overview | `prototype/model-routing/routerActivity.mjs` (invented; usage limits rq_u01..u10, extra starts rq_s01..s04, starts derived from the baseline decisions) | As contracted (SR-003); `routerTurnId` and `cancelReason` asked |
| Decisions page | Decisions | query `ModelRoutingRequests(limit, offset, kind, outcome)` → {entries, total, totalAll} | The engineering query may differ; the UI needs paging, the two filters and the total |
| Router statistics | Overview | `routerStatisticsOf(records, since)` | Requests, by kind, by outcome, median, failures by code, proposals by what followed, switches by outcome (router proposals only), by router model |
| Router change | Configuration | 2.6 s delay in `utils/apolloClient.ts`; the open request cancelled | `setModelRouterLaunch`; D-9 |
| Usage words | Runtimes | `prototype/source-observation/node-settings-fixtures.mjs` (Grok "remaining not reported") | D-11 |

## Final Visual Reference Inventory

To be captured after approval (`visual-references/`, 1440×900 and 390×844):

| Visual ID | State | Viewport |
| --- | --- | --- |
| VIS-001 | Decisions, populated, strip with last failed request | 1440×900 |
| VIS-002 | Decisions, usage limit failed, open (rq_u01) | 1440×900 |
| VIS-003 | Decisions, usage limit answered, open | 1440×900 |
| VIS-004 | Decisions, team delegation answered, open | 1440×900 |
| VIS-005 | Decisions, delegation failed, open | 1440×900 |
| VIS-006 | Decisions, filtered: Usage limits · Failed | 1440×900 |
| VIS-007 | Decisions, zh-CN, open row | 1440×900 |
| VIS-008 | Overview, Model Router section | 1440×900 |
| VIS-009 | Overview, zh-CN | 1440×900 |
| VIS-010 | Decisions, on, nothing recorded | 1440×900 |
| VIS-011 | Decisions, off, never used | 1440×900 |
| VIS-012 | Decisions, off, history kept | 1440×900 |
| VIS-013 | Blocked router: live problem wins over last failure | 1440×900 |
| VIS-014 | Router not set | 1440×900 |
| VIS-015 | Decisions, phone, open row | 390×844 |
| VIS-016 | Overview, phone | 390×844 |
| VIS-017 | Overview, phone, zh-CN | 390×844 |
| VIS-018 | Configuration, switching the router | 1440×900 |
| VIS-019 | Runtimes, words and legend | 1440×900 |
| VIS-020 | Decisions after a router change (cancelled entry, strip cleared) | 1440×900 |

## Linked UI Reference Evidence

- Runnable UI reference: the ticket worktree (after integration, the design repository root): `corepack pnpm install --ignore-workspace --frozen-lockfile`, `corepack pnpm dev --port 4314`, entry `http://127.0.0.1:4314/settings?section=model-routing`.
- Seeds and journeys: `ui-reference-runbook.md`, section `model-routing-telemetry-314`.
- Ticket record: `product-ticket.md` (this folder).

## Implementation Fidelity Boundary

- **Must preserve:** the strip rule (live problem first, last failure only since the last router change) and its "See request"; Decisions as one chronological list with the outcome icon, kind badge, two-line summary and the open-row labels in this order; the two filters; the Overview "Model Router" section's numbers, groupings and colours; the switching line; the two usage words and the legend; every text above.
- **Do not prescribe production architecture:** the mock records, the query shape, the delay, native selects (the product's own select may replace them).
- **Fixture content allowed to vary:** agents, Tasks, models, runtimes, messages, times, counts.

## Out Of Scope

A Decisions period filter; editing or retrying a request from the page; showing payloads or credentials; a Settings page in `/mobile`.

## Open Decisions And Risks

Data the contract lacks or rules the design needs (sent to the Solution Designer):

1. **`requestId` in the `LAST_REQUEST_FAILED` params**, for "See request". Without it the link is removed (the strip still shows the message and time).
2. **`routerTurnId` on `RouterRequestRecord`**, to open the router's conversation at that request. Without it "Open router conversation" opens the router's run at its end.
3. **`cancelReason` (turn_closed | routing_off | router_changed)** on a cancelled request. Without it every cancelled entry reads "Cancelled: the need ended".
4. **Status rule:** "requests since the last router change", not "requests of the current router launch" (switching back to an earlier model must not bring an old failure back).
5. **`LAST_REQUEST_FAILED` comes with `active: true`**, so the "router not active" note does not show with it.
6. Usage-limit reset times are not in the contract; "Asked" shows only the model at its limit.
7. Decisions keeps not-routed delegations (superset of the brief's list) — needed by "View decision" in run Settings.
8. Answered % = answered ÷ all requests (cancelled included).
9. "By task kind" in Overview now also counts usage-limit proposals (unit stays "agents").
10. Open run for a delegation opens the delegating run, as today; for a usage limit, the run that reached it.
11. Part 5: the web had no "exhausted until" mark at `d3474a7b99`; the change is the wording and the legend.
12. `/mobile` has no Settings page; the phone design is `/settings` at phone width.

## Final Consistency Check

To be completed after approval.
