# Design Review Notes: team-member-stop-729

## Round 4 (2026-12-21): stop it to change it

What to check (desktop: `/workspace` → prototype-workspace → Product Review Team → "Review the pricing page copy" → gear; phone: `/mobile` → Software Engineering Team → ⋮ → Settings):

1. "Team settings" while the Team runs: greyed out, "Stop <Team> to change its settings."
2. "Stop <Team>": the fields open.
3. Change the model: every member shows the result in blue.
4. Save: the question names only the member that loses its own setting (writer; on the phone code_reviewer).
5. "Save" in the question: saved, and the Team stays stopped.
6. With the seed `autobyteus.prototype.teamRace` = `on`: change the stopped Team's model and wait 5 s. "<Team> started again…" shows, Save is off; stop the Team again and Save is on.

### The same thing, two rules

Found while walking one member, a started Team and a Team copy, desktop and phone. Nothing here is changed unless it says so.

| # | Same thing | Rule one | Rule two | Suggestion |
|---|---|---|---|---|
| R4-1 (fixed, DC-17) | The word "Running" | A member: only while it works; waiting is "Idle" (DC-11) | A Team: whenever it is up, also when all its members are idle or stopped | Give the Team the members' words: "Running" when a member works, else "Idle". The run list already colours the Team this way (REQ-005) |
| R4-2 (FU-729-09) | "Stop it to change it" for any run | A member and a Team say "Stop <name> to change its settings." | An agent run of its own is greyed out with no reason, desktop and phone; a single-agent copy says "Stop this copy to change its model; its next message resumes it on the new model." | One sentence everywhere: "Stop <name> to change its settings." |
| R4-3 (FU-729-10) | "Its settings" after the stop | Runtime, model and thinking open | Workspace and Tool approval stay locked, with the same lock icon and no reason | Say that they are fixed for this run, or drop the lock icon on them |
| R4-4 (FU-729-11) | When a saved change applies | A member and a Team: "from its next message" | Other runs: "when this run resumes" | Use "from its next message" everywhere |
| R4-5 (FU-729-12) | Reset of a member's own setting | "This agent" (desktop): Reset | The same member's opened row in the Team view, and the phone: no Reset | Offer it in all three |
| R4-6 (kept) | Changing a member from the Team view | Desktop: its row opens and can be changed when stopped | Phone: the row only shows its setting | Keep; the phone has "This agent" for it. Or let a tap on the row open that member |
| R4-7 (kept) | Leaving after Save | Desktop stays and says "Saved. …" | Phone returns to the run screen without a word | Accepted in round 1 (decision 2) |
| R4-8 (FU-729-13) | The value of Fast mode | Editable and off: the row shows "Fast" | Locked and off: it shows "Off" | Show "Off" in both |
| R4-9 (fixed, DC-15, accepted) | A locked member | "This agent" says why | Its opened row in the Team view said nothing | Same line in both |
| R4-10 (fixed, DC-16, accepted) | Who a Save changes | "This agent" names the member | The Team view said "every member" even when only one was changed | Names them |

The rest of this file is the round 1 record. Where it lets a running Team be edited, the section above and `ui-ux-spec.md` replace it.

## How to open it

