# Review Notes: runs-side-panel-775 (round 1)

Historical: round 1 as sent for review. Approved at SR-002; variant (a) and its `runsPanelMenu` seed were removed after approval, and the floors were corrected in the final check (see `ui-ux-spec.md`, DEC-010). The founder's review package. These are interim screenshots, not final references; the final VIS-* screenshots are taken after approval.

## How to review

- Runnable reference: `http://127.0.0.1:3775/workspace` (design worktree `design/runs-side-panel-775`). Wait about 20 seconds after the first open (the dev server compiles).
- To start from a quiet state, set these in localStorage and reload:
  - `autobyteus.prototype.runSection=calm`: no run is working at the start, so the Runs button's dot appears only when you start a run.
  - `autobyteus.prototype.designOnlyLayers=off`: hides other tickets' demo layers.
- To compare variant (a), full names beside the open panel: set `autobyteus.prototype.runsPanelMenu=names`.
- To see a run start working: open a run, close the panel with Runs, then type in the run's message box and press Enter. The run works for 20 seconds, then answers.
- To see the update entry: `autobyteus.prototype.scenario=updates_waiting`. To see a running application: Applications → Atlas Notebook → Enter. To make a Draft: Chat, type, then go to another page.

## What changed (all on the desktop left side)

- The menu is always fully visible. The up/down slider and the run section under the menu are gone.
- **Runs** is a menu button right under Chat. It opens and closes a second panel beside the menu. The panel holds today's run section unchanged: the Runs / Workspaces / Projects views, their View menu (`…`), the rows and the arrows. The panel keeps today's width handle.
- Choosing a run in the panel is one click. The panel stays open while you move to other pages.
- The collapse button at the bottom of the menu is removed. Runs replaces it.

## Decisions, with the recommendation shown in the reference

| ID | Question | Recommendation (what the reference does) | Screenshots |
|---|---|---|---|
| DEC-001 | When does the panel close? | It stays open until you close it with Runs, the app remembers it, and it is open on first start. | R01–R04, R05, R07 |
| DEC-002 | Menu beside the open panel | (b) **Icon menu**, a 50 px strip, while the panel is open; full names when it is closed. Variant (a), full names beside the panel, is available for comparison (seed above): it costs 174 px more of the window. | R01, R05, R15 |
| DEC-003 | Running signal while closed | A **dot on the Runs button** while the panel is closed and any listed run is working. It is blue and pulses, like the row's own running dot (the brief said green, but green is "Idle" in the product). It turns red when a run failed and none is working. The tooltip and screen-reader name say "Runs, 1 running". No "waiting for you". | R06 |
| DEC-004 | Runs / Workspaces / Projects | Moved into the panel unchanged, View menu included. | R16a, R16b, R08 |
| DEC-005 | Narrow window | Below the width where both panels fit, the menu is the icon strip, and Runs opens the runs panel **over** the content with a dimmed backdrop. The strip stays usable. Choosing a run closes it. Escape or a click on the backdrop also closes it, and focus returns to Runs. The phone `/mobile` is unchanged. | R17a–c |
| DEC-007 | Where is Runs? | Right under Chat in both menus. It replaces the collapse button. | R05, R10, R11 |
| DEC-008 | Drafts and running applications | Full-names menu: as today (Draft rows under Chat, running apps under Applications). Icon menu: **one small Draft icon per draft under Chat** (tooltip = the draft's text, one click reopens it), because today a Draft can only be reopened from those rows. Running apps keep today's dot on the Applications icon. | R10, R11 |

Already decided, shown as decided:

- DEC-006, the short-window floor. With the most the menu can hold (one Draft, one running application, the update entry), the whole menu fits from **606 px** of window height with the icon menu, and from **580 px** with the full-names menu. With nothing extra, it already fits at 540 px. Below that, only the menu's middle list scrolls; Settings and updates stay at the bottom (R12b at 606, R12 at 560).
- DEC-009: the rows are today's rows.

## Journey (R01–R07)

1. R01: a run is open; Runs is lit because a run is shown.
2. R02: another run opens in one click.
3. R03: Skills opens and the panel stays. The last run row stays highlighted, as today.
4. R04: back to a run in one click.
5. R05: Runs closes the panel; the menu shows full names.
6. R06: a run starts working; the Runs button shows the blue dot.
7. R07: Runs reopens the panel; the open run's row is in view.

Long list (R08, R09a–c): Show older plus everything expanded is 28 rows, and the panel scrolls. With the last older run open, closing and reopening the panel brings its row into view at the bottom.

## Keyboard (R13, R14a–b)

- Tab reaches Runs (indigo focus ring).
- Enter or Space toggles the panel. Opening moves focus into the panel; the next Tab is the View menu. Closing keeps focus on Runs.
- Runs is a button with `aria-expanded` and a name that includes the running or failed count.

## Language (R18)

zh-CN: Runs is 运行, with tooltips 显示运行 / 隐藏运行 and the count "{n} 个运行中".

## Design change beyond the brief

- The panel header has no top rule. In today's slider layout the rule separated the run section from the menu above it. In a panel of its own, the rule sat on the window edge.

## What is simulated

- A run's work is a scripted 20-second turn.
- The Runs button counts runs the list holds, like the rows. Whether it must also count runs not in the list is open question U-002, for architecture.
- The calm seed only sets the starting state.
