# Design plan: application-full-mode-exit-732 (working notes, before the review)

The recommended design, committed to one option per question (Core Design Rule 4). Alternatives are in words only. Build
starts after `applications-baseline-refresh-732` is accepted and merged. Product paths verified in source `0ce9abfd1c`
(file references below).

## D-1 Full mode: the AutoByteus bar (DEC-003, REQ-001)

- A 40 px bar above the app, white, bottom border `gray-200` (the left panel's colours), never over the app; the app
  area starts under it. Today's floating round icon (`ApplicationImmersiveControlPanel.vue`) is removed.
- Left: **← AutoByteus** (quiet bordered button, the shell's own button style). One click: back to the AutoByteus screen
  used before entering (DEC-005); the app keeps running. Tooltip: "Lead Radar keeps running".
- Then the app's icon and name (truncates on a narrow window).
- Right: **⋯** menu: Configure, Reload page, a divider, **Stop application** (red text).
- No "Running" word in the bar: while you are in the app it is running by definition (founder: remove what gives no
  value). The reassurance that leaving does not stop it is the back button's tooltip and the running row that appears
  in the navigation. (Solution Designer's picture had "Running"; recorded as a design change for the review.)
- Alternatives (words only): keep the left strip in full mode (takes width on every screen, still not obviously
  "leave"); a bigger floating button (still covers the app's own header, the founder's screenshot).

## D-2 Running in AutoByteus (REQ-005, DEC-006)

- Left panel: each running app is a row directly under **Applications** (the pattern of kept New chats under Chat,
  `ChatDraftRows.vue`): green dot + app name; one click enters full mode at once. Hover shows a ⋯? No: Stop lives on the
  card, the app page and the bar menu; the row stays one line with one job.
- Collapsed strip: a small green dot on the Applications icon; tooltip "Applications · Lead Radar running".
- Applications page: the running app's card shows a green "Running" chip; its footer: **Stop** (quiet) and **Enter**
  (primary). A not-running card keeps one action, **Open** (to its page). The page subtitle (developer wording) goes.

## D-3 Page kept alive (DEC-002, REQ-004)

- Recommended: keep alive. Entering again shows the app exactly as left (scroll, typed text) with no loading.
- In the UI reference the synthetic app page stays mounted and hidden while away. Marked **unproven in Electron** in the
  spec (ASM-001); after a window reload the page opens fresh on the same running app.

## D-4 Stop (DEC-004, REQ-007)

- Where: the bar menu, the running card, the app page header.
- Confirmation dialog: "Stop Lead Radar?" / "Lead Radar and the agents it started stop now. What it saved is kept. It
  starts again when you enter it." / Cancel, **Stop application** (red). Then "Stopping…" on the button; the running
  marks go; from full mode you land on the Applications page.
- Marked **unproven** (new node work) in the spec.

## D-5 The application page (DEC-012, REQ-009, REQ-010)

- One header row: quiet "← Applications"; then a card: icon, name, description; right: **Enter** (and when running:
  "● Running", Stop, Enter). Setup incomplete: Enter disabled, the plain reason under it ("Choose a model for Search
  team first.").
- **Agents** section, one block per slot the app declares: the slot's name and its one-line description; fields: Team
  (or Agent), Runtime, Model, Folder; "Different model for each member" folded (per-member runtime/model). A runtime
  that is not signed in: one plain line.
- **Settings** section: the app's declared fields; a secret shows Set / Not set with Replace / Remove.
- One save bar for the page, shown only with unsaved changes: "Unsaved changes · Cancel · Save". "Reset to defaults" is a
  quiet link, only when saved values differ from the app's defaults.
- Removed: "App setup" pills, the developer notice, technical details, "Refresh setup", "Current selection" card, the
  baseline / override / effective grid, "Execution resource" / "Use manifest default", the long helper sentences, the
  vault sentence, the readiness status code, the entry box at the bottom.
- In full mode, **Configure** opens the same sections in a right-side panel (Details removed).

## D-6 States

Not running; starting (bar + "Starting Lead Radar…"); running; couldn't start (bar + message, Try again, the reason
folded); setup incomplete; Stop confirmation; stopping; narrow window (bar one line, name truncates; drawer navigation
shows the running row); zh-CN.

## Open questions for the Solution Designer (not mine to decide)

- Do agent/setting changes saved while the app runs apply to it at once, or at its next start? (wording of the save
  note depends on it)
