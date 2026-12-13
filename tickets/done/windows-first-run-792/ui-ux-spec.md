# UI/UX Specification: windows-first-run-792, AutoByteus on Windows (first start, Your AutoByteus, later openings)

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: `windows-first-run-792` (package autobyteus-792-windows-computer-engine, Project Task autobyteus-792)
- Related requirements revision ID: `requirements-doc.md` of autobyteus-792 as attached on 2026-12-13 (DEC-001, DEC-002, DEC-006, DEC-009)
- Related requirement, behavior, acceptance-criteria, and decision IDs:
  - DEC-001: normal Windows users, clicks only.
  - DEC-002: AutoByteus runs in its own Linux; the Windows app is its window.
  - DEC-006: step 1 wording.
  - DEC-009: round-3 decisions D-8, D-9 (changed) and D-10; F-4 measured sizes.
  - DEC-012: Windows 11 only. DEC-014: AutoByteus and its own Linux are one download (correction above).
  - shared-folders-808: flow 5.11, UXJ-009, UIS-007, TR-011, REQ-020, DEC-038.
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL: `http://127.0.0.1:3792/windows`, `/windows-first-start`, `/computers` (the ticket's dev server during review)
- Explicit user-confirmation reference: the Solution Designer's message of 2026-12-13, on the founder's delegation ("you will check the consistencies … if you think there's no problem, it's automatic approved"). It approves round 3 with D-9 changed (Restart restarts only Your AutoByteus) and with the measured F-4 numbers (about 10 GB on disk, about 2.7 GB download, ready about 9 seconds after start). Both were applied before the final check.
- Final check date: 2026-12-13
- **Correction windows-one-download-792 (2026-12-13).** The Solution Designer corrected the result under DEC-009, after DEC-014 and DEC-012 (Windows 11 only). DEC-014: AutoByteus runs directly in its own Linux, and that Linux and AutoByteus are one download. This spec, VIS-001…009 and 015…018 and the new VIS-004b are updated in place. The changes:
  - The four steps are now: Turn on WSL; Download your AutoByteus ("{done} of 2.3 GB · about {n} min left"); Set up on {drive}: ("About 30 seconds"); Start your AutoByteus. The separate 420 MB Linux download is gone.
  - The space line, the drive rule and about 10 GB are unchanged. The drive locks when step 2, now the download, starts.
  - The Your AutoByteus ⋯ menu no longer has Edit folders. Your AutoByteus sees every folder in Shared folders, and its note says so. Restart and the remove footnote stay.
  - For F-5: a Windows folder appears to AutoByteus as `/mnt/<drive>/<path>` (`D:\Tax 2025` → `/mnt/d/Tax 2025`). The UI shows the Windows path (design-spec B.6 C-W3, B.12).
- **Correction windows-engine-card-792 (2026-12-13).** The Solution Designer accepted the correction above and asked for one more under the same delegation (DEC-009, after DEC-014). On Windows the Computer Engine is the Linux build running inside Your AutoByteus. It does not bring WSL or AutoByteus. Its card and page now read as on Linux (UIS-W5); WSL and the Linux belong to the app's setup (the first start and the Your AutoByteus row's note). The card description, "How it works" and "What it brought to this PC" changed. VIS-008, 009, 010, 018 and 019 were retaken, and VIS-020 was added.

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Selected frontend application or product surface: the AutoByteus desktop app as the Windows app (`electron_internal` context in a simulated Windows PC)
- Pinned source commit or revision: `origin/personal@a8d348cd22` (checked at ticket start)
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`, default branch `personal`
- UI reference revision or commit: the integration commit on `personal` recorded in `product-ticket.md`. It is built on design base `2c44969c`, which includes shared-folders-808 and the DEC-006 correction.
- Ticket folder: `tickets/done/windows-first-run-792/`
- Baseline report path: the design repository's accepted baseline and the accepted shared-folders-808 design. No new bootstrap was needed (see `product-ticket.md`, Baseline check).

## Problem And Design Rationale

- **User problem and intent.** On Windows, AutoByteus runs in its own Linux (WSL), and the Windows app is only its window. A normal Windows user must get it set up with clicks only. Afterwards they must manage it the same way as on a Mac, without a separate Windows-only page.
  - The founder found round 1's "This PC" page strange, and its "A" badge too.
  - The founder's PC test showed that drive C: can be small and that AutoByteus should go on D: when possible.
- **Key UX decisions:**
  - **No This PC.** Folders are the Shared folders list (808). AutoByteus itself is the **Your AutoByteus** row in the Computer Engine's Computers list. The useful parts of This PC moved onto that row: version, disk used and drive on a second line; Restart in its ⋯ menu; how to remove it as a footnote in that menu.
  - **One first-start design.** 808's four-step screen (UIS-007) is used both by the reference page and by the app on the simulated PC.
  - **No badge or logo** above the setup and start screens.
  - **The space line names the drive.** A drive other than C: is offered first. Change is available until step 2 starts. C: is offered only if 10 GB stays free on it for Windows. Free space is checked before Windows asks for permission.
  - **Restart in Your AutoByteus's menu restarts only Your AutoByteus** (DEC-009, D-9). The engine restart stays where 808 has it (folder changes, Update), with its dialog naming the computers it closes (808 REQ-020, DEC-038).
- **Alternatives considered:**
  - A Restart button on the row: a third button next to Open. Not drawn.
  - Restarting the whole engine from the row: drawn in round 3, then rejected in D-9 because it closed other computers without naming them.
  - Hiding the Computer Engine on Windows: replaced by 808's "Needed on Windows".
  - Round 1's separate setup screen and This PC page: removed.

## Scope And Experience Goal

- User or actor: a normal Windows user (Windows 11, DEC-012), and Windows itself (its permission prompt, restart, and stopping WSL when unused).
- Context: the AutoByteus Windows app on a Windows PC, at its first opening and at later openings.
- Goal: set AutoByteus up once, on a drive with room, then use and manage it like on the Mac.
- Observable success:
  - setup ends at Settings → Extensions → Computer Engine, with Your AutoByteus Running on the chosen drive;
  - later openings show "Starting AutoByteus…" and then the app.
- In-scope surfaces and journeys:
  - the first start (UIS-007 as changed here);
  - the Your AutoByteus row and its menu;
  - Restart Your AutoByteus;
  - later openings (starting, updating, not responding);
  - the comparison page `/computers` (review aid, not product).
- Non-goals:
  - the failure screens the Solution Designer will brief later (virtualization off, no permission, managed PCs, weak internet);
  - Windows paths for Shared folders;
  - Windows' own UI, which is drawn only to walk the journeys;
  - the Mac and Linux start screens (unchanged);
  - the installer and uninstaller windows. They are drawn as part of the simulated PC; their wording is illustrative, not specified here.

## Related Requirements And Acceptance Criteria

| Behavior / Requirement / AC ID | UI/UX Obligation | Covered Journey / Surface / State |
| --- | --- | --- |
| DEC-001 | Clicks only; Windows' own prompt and restart are the only Windows steps | UXJ-W1; VIS-001…004 |
| DEC-002 | The app is the window to Your AutoByteus; the engine "Needed on Windows" | UIS-W2; VIS-008 |
| DEC-006 | Step 1 "Turn on WSL (Windows Subsystem for Linux)" and its line | UIS-W1; VIS-001 |
| DEC-009 D-8 | Drive rule: another drive first; C: only with 10 GB left; changeable until step 2 | UXJ-W1, UXJ-W2; VIS-002, 004…007 |
| DEC-009 D-9 | Restart in Your AutoByteus's menu restarts only Your AutoByteus; other computers keep running | UXJ-W3; VIS-010, 011 |
| DEC-009 D-10 | The remove note is the footnote of Your AutoByteus's menu | UIS-W2; VIS-009 |
| F-4 (measured), DEC-014 | About 10 GB on disk; one 2.3 GB download (AutoByteus with its own Linux), set up in about 30 s; ready about 9 s after start | UIS-W1; VIS-001, 004, 004b; `/computers` |
| 808 UXJ-009, TR-011 | Your AutoByteus row and reconnecting overlay (no Edit folders since the correction: it sees every Shared folder) | UIS-W2; VIS-008, 009, 011 |
| 808 REQ-020, DEC-038 | The engine restart dialog names the computers it closes (unchanged) | Unchanged — follows 808 |

## Visual Language

- Existing product language to preserve: Settings and the Extensions card exactly as in shared-folders-808. These keep their tokens: slate text, blue-600 primary buttons, 8 px rounded rows with slate-200 borders, the green Running dot, and the RowMenu popover. The first-start view keeps 808's step list.
- Layout structure and visual hierarchy:
  - **First start:** one centered column (max width 32 rem, `max-w-lg`) with the title (2xl semibold), then the lead (sm, slate-600), then the ordered steps, then a footer area. Only one footer item shows at a time: the ready line, the amber no-space alert, the drive line, or the drive fieldset.
  - **Later openings:** one centered line (base, medium, slate-700) above a 160 px thin bar. There is no logo.
- Grid, dimensions, spacing, and density:
  - The steps are 20 px apart. The footer starts 32 px below them.
  - Drive rows are 40 px tall, 12 px apart horizontally, in one bordered list (rounded-lg, slate-200, slate-100 dividers).
- Typography: the product font. Title 24/32 semibold. Step label 14 medium; step line 14/24. Drive line 12 slate-500; Change 12 medium blue-700. Drive legend 12 medium slate-600. Row detail line 12 slate-500 with tabular numbers.
- Color values and semantic roles:
  - Step status: done green-600, active blue-600, waiting slate-100/slate-500, problem amber-500.
  - No-space alert: amber-50 background, amber-200 border, amber-900 text.
  - A disabled drive row: slate-400 name, slate-500 reason, radio at 40 % opacity.
- Surfaces, borders, radii, shadows, elevation, and layering:
  - The dialogs are 808's alertdialog: white, rounded-lg, shadow-xl, over black/50.
  - The reconnecting overlay is 808's: white/85 with backdrop blur, z-70.
  - The menu footnote sits under the items, with a slate-100 top border.
- Controls, icons, imagery, and media assets:
  - Radio inputs for drives; Done (secondary) closes the list.
  - Check again is a secondary amber button.
  - No badge, logo or icon above the setup and start screens.
- Hover, active, focus, selected, disabled, validation, and feedback treatment:
  - Product focus rings (blue-500, 2 px).
  - A drive row that fits shows slate-50 on hover. Disabled drive rows show a not-allowed cursor and their reason.

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| WindowsFirstStartView | The first-start screen, shared by both entries | steps; ready; drive line (changeable / locked / no Change for one drive); drive list; no-space alert | `components/windows/WindowsFirstStartView.vue` |
| WindowsSetup | The Windows app's screen until Your AutoByteus answers | setup (WindowsFirstStartView); starting; restarting; updating; not responding | `components/server/WindowsSetup.vue`, `stores/windowsSetupStore.ts` |
| Your AutoByteus row (ComputersManager) | AutoByteus itself as a computer | detail line "Version {v} · {gb} GB on {drive}:"; menu note, Restart, footnote | `components/settings/sharedFolders/ComputersManager.vue` |
| RowMenu | Adds the optional `footnote` under the items | with or without footnote | `components/settings/sharedFolders/RowMenu.vue` |
| Restart Your AutoByteus dialog | Confirms the own restart (D-9) | default | `components/settings/sharedFolders/ComputerDialogs.vue` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-W1 | Windows user, PC with C: and D:, WSL off | AutoByteus just installed | Set up AutoByteus | Computer Engine page; Your AutoByteus Running on D: | DEC-001, 002, 006, 009 D-8 |
| UXJ-W2 | Windows user, PC without room | AutoByteus just installed | Learn what is needed; continue after freeing space | Setup continues from step 1 | DEC-009 D-8 |
| UXJ-W3 | Windows user, AutoByteus set up | Computer Engine page | Restart Your AutoByteus | Reconnected; other computers still running | DEC-009 D-9, TR-011 |
| UXJ-W4 | Windows user, later opening | App opened again | Use AutoByteus | The app after "Starting AutoByteus…" (or updating; or Restart AutoByteus if it doesn't answer) | DEC-002 |

## Journey Details

- **UXJ-W1** (VIS-001…004, 004b, 008):
  - The app opens to "Setting up your AutoByteus…" with four steps. The footer reads "Needs about 10 GB of free space on D:." with **Change**. The default is the drive other than C: with the most free space that fits.
  - About a second later Windows asks for permission (step 1 text as DEC-006). Yes leads to the step 1 line "Windows needs to restart once to finish…", with Restart now and Later.
  - The drive can be changed while step 1 waits (VIS-003).
  - Restart now restarts Windows. After sign-in the app opens by itself: "Welcome back. Setup continues." Step 1 is Done. After a 1.5 s pause, step 2 starts.
  - From step 2 the footer reads "Setting up on D: (about 10 GB)." with no Change (VIS-004).
  - Step 2, "Download your AutoByteus": "{done} of 2.3 GB · about {n} min left" with a progress bar, then "Done". AutoByteus and its own Linux are this one download (DEC-014).
  - Step 3, "Set up on D:": "About 30 seconds" (VIS-004b), then "Done". With no drive that fits, the label is "Set up".
  - Step 4: "Starting…" (about 9 s), then "Your AutoByteus is ready. Opening it…".
  - The app opens at Settings → Extensions → Computer Engine (VIS-008).
  - Alternate paths:
    - WSL is already on: step 1 reads "Already on" and step 2 starts after 1.5 s.
    - Later: "Restart your PC when you are ready. AutoByteus continues after it."
    - No at the prompt: "Windows didn't get your permission…" with Try again.
    - The drive list is open: setup waits before step 2 until Done.
    - Small C: (VIS-005): C: is disabled with "Would leave too little space for Windows".
    - Only C: with room (VIS-006): the line has no Change.
- **UXJ-W2** (VIS-007):
  - When no drive fits, the steps wait. Step 1 shows as waiting and Windows asks nothing.
  - The amber alert reads "Not enough free space" and "AutoByteus needs about 10 GB on one drive, and leaves at least 10 GB free on C: for Windows. Free up space, then check again." It lists each drive's free space and has **Check again**.
  - After space is freed, Check again finds a drive and asks for permission. If WSL is already done, setup continues.
- **UXJ-W3** (VIS-009…011):
  - The Your AutoByteus ⋯ menu shows its note "This app runs in it: it holds your agents and data, and sees every folder in Shared folders. It updates with the app.", then Restart, then the footnote "To remove AutoByteus, uninstall it in Windows Settings → Apps. You choose there whether your data is kept."
  - Restart opens "Restart Your AutoByteus?" with "This window reconnects by itself. Your other computers keep running." and "It takes about 15 seconds." Cancel or Restart.
  - Restart shows the reconnecting overlay "Your AutoByteus is restarting / This window reconnects by itself."
  - The overlay goes when it is back. Other computers stay Running, and no engine restart bar appears.
- **UXJ-W4** (VIS-012…014):
  - A later opening shows "Starting AutoByteus…" with an indeterminate bar for about 13 s (the Linux in about 4 s, then AutoByteus ready about 9 s later).
  - After an app update: "Updating AutoByteus to {version}…" with a percent, then Starting.
  - If it does not answer: "AutoByteus isn't responding" and "Restarting it usually helps. Your work is kept.", with Show details and Restart AutoByteus.

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-W1 | Windows first start (changes 808 UIS-007) | Windows app's first opening; reference page `/windows-first-start` | Set up; choose the drive | title, lead, four steps, footer (drive line / list / no-space / ready) | VIS-001…007, 016, 017 |
| UIS-W2 | Your AutoByteus row and menu (extends 808 UIS-007) | Settings → Extensions → Computer Engine → Computers | Open; restart | row with detail line; menu with note, items, footnote | VIS-008, 009, 018 |
| UIS-W3 | Restart Your AutoByteus dialog and reconnecting overlay | the row's menu → Restart | Confirm the restart | alertdialog; overlay (808 TR-011) | VIS-010, 011, 019 |
| UIS-W5 | Computer Engine card and page on Windows | Settings → Extensions → Computer Engine | Read what the engine does; manage folders and computers | card (808) with the Windows description; Needed on Windows; the extension's page: How it works, What it brought to this PC | VIS-008, 020 |
| UIS-W4 | Later-opening screens | Windows app's later openings | Wait, or recover | centered line and bar; not-responding block | VIS-012…014 |

## Interaction And State Transitions

| Transition ID | Surface / From State | User Action Or System Trigger | Immediate Feedback | Resulting State | Relevant Data Or Side Effect | Next Available Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-W1 | UIS-W1 drive line (step 1) | Change | The drive list opens; setup waits | Drive list | none | choose a drive; Done |
| TR-W2 | UIS-W1 drive list | Choose a drive that fits | The radio is selected | The line names the new drive after Done | the drive is kept for setup | Done |
| TR-W3 | UIS-W1 step 1 done | Step 2 (the download) starts | The line becomes "Setting up on {drive}: (about 10 GB)."; Change goes | Locked | setup on the chosen drive | none |
| TR-W4 | UIS-W1 no space | Check again | The drives are read again | A drive fits: Windows' prompt (or step 2); none: unchanged | none | Yes / No; Check again |
| TR-W5 | UIS-W2 menu | Restart | The dialog opens | UIS-W3 dialog | none | Cancel; Restart |
| TR-W6 | UIS-W3 dialog | Restart | The reconnecting overlay | Your AutoByteus Running again (about 15 s) | only Your AutoByteus restarts | none during; then the page |
| TR-W7 | UIS-W4 not responding | Restart AutoByteus | "Restarting AutoByteus…" | The app | Your AutoByteus restarts | none during |

## State Behavior

| Surface / State | Trigger | Required Presentation And Copy | Available Actions | Recovery Or Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-W1 default | first opening, a drive fits | "Needs about 10 GB of free space on D:." + Change (only with more than one drive) | Change | — | VIS-001, 003, 006 |
| UIS-W1 choosing | Change | legend "Set up AutoByteus on (needs about 10 GB)"; rows "Label (X:)" + "N GB free"; disabled rows with reason | radio; Done | Done | VIS-002, 005, 016, 017 |
| UIS-W1 locked | step 2 started | "Setting up on D: (about 10 GB)." | none | — | VIS-004, 004b |
| UIS-W1 no space | no drive fits | amber alert (copy in UXJ-W2); step 1 waiting; no prompt | Check again | free space, Check again | VIS-007 |
| UIS-W2 row | Windows | "With AutoByteus · used by this app" / "Version 1.6.0 · 9.2 GB on D:" | Open; ⋯ | — | VIS-008 |
| UIS-W2 menu | ⋯ | note; Restart; footnote | Restart | Esc / outside click | VIS-009, 018 |
| UIS-W3 | Restart | dialog; then overlay | Cancel; Restart | — | VIS-010, 011, 019 |
| UIS-W4 | later opening | "Starting AutoByteus…"; "Updating AutoByteus to {v}…"; not responding | Restart AutoByteus; Show details | — | VIS-012…014 |

## Content, Labels, Validation, And Feedback

- Product voice and wording conventions to follow: plain, short sentences; name the drive with its letter and colon; sizes as "about N GB". Chinese follows the zh-CN catalog conventions.
- Exact labels, headings, and action text (en / zh-CN):
  - `windowsFirstStart.size`: "Needs about {gb} GB of free space on {drive}:." / "{drive}: 盘需要约 {gb} GB 可用空间。"
  - `windowsFirstStart.sizeLocked`: "Setting up on {drive}: (about {gb} GB)." / "正在设置到 {drive}: 盘（约 {gb} GB）。"
  - `windowsFirstStart.changeDrive`: "Change" / "更改"
  - `windowsFirstStart.drive.legend`: "Set up AutoByteus on (needs about {gb} GB)"
  - `windowsFirstStart.drive.free`: "{gb} GB free"
  - `windowsFirstStart.drive.small`: "Too little free space"
  - `windowsFirstStart.drive.windows`: "Would leave too little space for Windows"
  - `windowsFirstStart.drive.done`: "Done"
  - `windowsFirstStart.step.linux`: "Turn on WSL (Windows Subsystem for Linux)" / "打开 WSL（适用于 Linux 的 Windows 子系统）"
  - `windowsFirstStart.step.download`: "Download your AutoByteus" / "下载你的 AutoByteus"
  - `windowsFirstStart.download.progress`: "{done} of {total} GB · about {minutes} min left" / "{done} / {total} GB · 约剩 {minutes} 分钟"
  - `windowsFirstStart.step.setup`: "Set up on {drive}:" / "设置到 {drive}: 盘"; `step.setupNoDrive`: "Set up" / "设置"
  - `windowsFirstStart.setup.progress`: "About 30 seconds" / "约 30 秒"
  - `windowsFirstStart.step.start`: "Start your AutoByteus" / "启动你的 AutoByteus"
  - `windowsFirstStart.waitsForSpace`: "Waits for free space" / "等待可用空间"
  - `windowsFirstStart.noSpace.title`: "Not enough free space"
  - `windowsFirstStart.noSpace.line`: "AutoByteus needs about {gb} GB on one drive, and leaves at least {reserve} GB free on C: for Windows. Free up space, then check again."
  - `windowsFirstStart.checkAgain`: "Check again"
  - `computers.ownDetail`: "Version {version} · {gb} GB on {drive}:" / "版本 {version} · 在 {drive}: 盘占用 {gb} GB"
  - `computers.ownMenuNote`: "This app runs in it: it holds your agents and data, and sees every folder in Shared folders. It updates with the app." / "本应用在其中运行：它保存着你的智能体和数据，并能看到“共享文件夹”中的所有文件夹。它随应用一起更新。"
  - `computers.ownRestart`: "Restart" / "重启"
  - `computers.ownRemoveNote`: "To remove AutoByteus, uninstall it in Windows Settings → Apps. You choose there whether your data is kept."
  - `computers.ownRestartDialog.title`: "Restart Your AutoByteus?" / "重启你的 AutoByteus？"
  - `computers.ownRestartDialog.body`: "This window reconnects by itself. Your other computers keep running."
  - `computers.ownRestartDialog.time`: "It takes about 15 seconds." / "大约需要 15 秒。"
  - `computers.restartDialog.own` (808, Windows line of the engine restart): "Your AutoByteus restarts too; this window reconnects by itself." This removes the conflicting "(about a minute)".
  - Computer Engine card description on Windows (the extension's text, `windowsDescription` in the simulated node): "Runs computers for you and your agents in a small Linux virtual machine inside Your AutoByteus on this PC. Set up with Your AutoByteus at its first start. Each kind of computer downloads its image the first time (about 1.2 GB, or 2.3 GB with AutoByteus)." / "在这台电脑上你的 AutoByteus 内的一个小型 Linux 虚拟机中为你和你的智能体运行计算机。在第一次启动时随你的 AutoByteus 一起设置。每种计算机第一次使用时下载它的镜像（约 1.2 GB，带 AutoByteus 的为 2.3 GB）。"
  - The engine's page on Windows (the extension's own page, English only, as on the Mac and Linux):
    - "How it works": "Computers run in a small Linux virtual machine inside Your AutoByteus on this PC. It starts with the first computer and stops when none is running. It sees only your AutoByteus-Shared folder, the folders you add to Shared folders, and each computer's own workspace. A computer sees only the folders it was given, with the access you chose."
    - "What it brought to this PC": "Everything is kept in this extension's own folder inside Your AutoByteus. Uninstalling AutoByteus removes it." Then the Linux engine's list, as on Linux: Lima 2.3.1; Ubuntu 26.04 cloud image; Docker Engine 29.10.2; Docker CLI 29.10.2, each with its licence and source.
    - It no longer mentions WSL, AutoByteus itself or your data.
  - The later-opening texts are `windowsSetup.starting`, `restarting`, `updating` and `notAnswering.*`, as in the catalogs.
- Empty, error, and recovery messages: the no-space alert, and the not-responding block.

### Form And Input Validation

| Field / Control | Input Type | Required | Validation Rule | Validation Trigger | Exact Message |
| --- | --- | --- | --- | --- | --- |
| Drive | radio | one | fits: free ≥ 10 GB; for C:, free − 10 GB ≥ 10 GB | shown on render | "Too little free space" / "Would leave too little space for Windows" (row disabled) |

## Responsive And Platform Behavior

| Viewport Or Context | Range Or Condition | Layout And Navigation Changes | Interaction Changes |
| --- | --- | --- | --- |
| Windows app window | desktop window, 1200×780 in the references | centered column | none |
| Mac, Linux | — | Unchanged — follows baseline (no first start, no Your AutoByteus row) | — |
| Phone | — | N/A (Windows desktop only) | — |

## Accessibility And Keyboard Behavior

- Accessibility target: the existing product's.
- Focus order:
  - drive line → Change → radios → Done;
  - menu items in order;
  - the dialog's Cancel, then Restart.
- Keyboard interaction:
  - the radios use arrow keys within one name group;
  - Esc closes the menu and the dialog.
- Roles, names, states, and live announcements:
  - the drive list is a `fieldset` with a `legend`;
  - the steps are an ordered list with progress bars (`role=progressbar` with value);
  - the no-space block is `role=alert`; the ready line and later-opening screens are `role=status`;
  - the dialog is `role=alertdialog` with its title as label; the overlay is `role=status`.
- Contrast: the slate-500 and amber-900 text is as in 808. A disabled drive's reason stays slate-500.

## Motion And Transitions

- Motion: progress bar width eases over 500 ms, the indeterminate bar slides over 1.4 s, and spinners as in 808.
- Durations and easing: as the existing product.
- Reduced-motion behavior: no spinning or sliding; the bar shows at reduced opacity.

## Data, Contract, And Mock Boundaries

| Boundary / Data | UI Dependency | UI Reference Behavior | Production Behavior Required Or Still Unknown |
| --- | --- | --- | --- |
| Drives and free space | drive line, list, no-space alert | from the simulated PC (`prototype/windows-pc/windowsPcWorld.ts`) | read from Windows; whether removable or network drives are offered is unknown |
| Setup sizes and times | step lines, footer | one 2.3 GB download, set up in "about 30 seconds", about 10 GB on disk, about 9 s to ready (F-4, DEC-014). The reference shortens the set-up step to 5 s | measured again with the release build |
| Your AutoByteus version and disk | row detail line | from the PC state (1.6.0, 9.2 GB, drive) | from Your AutoByteus |
| Restart Your AutoByteus | dialog, overlay | scripted (about 13 s), other computers untouched | restart of the WSL distribution only, not the engine's other computers |
| Shared folder paths | Shared folders list | Mac paths (808) | Windows paths: later brief (F-5). The UI shows the Windows path; AutoByteus sees it as `/mnt/<drive>/<path>` (`D:\Tax 2025` → `/mnt/d/Tax 2025`). Your AutoByteus sees every folder in the list |
| Windows' surfaces | permission prompt, restart, Settings → Storage / Apps | drawn by `/windows/pc` | Windows' own |

## Final Visual Reference Inventory

All 1440×900 unless noted. The PC references show the Windows app (1200×780) on a simulated Windows 11 desktop. The desktop, taskbar and Windows' prompts are context and not specified.

| Visual ID | Journey / Surface / State | Viewport | Image Path | Requirements-Defining Visible Details | Explicitly Illustrative Fixture Content Or Permitted Variation |
| --- | --- | --- | --- | --- | --- |
| VIS-001 | UIS-W1 default, no badge | 1440 | `visual-references/VIS-001-first-start-drive-D.png` | no badge; steps; "Needs about 10 GB of free space on D:." + Change | window chrome of the reference page |
| VIS-002 | UIS-W1 choosing | 1440 | `visual-references/VIS-002-first-start-change-drive.png` | legend, rows, free space, Done | drive labels and free space |
| VIS-003 | UXJ-W1 restart asked, drive changeable | 1440 | `visual-references/VIS-003-pc-restart-asked-drive-changeable.png` | Restart now / Later; Change still offered | desktop |
| VIS-004 | UIS-W1 locked | 1440 | `visual-references/VIS-004-pc-setup-locked-on-D.png` | Welcome back; step 2 "Download your AutoByteus" with "{done} of 2.3 GB · about {n} min left"; step 3 "Set up on D:"; "Setting up on D: (about 10 GB)." | progress value, minutes |
| VIS-004b | UIS-W1 setting up | 1440 | `visual-references/VIS-004b-pc-setting-up-on-D.png` | steps 1 and 2 Done; step 3 "Set up on D:" with "About 30 seconds" | — |
| VIS-005 | UIS-W1 small C: | 1440 | `visual-references/VIS-005-pc-small-C-disabled.png` | C: disabled with reason; D: chosen | free space values |
| VIS-006 | UIS-W1 only C: | 1440 | `visual-references/VIS-006-pc-only-C-no-change.png` | line on C: without Change | — |
| VIS-007 | UIS-W1 no space | 1440 | `visual-references/VIS-007-pc-no-space-waits.png` | step 1 waiting; amber alert; Check again; no prompt | free space value |
| VIS-008 | UIS-W2 row | 1440 | `visual-references/VIS-008-computer-engine-your-autobyteus-row.png` | Needed on Windows; the Windows engine description (UIS-W5); empty Shared folders; Your AutoByteus with detail line; "How it works" begins | version, size, Mac-style path (F-5) |
| VIS-009 | UIS-W2 menu | 1440 | `visual-references/VIS-009-your-autobyteus-menu.png` | note (sees every folder in Shared folders); Restart; footnote; no Edit folders | — |
| VIS-010 | UIS-W3 dialog | 1440 | `visual-references/VIS-010-restart-your-autobyteus-dialog.png` | title, body, time, Cancel/Restart | the page behind (the VIS-008 page) |
| VIS-011 | UIS-W3 overlay | 1440 | `visual-references/VIS-011-restart-reconnecting.png` | overlay copy | page behind |
| VIS-012 | UIS-W4 starting | 1440 | `visual-references/VIS-012-later-opening-starting.png` | "Starting AutoByteus…" and bar; no logo | bar position |
| VIS-013 | UIS-W4 updating | 1440 | `visual-references/VIS-013-later-opening-updating.png` | "Updating AutoByteus to 1.6.1…" with percent | version, percent |
| VIS-014 | UIS-W4 not responding | 1440 | `visual-references/VIS-014-not-responding.png` | title, line, Show details, Restart AutoByteus | — |
| VIS-015 | `/computers` comparison (review aid, full page) | 1440 full | `visual-references/VIS-015-computers-comparison.png` | not product UI; records the comparison as approved | all |
| VIS-020 | UIS-W5 engine page on Windows | 1440 | `visual-references/VIS-020-computer-engine-page-windows.png` | How it works; What it brought to this PC with its intro line and the Linux engine's list; no WSL, no AutoByteus itself | versions and releases in the list |
| VIS-016 | UIS-W1 choosing, Chinese | 1440 | `visual-references/VIS-016-zh-first-start-change-drive.png` | zh copy | as VIS-002 |
| VIS-017 | UIS-W1 small C:, Chinese | 1440 | `visual-references/VIS-017-zh-pc-small-C-disabled.png` | zh copy | as VIS-005 |
| VIS-018 | UIS-W2 menu, Chinese | 1440 | `visual-references/VIS-018-zh-your-autobyteus-menu.png` | zh copy | as VIS-009 |
| VIS-019 | UIS-W3 dialog, Chinese | 1440 | `visual-references/VIS-019-zh-restart-your-autobyteus-dialog.png` | zh copy | as VIS-010 |

This ticket supersedes these details of shared-folders-808's Windows references (VIS-037…046, 065, 066):
- the space line "Needs about 8 GB of free space on C:." (now names the drive, 10 GB);
- the "A" badge above the title.
Everything else in them stands.

## Linked UI Reference Evidence

- Runnable UI reference: the design repository `personal`, routes `/windows`, `/windows/pc`, `/windows-first-start` and `/computers`.
- Ticket record: `product-ticket.md`
- Run instructions: `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm dev --port <port> --host 127.0.0.1`. Open `/windows` and pick a PC; the first card is UXJ-W1.
- Relevant supporting artifacts: `design-review-notes.md` (rounds 1–3); interim screens `review-round-1/…3/`
- Relevant journey, transition, or scenario IDs: UXJ-W1…W4, TR-W1…W7; PC profiles home_off, home_on, small_c, c_only, no_space, set_up, not_answering, updated
- Mocked boundaries and limitations: see Data, Contract, And Mock Boundaries.

## Implementation Fidelity Boundary

- Exact behavior and visible design to preserve:
  - the step list and copy;
  - the drive rule and when the drive locks;
  - the space check before the permission prompt;
  - no badge or logo;
  - the row's detail line;
  - the menu's items and footnote;
  - Restart restarts only Your AutoByteus, with the dialog and overlay;
  - the engine restart is unchanged.
- UI reference state, fixtures, and simulated mechanisms that do not prescribe production architecture: the simulated PC (`/windows/pc`), its localStorage state, the frame plugin, the scripted timings.
- Fixture content or visible details allowed to vary: version numbers, sizes measured at release, drive labels and free space, progress values, example folders and computers.
- Permitted responsive or platform variation: the window size.
- Existing design-system constraints: shared-folders-808's components and tokens.

## Out Of Scope

- Failure screens (virtualization off, no permission, managed PC, weak internet, Windows too old) are left for the Solution Designer's later brief.
- Windows paths for Shared folders (F-5).
- Removable or network drives.
- The installer and uninstaller windows. They are drawn only as context.

## Open Decisions And Risks

- The sizes and times are from one PC; they may change with the release build.
- The 10 GB Windows reserve on C: is a design value accepted in D-8.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed to define the approved experience has an applicable final visual reference: `Yes` (the WSL-already-on, Later and No paths reuse VIS-001/003 layouts with the copy above)
- Every section covers the affected scope or is marked `Unchanged — follows baseline` or `N/A`: `Yes`
- Recorded visual, content, responsive, accessibility, and motion values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality and contain no unintended placeholders, generic starter styling, clipping, overlap, or visual drift: `Yes`
- Every visible detail is requirements-defining unless an explicit illustrative or permitted-variation entry says otherwise: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Design repository artifact and visual-reference paths agree with this specification: `Yes`
