# Product Ticket — model-routing-telemetry-314

## Identity And Scope

- Ticket / request ID: `model-routing-telemetry-314` (package `model-router-outcome-feedback`, Project Task autobyteus-314, Model Router leftovers).
- Title: Model Routing page: last failed request, every router request in Decisions, Router statistics, switching the router, usage words.
- Mode: `Product Experience Design` (evolves Settings → Model Routing).
- Status: `Completed` (approved 2026-12-16 at `bbbe7dc9` by the Solution Designer on the founder's delegation)
- Requester: Solution Designer of autobyteus-314 (run `solution_designer_ab383b2a28394f6ba52dde1f7083f5bd`), 2026-12-16. The founder's words: "please delegate to product team to work on the ui as well. you will propose desired ui".
- Inputs: `/Users/normy/autobyteus_org/autobyteus-worktrees/model-router-outcome-feedback/tickets/in-progress/model-router-outcome-feedback/` `ui-brief.md`, `design-spec.md` (SR-003 § Data Contract), `requirements-doc.md` (D-1' … D-12), `evidence/ui/founder-model-routing-page-before-beta4.png`.
- In scope: (1) status strip with the last failed request; (2) Decisions: one list of every router request; (3) Overview: Router statistics; (4) Configuration: switching the router; (5) Runtimes: "not reported" / "unknown", no "exhausted until". Empty states: no requests, Model Routing off, router not set. Desktop and phone width, en and zh-CN.
- Non-goals: production code; backend fields outside the contract.
- Finding (2026-12-16): the paired phone shell (`/mobile`) has no Settings/Model Routing page; the phone view is `/settings?section=model-routing` at phone width.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/model-routing-telemetry-314`, `design/model-routing-telemetry-314`
- Accepted design base: `a0e25b9d` (`personal` after `model-routing-baseline-refresh-314` integrated)
- Source: `autobyteus-web` at `d3474a7b99` (via `model-routing-baseline-refresh-314`)
- Runtime isolation: dev server port 4314 (this ticket), scratch `/tmp/mr314`.
- Integration: `Pending`. Cleanup: `Pending`.

## Rounds

### Round 1 (2026-12-16) — proposal for the founder's review

- Built on the accepted baseline (`model-routing-baseline-refresh-314`, `a0e25b9d`). Spec draft: `ui-ux-spec.md` (this folder).
- Parts: (1) strip "The Model Router's last request failed: … · time · See request" (live problems win; cleared by a router change); (2) Decisions as one list of requests and not-routed delegations, kind + outcome filters, open rows (Asked / Proposed / Failed or Cancelled / Instead / Started / Then / Router, Open run, Open router conversation); (3) Overview "Model Router" (requests, answered %, failed, median, why it failed, proposals at usage limits with switches, by router model); (4) Configuration "Switching the router to …" line; (5) Runtimes "not reported" / "unknown" with a legend.
- Designer checks in the browser (Chrome for Testing, 1440×900 and 390×844, en and zh-CN): Decisions rows and open rows of each outcome; filters; See request from another tab (opens and focuses the request); Overview desktop and phone (phone "By router model" changed from a table to two-line rows after the zh headers wrapped one character per line); router switch journey; Runtimes legend; empty states `fresh`, `on_empty`, `not_set` (the `fresh` seed first showed invented requests: fixed so empty seeds have none), `off` with history, `blocked` (live problem wins).
- Phone link (the founder asked, 2026-12-16): Tailscale Serve entry `https://normys-macbook-pro.tail0347f8.ts.net:8453/` → `http://127.0.0.1:4314` (added by this ticket; the 11 other entries 443, 8443–8452 unchanged). The dev server runs on 127.0.0.1 with `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=normys-macbook-pro.tail0347f8.ts.net`. Turn off at ticket end: `tailscale serve --https=8453 off`.
- Data the contract lacks and design rules: listed in `ui-ux-spec.md` § Open Decisions And Risks.

### Round 2 (2026-12-16) — Overview removed

- Scope change from the Solution Designer, the founder's words on the round 1 Overview: "I think let's remove this functionality." (D-18). The brief's § 3 is withdrawn; the record no longer has `refusedAnswers`.
- Done: the Overview tab removed (period switch, delegated-agents counts, per-source bar, Model Router section; `ModelRoutingOverview.vue` and `ModelRoutingSegmented.vue` deleted, their texts removed); the page has Configuration, Decisions, Runtimes; an old `&tab=overview` link opens the default tab; the open row's Router line shows the router's model and the time it took only; the mock records have no `refusedAnswers`.
- Checked in the browser: desktop en (three tabs, strip, filters, a team delegation open), `&tab=overview` link, phone zh-CN open row.
- Noted for the Solution Designer: `ui-brief.md` § 2 still lists "1 answer refused before this one" (line 61).

### Round 3 (2026-12-16) — contract SR-006

- The Solution Designer answered the five contract points (SR-006 § B, C): status `lastFailedRequest {requestId, code, message, at}` with `active: true`; the newest non-cancelled, non-NOT_ACTIVE request of any launch counts, shown when failed and made to the current launch; `routerRunId` instead of a turn id; `outcomeReason {code, message}` for failed and cancelled (TURNED_OFF, ROUTER_CHANGED, NO_LONGER_NEEDED); new failure codes NO_ANSWER, REQUEST_ERROR.
- Done: the reference reads those fields; the strip says the failure in the page's words (the node's message is its English reason text and repeats the code), the opened row shows the words and the message under them; cancelled rows use the three codes; "Open router conversation" opens the request's router run; "Asked" says "A usage limit" when no joined record names the model; unused short failure texts removed.
- Checked in the browser: strip (en desktop, zh phone after See request), a failed usage limit opened, two cancelled requests opened (filter Cancelled), the router switch journey (strip cleared, cancelled request first).

### Round 4 (2026-12-16) — contract SR-007

- The Solution Designer: `outcomeReason {code, detail}` (detail only what the occurrence knows; null when the code says everything; TIME_LIMIT detail is the step); `lastFailedRequest {requestId, code, detail, at}`; D-3' is "…failed: <failure words>." followed by the detail, kept visible in the strip (the founder's case was a provider's own text); A → B → A accepted as recorded; usage-limit `subject.from` added.
- Done: the strip shows the words plus the detail (spaces fixed; no space after "。" in Chinese); the opened row shows the detail under the words; TIME_LIMIT steps in words (en, zh-CN); "Asked" always names the model at the limit; "A usage limit" fallback removed.
- Checked in the browser: strip en desktop and zh-CN phone; failed rows (TURN_FAILED, TIME_LIMIT "answering", START_FAILED) and cancelled rows opened.

### Round 5 (2026-12-16) — short, scannable wording

- The Solution Designer, for the founder: "Can you please simplify the text a little bit? Are you imagining people were reading the complete text? Of course not." He could not follow an opened row (Asked / Failed / Instead / Then / Router). Rewrite every text short, key fact first; detail only when a row is opened; same in zh-CN; replaces the D-3' sentence; contract unchanged. Direction: `ui-brief.md`, "Wording: short and scannable".
- Done: header, Auto-approve and time-limit texts shortened (the time-limit hint removed); strip one line "⚠ Router failed: {few words} · {time} See" (truncates; whole text in the title); live problem lines short ("Router blocked until …"); Decisions rows one line, key fact first, short time at the right, no kind badge, Task key hidden on phone; opened rows a few unlabelled lines and a footer "Router ■ model · Open run · Router conversation"; failure few words per code, a runtime's first sentence for TURN_FAILED, the rest of the detail only when opened; notes, empty states, legend, switching line shortened; zh-CN equivalents with full-width brackets.
- Checked in the browser: en desktop list, failed rows (TURN_FAILED, NOT_TAKEN, TIME_LIMIT, START_FAILED) and cancelled rows opened; zh-CN phone list and failed rows; zh-CN Configuration; the switch journey; blocked (live problem wins, inactive note); router not set.
- Solution Designer review of round 5 (2026-12-16), fixed: the closed row shows the target in every row that has one ("{from} limit → ■ {target}", delegations "→ ■ {models}"), the router failure after it; the opened row's gray line holds only the rest of the detail; the icon follows the final result (✓ on a model, ⚠ not / switch failed, ⊖ cancelled with nothing started; no bare dot; not-routed rows say "not routed · {source}"); "Not switched" → "no choice made" (card open / turn closed is not in the contract: asked); NOT_TAKEN → "request not delivered", fixture rq_s01 changed to NO_ANSWER; space before "(writer's most used)" fixed; "→" used the same way everywhere; task kind kept last, removable. zh-CN keeps a runtime's own text in English (accepted).