- Desktop: http://192.168.2.158:3729/workspace (LAN), http://100.127.30.107:3729/workspace (tailnet), http://127.0.0.1:3729/workspace (this Mac).
- Phone: the same host, `/mobile`. Allow about 20 s for the first render.
- Desktop path: Workspaces → prototype-workspace → Teams → Product Review Team → "Review the pricing page copy" → the gear at the top right of the conversation. The members are researcher (running, Coordinator), writer (idle, has its own model) and reviewer (stopped).
- Desktop Team copy: Research Assistant → "Compare current navigation states" → product review team → researcher → gear.
- Phone path: Software Engineering Team (first one, under Project Task Manager; a Team copy) → ⋮ → Settings. solution_designer opens; implementation_engineer is running; code_reviewer has its own setting.
- Phone, a running Team with every member stopped: "Show older" → "Review the invoice export migration" → ⋮ → Settings.
- Two hidden scenario seeds (set in the browser's localStorage, then reload; remove to go back):
  - `autobyteus.prototype.teamStop` = `fail`: the first stop of each member or Team is refused.
  - `autobyteus.prototype.teamRace` = `on`: about 4 s after you open the confirmation, or edit a stopped member, a teammate's message starts a member.
- The page keeps its state until reload. Reload to start again.

## What to check

| # | State | How to reach it | Evidence |
|---|---|---|---|
| 1 | Member running: fields locked, note "Stop researcher to change its settings.", red stop "Stop researcher" | Open Settings | d01, p01 |
| 2 | Member stopping / stopped | Tap the stop. "Stopping…" for about 1 s, then "Stopped" and the fields open | d06, d07, p02, p03 |
| 3 | Stopped member saved alone, Team keeps running | Change its model, Save: "Saved. researcher uses the new settings from its next message." | d08 |
| 4 | Team view | "Team settings": "Stop Product Review Team", the Team's model, thinking and runtime open while the Team runs, "Changes here apply to every member (3 members).", members with their status dot | d02, p04 |
| 5 | Team change preview | Change the Team model: every member line turns blue with its resulting setting; a member you changed in the same edit keeps its own | d03, p05 |
| 6 | Confirmation | Save: "Change all members?", "Will lose their own setting" (writer), "Working now, will be stopped" (researcher), [Cancel] [Change all members]. Left out when nothing would be lost (then Save saves directly). Change the stopped reviewer's model first, then the Team's: the lead ends "…, except reviewer." | d04, d16, p06 |
| 7 | After the change | Only researcher stops; the Team stays Running; "Saved. Every member uses the new settings from its next message." | d05 |
| 8 | Save refused: a member started | Seed `teamRace=on`, Save, wait 5 s, Change all members: nothing saved, the confirmation returns with "solution_designer started working. Nothing was saved." and its name in the working list | p11 |
| 9 | Member started after its edit | Seed `teamRace=on`, stop researcher, change its model, wait 5 s: amber "researcher started again (a message arrived). Stop it to save your changes.", fields locked, Save off | d10 |
| 10 | Failed stop | Seed `teamStop=fail`, tap a stop: "Couldn't stop researcher: the node did not answer in time." Tap again: it stops | d09, p10 |
| 11 | Team stop | Team view, "Stop Product Review Team": "Stopping…", then Stopped; tree dots go grey; the stop disappears | d13, d14, p07, p08 |
| 12 | Team running, every member stopped | Phone path above (or stop each member on the desktop): "Stop <Team>" still shows | p09 |
| 13 | Team copy (desktop) | "In product review team · Coordinator"; members show "Team default" | d11, d12 |
| 14 | Simplified Chinese | Switch the app language | d15, p12, p13 |
| 15 | Keyboard | Save opens the confirmation with focus on Cancel; Tab stays inside; Escape cancels and returns focus to Save; the edit stays | (checked in the browser) |

## Design decisions (one design; alternatives in words)

- **The stop sits where it already is**: the small red stop beside the subject name (desktop header, phone subject row). The view decides its target. Rejected: a stop in the Save bar or a menu (moves a known control, adds words).
- **"Stopping…" in the status badge** and a pulsing stop icon. The header keeps its height when the icon goes away, so the switch does not jump.
- **Preview in the members list**: the resulting setting in blue-700 on each member line that will change; approval and source stay grey. Rejected: a "will change" badge per row (more noise, says less).
- **Confirmation only when something is lost** (REQ-011). Lists left out when empty. Lead: "Every member will use <setting>." or "…, except <names>." when a member keeps its own setting from the same edit. A setting shows its thinking level when thinking is on, so two settings that differ only there read differently ("mock/reasoning-prototype · AutoByteus · Thinking: High").
- **Phone confirmation is the phone's bottom sheet** (as its other choices), Cancel left, "Change all members" right and wide. Desktop is the product's centred dialog (the embedding switch dialog), primary in the Save button's indigo.
- **Phone switch**: a two-part segmented control under the title, the phone version of the desktop's "This agent | Team settings".
- **The phone's Save returns to the run screen** after a save without a confirmation, as its other Saves do; the desktop stays and shows "Saved. …".

## Design changes (DC)

- DC-01 Stop follows the view (desktop and phone); label and tooltip "Stop <member>" / "Stop <Team>".
- DC-02 Stopping state: badge "Stopping…" (grey, pulsing dot) and pulsing stop icon; fixed header row height.
- DC-03 Running member: lock note "Stop <member> to change its settings."
- DC-04 Team view while running: model, thinking and runtime open; "Changes here apply to every member (N members)."; members with status dots; blue preview.
- DC-05 Confirmation (desktop dialog, phone bottom sheet).
- DC-06 Refused save notices (amber), failed stop note (red).
- DC-07 Phone "This agent | Team settings" switch, Team subject row and members list.
- DC-08 Visual-quality fix: in Settings the model menu opens runtimes in place (the chat menu's drill-in) instead of the side flyout, which is cut off at the left column once the Team runtime became changeable.
- DC-09 Fix: "Reset" on a member's own setting now works (the member card did not pass it on).
- Fixture: Product Review Team gets a third member, reviewer (stopped), so a stopped member is visible next to running and idle ones.

## Findings

- F-1 (DC-09): in the product, the member card in Settings likely shows a "Reset" that does nothing (`RunSubjectCard` does not pass the reset on). Seen in the design source, not checked in a built product.
- F-2: the phone's status words on the run bar and in the run list ("Running", "Idle", "Stopped", "· in <Team>") are English only in the product. The new Settings subject line uses translated words.
- F-3: the thinking level words ("Medium", "High") are not translated in zh-CN anywhere in the product; the design keeps them.
- F-4 (DC-08): the side flyout of the model menu is cut off at the left column in Settings.

## Not covered

- Orgs and application Teams (out of scope); the composer's Stop and the run list's Team stop are unchanged.
- The node's answers are scripted (timings 0.5 to 1.2 s); no real stop or save happens.
