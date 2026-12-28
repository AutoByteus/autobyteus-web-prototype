# Product Ticket: token-area-687 (token figures)

## Identity And Scope

- Ticket / request ID: `token-area-687` (package `token-area-per-provider`, Project Task autobyteus-687)
- Requester: Solution Designer, run `solution_designer_2b6e326ce3c54dd79c5954d438fd2bd0`
- Mode: Product Experience UI/UX Design (evolves the accepted Token tab and Token Statistics)
- Status: `Completed`. Confirmed by the founder on 2026-12-23 through the Solution Designer: "im satisfied as well you can go on with your work"
- In scope: Token tab of a run, a Team, an Org; Token Statistics (Analytics, Run details); en and zh-CN; 1440 and 390 px
- Not here: everything about spend limits. The founder split the ticket on 2026-12-23. That design stays on the branch `design/spend-limits` (`873a8e1b`) for the second ticket
- Inputs (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/token-area-per-provider/tickets/in-progress/token-area-per-provider/{requirements-doc.md, data-contract.md}`, SR-018

## Design And Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket branch: `design/token-figures-687`; accepted design base: `0c0a91d7` (`origin/personal`)
- Source (read only): `autobyteus-web` at `c13b29eb61` (1.5.20-beta.8); baseline `dd20807a` (`token-area-baseline-refresh-687`)
- Integration: with this commit on `personal`, fast-forward

## Final Artifacts

- `ui-ux-spec.md`, `ui-copy.md`, `visual-references/` (91 pictures)
- Runnable reference: `ui-reference-runbook.md`, section "token-area-687"; starting states in `prototype-scenarios.md`

## Decisions Of The Review

| Who, When | Decision |
| --- | --- |
| Founder, 2026-12-23 | "The UI is way too complicated": every screen says less; a fact stands once |
| Founder, 2026-12-23 | "Billed per token" is now "API cost"; "Subscription, API-equivalent cost"; no "All calls:" before the tokens, a tooltip explains the line |
| Founder, 2026-12-23 | Each figure must be something the app can know, and nothing is said twice |
| Solution Designer | "Input" instead of "Uncached input" where cache use is unknown; one gray line instead of dates; "Earlier usage" only for a run with several runtimes or models; "No price" instead of $0.00; the only row of a run is open at first |
| Solution Designer | The cache hit of Earlier usage is "Unknown": the old record does not keep whether every runtime reported it |
| Solution Designer, 2026-12-23, after the confirmation | Two texts for rare cases, no layout change: a key whose name is not available now; a tooltip on "Runs with usage (UTC days)" for days before the update |

## Checked

- Every screen in the picture list was opened from the product's normal entry, in the languages and widths listed, and looked at one by one; no page errors, no page wider than the window.
- Texts compared screen by screen with the version the founder looked at (nine runs, Team, Org, Analytics in five views, Run details; both languages): the same. After the last change ("Unknown") three runs and Analytics were compared again.
- The two later texts were read in both languages. The tooltip appears only for a fetched period that starts before the update. The unused old wording ("Mixed", price status) was removed from the reference; the pages it touched look as in the confirmed pictures.
- Type check: 665 known messages of the reference, none new.
- Not checked: a real screen reader; other browsers than Chromium.

## Findings Left As They Are

- Two keys of one provider whose names are not available have the same text. They stay two rows and two groups, because they are two keys.
- The gray loading blocks of Analytics are the baseline's six blocks, while the page now has four figures. The specification leaves their number open.
- At 390 px "Cache writes, 5 min" and "Cache writes, 1 h" can break between the number and its unit. Production may keep them together; the words do not change.