### Round 6 (2026-12-16) — only the router's work

- The founder, via the Solution Designer: "Why do I care about switch line? … I just want to see okay, what has been requested? What is answered? What model is being proposed? That's it." Brief § 2 updated.
- Done: Decisions lists router requests only (not-routed rows removed from the mock query and the outcome filter); closed row "who · why · → ■ models | router failed: … | cancelled: …" with the time; icon by the request's outcome; opened row the proposals with settings and reason, or the failure detail when there is one, and "Router conversation"; "Open run", switch/card/"used …" words and their texts removed; rows with nothing to show do not open. Round 5 items 3 and 4 settled by this (no contract field for card state).
- Checked in the browser: en desktop all / answered (team rows opened) / failed (NO_ANSWER and TIME_LIMIT opened); zh-CN phone.


### Round 8 (2026-12-16) — SR-008: no task kind, no "View decision", answer time, phone wrapping

- The Solution Designer (SR-008): task kind removed everywhere (D-21); "View decision" removed from run Settings (D-22); the answer time once per request; on a phone the full failure words must show; the page reads only `RouterRequestRecord` (`choices` hold the proposals and reasons) plus status `lastFailedRequest`; the Task title stays gray at the top of an opened delegation row. Contract: usage-limit `subject` `{kind: "usage_limit", from}`; start `subject` `{kind: "start", taskId|null, taskTitle, target}`.
- Done: task kind out of the rows, types, mock and texts; run Settings keep "Model Router" and the reason without tag or link (`RunSubjectCard.vue`, `RunMemberRow.vue`, `useRunMemberFacts.ts`; `runSettings.delegated.viewDecision` removed); the opened row's footer "Router conversation ↗ · answered in 46 s"; closed rows wrap (no clamp); the mock maps request records only (no joins); spec line on the data read corrected.
- Asked: the closed row's Task key needs `subject.taskKey`; the team "(n)" needs `targetIsTeam` (or the count of `choices`).
- Checked in the browser: en desktop answered team row opened (per-agent proposals, "answered in 46 s"); zh-CN phone failed row wraps with the full words.

