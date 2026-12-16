# Product Ticket — model-routing-telemetry-314

## Identity And Scope

- Ticket / request ID: `model-routing-telemetry-314` (package `model-router-outcome-feedback`, Project Task autobyteus-314, Model Router leftovers).
- Title: Model Routing page: last failed request, every router request in Decisions, Router statistics, switching the router, usage words.
- Mode: `Product Experience Design` (evolves Settings → Model Routing).
- Status: `Awaiting User Review` (round 6)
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

