# Product Ticket: evaluations-927 (Agent Builder)

## Identity And Scope

- Ticket / request ID: `evaluations-927` (package `agent-evaluation-place-927`, Project Task autobyteus-927)
- Requester: Solution Designer, run `solution_designer_c5316dad9e0a4180b9bb4b6fdadb8bf9`
- Status: `Awaiting User Review`. The page itself is accepted (SR-037); new are the app's own right side with the tab Builder, and sample questions below the message field (SR-039 to SR-042); on 2026-12-30 (SR-072) their look, the narrow window and the sharing out of the height, then (SR-073) a white page with Create and Improve as text only; then the sentences in plain dark text; the first page is accepted (`087b2228`); conversations are now the app's normal view, without steps and results (DEC-057), and since SR-081 with the team's members in the menu; the user's final approval comes through the Solution Designer. Not merged before that
- Mode: Product Experience UI/UX Design (a new main menu place in the accepted product shell)
- Requirements (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/agent-evaluation-place-927/tickets/in-progress/agent-evaluation-place-927/requirements-doc.md`, SR-081
- In scope: main page with message field, builder's name and members; sample questions below the field; the tab Builder with agents and teams in the app's right side, on the main page only; conversations in the app's normal view; a node without a builder; the rows in the left menu; stop, restart, delete; English and Chinese. Desktop.
- Not in scope: phone, schedules, Agent Orgs, the builder's own way of working.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/evaluations-927` / `design/evaluations-927`, not pushed
- Accepted design base: `0c0a91d75a3c446bfacba2137461f912ff108ac4` (`origin/personal`, 2026-12-23)
- `origin/personal` `cc9e01d7` merged on 2026-12-28 (`d83229a4`). It brought one difference there: a tab Token at the right
- `origin/personal` `e7851bae` merged on 2026-12-30 (`abc1fe3e`): the app's questions to the user with the hand at the rows, phone computers
- autobyteus-925 (writing while an agent works) was not in the design repository; its three changed UI files were taken over from the source at `d4c4b50e3b`
- Source compared (read only): `autobyteus-web` at `origin/personal` `8a5a843427`. No baseline refresh needed.
- Mock data: every agent, question, output and verdict was invented for this reference. Nothing was copied. The names of our package, team and its two members are the real, public ones.
- Runtime: dev server `127.0.0.1:3927` from this worktree, log `~/.cache/ev927/dev.log`. 
- Integration: `Pending`. Cleanup: `Pending`.

## Review

- URL: `http://127.0.0.1:3927/agent-builder`
- Tailscale Serve entry 8454 → 127.0.0.1:3927 is this ticket's; Tailscale itself is off. When the ticket closes: `tailscale serve --https=8454 off`, only this entry.

| Round | Commit | Result |
| --- | --- | --- |
| 1, 2: list, form and result pages | `145a426a`, `1a87a6e5` | Not approved: the user wants a conversation with one agent. Local branch `design/evaluations-927-round-2` |
| 3: conversation with cards, two computers, sign-in | `e6d874cf` to `056f39b9` | Not approved: too much on the page; the app must not know how the builder works |
| 4: simple chat, then two boxes | `b8d45140` to `2278b8c7` | Not approved: he came back to the New chat page |
| 5: the New chat page, one sentence without a builder | `5fd18e7d`, `0917ea78`, `48d2fd38` | Direction agreed |
| Plain questions, the app's states | `e4e55264` | Accepted; the collapsed panel gets one icon |
| Team as builder, members line, one button | `61b237a7` | Checked by the Solution Designer: right |
| "by" and the builder's name | `1f251a6c` | Checked by the Solution Designer: right. The user asked for a text that explains the place |
| Text for Create and Improve, also without a builder; the builder's look back | `4d607758`, `a8c9c9fe` | Not approved: "Too many words. Nobody wants to read so many words" |
| Two cards with one short sentence each | `d91a7595` | Not approved by the user: "It feels like, OK, I can click it" |
| The same words as grey text at the top, with the title above them | `53699648` | Not approved by the user: the title has to stay in the middle, and grey text cannot be read |
| Dark info text at the top with an info button, title and field in the middle | `d2cf3f19` | The place is right; the user wants a font that catches the eye, and a diagram |
| Create and Improve as two drawn scenes with their own font | `8e098f77` | The user: "This is great." He wants the info button away, every window size to look good, and Improve to say that the agent may decide itself |
| No info button, sizes for every window, new Improve sentence | `ee7e000a` | The main page is accepted (SR-037) |
| Three examples below the field; the tab Progress with steps and results | `06318479` | The Solution Designer: "Very good." The analysis should be a result as well, early |
| "What I found" as the first result | `ccd790e7` | The user wants the app's own tabs at the right with one additional tab, and more ideas |
| The tab Builder: ideas, list, steps and results; "What I found" begins with his feedback | `5eb63f3f`, `ec93c412` | The tab is right. The ideas are not: "looks like a button the user can click, instead of like questions or ideas" |
| The ideas as whole sentences in plain text, chosen by the Solution Designer from four ways (A to D) | `74c2b236`; `7073018e` starts with the example conversations | The sentences are right, their place is not: "put the question at the bottom of the main area, the main chat area, like earlier" |
| The sentences below the message field, the tab only with agents and teams | `489cae6b` | The sentences are right; the question above the list goes: "Just remove the 'Which agent or team should get better?'. That text." |
| The list without a heading, switch and search as one row | `990fc206` | The user: the sentences more noticeable, "for example, color"; no link below them in a narrow window; the empty height at the bottom shared out |
| Three ways for the sentences (A on the page, B and C beside it), no link, height shared out, "More" changes the four sentences; a look into earlier chats only when asked (DEC-048), the real tool names | `30865716` | "More" is accepted; nothing said against way A of the sentences. The drawings and the blue ground go: "It makes your eye looks not so clean"; a white page, and a font with more style |
| Create and Improve as text only on a white page, three ways for the font (A on the page, B and C beside it), the height shared out anew | `43c512d5` | The font is left to us: A. The sentences: lower, not blue, lighter |
| The sentences as plain dark text in the app's font, lower, highlighted in grey under the pointer; on the way a serif font, blue with an underline and an arrow in front, all refused by the user; the two short texts at the top in the app's font too | `087b2228` | "The first page is good." Of the tab Builder in a conversation: "It's kind of really strange … I don't know what to show on the right side to be honest" |
| Conversations as any other: no tab Builder, no steps, no results; the verdict and the links stand in the conversation | `fc7cf6b8` | Logic review by the Solution Designer (SR-080): not passed, seven points. The user: "if it's a team, I think it should show as a team" |
| The seven points: a team with its members in the menu; no "@" menu on the first page; the order asks before a new version is kept; an agent from a package gets a second agent; a true delete question; the age at the rows; writing while it works | `0856a9db` | Passed the second logic review, with two small corrections. The user confirms the rule: "just like … the left side, like a run tree, like an agent run" |
| No people sign in a team's row; an opened team stays unfolded until he folds it | the commit after `0856a9db` | With the Solution Designer, then the user for his final yes |

## When it is approved

1. Fetch and merge `origin/personal`; look at the affected pages again.
2. Remove `pages/evaluations.vue` (the address of rounds 1 and 2).
3. Record the approval here and in `ui-ux-spec.md`, take pictures again where something changed.
4. Push to `personal`, move this folder to `tickets/done/`, end the Serve entry and the dev server, remove worktree and branches.

## Artifacts

- `ui-ux-spec.md` · `visual-references/` (59 pictures) · `prototype-scenarios.md` and `ui-reference-runbook.md` in the repository root
