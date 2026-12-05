# Design Change Log: application-full-mode-exit-732

| Round | Date | Change | Source |
| --- | --- | --- | --- |
| 1 | 2026-12-04 | Full mode with the AutoByteus bar ("← AutoByteus", name, ⋯: Configure, Reload page, Stop application); the page is kept while away; running rows under Applications and a dot on the strip; Running chip with Stop and Enter on the card and page; Stop asks once; the application page is reduced to header, Agents and Settings; Configure opens as a side panel | DEC-002…DEC-012 |
| 2 | 2026-12-04 | App runs leave the run list; "N agents working"; Agent activity (menu, side panel, page section); the read-only run view notice; Stop gives the count; Settings "Show application runs" with plain wording | DEC-013 (founder) |
| 2 | 2026-12-04 | The Default folder is the app's short folder | REQ-012, REQ-013 |
| 2 | 2026-12-04 | The agent or team is shown by name only; the rare cases are earlier choice, gone, optional switch and names none. Runtime is shown by name | Addition 2 (founder, superseding the chooser) |
| 2 | 2026-12-04 | Folder is "Default folder" or "Custom folder" (path + Browse, no suggestions); a missing-folder warning | Addition 3 (founder) |
| 2 | 2026-12-04 | A secret saves like any field: no Replace, Set or badges; Remove with Undo; a store-unavailable line | Founder |
| 3 | 2026-12-04 | The slot's developer description is no longer shown; slot names show as headings only with two or more slots | Founder question |
| 3 | 2026-12-04 | The entered app sits in the main area beside the navigation. Full screen is a bar button; "← AutoByteus" appears only in Full screen; the choice is remembered; the shown app's row is bold | Founder round 3 |
| 3 | 2026-12-04 | The card's running chip wraps under a long name; the secret placeholder is shortened to "Saved. Type to change it." | Visual fixes (designer) |
| SD-1 | 2026-12-04 | Solution Designer review, round 1: (1) the running note by Save; (2) teams get Default/Custom folder (Atlas's team slot now offers a folder, as real team slots do); (3) the app's folder in Workspaces only with "Show application runs" on, named and tiled after the app, with no × and no "+"; (4) no "+" in an app run's header, however it is opened; (5) the one status rule in the spec | Solution Designer |
| SD-2 | 2026-12-04 | Solution Designer review, round 2: no delete on an installed app's run rows (Archive stays); VIS-024 recaptured | Solution Designer |
| 4 | 2026-12-05 | Enter always opens the app beside the navigation; Full screen is per visit. Full screen has no bar: the app fills the window, with one floating button (the product's earlier host-controls button) whose menu holds the working count, Exit full screen, Back to AutoByteus, Configure, Reload page and Stop application. The bar loses its full-screen-only back button | Founder round 4 |
| SD-3 | 2026-12-05 | Solution Designer review, round 3: round 4 approved with four text fixes: REQ-001 wording, Stop also from the Full screen menu, the rejected alternative reworded, and the floating button's hover tooltip recorded (the reference already sets `title`) | Solution Designer |
