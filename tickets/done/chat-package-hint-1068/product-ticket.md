# Product Ticket

## Identity And Scope

- Ticket / request ID: chat-package-hint-1068
- Package: `autobyteus-1068-chat-package-hint` (Task autobyteus-1068), requirements SR-002 (Draft)
- Title: New chat says that the ready-made agents and agent teams are not imported, and leads to the import
- Status: `Completed`
- Requested by: the Solution Designer, run `solution_designer_ec49cde96f53459fa7c6704ee60f22b5`, with the user's words of 2027-01-01
- In scope: the hint on New chat, its words, place, look and whether it can be closed
- Non-goals: Settings → Agent Packages, the Agent Builder's line, the phone, other pages

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`, default branch `personal`
- Design ticket worktree and branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/chat-package-hint-1068`, `design/chat-package-hint-1068`
- Accepted base: `63fa11ca`
- Source: autobyteus-web at `origin/personal` `e2b11d6e4c`. New chat's visible parts compared with the source: same structure and same places
- Runtime: dev server on port 4068, started from this worktree, owned by this ticket; its state is in the browser's localStorage

## Artifacts

- Specification: `ui-ux-spec.md`
- Pictures: `visual-references/` (VIS-001 to VIS-012)
- Running reference: `/chat`, see the specification's "Running Reference And Its Limits"

## Review

- Revision 1 (637d5273): approved by the Solution Designer, 2027-01-01, without changes, under the user's standing rule; the user is informed. The requirement changes (words and order of the two ways;
  a button instead of two text links; away while a message starts) are accepted
- Checked in the browser, English and Chinese: 390 to 1580 px wide, 500 to 900 px high, a team, the member settings and the tools open, a long text, starting with an agent and a team, by keyboard;
  import and removal in the same and in another window; the Agent Builder's line

## Integration And Cleanup

- Integration: `Completed`, 2027-01-01: `personal` fast-forwarded to 679fbd6e, remote and canonical checkout at the same revision. Opened on that revision from the normal entry points: Remove in
  Settings → Agent Packages, then Chat, then Import in Settings
- Cleanup: `Completed`: worktree and branch removed. For the user to try, port 4068 serves the integrated version from the detached checkout
  `autobyteus-web-design-worktrees/chat-package-hint-review`, which starts without the package (`plugins/0.review-share.client.ts`, not committed). Stop it and remove the checkout when the Solution Designer says so
