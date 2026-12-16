# UI/UX Specification: Model Routing — router requests, switching the router and usage words (autobyteus-314)

## Status And User Confirmation

- Status: `Awaiting User Review` (round 5 with the Solution Designer's review fixes: result first, icon by final result; contract SR-007 unchanged)
- Request / ticket: Product ticket `model-routing-telemetry-314` (package `model-router-outcome-feedback`, Project Task autobyteus-314). Requested by the Solution Designer (run `solution_designer_ab383b2a28394f6ba52dde1f7083f5bd`) on 2026-12-16. The founder's words: "please delegate to product team to work on the ui as well. you will propose desired ui".
- Related requirements revision: SR-007 of the engineering ticket (data contract B and C; earlier SR-003, SR-006) (`requirements-doc.md` D-1' … D-12; `design-spec.md` § Data Contract) at `/Users/normy/autobyteus_org/autobyteus-worktrees/model-router-outcome-feedback/tickets/in-progress/model-router-outcome-feedback/`; brief `ui-brief.md` (parts 1, 2, 4, 5, and the last section "Wording: short and scannable"; part 3 "Overview" withdrawn by the founder on 2026-12-16, D-18: "I think let's remove this functionality.").
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`); ticket worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/model-routing-telemetry-314`, branch `design/model-routing-telemetry-314`.
- Review URL: `http://127.0.0.1:4314/settings?section=model-routing` (shared on the tailnet as `https://normys-macbook-pro.tail0347f8.ts.net:8453/settings?section=model-routing`) (the product's normal entry; starting states are seeded from local storage, see the runbook; no preview-only control exists).
- Explicit user-confirmation reference: pending (the founder's approval will be recorded here in his words).

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo`, `autobyteus-web` — Settings → Model Routing.
- Pinned source revision: `d3474a7b99` (`origin/personal`, base of the engineering branch `codex/model-router-outcome-feedback`).
- Accepted baseline: `model-routing-baseline-refresh-314` (UI Baseline Bootstrapper, accepted and integrated into `personal` at `a0e25b9d`). The page as shipped at `d3474a7b99` is the starting point; the earlier design spec (`tickets/done/delegated-runtime-model-routing/ui-ux-spec.md`) is superseded where the shipped page differs.
- UI reference revision: recorded in `product-ticket.md` after integration.

## Problem And Design Rationale

- **User problem.** The Model Router now answers two kinds of requests: choosing a launch for a delegated agent (a *delegation*), and proposing where a run continues when its runtime reaches its *usage limit*. Today the page shows only delegations and says nothing when the router fails a request. When the founder switches the router to another model nothing shows that the change is being applied. Runtime usage words differ ("not reported" vs. "unknown").
- **Wording rule (round 5, the founder 2026-12-16: "Are you imagining people were reading the complete text? Of course not.").** People scan. Every text on the page is short with the key fact first; a closed row is one line; detail appears only when a row is opened, as a few short lines without labels. This replaces the D-3' sentence in the strip; the data contract is unchanged.
- **Key UX decisions.**
  1. **The status strip says the router failed, in one line**: "⚠ Router failed: {few words} · {time} See". The few words are the short words for the code ("timed out", "busy", "couldn't start" …), or for TURN_FAILED the first sentence of the runtime's own text ("the model is overloaded"), or "not available: {reason}". The line truncates; its title carries the whole text. "See" opens that request in Decisions, where the rest of the detail is. A live problem (not set, blocked, signed out, unreadable …) takes the strip's place in the same short form ("Router blocked until {time} · {model} ({limit})"); the last failure shows only when the router is otherwise fine. After a router change the earlier router's failures do not show (D-9, D-16).
  2. **Decisions is one chronological list, one line per entry.** Each router request is one entry (a delegation or a usage limit); a delegation that did not need the router stays as "Not routed" ("View decision" from run Settings opens it). Two selects in the tab row filter by kind and outcome. A closed row puts the result first: "writer · prototype-opus limit → ■ gpt-prototype-codex · router failed: the model is overloaded · you took it", "release checker · autobyteus-31 → ■ prototype-haiku · router failed: no answer · used agent history", with a short time ("10:31", "Yesterday", "Dec 13") at the right. The icon follows the final result: ✓ the agent(s) ended up on a model; ⚠ they did not, or the switch failed; ⊖ the request was cancelled and nothing started (the row says why in words). The router's failure is secondary and in words (amber). There is no kind badge (the words "limit" and the Task key tell the kind). An opened row shows a few short lines ("prototype-opus hit its limit" · "Router failed: the model is overloaded (4 s)" · "Offered ■ gpt-prototype-codex (writer's most used)" · "You took it · switched"), then "Router ■ model · Open run ↗ · Router conversation ↗".
  3. **No Overview tab** (the founder, D-18). The page has three tabs: Configuration, Decisions, Runtimes. Decisions is the one place to see what the router did; there are no period statistics, no per-source bar and no router statistics.
  4. **Switching the router is visible.** While a new router launch is being applied, a line with a spinner under the router row says "Switching to {model}…" and the launch menu is disabled.
  5. **Runtimes uses two words consistently**: "not reported" (the provider never gives this) and "unknown" (it could not be read just now), with a one-line legend under the list when either appears ("Not reported: the provider doesn't say. Unknown: couldn't read it just now."). The web never showed "exhausted until"; nothing to remove.
- **Alternatives considered and rejected:** grouping Decisions by Task as before (a usage limit has no Task; mixing two grouping rules hid the order of events); a separate "Router requests" tab (two lists of the same requests); a status *banner* or toast for failures (the strip already carries the page's problem); a period filter in Decisions (the list is paged newest first); a "Model Router" statistics section in Overview (proposed in round 1; withdrawn with the Overview tab); a modal while switching (the page stays usable; only the launch menu waits); round 1–4 rows with a kind badge, a two-line summary and labelled open lines (Asked / Proposed / Failed / Instead / Then / Router) — the founder could not follow them (round 5).

## Scope And Experience Goal

- **Actor:** the node owner. The Model Router, delegating runs and runs at a usage limit cause the changes under the interface.
- **Goal:** see whether the router works, find a failed request and what happened instead and after, switch it with visible feedback, read runtime usage words without guessing.
- **In scope:** UIS-001, 002, 004, 005; UXJ-001, 002, 004, 005, 006. Removed: the Overview tab (UIS-003, UXJ-003). Desktop (≥640 px) and phone width (390 px), en and zh-CN.
- **Non-goals:** the Overview tab and any statistics (D-18); a refused-answers count (not in the record); production code; facts outside the SR-007 contract; the paired phone shell `/mobile` (it has no Settings page; the phone view is `/settings` at phone width).

## Related Requirements And Acceptance Criteria

| Brief part / contract item | UI/UX obligation | Covered by |
| --- | --- | --- |
| Part 1, status `lastFailedRequest` {requestId, code, detail, at} (with `active: true`) | One strip line "Router failed: {few words} · time See"; a live `reasonCode` takes precedence | UIS-001, UXJ-001, TR-001 |
| Part 2, `RouterRequestRecord` (`outcome`, `outcomeReason {code, detail}`, `routerRunId`, usage-limit `subject.from`) + `SwitchProposalRecord` + `SwitchRecord` + `RoutingDecisionRecord` by `requestId` | One list; kind and outcome; what followed (switch, card, instead) | UIS-002, UXJ-002 |
| Part 3, Overview (withdrawn, D-18) | Remove the Overview tab: no period switch, no delegated-agents counts, no per-source bar, no router statistics | Page frame: three tabs |
| Part 4, D-9 router change | "Switching to {model}…" state; open requests cancelled ("router changed"); strip clears | UIS-004, UXJ-004 |
| Part 5, D-11 words | "not reported" / "unknown: <reason>"; legend | UIS-005, UXJ-005 |
| Empty states | No requests yet; Model Routing off (never used / history kept); router not set | State Behavior |
| "No credentials or raw error payloads; 300 characters" | Only `outcomeReason.detail` is shown as given (first sentence in the strip and row, the rest when opened); code words and time-limit steps are the page's own | Content |

## Visual Language

Unchanged — follows the accepted baseline (`model-routing-baseline-refresh-314`), except that the tab row has three tabs (Configuration · Decisions · Runtimes) and the Overview tab, its period control and its content are removed: Settings shell, `max-w-5xl` column, header with the switch at the top right, Auto-approve and time-limit rows, the tab row with the Decisions filters at the right, Tailwind slate/gray, `blue-600/700` selection, runtime colours Codex `#2a78d6`, Claude `#eb6834`, Antigravity `#1baf7a`, Grok `#e87ba4`, AutoByteus `#eda100`. New elements use only these tokens:

- **Result icons** (Decisions rows, heroicons solid, with a screen-reader word): on a model `check-circle` `text-green-600` ("On a model"); not on a model or switch failed `exclamation-triangle` `text-amber-500` ("Not on a model, or the switch failed"; the strip uses the same triangle); cancelled with nothing started `minus-circle` `text-gray-400` ("Cancelled"). No bare dot. Rule: usage limit ✓ only when the switch happened, ⊖ when the request was cancelled, else ⚠; delegation ✓ when every agent started on a model (whatever the router did), else ⊖ if cancelled, else ⚠.
- **Closed row**: one line (`line-clamp-1` ≥640 px, `line-clamp-2` on phone) of parts joined by a `text-gray-300` " · ": who `font-medium text-gray-900`; Task key `text-gray-400` (desktop only); the key fact `text-gray-800` with runtime squares (10 px, `rounded-[3px]`) before the model; router failure `text-amber-800`; what followed / source / cancel words `text-gray-500`–`600`; "switch failed" `text-amber-800`. Time `text-gray-400` at the right.
- **Opened row**: `text-sm`, `space-y-1`, indented under the who; lines `text-gray-800`, the failure line `text-amber-800`, notes (the router's reason, the rest of a failure detail, a skipped default `text-amber-700`) `text-gray-500` under their line; runtime name `text-gray-400` after the model; the footer `text-gray-500` with blue links.
- **Strip**: one line, `truncate`; amber triangle; words `text-amber-800`; "· time" `text-gray-500`; "See" `font-medium text-blue-700`.
- **Filters**: two native selects `rounded-md border border-gray-300 text-sm`, at the right of the tab row; on phone a two-column grid under the tabs, full width.
- **Switching line**: `text-sm text-gray-600`, a 14 px `animate-spin` ring before the text, under the router launch row.
- **Runtimes legend**: `border-t border-slate-100 pt-3 text-xs text-gray-500` under the runtime list.

### New Or Changed Components

The UI reference location is traceability only.

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Status strip | Live problem, or the last failed request, one line | live problem / last request failed / none | `components/settings/model-routing/ModelRoutingStatusStrip.vue` |
| Tab row | Three tabs; Decisions filters (kind, outcome) | Overview tab removed; filters | `ModelRoutingManager.vue` (`ModelRoutingOverview.vue`, `ModelRoutingSegmented.vue` deleted) |
| Tab row filters | Kind and outcome | all / filtered; hidden when nothing is recorded | `ModelRoutingManager.vue` |
| Decisions list | One line per request or not-routed delegation; short lines when opened | answered, failed, cancelled, not routed × delegation / usage limit; closed / open; focused | `ModelRoutingDecisions.vue` |
| Configuration switching line | Router change in progress | switching to a model / applying settings | `ModelRoutingSetup.vue` |
| Runtimes legend | Explains the two words | shown only when a row uses them | `AgentRuntimesNowSection.vue` |

## Journey Inventory

| Journey ID | Starting state | Goal | Completion state |
| --- | --- | --- | --- |
| UXJ-001 | On, router fine, its last request failed | Notice and inspect the failure | Strip read; "See" opens the request in Decisions |
| UXJ-002 | On, requests recorded | Read what the router was asked and what followed | Rows read; one opened; filters used; Open run / Open router conversation followed |
| UXJ-004 | On, router set | Switch the router to another model | Switching line shown, then the new launch; strip cleared; open request listed as cancelled |
| UXJ-005 | Any | Read a runtime's usage | "not reported" / "unknown" understood from the legend |
| UXJ-006 | Off (never used, or after use), on with nothing recorded, router not set | Understand why nothing shows | The empty or off text read; Go to Configuration |

## Journey Details

**UXJ-001 — Last request failed.** The strip under the header rows, one line: amber triangle, "Router failed: {few words}", "· {time}" in gray (short time; the full time is its title), then the link "See". The few words (`failureShort`): TURN_FAILED with a detail → the detail's first sentence, first letter lower-cased in English ("the model is overloaded"); NOT_ACTIVE with a detail → "not available: {first sentence}"; REQUEST_ERROR with a detail → "error: {first sentence}"; otherwise the short words for the code (TIME_LIMIT "timed out", BUSY "busy", NO_ANSWER "no answer", TURN_FAILED "failed", START_FAILED "couldn't start", NOT_TAKEN "request not delivered" (the router's run did not accept the request message; not a refused answer), STOPPED "stopped", NOT_ACTIVE "not available", REQUEST_ERROR "request error"). The line truncates with "…" when it does not fit; its title holds the whole text and the full detail. "See" selects Decisions, clears both filters, scrolls to the request, opens it and moves keyboard focus to it; the row is marked `rounded-xl bg-blue-50/60 ring-1 ring-blue-200` while the page is open. Precedence: any live status reason (OFF, ROUTER_NOT_SET, MODEL_BLOCKED, SIGNED_OUT, MODEL_NOT_OFFERED, RUNTIME_UNAVAILABLE, REPORT_UNREADABLE) replaces this line. Which request counts (contract C): the newest request of any router launch, ignoring cancelled ones and `NOT_ACTIVE` failures; shown only when it failed and was made to the current router launch.

**UXJ-002 — Decisions.** Newest first, 12 per page, "{shown} of {total}" and "Show more". Closed row, one line, the result first: result icon · who (agent, or team with its agent count "(3)") · then

- usage limit: "{from} limit → ■ {target}" — the target is where the run switched (or tried to), else the router's pick, else the card's offer — then, if the router failed, "router failed: {few words}" (amber), then what followed: "you took it", "auto-switched", "you chose it" (the target is then your choice), "nothing to switch to", "no choice made", + "switch failed" (amber);
- usage limit cancelled: "{from} limit" · "routing turned off" / "router changed" / "no longer needed";
- delegation: Task key "→ ■■ {models}" (what each agent started on; "→" always, no "·" before it), then: failed "router failed: {few words}" · "used {source}"; cancelled the cancel words; not routed "not routed · {source}" (a team: "not routed");
- the router's task kind is not in the closed row.

The time at the right: "10:31" today, "Yesterday", "Dec 13" before; the full time is its title. On phone the Task key is left out of the closed line (it is in the opened row).

Opened row (click or Enter), short lines without labels:

- delegation: the Task key and title (gray); then "Picked ■ {model} {runtime} · {thinking} · {task kind} ({duration})" (task kind last, kept until the founder decides; it can be dropped without other change) with the router's reason under it (a team: "Picked for {n} agents ({duration})" and one line per agent "{agent}: ■ {model} …"); or "Router failed: {few words} ({duration})" with the rest of the detail under it, then "Started on ■ {model} {runtime} ({source})"; or "{cancel words} ({duration})" and "Started on …"; agents that did not need the router "{agent}: ■ {model} ({source})"; a skipped default "Default {model} skipped: {detail}" in amber;
- usage limit: "{from} hit its limit"; then "Picked ■ …" with the reason, or "Router failed: {few words} ({duration})" with the rest of the detail, then "Offered ■ {model} ({agent}'s most used | the node's most used)" or "Offered nothing", or "{cancel words} ({duration})"; then what followed ("You took it · switched", "Auto-switched", "You chose {model} · switched", "… · switch failed", "Nothing to switch to", "No choice made").
- footer: "Router ■ {router model}" · "Open run ↗" (the delegating run, or the run at the limit) · "Router conversation ↗" (the router run that carried the request, `routerRunId`; absent when the request never reached a run).

The rest of a failure detail: for TURN_FAILED / NOT_ACTIVE / REQUEST_ERROR whatever follows the first sentence (none when the detail is one sentence); for TIME_LIMIT the step ("Ran out while it was answering."); for START_FAILED and NOT_TAKEN the detail as given ("Claude Agent SDK exited before it was ready.").

Filters: kind (All kinds · Delegations · Usage limits) and outcome (All outcomes · Answered · Failed · Cancelled · Not routed). No match: "Nothing matches." with "Clear filters".

**UXJ-004 — Switch the router.** Configuration → the router's launch menu → another model (or a model setting). Immediately: the menu is disabled and "Switching to {model} {runtime}…" (or "Applying…" for a setting) shows under it. When the server answers, the line goes, the menu shows the new launch, the strip's last failure clears, and any request that was open appears in Decisions as "… · router changed". The run of the router keeps its id (D-9). A refused change shows the existing save error.

**UXJ-005 — Runtimes words.** A limit row reads e.g. "Billing period · remaining not reported · resets 2027-01-01" or "… unknown: {reason}". When any row uses either word, the legend shows under the list: "Not reported: the provider doesn't say. Unknown: couldn't read it just now."

**UXJ-006 — Empty and off.** See State Behavior.

## Screen And Surface Specification

| Surface ID | Surface | Route / Entry | Purpose | Layout | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Status strip | every tab, under the header rows | Live problem or last failed request | One line; the last failure truncates | VIS-001, 013 |
| UIS-002 | Decisions | `…&tab=decisions` (an old `&tab=overview` link opens the default tab) | Every request and not-routed delegation | Filters in the tab row; one-line rows; Show more | VIS-001..007, 010..012, 014, 015 |
| UIS-004 | Configuration — switching | `…&tab=setup` | Router change feedback | Line under the router launch | VIS-018 |
| UIS-005 | Runtimes — words and legend | `…&tab=runtimes` | Usage words | Legend under the list | VIS-019 |

## Interaction And State Transitions

| ID | From | Action / trigger | Immediate feedback | Result | Data |
| --- | --- | --- | --- | --- | --- |
| TR-001 | Any tab, last failed | "See" | Tab changes | Decisions, filters cleared, the request open and in view | status `lastFailedRequest.requestId` |
| TR-002 | Decisions | Choose a kind / outcome | List reloads in place | Filtered, page 1 | `modelRoutingRequests(limit, offset, kind, outcome)` |
| TR-003 | Decisions | Click a row / Enter | Chevron rotates | Row open (stays open while the page is open) | — |
| TR-004 | Decisions | Show more | Next 12 appended | — | offset |
| TR-005 | Open row | Open run ↗ | Navigates | The delegating run / the run at the limit | `subject` |
| TR-006 | Open row | Open router conversation ↗ | Navigates | The router run that carried the request (its conversation) | `routerRunId`, usage-limit `subject.from` |
| TR-008 | Configuration | Choose another router model / setting | Menu disabled; switching line | New launch shown; strip cleared; open request cancelled | `setModelRouterLaunch` |
| TR-009 | Server | A router request fails | — | Strip line appears (if no live problem); entry at the top of Decisions | status, records |

## State Behavior

| Surface / State | Trigger (seed) | Presentation And Copy | Actions | Visual ID |
| --- | --- | --- | --- | --- |
| Strip, last request failed | `populated` | "⚠ Router failed: the model is overloaded · 10:31 AM See" | See | VIS-001 |
| Strip, live problem wins | `blocked`, `not_set`, `signed_out` … | The short problem line ("Router blocked until Oct 27, 04:00 AM · gpt-prototype-codex-mini (5 hours)", "Choose the router's model first.") ; no last-failure line | Go to Configuration | VIS-013 |
| Decisions, populated | `populated` | One-line rows as above | filters, open, links | VIS-001..007 |
| Decisions, filtered, no match | a filter with no entry | "Nothing matches." + "Clear filters" | Clear filters | (text only) |
| Decisions, off with history | `off` | "Routing is off. Earlier entries stay." above the list | all | VIS-012 |
| Decisions, on, router not active | `blocked` | "Router not active. New delegations use the delegating run's model." above the list | — | VIS-013 |
| Decisions, nothing recorded, on | `on_empty` | "Nothing yet." / "Delegations and usage limits show up here." No filters | — | VIS-010 |
| Decisions, nothing recorded, off | `fresh` | "Nothing yet." / "Turn routing on in Configuration." + Go to Configuration | Go to Configuration | VIS-011 |
| Router not set | `not_set` | Strip: "Choose the router's model first. Go to Configuration"; the switch stays off (baseline); Decisions empty as above | Go to Configuration | VIS-014 |
| Configuration, switching | change the router model | "Switching to {model}…" | — | VIS-018 |
| Runtimes, words | `populated` (Grok, Antigravity) | "remaining not reported" / "unknown: …"; legend | Check again | VIS-019 |
| Long detail | 300-character detail | Strip: its first sentence, truncated to the line, the whole text in the title; closed row: the same few words, clamped; opened row: the rest of the detail, wrapped, gray | — | — |

## Content, Labels, Validation, And Feedback

- **Voice:** short, key fact first; people scan, they do not read sentences. "Router" for the Model Router everywhere on this page. No codes are shown, only words. Only `outcomeReason.detail` (a runtime's or provider's text, ≤300 characters, server-cut) is shown as given: its first sentence in the strip and the closed row, the rest in the opened row; never a payload, stack or credential. Runtime-given text is not translated (zh-CN shows it as given).
- **Times:** a short time where people scan (strip, rows: "10:31", "Yesterday", "Dec 13"; zh "10:31", "昨天", "12月13日"), the full time ("Today, 10:31 AM") as the title.
- **Brackets in zh-CN:** durations and sources use full-width brackets with no space before them ("超时（10 分钟）").
- **All new and changed texts** against the baseline (`localization/messages/{en,zh-CN}/modelRoutingSettings.ts`; keys relative to `settings.modelRouting.`). Removed: `timeLimit.hint` (the time-limit row is the label alone), `tabs.overview` and every `overview.*` key.

| Key | en | zh-CN |
| --- | --- | --- |
| `timeLimit.label` | Router time limit (minutes) | 路由器时限（分钟） |
| `runtimesNow.description` | Read live; reading spends no tokens. | 实时读取，不消耗 token。 |
| `description` | The router picks a model when an agent has none, or hits its limit. | 智能体没有可用模型或达到用量上限时，由路由器选择模型。 |
| `status.notActive` | On · router not active | 已开启 · 路由器未就绪 |
| `problem.blockedUntil` | Router blocked until {{time}} · {{model}} ({{by}}) | 路由器受限至 {{time}} · {{model}}（{{by}}） |
| `problem.blocked` | Router blocked · {{model}} ({{by}}) | 路由器受限 · {{model}}（{{by}}） |
| `problem.modelMissing` | Router model gone · {{runtime}} no longer offers {{model}} | 路由器模型已下线 · {{runtime}} 不再提供 {{model}} |
| `problem.runtimeMissing` | Router unavailable · {{runtime}} is not on this node | 路由器不可用 · 此节点没有 {{runtime}} |
| `problem.signedOut` | Router signed out · sign in to {{runtime}} under Agent Runtimes | 路由器已退出登录 · 请在“智能体运行时”中登录 {{runtime}} |
| `problem.unknown` | Router unreadable · {{runtime}}: {{reason}} | 路由器无法读取 · {{runtime}}：{{reason}} |
| `setup.router.statusOff` | Not used while routing is off. | 路由关闭时不使用。 |
| `setup.router.statusActive` | Active · {{runtime}} {{model}} | 已就绪 · {{runtime}} {{model}} |
| `setup.router.statusNotActive` | Not active: {{reason}} | 未就绪：{{reason}} |
| `setup.router.internalNote` | Internal agent, hidden from Agents. | 内部智能体，不在“智能体”中显示。 |
| `decisions.noMatch` | Nothing matches. | 没有匹配的记录。 |
| `decisions.offNote` | Routing is off. Earlier entries stay. | 路由已关闭，之前的记录会保留。 |
| `decisions.inactiveNote` | Router not active. New delegations use the delegating run's model. | 路由器未就绪。新的委派使用委派方运行的模型。 |
| `decisions.emptyOn` | Nothing yet. | 暂无记录。 |
| `decisions.emptyOnHint` | Delegations and usage limits show up here. | 委派和用量上限会显示在这里。 |
| `decisions.emptyOff` | Nothing yet. | 暂无记录。 |
| `decisions.emptyOffHint` | Turn routing on in Configuration. | 请在“配置”中开启路由。 |
| `setup.router.noConversation` | Turn routing on and choose a model first. | 请先开启路由并选择模型。 |
| `notConfigured` | Choose the router's model first. | 请先选择路由器的模型。 |
| `autoApprove.description` | Switch to the router's pick without asking you. | 直接切换到路由器选的模型，不再询问你。 |
| `setup.router.teachHint` | Tell it what you prefer, e.g. "Antigravity for writing". | 告诉它你的偏好，例如“写作用 Antigravity”。 |
| `problem.lastRequestFailed` | Router failed: {{reason}} | 路由器失败：{{reason}} |
| `status.seeRequest` | See | 查看 |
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
| `duration.seconds` | {{s}} s | {{s}} 秒 |
| `duration.minutes` | {{m}} min | {{m}} 分钟 |
| `duration.minutesSeconds` | {{m}} min {{s}} s | {{m}} 分 {{s}} 秒 |
| `decisions.openRouterConversation` | Router conversation | 路由器对话 |
| `decisions.openRunUsageTitle` | Open {{agent}}'s run | 打开 {{agent}} 的运行 |
| `detail.thinking` | Thinking: {{level}} | 思考：{{level}} |
| `detail.level.low` | Low | 低 |
| `detail.level.medium` | Medium | 中 |
| `detail.level.high` | High | 高 |
| `detail.level.xhigh` | Extra high | 极高 |
| `detail.level.max` | Max | 最高 |
| `decisions.shownEntries` | {{shown}} of {{total}} | {{shown}} / {{total}} |
| `setup.router.switching` | Switching to {{model}}… | 正在切换到 {{model}}… |
| `setup.router.applying` | Applying… | 正在应用… |
| `runtimesNow.legend` | Not reported: the provider doesn't say. Unknown: couldn't read it just now. | 未报告：提供方不提供此信息。未知：暂时无法读取。 |
| `cancel.TURNED_OFF` | Routing turned off | 路由已关闭 |
| `cancel.ROUTER_CHANGED` | Router changed | 路由器已更换 |
| `cancel.NO_LONGER_NEEDED` | No longer needed | 不再需要 |
| `timeLimitStep.starting` | Ran out while it was starting. | 在路由器启动时超时。 |
| `timeLimitStep.waiting` | Ran out while waiting for it. | 在等待路由器时超时。 |
| `timeLimitStep.answering` | Ran out while it was answering. | 在路由器回答时超时。 |
| `timeLimitStep.beforeAsking` | Too little time was left to ask. | 剩余时间不够发起请求。 |
| `short.TIME_LIMIT` | timed out | 超时 |
| `short.BUSY` | busy | 忙碌 |
| `short.NO_ANSWER` | no answer | 没有回答 |
| `short.TURN_FAILED` | failed | 出错 |
| `short.START_FAILED` | couldn't start | 无法启动 |
| `short.NOT_TAKEN` | request not delivered | 请求未送达 |
| `short.STOPPED` | stopped | 已停止 |
| `short.NOT_ACTIVE` | not available | 不可用 |
| `short.REQUEST_ERROR` | request error | 请求出错 |
| `short.notAvailableBecause` | not available: {{reason}} | 不可用：{{reason}} |
| `short.errorBecause` | error: {{reason}} | 出错：{{reason}} |
| `cancelInline.TURNED_OFF` | routing turned off | 路由已关闭 |
| `cancelInline.ROUTER_CHANGED` | router changed | 路由器已更换 |
| `cancelInline.NO_LONGER_NEEDED` | no longer needed | 不再需要 |
| `time.yesterdayShort` | Yesterday | 昨天 |
| `row.limit` | {{model}} limit | {{model}} 达到上限 |
| `row.hitLimit` | {{model}} hit its limit | {{model}} 达到用量上限 |
| `row.routerFailed` | Router failed: {{reason}} | 路由器失败：{{reason}} |
| `row.routerFailedInline` | router failed: {{reason}} | 路由器失败：{{reason}} |
| `row.picked` | Picked | 选择了 |
| `row.pickedFor` | Picked for {{count}} agents | 为 {{count}} 个智能体选择了 |
| `row.offered` | Offered | 卡片提供 |
| `row.offeredBy.agent_history` | {{agent}}'s most used | {{agent}} 最常用 |
| `row.offeredBy.node_fallback` | the node's most used | 节点最常用 |
| `row.offeredNothing` | Offered nothing | 卡片未提供模型 |
| `row.startedOn` | Started on | 启动于 |
| `row.usedInstead` | used {{how}} | 改用{{how}} |
| `row.router` | Router | 路由器 |
| `row.skipped` | Default {{model}} skipped: {{detail}} | 跳过默认 {{model}}：{{detail}} |
| `row.source.model_router` | router | 路由器 |
| `row.source.agent_default` | agent default | 智能体默认 |
| `row.source.team_default` | team default | 团队默认 |
| `row.source.agent_history` | agent history | 智能体历史 |
| `row.source.node_fallback` | node's most used | 节点最常用 |
| `row.source.inherited` | delegating run's model | 委派方运行的模型 |
| `followed.short.taken` | you took it | 你已采用 |
| `followed.short.changed` | you chose it | 你改选了它 |
| `followed.short.auto` | auto-switched | 已自动切换 |
| `followed.short.noFallback` | nothing to switch to | 无可切换模型 |
| `followed.short.none` | no choice made | 尚未选择 |
| `followed.long.taken` | You took it | 你采用了 |
| `followed.long.changed` | You chose {{model}} | 你改选了 {{model}} |
| `followed.long.auto` | Auto-switched | 已自动切换 |
| `followed.long.noFallback` | Nothing to switch to | 没有可切换的模型 |
| `followed.long.none` | No choice made | 尚未选择 |
| `followed.switched` | switched | 已切换 |
| `followed.switchFailed` | switch failed | 切换失败 |
| `row.paren` | ({{text}}) | （{{text}}） |
| `row.notRouted` | not routed | 未经路由 |
| `row.notRoutedFrom` | not routed · {{source}} | 未经路由 · {{source}} |
| `result.ok` | On a model | 已用上模型 |
| `result.attention` | Not on a model, or the switch failed | 未用上模型或切换失败 |
| `result.cancelled` | Cancelled | 已取消 |

## Responsive And Platform Behavior

| Context | Range | Layout changes |
| --- | --- | --- |
| Desktop | ≥ 640 px | Filters at the right of the tab row; closed rows one line |
| Phone | < 640 px (checked at 390 px) | The Settings menu stacks above the page (baseline); the strip stays one line and truncates, "See" always visible; filters as a two-column grid under the tabs; closed rows clamp to two lines, the Task key left out; opened lines wrap |
| zh-CN | locale | Same layout; all page texts translated; agent names, Task titles, model ids and runtime-given details stay as given |

## Accessibility And Keyboard Behavior

- Rows are buttons with `aria-expanded`; Enter/Space open them; the outcome icon has a `sr-only` word (Answered / Failed / Cancelled / Not routed).
- The selects have labels ("Filter by kind", "Filter by outcome").
- The strip and the switching line are `role="status"`.
- "See" moves focus to the opened row; the strip's title holds the whole failure text.
- No information by colour alone: every outcome, failure and runtime has words.

## Motion And Transitions

The chevron rotates 90° (150 ms); the switching spinner turns (`animate-spin`). Nothing else moves; reduced motion follows the product.

## Data, Contract, And Mock Boundaries

| Data | UI dependency | UI reference behaviour | Production |
| --- | --- | --- | --- |
| `modelRoutingStatus.lastFailedRequest` {requestId, code, detail, at} \| null | Strip | `prototype/model-routing/modelRoutingWorld.mjs` `statusOf`, `routerActivity.mjs` `lastFailedOf` | SR-007 § C: set only while no live-read reason applies; `active: true`; `reasonCode` keeps its meaning |
| `RouterRequestRecord` + joins (no `refusedAnswers`) | Decisions | `prototype/model-routing/routerActivity.mjs` (invented; usage limits rq_u01..u10, extra starts rq_s01..s04, starts derived from the baseline decisions) | SR-007 § B: `outcomeReason {code, detail}` (detail null when the code says everything; TIME_LIMIT detail is the step: starting, waiting, answering, before asking) (failed: NOT_ACTIVE, START_FAILED, BUSY, TIME_LIMIT, NO_ANSWER, TURN_FAILED, NOT_TAKEN, STOPPED, REQUEST_ERROR; cancelled: TURNED_OFF, ROUTER_CHANGED, NO_LONGER_NEEDED), `routerRunId`, usage-limit `subject.from` |
| Decisions page | Decisions | query `ModelRoutingRequests(limit, offset, kind, outcome)` → {entries, total, totalAll} | The engineering query may differ; the UI needs paging, the two filters and the total |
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
| VIS-010 | Decisions, on, nothing recorded | 1440×900 |
| VIS-011 | Decisions, off, never used | 1440×900 |
| VIS-012 | Decisions, off, history kept | 1440×900 |
| VIS-013 | Blocked router: live problem wins over last failure | 1440×900 |
| VIS-014 | Router not set | 1440×900 |
| VIS-015 | Decisions, phone, open row | 390×844 |
| VIS-016 | Decisions, phone, zh-CN, open row | 390×844 |
| VIS-018 | Configuration, switching the router | 1440×900 |
| VIS-019 | Runtimes, words and legend | 1440×900 |
| VIS-020 | Decisions after a router change (cancelled entry, strip cleared) | 1440×900 |

## Linked UI Reference Evidence

- Runnable UI reference: the ticket worktree (after integration, the design repository root): `corepack pnpm install --ignore-workspace --frozen-lockfile`, `corepack pnpm dev --port 4314`, entry `http://127.0.0.1:4314/settings?section=model-routing`.
- Seeds and journeys: `ui-reference-runbook.md`, section `model-routing-telemetry-314`.
- Ticket record: `product-ticket.md` (this folder).

## Implementation Fidelity Boundary

- **Must preserve:** the wording rule (short, key fact first; detail only in an opened row); the result first in a closed row and the icon by final result; the strip rule (live problem first; the last failure per contract C, one line "Router failed: {few words} · time See"); Decisions as one chronological list of one-line rows (outcome icon, who, key fact, what followed, short time) and the short opened lines in this order; the two filters; three tabs and no Overview; the switching line; the two usage words and the legend; every text above.
- **Do not prescribe production architecture:** the mock records, the query shape, the delay, native selects (the product's own select may replace them).
- **Fixture content allowed to vary:** agents, Tasks, models, runtimes, messages, times, counts.

## Out Of Scope

The Overview tab and every statistic (D-18); a refused-answers count; a Decisions period filter; editing or retrying a request from the page; showing payloads or credentials; a Settings page in `/mobile`.

## Open Decisions And Risks

Resolved with the Solution Designer (SR-006 and SR-007, 2026-12-16): `lastFailedRequest {requestId, code, detail, at}` with `active: true`; which request counts (contract C); `routerRunId` instead of a turn id (the link opens the conversation, not a turn); `outcomeReason {code, detail}` with cancel codes; the strip says the code in words plus the detail (D-3', replaced in round 5 by the short line); usage-limit `subject.from` (Asked names the model, a cancelled request too); switching A → B → A shows A's last failure again until its next request (accepted: it is still the last request that router got).

Remaining notes:

0. **Data the contract lacks (asked of the Solution Designer):** for a usage-limit request with no switch record, whether the card is still open or its turn was closed. With it the row says "waiting for you" / "you closed it"; without it, "no choice made" (shown now).

1. Usage-limit reset times are not in the contract; "Asked" shows only the model at its limit.
2. Decisions keeps not-routed delegations (superset of the brief's list), needed by "View decision" in run Settings.
3. Open run for a delegation opens the delegating run, as today; for a usage limit, the run that reached it.
4. Part 5: the web had no "exhausted until" mark at `d3474a7b99`; the change is the wording and the legend.
5. `/mobile` has no Settings page; the phone design is `/settings` at phone width.

## Final Consistency Check

To be completed after approval.
