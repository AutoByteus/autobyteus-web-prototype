# Product Ticket: phone-fold-composer-836 (autobyteus-836)

## Identity And Scope

- Ticket / request ID: `phone-fold-composer-836` (package `phone-fold-composer-836`, Task autobyteus-836, Project `project_a1377344-25db-482a-97cc-ecfdb0fb495a`)
- Title: Fold the phone's message box into a bottom-right icon
- Status: `Completed` (second part, 2027-01-01; the first part was completed on 2026-12-14)
- Mode: `product-experience-design`, New Request
- Requested by: Solution Designer, phone UI Software Engineering Team (run `solution_designer_529aaf7328ab4ca5a0ba571f7910cbb3`), 2026-12-14
- Requirements context: `/Users/normy/autobyteus_org/autobyteus-worktrees/phone-fold-composer-836/tickets/in-progress/phone-fold-composer-836/` (`product-design-request.md`, `requirements-doc.md` SR-001, `investigation-notes.md`); founder's screenshot `ctx_fa7ca847c451__12.jpg`
- In scope now (2027-01-01): the fold on the phone's run screen only (`product-design-request-2.md`, `requirements-doc.md` SR-009).
- In scope in December: UC-001…UC-009 (UC-007 now reads: the form stays exactly as today), DEC-003. The phone run screen's message box folding into a button, the fold and unfold taps, stop while folded, defaults; the Switch model rows (UC-006). Round 2: the founder's two phone bugs (first tap not folding; blank screen above the box after unfolding).
- Non-goals: the desktop composer; any change to the message box's own form (rows, wording, +; UC-007 dropped by the founder in round 2); sending, attachments and stop behavior themselves.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-fold-composer-836` / `design/phone-fold-composer-836`
- Accepted design base: `e4fecac7` (`personal` after the integrated baseline refresh `phone-run-screen-baseline-refresh-836`, merged into this branch 2026-12-14)
- Selected source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@b8485fcf1b` (the Software Engineering ticket's base)
- Baseline: the phone run screen and Switch model form were at older pins (phone `f7b4d68711`, form `631ac539d6`); the git check found UI changes in the scoped files, so a scoped refresh was requested (`phone-run-screen-baseline-refresh-836`).
- Runtime isolation: dev server port 3836 (127.0.0.1), scratch `/tmp/pfc836`.

## Status History

- 2026-12-14: opened; `Baseline Needed` (scoped refresh sent to `/ui_baseline_bootstrapper`, run `ui_baseline_bootstrapper_20b55394d7304fd5a3d85138c6f93212`).
- 2026-12-14: baseline refresh accepted and integrated (`personal` @ `e4fecac7`), merged here; `In Progress`.
- 2026-12-14: round 1 sent for review (`design-review-notes.md`, `review-round-1/`); review URL `https://normys-macbook-pro.tail0347f8.ts.net:8449/mobile` (Tailscale Serve entry 8449 is this ticket's; entries 443, 8443–8448, 8451, 8452 untouched). `Awaiting User Review`.
- 2026-12-14: round 1 feedback (via the Solution Designer): fold behavior confirmed; fixes asked: iOS synchronous focus, a sweep. Then the founder: keep his input form as it is ("you shouldn't change my agent input form"), so UC-007 is dropped and its files restored to `personal`; two bugs from his Android phone (first tap not folding; blank above the box after unfolding). `In Progress`.
- 2026-12-14: round 2: form restored; keyboard judged by `visualViewport`; `interactive-widget=resizes-content` on `/mobile`; synchronous focus. Checked with `round-2-sweep/sweep.mjs` (every run, 4 configs) and `round-2-sweep/emulator-walk.mjs` (Android 15 emulator, Chrome 124, real keyboard). Android emulator AVD started read-only for this ticket. `Awaiting User Review` (round 2).
- 2026-12-14: round 2 approved by the Solution Designer on the founder's delegation ("if you have validated by yourself then I would say it's automatic approve"); the Solution Designer's validation of `103cd6a7`: form files no diff, emulator walk on campaign_lead, sweep rerun 12 run screens 0 failed checks. Final references `visual-references/VIS-001`…`VIS-011` captured; `ui-ux-spec.md` written. `Completed`.
- 2027-01-01: reopened by the Solution Designer (`product-design-request-2.md`): only the fold. Dropped: the Switch model rows (UC-006) and the keyboard setting on every `/mobile` screen. To design: the icon (keyboard or pencil, his choice) and the fold in the product as it is at `ab1bd81e79` (dictation, a draft while the agent works, request cards, Agent Builder). Base `63fa11ca`; a scoped refresh runs in `phone-run-screen-baseline-refresh-836-2`. `Baseline Needed`.
- 2027-01-01: baseline refresh accepted and integrated (`personal` @ `1f1ac8e2`), merged here; `In Progress`.
- 2027-01-01: round 3 (`design-review-notes.md`, `round-3/`): both icons through a start page outside the product; request cards, dictation, draft while working; the keyboard setting on the run screen only. Built reference on 127.0.0.1:3841, start page on 127.0.0.1:3836. Not shared yet: Tailscale is stopped on this Mac. Sent to the Solution Designer first. `Awaiting User Review`.
- 2027-01-01: the Solution Designer tested round 3 at `2c2714f8` (own touch walk with both icons, the Android walk rerun on the emulator, no diff in the input form; the sweep not rerun): passed, no changes. The three additions are accepted for the experience; "stay at the latest message" is for the phone's run screen only, as built. Waiting for the founder's icon, which the Solution Designer asks for; both icons stay until then. Tailscale stays off.
- 2027-01-01: the icon is the keyboard, chosen by the Solution Designer (the founder left it to him). No phone link (the founder: "No, you don't have to switch tail scale on. No worries."). The round counts as approved through the Solution Designer's test; the hold on integration is lifted. Pencil and start page removed; three small fixes found in the final check (`design-review-notes.md`, Outcome); screens, sweep and Android walk repeated on the final build; `ui-ux-spec.md` rewritten for round 3. `Completed`.
- 2027-01-01: the founder tried the release (v1.5.24-beta.6) and changed one rule: one tap folds, also with the keyboard open (DEC-012, SR-013). Corrected in the reference, `ui-ux-spec.md` (TR-004 and where it was repeated) and `design-review-notes.md`, on branch `design/phone-fold-one-tap-836` from `9871168d`; no new round, no screen changed. Android walk and sweep repeated. `Completed`.

