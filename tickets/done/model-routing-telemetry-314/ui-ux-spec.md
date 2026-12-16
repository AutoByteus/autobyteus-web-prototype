# UI/UX Specification: Model Routing — router requests, switching the router and usage words (autobyteus-314)

## Status And User Confirmation

- Status: `Approved` (2026-12-16, by the Solution Designer on the founder's delegation, at `bbbe7dc9`; rounds 1–8, SR-009 card, SR-010 and SR-011 review fixes)
- Request / ticket: Product ticket `model-routing-telemetry-314` (package `model-router-outcome-feedback`, Project Task autobyteus-314). Requested by the Solution Designer (run `solution_designer_ab383b2a28394f6ba52dde1f7083f5bd`) on 2026-12-16. The founder's words: "please delegate to product team to work on the ui as well. you will propose desired ui".
- Related requirements revision: SR-011 of the engineering ticket (data contracts B, C and F; `design-spec.md` § Interface Boundary Mapping and DS-004; earlier SR-003, SR-006 … SR-010) (`requirements-doc.md` D-1' … D-12; `design-spec.md` § Data Contract) at `/Users/normy/autobyteus_org/autobyteus-worktrees/model-router-outcome-feedback/tickets/in-progress/model-router-outcome-feedback/`; brief `ui-brief.md` (parts 1, 2, 4, 5, 6 and the last section "Wording: short and scannable"; part 3 "Overview" withdrawn by the founder on 2026-12-16, D-18: "I think let's remove this functionality.").
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`); ticket worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/model-routing-telemetry-314`, branch `design/model-routing-telemetry-314`.
- Review URL (during review): `http://127.0.0.1:4314/settings?section=model-routing` (the product's normal entry; starting states are seeded from local storage, see the runbook; no preview-only control exists). The tailnet share used during review is turned off.
- Explicit user-confirmation reference: the founder handed UI approval to the Solution Designer (2026-12-16), who wrote: "Approved: model-routing-telemetry-314 at commit `bbbe7dc9`. I approved it on the founder's delegation, 2026-12-16, and checked the seven SR-011 fixes in the spec and the screenshots."

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo`, `autobyteus-web` — Settings → Model Routing.
- Pinned source revision: `d3474a7b99` (`origin/personal`, base of the engineering branch `codex/model-router-outcome-feedback`).
- Accepted baseline: `model-routing-baseline-refresh-314` (UI Baseline Bootstrapper, accepted and integrated into `personal` at `a0e25b9d`). The page as shipped at `d3474a7b99` is the starting point; the earlier design spec (`tickets/done/delegated-runtime-model-routing/ui-ux-spec.md`) is superseded where the shipped page differs.
- UI reference revision: approved `bbbe7dc9`; integrated into `personal` by a merge (no squash) together with `origin/personal` `e96a787f`; the final revision is recorded in `product-ticket.md`.

## Problem And Design Rationale

- **User problem.** The Model Router now answers two kinds of requests: choosing a launch for a delegated agent (a *delegation*), and proposing where a run continues when its runtime reaches its *usage limit*. Today the page shows only delegations and says nothing when the router fails a request. When the founder switches the router to another model nothing shows that the change is being applied. Runtime usage words differ ("not reported" vs. "unknown").
- **Only the router's work (round 6, the founder 2026-12-16: "Why do I care about switch line? … I just want to see okay, what has been requested? What is answered? What model is being proposed? That's it.").** Decisions has one row per router request and nothing that happened after the answer: no switch, no "you took it", no card offer, no "used agent history", no "not routed" rows, no "Open run".
- **Round 8 (SR-008, the founder 2026-12-16).** Task kind is gone everywhere (D-21). Run Settings lose "View decision" (D-22): a delegated run's card keeps "Model Router" and the reason, with no tag and no link. An answered row says once how long the router took ("answered in 46 s", beside "Router conversation"). On a phone the closed row wraps, so the full failure words always show.
- **The failed turn's card (SR-009, brief part 6, the founder 2026-12-16, D-23).** When a turn fails on a usage limit while routing is on, the card shows the router's progress by itself, through events, in one short line under the guidance: "Router is choosing a model…", then "Router suggests ■ {model}" with its one-sentence reason, or "Router failed: {few words}" (the same words as Decisions) with the detail. The line is neutral text, not the card's error red: a suggestion is the good news on this card; only "Router failed" takes the warning colour. With no router state the card is as before. Continue and Switch model never wait.
- **Wording rule (round 5, the founder 2026-12-16: "Are you imagining people were reading the complete text? Of course not.").** People scan. Every text on the page is short with the key fact first; a closed row is one line; detail appears only when a row is opened, as a few short lines without labels. This replaces the D-3' sentence in the strip; the data contract is unchanged.
- **Key UX decisions.**
  1. **The status strip says the router failed, in one line**: "⚠ Router failed: {few words} · {time} See". The few words are the short words for the code ("timed out", "busy", "couldn't start" …), or, for TURN_FAILED, NOT_ACTIVE or REQUEST_ERROR with a detail, the detail's first sentence ("the model is overloaded"). The line truncates; its title carries the whole text. "See" opens that request in Decisions, where the rest of the detail is. A live problem (not set, blocked, signed out, unreadable …) takes the strip's place in the same short form ("Router blocked until {time} · {model} ({limit})"); the last failure shows only when the router is otherwise fine. After a router change the earlier router's failures do not show (D-9, D-16).
  2. **Decisions is one chronological list, one line per router request.** Who asked and why ("writer · prototype-opus limit", "release checker · autobyteus-31", "software engineering team (3) · autobyteus-32"), then the answer "→ ■ gpt-prototype-codex" (several agents: the models, comma-separated), or "router failed: the model is overloaded", or "cancelled: routing turned off", and a short time ("10:31", "Yesterday", "Dec 13") at the right. The icon is the request's own outcome: ✓ answered, ⚠ failed, ⊖ cancelled. A failed row has no "→ model": the router proposed nothing, and what was used instead is not the router's work. An opened row shows each proposal (agent, model, runtime, settings, the router's one-sentence reason), or on failure the detail when the record has one ("Try again in a moment."), and one link, "Router conversation ↗". Two selects filter by kind and outcome.
  3. **No Overview tab** (the founder, D-18). The page has three tabs: Configuration, Decisions, Runtimes. Decisions is the one place to see what the router did; there are no period statistics, no per-source bar and no router statistics.
  4. **Switching the router is visible.** While a new router launch is being applied, a line with a spinner under the router row says "Switching to {model}…" and the launch menu is disabled.
  5. **Runtimes uses two words consistently**: "not reported" (the provider never gives this) and "unknown" (it could not be read just now), with a one-line legend under the list when either appears ("Not reported: the provider doesn't say. Unknown: couldn't read it just now."). The web never showed "exhausted until"; nothing to remove.
- **Alternatives considered and rejected:** grouping Decisions by Task as before (a usage limit has no Task; mixing two grouping rules hid the order of events); a separate "Router requests" tab (two lists of the same requests); a status *banner* or toast for failures (the strip already carries the page's problem); a period filter in Decisions (the list is paged newest first); a "Model Router" statistics section in Overview (proposed in round 1; withdrawn with the Overview tab); a modal while switching (the page stays usable; only the launch menu waits); round 1–4 rows with a kind badge, a two-line summary and labelled open lines (Asked / Proposed / Failed / Instead / Then / Router) — the founder could not follow them (round 5); round 5 rows with what followed the answer (switch, card offer, "used agent history") and not-routed delegations — not the router's work (round 6).

## Scope And Experience Goal

- **Actor:** the node owner. The Model Router, delegating runs and runs at a usage limit cause the changes under the interface.
- **Goal:** see whether the router works, find a failed request and why it failed, switch it with visible feedback, read runtime usage words without guessing.
- **In scope:** UIS-001, 002, 004, 005, 006; UXJ-001, 002, 004, 005, 006, 007; run Settings (the delegated run's card, round 8). Removed: the Overview tab (UIS-003, UXJ-003). Desktop (≥640 px) and phone width (390 px), en and zh-CN.
- **Non-goals:** the Overview tab and any statistics (D-18); a refused-answers count (not in the record); production code; facts outside the SR-011 contract; the paired phone shell `/mobile` (it has no Settings page; the phone view is `/settings` at phone width).

## Related Requirements And Acceptance Criteria

| Brief part / contract item | UI/UX obligation | Covered by |
| --- | --- | --- |
| Part 1, status `lastFailedRequest` {requestId, code, detail, at} (with `active: true`) | One strip line "Router failed: {few words} · time See"; a live `reasonCode` takes precedence | UIS-001, UXJ-001, TR-001 |
| Part 2, `RouterRequestRecord` only (`kind`, `outcome`, `outcomeReason {code, detail}`, `routerRunId`, `openedAt`, `endedAt`, `agents`, `subject` — usage limit `{kind: "usage_limit", from}`, start `{kind: "start", taskKey \| null, taskTitle, target}` (SR-010) —, `choices` = the proposals with their reasons, no `taskKind`); no joins; the count "(n)" is `agents.length` when above 1 | One list of router requests; kind and outcome; who asked and why; the answer, failure or cancel (nothing after the answer); the answer time once (`endedAt − openedAt`); a cursor page `modelRoutingRequests(limit, before, kind, outcome)` → `{requests, nextBefore}`, no totals (SR-011) | UIS-002, UXJ-002 |
| Part 6, Contract F: the failed turn's switch-proposal state (`status`, `askUntil`, `proposal`, `proposedBy`, `reason`, `routerFailure {code, detail}`, `revision`), event `SWITCH_PROPOSAL_UPDATED`, read `switchProposal(root, agentRunId, turnId)` | One router line on an open usage-limit card; Switch model preselects `proposal`; read once, then events, highest revision wins | UIS-006, UXJ-007 |
| D-21, D-22 | No task kind anywhere; run Settings without "View decision" | Run Settings card |
| Part 3, Overview (withdrawn, D-18) | Remove the Overview tab: no period switch, no delegated-agents counts, no per-source bar, no router statistics | Page frame: three tabs |
| Part 4, D-9 router change | "Switching to {model}…" state; open requests cancelled ("router changed"); strip clears | UIS-004, UXJ-004 |
| Part 5, D-11 words | "not reported" / "unknown: <reason>"; legend | UIS-005, UXJ-005 |
| Empty states | No requests yet; Model Routing off (never used / history kept); router not set | State Behavior |
| "No credentials or raw error payloads; 300 characters" | Only `outcomeReason.detail` is shown as given (first sentence in the strip and row, the rest when opened); code words and time-limit steps are the page's own | Content |

## Visual Language

Unchanged — follows the accepted baseline (`model-routing-baseline-refresh-314`), except that the tab row has three tabs (Configuration · Decisions · Runtimes) and the Overview tab, its period control and its content are removed: Settings shell, `max-w-5xl` column, header with the switch at the top right, Auto-approve and time-limit rows, the tab row with the Decisions filters at the right, Tailwind slate/gray, `blue-600/700` selection, runtime colours Codex `#2a78d6`, Claude `#eb6834`, Antigravity `#1baf7a`, Grok `#e87ba4`, AutoByteus `#eda100`. New elements use only these tokens:

- **Outcome icons** (Decisions rows, heroicons solid, with a screen-reader word): answered `check-circle` `text-green-600`; failed `exclamation-triangle` `text-amber-500` (the strip uses the same triangle); cancelled `minus-circle` `text-gray-400` (neutral, not a failure).
- **Closed row**: no clamp: one line on desktop in practice, wrapping on a phone so the full failure words show (round 8) of parts joined by a `text-gray-300` " · " (no "·" before "→"): who `font-medium text-gray-900`; why: the limit `text-gray-600`, or the Task key `text-gray-400`, or — when `taskKey` is null (a Task with no Project) — the Task title `text-gray-400`, truncated (`max-w-[11rem]` on a phone, `20rem` from 640 px, the whole title as its title); the answer `text-gray-800` with runtime squares (10 px, `rounded-[3px]`) before the models; "router failed: …" `text-amber-800`; "cancelled: …" `text-gray-500`. Time `text-gray-400` at the right. A row with nothing to open (no proposal, no detail, no router conversation) has no chevron and does not open.
- **Opened row**: `text-sm`, `space-y-1`, indented under the who: the Task title `text-gray-500` (delegations); each proposal `text-gray-800` ("Picked" for one agent, "{agent}:" for several) with the model `font-medium`, runtime `text-gray-400`, settings `text-gray-500`, the reason `text-gray-500` under it; on failure the detail `text-gray-600`; then a footer: "Router conversation ↗" `font-medium text-blue-700` and, for an answered request, after a gap, "answered in {duration}" `text-gray-500`.
- **Card router line** (inside the failed turn's red card, but neutral): `mt-2 text-sm`, a 16 px icon then the headline `text-gray-800`; a second line `text-xs text-gray-600`, indented under the headline. Icons: choosing `arrow-path` spinning (`motion-reduce` still) `text-gray-500`, answered `sparkles` `text-gray-500`, failed `exclamation-triangle` `text-amber-500` with the headline `font-medium text-amber-800` (the Decisions failure colours). The model with its runtime square (10 px) and `font-medium`.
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
| Decisions list | One line per router request; its proposals or failure detail when opened | answered, failed, cancelled × delegation / usage limit; closed / open / nothing to open; focused | `ModelRoutingDecisions.vue` |
| Configuration switching line | Router change in progress | switching to a model / applying settings | `ModelRoutingSetup.vue` |
| Runtimes legend | Explains the two words | shown only when a row uses them | `AgentRuntimesNowSection.vue` |
| Card router line | The router's progress on the failed turn's card | choosing / answered / failed / none | `components/conversation/TurnFailureRouterLine.vue`, `segments/TurnFailureSegment.vue` |
| Switch model form | Preselects the card's `proposal`; follows a later proposal until the person picks | — | `components/conversation/TurnFailureSwitchPicker.vue` |
| Run Settings, delegated run | "Model Router" + reason; no task-kind tag, no "View decision" | — | `components/run-settings/RunSubjectCard.vue`, `RunMemberRow.vue`, `useRunMemberFacts.ts` |

## Journey Inventory

| Journey ID | Starting state | Goal | Completion state |
| --- | --- | --- | --- |
| UXJ-001 | On, router fine, its last request failed | Notice and inspect the failure | Strip read; "See" opens the request in Decisions |
| UXJ-002 | On, requests recorded | Read what the router was asked and what it answered | Rows read; one opened; filters used; Router conversation followed |
| UXJ-004 | On, router set | Switch the router to another model | Switching line shown, then the new launch; strip cleared; open request listed as cancelled |
| UXJ-005 | Any | Read a runtime's usage | "not reported" / "unknown" understood from the legend |
| UXJ-006 | Off (never used, or after use), on with nothing recorded, router not set | Understand why nothing shows | The empty or off text read; Go to Configuration |
| UXJ-007 | A run's turn failed on a usage limit, routing on | Continue or switch without waiting for the router | The card's router line follows the router; Switch model offers its pick (or the usual model) |

## Journey Details

**UXJ-001 — Last request failed.** The strip under the header rows, one line: amber triangle, "Router failed: {few words}", "· {time}" in gray (short time; the full time is its title), then the link "See". The few words (`failureShort`): TURN_FAILED, NOT_ACTIVE or REQUEST_ERROR with a detail → the detail's first sentence, first letter lower-cased in English ("the model is overloaded"); one rule for TURN_FAILED, NOT_ACTIVE and REQUEST_ERROR with a detail (no second colon, never "Router failed: not available: …"); otherwise the short words for the code (TIME_LIMIT "timed out" — its detail is only the step, shown when the row is opened —, BUSY "busy", NO_ANSWER "no answer", TURN_FAILED "failed", START_FAILED "couldn't start", NOT_TAKEN "request not delivered" (the router's run did not accept the request message; not a refused answer), STOPPED "stopped", NOT_ACTIVE "not available", REQUEST_ERROR "request error"). The line truncates with "…" when it does not fit; its title holds the whole text and the full detail. "See" selects Decisions, clears both filters, scrolls to the request, opens it and moves keyboard focus to it; the row is marked `rounded-xl bg-blue-50/60 ring-1 ring-blue-200` while the page is open. Precedence: any live status reason (OFF, ROUTER_NOT_SET, MODEL_BLOCKED, SIGNED_OUT, MODEL_NOT_OFFERED, RUNTIME_UNAVAILABLE, REPORT_UNREADABLE) replaces this line. Which request counts (contract C): the newest request of any router launch, ignoring cancelled ones and `NOT_ACTIVE` failures; shown only when it failed and was made to the current router launch.

**UXJ-002 — Decisions.** Router requests only, newest first, 12 per page; "Show more" while the page's `nextBefore` is not null (no count, no totals: SR-011). Closed row, one line: outcome icon · who (the agent or team, with "(n)" = `agents.length` when above 1) · why ("{from} limit" for a usage limit; for a delegation the Task key, or when `taskKey` is null the Task title, truncated) · then

- answered: "→ ■ {model}" (several agents: "→ ■■ {model}, {model}", each distinct model once);
- failed: "router failed: {few words}" (no "→ model");
- cancelled: "cancelled: routing turned off" / "cancelled: router changed" / "cancelled: no longer needed".

The time at the right: "10:31" today, "Yesterday", "Dec 13" before; the full time is its title.

Opened row (click or Enter; only when there is something to show):

- answered: the Task title (gray, delegations, `subject.taskTitle`); then each proposal "Picked ■ {model} {runtime} · {thinking}" for one agent, or "{agent}: ■ {model} {runtime} · …" per agent, each with the router's one-sentence reason under it (no task kind, D-21).
- failed: the Task title (delegations); the detail line only when the record has one — the rest of a runtime's text after its first sentence ("Try again in a moment."), a TIME_LIMIT step ("Ran out while it was answering."), or a START_FAILED / NOT_TAKEN detail as given.
- cancelled: the Task title (delegations).
- one link: "Router conversation ↗" (the router run that carried the request, `routerRunId`; absent when the request never reached a run), and for an answered request, once, beside it: "answered in 46 s" (`endedAt − openedAt`).

Filters: kind (All kinds · Delegations · Usage limits) and outcome (All outcomes · Answered · Failed · Cancelled). Empty: with no filter set, "No requests yet." (State Behavior); with a filter set, "Nothing matches." with "Clear filters".

**UXJ-004 — Switch the router.** Configuration → the router's launch menu → another model (or a model setting). Immediately: the menu is disabled and "Switching to {model} {runtime}…" (or "Applying…" for a setting) shows under it. When the server answers, the line goes, the menu shows the new launch, the strip's last failure clears, and any request that was open appears in Decisions as "… · cancelled: router changed". The run of the router keeps its id (D-9). A refused change shows the existing save error.

**UXJ-007 — The failed turn's card (Contract F).** A turn fails on a usage limit while routing is on: the card appears with its title, reset and guidance as before, and one router line under the guidance that changes by itself:

| State | Data | Line | Switch model preselects |
| --- | --- | --- | --- |
| Choosing | `asking`, `proposal` = history pick | ⟳ "Router is choosing a model…" (no time left: the person never waits) | the usual model (history) |
| Answered | `ready`, `proposedBy: model_router` | ✦ "Router suggests ■ {model}" on the first line; the router's one-sentence `reason` on its own line under it | the router's pick |
| Failed | `ready`, `routerFailure {code, detail}`, `proposal` = usual | ⚠ "Router failed: {few words}" (`failureShort`, the Decisions words); under it the rest of the detail on one line (`failureExtra`, truncated, full text as title), when there is one. Two lines at most; the form shows the usual model with "Suggested" | the usual model |
| No router state | revision 0 (routing off, auto-approve on, server restarted) | no line: the card as before | the usual model, when usable |

Continue and Switch model work in every state. The card reads the state once when it appears (a reload, another run and back, or a second screen show the current state at once), then follows `SWITCH_PROPOSAL_UPDATED`; it keeps the highest `revision`, so a late revision-0 read never replaces an event's state. An open Switch model form follows a later proposal ("Suggested" moves and the selection with it) until the person picks a model themselves; after that only the "Suggested" tag moves. The line shows on the open card only (the latest failed turn, not continued); older cards and other errors have none. Team and Org members' cards are the same card; Applications' own pickers are unchanged.

**UXJ-005 — Runtimes words.** A limit row reads e.g. "Billing period · remaining not reported · resets 2027-01-01" or "… unknown: {reason}". When any row uses either word, the legend shows under the list: "Not reported: the provider doesn't say. Unknown: couldn't read it just now."

**UXJ-006 — Empty and off.** See State Behavior.

## Screen And Surface Specification

| Surface ID | Surface | Route / Entry | Purpose | Layout | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Status strip | every tab, under the header rows | Live problem or last failed request | One line; the last failure truncates | VIS-001, 013 |
| UIS-002 | Decisions | `…&tab=decisions` (an old `&tab=overview` link opens the default tab) | Every router request | Filters in the tab row; one-line rows; Show more | VIS-001..007, 010..012, 014, 015 |
| UIS-004 | Configuration — switching | `…&tab=setup` | Router change feedback | Line under the router launch | VIS-018 |
| UIS-005 | Runtimes — words and legend | `…&tab=runtimes` | Usage words | Legend under the list | VIS-019 |
| UIS-006 | The failed turn's card — router line | a run's conversation (`/workspace`, `/mobile`, Team/Org members) | The router's progress | One line under the guidance (+ one short line) | VIS-021..026 |

## Interaction And State Transitions

| ID | From | Action / trigger | Immediate feedback | Result | Data |
| --- | --- | --- | --- | --- | --- |
| TR-001 | Any tab, last failed | "See" | Tab changes | Decisions, filters cleared, the request open and in view | status `lastFailedRequest.requestId` |
| TR-002 | Decisions | Choose a kind / outcome | List reloads in place | Filtered, first page | `modelRoutingRequests(limit, before: null, kind, outcome)` → `{requests, nextBefore}` |
| TR-003 | Decisions | Click a row / Enter (rows with something to show) | Chevron rotates | Row open (stays open while the page is open) | — |
| TR-004 | Decisions | Show more (shown while `nextBefore` ≠ null) | Next 12 appended | Hidden at the end (`nextBefore` null) | `before` = the previous page's `nextBefore` (opaque) |
| TR-006 | Open row | Open router conversation ↗ | Navigates | The router run that carried the request (its conversation) | `routerRunId` |
| TR-008 | Configuration | Choose another router model / setting | Menu disabled; switching line | New launch shown; strip cleared; open request cancelled | `setModelRouterLaunch` |
| TR-009 | Server | A router request fails | — | Strip line appears (if no live problem); entry at the top of Decisions | status, records |
| TR-010 | Card appears | Read once | Current state shown at once | Line per state | `switchProposal(root, agentRunId, turnId)` |
| TR-011 | Card | `SWITCH_PROPOSAL_UPDATED` (asking → ready) | The line changes in place (`aria-live=polite`) | Answered or failed; an untouched open form moves to the new `proposal` | event, `revision` |

## State Behavior

| Surface / State | Trigger (seed) | Presentation And Copy | Actions | Visual ID |
| --- | --- | --- | --- | --- |
| Strip, last request failed | `populated` | "⚠ Router failed: the model is overloaded · 10:31 AM See" | See | VIS-001 |
| Strip, live problem wins | `blocked`, `not_set`, `signed_out` … | The short problem line ("Router blocked until Oct 27, 04:00 AM · gpt-prototype-codex-mini (5 hours)", "Choose the router's model first.") ; no last-failure line | Go to Configuration | VIS-013 |
| Decisions, populated | `populated` | One line per router request as above | filters, open, links | VIS-001..007 |
| Decisions, filtered, no match | a filter set and an empty first page | "Nothing matches." + "Clear filters" | Clear filters | (text only) |
| Decisions, off with history | `off` | "Routing is off. Earlier entries stay." above the list | all | VIS-012 |
| Decisions, nothing recorded, on | `on_empty` (no filter set, empty first page) | "No requests yet." / "Delegations and usage limits show up here." No filters | — | VIS-010 |
| Decisions, nothing recorded, off | `fresh` (no filter set, empty first page) | "No requests yet." / "Turn routing on in Configuration." + Go to Configuration | Go to Configuration | VIS-011 |
| Router not set | `not_set` | Strip: "Choose the router's model first. Go to Configuration"; the switch stays off (baseline); Decisions empty as above | Go to Configuration | VIS-014 |
| Configuration, switching | change the router model | "Switching to {model}…" | — | VIS-018 |
| Runtimes, words | `populated` (Grok, Antigravity) | "remaining not reported" / "unknown: …"; legend | Check again | VIS-019 |
| Long detail | 300-character detail | Strip: its first sentence, truncated to the line, the whole text in the title; closed row: the same few words, wrapping; opened row: the rest of the detail, wrapped; card: the rest on one truncated line, the whole as title | — | — |
| Card, choosing | `turnFailureRouter=asking` (or live, first seconds) | "Router is choosing a model…" | Continue, Switch model | VIS-021 |
| Card, answered | `answered` (or live, after ~7 s) | "Router suggests ■ mock/gpt-prototype" / "AutoByteus is usable and reports no limit." | Continue, Switch model (router's pick) | VIS-022, 025 |
| Card, failed | `failed` (or live on "Rename the export helpers", ~9 s) | "Router failed: the model is overloaded" / "Try again in a moment." | Continue, Switch model (usual) | VIS-023, 026 |
| Card, no router state | `none` (or live on "Reconcile the invoice export") | The card as before | Continue, Switch model | VIS-024 |

## Content, Labels, Validation, And Feedback

- **Voice:** short, key fact first; people scan, they do not read sentences. "Router" for the Model Router everywhere on this page. No codes are shown, only words. Only `outcomeReason.detail` (a runtime's or provider's text, ≤300 characters, server-cut) is shown as given: its first sentence in the strip and the closed row, the rest in the opened row; never a payload, stack or credential. Runtime-given text is not translated (zh-CN shows it as given).
- **Times:** a short time where people scan (strip, rows: "10:31", "Yesterday", "Dec 13"; zh "10:31", "昨天", "12月13日"), the full time ("Today, 10:31 AM") as the title.
- **Brackets in zh-CN:** durations and sources use full-width brackets with no space before them ("超时（10 分钟）").
- **All new and changed texts** against the baseline (`localization/messages/{en,zh-CN}/modelRoutingSettings.ts`; keys relative to `settings.modelRouting.`). Removed: `decisions.inactiveNote` (wrong under D-13 and a repeat of the live problem), `decisions.shownEntries` (no totals, SR-011), `short.notAvailableBecause` and `short.errorBecause` (one rule for the few words), `timeLimit.hint` (the time-limit row is the label alone), `tabs.overview` and every `overview.*` key.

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
| `decisions.emptyOn` | No requests yet. | 暂无请求。 |
| `decisions.emptyOnHint` | Delegations and usage limits show up here. | 委派和用量上限会显示在这里。 |
| `decisions.emptyOff` | No requests yet. | 暂无请求。 |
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
| `duration.seconds` | {{s}} s | {{s}} 秒 |
| `duration.minutes` | {{m}} min | {{m}} 分钟 |
| `duration.minutesSeconds` | {{m}} min {{s}} s | {{m}} 分 {{s}} 秒 |
| `decisions.openRouterConversation` | Router conversation | 路由器对话 |
| `detail.thinking` | Thinking: {{level}} | 思考：{{level}} |
| `detail.level.low` | Low | 低 |
| `detail.level.medium` | Medium | 中 |
| `detail.level.high` | High | 高 |
| `detail.level.xhigh` | Extra high | 极高 |
| `detail.level.max` | Max | 最高 |
| `setup.router.switching` | Switching to {{model}}… | 正在切换到 {{model}}… |
| `setup.router.applying` | Applying… | 正在应用… |
| `runtimesNow.legend` | Not reported: the provider doesn't say. Unknown: couldn't read it just now. | 未报告：提供方不提供此信息。未知：暂时无法读取。 |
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
| `cancelInline.TURNED_OFF` | cancelled: routing turned off | 已取消：路由已关闭 |
| `cancelInline.ROUTER_CHANGED` | cancelled: router changed | 已取消：路由器已更换 |
| `cancelInline.NO_LONGER_NEEDED` | cancelled: no longer needed | 已取消：不再需要 |
| `time.yesterdayShort` | Yesterday | 昨天 |
| `row.limit` | {{model}} limit | {{model}} 达到上限 |
| `row.routerFailedInline` | router failed: {{reason}} | 路由器失败：{{reason}} |
| `row.picked` | Picked | 选择了 |
| `row.answeredIn` | answered in {{duration}} | 用时 {{duration}} |

The failed turn's card (`localization/messages/{en,zh-CN}/turnFailure.ts`):

| Key | en | zh-CN |
| --- | --- | --- |
| `turnFailure.router.asking` | Router is choosing a model… | 路由器正在选择模型… |
| `turnFailure.router.suggests` | Router suggests | 路由器建议 |
| `turnFailure.router.failed` | Router failed: {{reason}} | 路由器失败：{{reason}} |

`turnFailure.router.suggests` is followed by the runtime square and the model name (`font-medium`).

The product picker's own router note (`turnFailure.picker.routerReason`, `routerProposed`, `routerNoAnswer`, `asking`) is replaced by the card line; "Suggested" stays on the preselected model. Removed (round 8): `runSettings.delegated.viewDecision`.

## Responsive And Platform Behavior

| Context | Range | Layout changes |
| --- | --- | --- |
| Desktop | ≥ 640 px | Filters at the right of the tab row; closed rows one line |
| Phone | < 640 px (checked at 390 px) | The Settings menu stacks above the page (baseline); the strip stays one line and truncates, "See" always visible; filters as a two-column grid under the tabs; closed rows wrap (full failure words); opened lines wrap. The card's router line wraps; its detail line truncates |
| zh-CN | locale | Same layout; all page texts translated; agent names, Task titles, model ids and runtime-given details stay as given |

## Accessibility And Keyboard Behavior

- Rows with something to show are buttons with `aria-expanded`; Enter/Space open them; the outcome icon has a `sr-only` word (Answered / Failed / Cancelled).
- The selects have labels ("Filter by kind", "Filter by outcome").
- The strip and the switching line are `role="status"`; the card's router line is `role="status" aria-live="polite"`, so the change from choosing to answered or failed is announced once.
- "See" moves focus to the opened row; the strip's title holds the whole failure text.
- No information by colour alone: every outcome, failure and runtime has words.

## Motion And Transitions

The chevron rotates 90° (150 ms); the switching spinner and the card's choosing spinner turn (`animate-spin`, still under reduced motion). Nothing else moves; reduced motion follows the product.

## Data, Contract, And Mock Boundaries

| Data | UI dependency | UI reference behaviour | Production |
| --- | --- | --- | --- |
| `modelRoutingStatus.lastFailedRequest` {requestId, code, detail, at} \| null | Strip | `prototype/model-routing/modelRoutingWorld.mjs` `statusOf`, `routerActivity.mjs` `lastFailedOf` | SR-007 § C (current: SR-011): set only while no live-read reason applies; `active: true`; `reasonCode` keeps its meaning |
| `RouterRequestRecord` only, `choices` = the proposals and reasons (no joins; no switch or card records; no `refusedAnswers`; no `taskKind`) | Decisions | `prototype/model-routing/routerActivity.mjs` (invented; usage limits rq_u01..u10, extra starts rq_s01..s05 (rq_s05 answered and rq_s02..s04 with a null `taskKey`), starts derived from the baseline decisions) | SR-007 § B (current: SR-011): `outcomeReason {code, detail}` (detail null when the code says everything; TIME_LIMIT detail is the step: starting, waiting, answering, before asking) (failed: NOT_ACTIVE, START_FAILED, BUSY, TIME_LIMIT, NO_ANSWER, TURN_FAILED, NOT_TAKEN, STOPPED, REQUEST_ERROR; cancelled: TURNED_OFF, ROUTER_CHANGED, NO_LONGER_NEEDED), `routerRunId`, usage-limit `subject.from` |
| Decisions page | Decisions | query `ModelRoutingRequests(limit, before, kind, outcome)` → `{requests, nextBefore}` (the reference's cursor is the last row's id, base64; opaque to the page) | SR-011: `before` is the previous page's opaque `nextBefore`, null at the end; no totals; filters before paging |
| Router change | Configuration | 2.6 s delay in `utils/apolloClient.ts`; the open request cancelled | `setModelRouterLaunch`; D-9 |
| Switch-proposal state per failed turn | Card router line, Switch model form | `prototype/turn-failure/switchProposalSimulation.ts` (asking for 7 s then answered on the main run, failed after 9 s on "Rename the export helpers", none on the Codex-only run; seed `autobyteus.prototype.turnFailureRouter` = asking / answered / failed / none freezes every usage-limit card), stand-in `services/runContinuation/switchProposalReading.ts` | Contract F (SR-009): memory state, at most two events per failed turn, read for late screens, highest `revision` kept; no polling |
| Usage words | Runtimes | `prototype/source-observation/node-settings-fixtures.mjs` (Grok "remaining not reported") | D-11 |

## Final Visual Reference Inventory

Captured after approval at the integrated revision (the approved `bbbe7dc9` merged with `personal` `e96a787f`), in `visual-references/` (normative):

| Visual ID | State | Viewport | File |
| --- | --- | --- | --- |
| VIS-001 | Decisions, populated, strip with last failed request | 1440×900 | `visual-references/VIS-001-decisions-strip-1440-en.png` |
| VIS-002 | Decisions, usage limit failed, open (rq_u01, via See) | 1440×900 | `visual-references/VIS-002-usage-limit-failed-open-1440-en.png` |
| VIS-003 | Decisions, usage limit answered, open (filters Usage limits · Answered) | 1440×900 | `visual-references/VIS-003-usage-limit-answered-open-1440-en.png` |
| VIS-004 | Decisions, team delegation answered, open (autobyteus-32, "answered in 46 s") | 1440×900 | `visual-references/VIS-004-team-delegation-answered-open-1440-en.png` |
| VIS-005 | Decisions, delegation failed, open (autobyteus-31) | 1440×900 | `visual-references/VIS-005-delegation-failed-open-1440-en.png` |
| VIS-006 | Decisions, filtered: Usage limits · Failed | 1440×900 | `visual-references/VIS-006-filtered-usage-limits-failed-1440-en.png` |
| VIS-007 | Decisions, zh-CN, open row | 1440×900 | `visual-references/VIS-007-decisions-open-1440-zh.png` |
| VIS-010 | Decisions, on, nothing recorded ("No requests yet.") | 1440×900 | `visual-references/VIS-010-on-nothing-recorded-1440-en.png` |
| VIS-011 | Decisions, off, never used | 1440×900 | `visual-references/VIS-011-off-never-used-1440-en.png` |
| VIS-012 | Decisions, off, history kept | 1440×900 | `visual-references/VIS-012-off-history-kept-1440-en.png` |
| VIS-013 | Blocked router: live problem wins over last failure; no note above the list | 1440×900 | `visual-references/VIS-013-blocked-live-problem-1440-en.png` |
| VIS-014 | Router not set | 1440×900 | `visual-references/VIS-014-router-not-set-1440-en.png` |
| VIS-015 | Decisions, phone, open row | 390×844 | `visual-references/VIS-015-phone-open-row-390-en.png` |
| VIS-016 | Decisions, phone, zh-CN, open failed row (via See) | 390×844 | `visual-references/VIS-016-phone-open-row-390-zh.png` |
| VIS-018 | Configuration, switching the router | 1440×900 | `visual-references/VIS-018-configuration-switching-1440-en.png` |
| VIS-019 | Runtimes, words and legend | 1440×900 | `visual-references/VIS-019-runtimes-words-legend-1440-en.png` |
| VIS-020 | Decisions after a router change (cancelled entry, strip cleared) | 1440×900 | `visual-references/VIS-020-after-router-change-1440-en.png` |
| VIS-021 | Card, router choosing | 1440×900 | `visual-references/VIS-021-card-router-choosing-1440-en.png` |
| VIS-022 | Card, router answered, Switch model open (router's pick) | 1440×900 | `visual-references/VIS-022-card-router-answered-form-1440-en.png` |
| VIS-023 | Card, router failed (words and detail) | 1440×900 | `visual-references/VIS-023-card-router-failed-1440-en.png` |
| VIS-024 | Card, no router state | 1440×900 | `visual-references/VIS-024-card-no-router-state-1440-en.png` |
| VIS-025 | Card, phone, zh-CN, answered | 390×844 | `visual-references/VIS-025-card-phone-answered-390-zh.png` |
| VIS-026 | Card, phone, zh-CN, failed, Switch model open | 390×844 | `visual-references/VIS-026-card-phone-failed-form-390-zh.png` |
| VIS-027 | Card, Team member (release_manager in Release Team), phone, answered | 390×844 | `visual-references/VIS-027-card-team-member-phone-390-en.png` |

## Linked UI Reference Evidence

- Runnable UI reference: the ticket worktree (after integration, the design repository root): `corepack pnpm install --ignore-workspace --frozen-lockfile`, `corepack pnpm dev --port 4314`, entry `http://127.0.0.1:4314/settings?section=model-routing`.
- Seeds and journeys: `ui-reference-runbook.md`, section `model-routing-telemetry-314`.
- Ticket record: `product-ticket.md` (this folder).

## Implementation Fidelity Boundary

- **Must preserve:** only the router's work in Decisions (one row per request; nothing after the answer); the wording rule (short, key fact first; detail only in an opened row); the icon by the request's outcome; no "→ model" on a failed row; the strip rule (live problem first; the last failure per contract C, one line "Router failed: {few words} · time See"); Decisions as one chronological list of one-line rows (outcome icon, who, why, answer / failure / cancel, short time) and the opened row (proposals with reason, or the failure detail, and Router conversation); the two filters; three tabs and no Overview; the switching line; the two usage words and the legend; every text above.
- **Do not prescribe production architecture:** the mock records, the query shape, the delay, native selects (the product's own select may replace them).
- **Fixture content allowed to vary:** agents, Tasks, models, runtimes, messages, times, counts.

## Out Of Scope

The Overview tab and every statistic (D-18); a refused-answers count; a Decisions period filter; editing or retrying a request from the page; showing payloads or credentials; a Settings page in `/mobile`.

## Open Decisions And Risks

Resolved with the Solution Designer (SR-006 and SR-007, 2026-12-16): `lastFailedRequest {requestId, code, detail, at}` with `active: true`; which request counts (contract C); `routerRunId` instead of a turn id (the link opens the conversation, not a turn); `outcomeReason {code, detail}` with cancel codes; the strip says the code in words plus the detail (D-3', replaced in round 5 by the short line); usage-limit `subject.from` (Asked names the model, a cancelled request too); switching A → B → A shows A's last failure again until its next request (accepted: it is still the last request that router got).

Remaining notes:

1. Usage-limit reset times are not in the contract; the row names only the model at its limit.
2. Not-routed delegations are no longer listed (round 6). Run Settings have no "View decision" (D-22).
3. "Open run" is removed (round 6); the router conversation is the one link.
4. Card state (open / closed) is no longer needed: nothing after the answer is shown (round 6 withdraws the round 5 question).
5. Task kind is removed (D-21).
6. Part 5: the web had no "exhausted until" mark at `d3474a7b99`; the change is the wording and the legend.
7. `/mobile` has no Settings page; the phone design is `/settings` at phone width.
8. Answered by the Solution Designer (SR-010): the start subject carries `taskKey` (null for a Task with no Project) instead of `taskId`; the count "(n)" is `agents.length` when above 1 (every outcome); no team flag. With a null `taskKey` the closed row shows the Task title, truncated (SR-011 review).
9. The card line (SR-009) uses only Contract F; the model name is the catalog's label (an id where the catalog has no name). The router's `reason` is shown as given, not translated.
10. SR-011: Decisions pages by an opaque cursor and shows no totals; "Router not active …" above the list is removed (the strip and Configuration show the live problem).

## Final Consistency Check

- Spec, reference and screenshots agree at the integrated revision: three tabs; the strip (one rule for the few words, live problem first); Decisions request-only rows with the outcome icon, who with "(n)" from `agents.length`, why (limit, Task key, or truncated Task title), answer / failure / cancel and the short time; opened rows with the Task title, proposals with reasons, "Router conversation ↗" and "answered in …" once; cursor paging with "Show more" and no totals; empty states "No requests yet." / "Nothing matches."; no inactive note; switching line; usage words and legend; the card's four router states, neutral except "Router failed", and the form preselecting `proposal`.
- Texts: en and zh-CN key parity checked (`modelRoutingSettings.ts`, `turnFailure.ts`); removed keys absent from both locales and from the reference.
- Data: only SR-011 contract fields (request records without joins, status `lastFailedRequest`, Contract F); no credentials or payloads; runtime-given text shown as given.
- The merge with `personal` `e96a787f` (voice-input-providers-853, team-member-stop-729) was clean; run Settings still have no "View decision" or task kind.
