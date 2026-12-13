# Product Ticket: refused-app-look-816

## Identity And Scope

- Ticket / request ID: `refused-app-look-816` (package autobyteus-816, "Visual State Of A Refused App", SR-005, DEC-008)
- Title: The look of an installed app that needs an update (greyed card, bright Update), desktop card and phone row
- Status: `Awaiting User Review`, round SR-008d + SR-008e + SR-008g (reopened 2026-12-13; styling approved earlier by the Solution Designer at the founder's request)
- Requested by: Solution Designer run `solution_designer_56b5592895ea429e9a346b7eeef9f0d8`, on the founder's idea (2026-12-13)
- Related: autobyteus-816 `design-spec.md` (Words table; Visual State Of A Refused App), `requirements-doc.md`
- In scope: `ApplicationUnavailableCard.vue` states (a)–(h), `MobileUnavailableApplicationRow.vue`
- Non-goals: words, behavior, data, layout structure, the rest of the Applications page

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/refused-app-look-816` / `design/refused-app-look-816`
- Accepted design base: `origin/personal@18ba3737`
- Source: autobyteus-816 worktree, branch `codex/autobyteus-816-installed-apps-contract-cut` @ `1ec804085f` (read only)
- Baseline: no refresh (user, 2026-12-13: another project is updating a baseline; this ticket changes only the UI).
  The two components were copied from the source branch unchanged except this spec's classes.
- Runtime: dev server `127.0.0.1:3816` (this ticket's, detached), state `localStorage['autobyteus.prototype.refusedApps']`
- Ticket folder: `tickets/in-progress/refused-app-look-816/` (reopened)

## Delivery

- `ui-ux-spec.md` (exact class changes, states, contrast check), `visual-references/VIS-001..019`, `evidence/` (interim look)
- Checked in the browser: 1440×900, 1024 wide, 390×844; keyboard focus, hover and a click on Update; texts as the Words table at autobyteus-816 `d0c2d7e29b` (SR-007b)

## Integration record

- 2026-12-13: `design/refused-app-look-816` fast-forwarded into `personal`: grey card `2c44969c` (pushed during review), then `d6c1f91d`, `05859a8a` and the approval record `19e0c6d3`. Remote `origin/personal` and the canonical checkout were both at `19e0c6d3` before this record.
- Default entry point: `/applications` and `/mobile` → Applications, starting state `localStorage['autobyteus.prototype.refusedApps']='all'`, served from `19e0c6d3` (README entry added).
- Cleanup: dev server on 3816 stopped, worktree removed, branch `design/refused-app-look-816` deleted (local; it was never pushed as a branch).
- Integration result: Completed.

## Round SR-007e (reopened 2026-12-13)

- Request: Solution Designer, SR-007e (design-spec `3c9ab83a39`): labels say what is wrong, footers what to do, Details only on Broken, phone "Check on your computer".
- Worktree recreated from `origin/personal@0d707a69` on `design/refused-app-look-816`; review server `127.0.0.1:3816` (detached).

## Round SR-008d + SR-008e + SR-008g (2026-12-13)

- SR-008d (`e927b8df8e`): no text lines on the card; Update AutoByteus {minimum}+ opens Settings → Updates.
- SR-008e (`fb7e645661`): the reason in an info icon after the name, with a popover (owner: plus the node's message).
- SR-008f (`f5596f9c7d`) was superseded by SR-008g (`5838408340`) before it was shown: a button only when its click
  acts now; no disabled buttons; non-owner has no button and no ⋯; the phone line is the info sentence.
- References retaken: VIS-001…029. Spec: `ui-ux-spec.md`.