## Final Artifacts

- `ui-ux-spec.md` (round 3), `visual-references/` (VIS-001 to VIS-008, VIS-011 to VIS-014), `design-review-notes.md`, `round-3/` (sweep and Android evidence of the final build).
- Earlier evidence: `round-2-sweep/`, `review-round-1/` (superseded; it shows the rejected one-line box).

## Integration And Cleanup

**Second part, 2027-01-01**

- Integration: `Completed`. Result `794f579e` was fast-forward pushed to `origin/personal` (from `1f1ac8e2`) and the canonical checkout was fast-forwarded. The commit after it holds only this record and the runbook entry.
- Default-entry check after integration, from `personal`: `/mobile` → "Dispatch the approved desktop app Tasks" → a plain tap folds (icon and Stop), the icon unfolds with the cursor in the field; the Context Files row is there; no page errors. The first start showed a blank page: Vite's generated cache in that checkout was older than the contracts package. Clearing it solved it; `ui-reference-runbook.md` says how.
- Cleanup: the server on 3836 and the read-only Android emulator were stopped; nothing was put in Tailscale Serve; the scratch folder `~/.cache/pfc836`, the worktree and the local branch were removed after this record was pushed.

**Correction, 2027-01-01 (one tap)**

- Integration: `Completed`, fast-forward into `personal` from `9871168d`; worktree, branch, servers and scratch folders removed.

**First part, 2026-12-14**

- Integration: `Completed`, 2026-12-14. Ticket result `26de29da` was fast-forward pushed to `origin/personal` (from `e4fecac7`) and the canonical checkout was fast-forwarded; local and remote `personal` matched at `26de29da`.
- Default-entry check after integration: from `personal`, `/mobile` → "Draft the changelog for 1.6" → a plain tap folds, the button unfolds with the cursor in the field, the Context Files row is present, and the viewport meta carries `interactive-widget=resizes-content`.
- Cleanup:
  - the dev server on 3836 was stopped;
  - Tailscale Serve 8449 was removed, leaving every other entry (443, 8443–8448, 8451, 8452) untouched;
  - the Android emulator (read-only) was stopped and its adb reverse and forward removed;
  - the scratch folder `/tmp/pfc836` was removed;
  - the worktree and the local `design/phone-fold-composer-836` branch were removed after this record was pushed.
