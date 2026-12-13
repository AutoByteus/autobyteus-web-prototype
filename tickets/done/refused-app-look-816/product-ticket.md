# Product Ticket: refused-app-look-816

## Identity And Scope

- Ticket / request ID: `refused-app-look-816` (package autobyteus-816, "Visual State Of A Refused App", SR-005, DEC-008)
- Title: The look of an installed app that needs an update (greyed card, bright Update), desktop card and phone row
- Status: `Completed` (approved by the Solution Designer at the founder's request, 2026-12-13; SR-007d text alignments recorded in the spec)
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
- Ticket folder: `tickets/done/refused-app-look-816/`

## Delivery

- `ui-ux-spec.md` (exact class changes, states, contrast check), `visual-references/VIS-001..018`, `evidence/` (interim look)
- Checked in the browser: 1440×900, 1024 wide, 390×844; keyboard focus, hover and a click on Update; texts as the Words table at autobyteus-816 `d0c2d7e29b` (SR-007b)

## Integration record

- (filled at integration)