### SR-009 (2026-12-16) — the failed turn's card shows the router's progress

- The Solution Designer (brief § 6, Contract F, D-23): on a usage-limit card, live through events, "Router is choosing a model…" → "Router suggests ■ model" + reason, or "Router failed: <short words>" + detail + the usual model preselected; no line without router state; Continue and Switch model never wait; Switch model preselects `proposal`; reload or second screen shows the current state at once; Team/Org members the same.
- Done: `TurnFailureRouterLine.vue` under the card's guidance; the card reads once and follows `SWITCH_PROPOSAL_UPDATED`, keeping the highest revision; the Switch model form preselects `proposal` and follows a later proposal until the person picks; the simulation `prototype/turn-failure/switchProposalSimulation.ts` (seed `autobyteus.prototype.turnFailureRouter`); en and zh-CN texts.
- Checked in the browser: desktop en live (choosing → answered after 7 s; choosing → failed after 9 s; no line on the Codex-only run); the open form moving from claude-sonnet-4.5 to the router's pick; zh-CN desktop failed; phone zh-CN choosing, answered, failed with the form open. Not captured: the Team member's card on the phone (same component and scenario; the automated click on the member row did not land).

### Solution Designer review of round 8 and the card (2026-12-16) — SR-010

- Round 8 accepted as it is. Data answers (SR-010): the start subject's `taskId` is replaced by `taskKey` (null for a Task with no Project); the "(n)" is `agents.length` when above 1, for every outcome; no team flag.
- Card changes asked and done: the router line uses the neutral text colour (only "Router failed" takes the warning colour and ⚠); answered has one layout (the model on the first line, the reason under it); failed is two lines ("Router failed: {short words}", the detail cut to one line); the "usual model preselected" line and its text are removed. Accepted as they were: no time left while choosing; the form following the router's answer.
- Mock: start subjects `{kind: "start", taskKey, taskTitle, target}`; the count from `agents.length`; `isTeam` / `targetIsTeam` removed.
- Checked in the browser: en desktop choosing, answered live with the form, failed live, the form following the answer, no router state; zh-CN desktop failed; zh-CN phone choosing, answered, failed with the form; the Team member's card on the phone (release_manager in Release Team, answered live); Decisions answered list with the team counts.

### Solution Designer review of c615ecc0 (2026-12-16) — SR-011, approval round

- The founder handed UI approval to the Solution Designer. Seven fixes: cursor paging without totals (`modelRoutingRequests(limit, before, kind, outcome)` → `{requests, nextBefore}`; "Show more" while `nextBefore` ≠ null; "No requests yet" with no filter, "Nothing matches" with one); the answer time is `endedAt − openedAt`; one rule for the few words (TURN_FAILED, NOT_ACTIVE, REQUEST_ERROR with a detail → its first sentence; no "not available: " / "error: "); `decisions.inactiveNote` removed (D-13); a null `taskKey` shows the Task title, truncated; the goal line; housekeeping (SR-011 references, TR-006, notes order).
- Done in the reference: the cursor query and page (no "{shown} of {total}"); a stale page dropped when the filters change during a load (two quick filter changes had mixed two pages); `failureShort` one rule; the inactive note and four keys removed; empty texts "No requests yet."; rq_s05, an answered delegation of a Task with no Project.
- Checked in the browser: four pages to the end, then no "Show more"; usage limits + cancelled shows only cancelled rows; `on_empty` "No requests yet."; `blocked` with no note; `off` keeps its note; the null-key row on desktop (opened) and on a zh-CN phone.

### Approval and integration (2026-12-16)

- Approval (the Solution Designer, on the founder's delegation): "Approved: model-routing-telemetry-314 at commit `bbbe7dc9`. I approved it on the founder's delegation, 2026-12-16, and checked the seven SR-011 fixes in the spec and the screenshots." Asked: integrate with a merge, not a squash, so `bbbe7dc9` stays the reference the engineering design cites; then close the ticket and remove the worktree and branch.
- `origin/personal` had advanced to `e96a787f` (voice-input-providers-853, team-member-stop-729): merged into the ticket branch (merge commit `f3be14fa`, clean); run Settings rechecked (no "View decision", no task kind).
- Final visual references VIS-001..007, 010..016, 018..027 captured at the merged revision; spec status `Approved`, Final Consistency Check recorded; ticket moved to `tickets/done/`.
- Integration: the ticket branch fast-forwarded onto `personal` (`bbbe7dc9` kept in history); the canonical checkout fast-forwarded; runtime (dev server on 4314, tailnet share 8453) stopped and removed; worktree and branch removed.
