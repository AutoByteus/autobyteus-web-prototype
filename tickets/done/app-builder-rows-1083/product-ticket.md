# Product Ticket: app-builder-rows-1083 (two corrections in the rows below App Builder)

- Requester: Solution Designer, run `solution_designer_ee73d8c163d6483da4c02451badf5685`. Project Task autobyteus-1083
- Status: `Completed`. Approved by the Solution Designer on 2027-01-02 (`2d228b47` passes), with the order to integrate
- Mode: Product Experience UI/UX Design. Request: `design-review-3.md` in the requester's ticket folder
- Specification, corrected in its place: `tickets/done/app-builder-page-1083/ui-ux-spec.md`, "Conversations and team in the left menu"
- Base: `d89e77ed` (`origin/personal`). Branch `design/app-builder-rows-1083`, worktree `autobyteus-web-design-worktrees/app-builder-rows-1083`
- Runtime: dev server `127.0.0.1:3083`, log `/tmp/ab1083-rows-dev.log`. Invented data only
- No picture changed: every state looks as before

## The change

| | What | Where |
| --- | --- | --- |
| 1 | Nothing slides in the rows of both builders | `components/builder/builderRows.css` |
| 2 | A click on the row opens and unfolds; on the open one it folds and unfolds | `components/appBuilder/AppBuilderWorkRows.vue`; what is unfolded is kept in `stores/appBuilderStore.ts`, because the menu is built anew when it opens in a narrow window |
| 3 | Agent Builder's row tells a screen reader whether it is unfolded (added on his word) | `components/builder/BuilderWorkRows.vue` |

Confirmed by him: folding the team's own arrow has no fade; in a narrow window the menu stays open while the open conversation is folded or unfolded; the 2 px of Agent Builder's first unfold. Bin and Space stay as they are. The run list's own two small movements are his follow-up.

## Measurements

Position of every row in every frame for 450 ms after the click (about 55 frames), 1512 x 862. Files in `evidence/` (`measure.mjs`; `show.mjs <file> <name>` prints the frames).

| After the click | Before: frames not final, largest distance | After |
| --- | --- | --- |
| App Builder: unfold by the arrow | 27 of 55, 422 px | 0, 0 px |
| App Builder: the same with the members unfolded | 42 of 55, 530 px | 0, 0 px |
| App Builder: fold by the arrow | 0, 0 px | 0, 0 px |
| App Builder: unfold the team's own arrow | 0, 0 px | 0, 0 px |
| App Builder: fold the team's own arrow | 24 of 49, 66 px | 0, 0 px |
| App Builder: click on the row: opens and unfolds; again: folds; again: unfolds | did not unfold | 0, 0 px each |
| Agent Builder: unfold for the first time | 26 of 55, 64 px | 2 of 55, 2 px |
| Agent Builder: fold, and unfold again | 0, 0 px | 0, 0 px |

- Cause of the first two, as named in the review: the hidden rows have no place, so the group moves them from the top of the window (the first frame has the team row at 0 px, its place is 422 px).
- The third: members that are folded away left with the motion meant for a finished part.
- Agent Builder, first time: the members were drawn twice, from the list and then from the team's tree, and the first ones faded away. 2 px for two frames are left from that.
- A finished part, watched in the browser with its members unfolded: fades and closes in about 200 ms, no row slides (`frames-finished-part-after.json`).

## Integration

- `Completed`, 2027-01-02: `f8171fe3` fast-forwarded to `origin/personal` and to the canonical checkout. The commit after it holds only this record.
- Checked from `personal` after it: all click cases, the measurements and the new attribute, with the same results.
- Worktree and branch removed. The preview on `127.0.0.1:3083` runs from the canonical checkout until the Solution Designer says it can stop.
