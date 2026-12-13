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
  - SR-011: DEC-017 (the window's same-computer features on Windows: only shared folders can be picked; no Reset server data), DEC-018 (Your AutoByteus's own desktop and browser); UC-B10, UC-B11, REQ-B12, REQ-B13; design-spec DS-B3 (Remove), DS-B4 (follow the app's release).
  - SR-014: design-spec B.12 item 5 (which window, the failed update's title, Windows paths) and DS-B12 (DEC-019, DEC-020: phones and other devices on Windows).
  - SR-017 and DEC-021: design-spec B.12 item 6, the setup's failure screens (UC-B8, REQ-B8, AC-B9).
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
- **Correction windows-own-desktop-792 (2026-12-13).** Design round 2 of the solution (SR-011: DEC-017, DEC-018; design-spec DS-B3, DS-B4, C-W3), asked by the Solution Designer under the same delegation. The changes:
  - **Your AutoByteus has its own screen (DEC-018).** On Windows, the node desktop tile in a conversation's Computers tab is titled "Your AutoByteus", next to the agents' computers (UIS-W6). It is the existing tile: View only by default, with Control. Agents browse in computers; the app's Browser tab is unchanged.
  - **Runtime sign-in opens there.** On Windows, a runtime's sign-in (Codex, Grok) opens in Your AutoByteus's browser. The waiting line names that browser, with **Open its screen** (UIS-W7).
  - **Folder picker (DEC-017, REQ-B12).** On Windows, a folder chosen for a workspace, an application, a skill source or an integration import must be inside AutoByteus-Shared or a shared folder. Any other folder is refused with "Share this folder first" and a link to the Shared folders list (UIS-W8).
  - **A failed update (DS-B4, UIS-W4).** If an update fails, the not-responding screen says which update didn't finish, with Show details and **Continue**, which opens the older version. The Windows not-responding screen never has Reset server data (DEC-017).
  - **Remove that Windows still holds (DS-B3, UIS-W9).** When Windows cannot let go of a removed folder at once, the folder stays in the list, greyed, with "Removed. AutoByteus can still see this folder until it restarts." It goes when Your AutoByteus restarts.
  - **Consequences of DEC-014, made in this correction.** Your AutoByteus is the Linux the engine runs in, not a computer of the engine:
    - it is not counted as a running computer;
    - the engine restart and the engine update no longer restart it, and their dialogs lose the "Your AutoByteus restarts too" line;
    - the restart bar's later line is 808's `later`;
    - with no agent computer running, the engine status reads "Stopped: starts when a computer starts".
  - VIS-008, 009, 010, 018, 019 and 020 were retaken. VIS-021…031 and VIS-026b were added.
- **Correction windows-sr014-792 (2026-12-13).** The Solution Designer's result correction of windows-own-desktop-792 (SR-014, design-spec B.12 item 5 and DS-B12), with two additions: SR-017 (B.12 item 6) and DEC-021. All are under DEC-009's delegation. The changes:
  - **Which window (SR-014 item 1).** The "Your AutoByteus" tile title, the sign-in line with Open its screen, and the folder picker's refusal belong only to the Windows app's own window: the window on Your AutoByteus (`isEmbeddedWindow`, Windows). A Windows app window on a Docker node or another node keeps today's tile, today's sign-in line and today's picker. The reference had keyed them on "the app runs on Windows".
  - **The failed update has its own title (SR-014 item 2):** "The update didn’t finish". Body, details and Continue are unchanged.
  - **The still-seen line (SR-014 item 3)** names Your AutoByteus: "Removed. Your AutoByteus can still see this folder until it restarts."
  - **Windows paths (SR-014 item 4).** The Shared folders list, the picker's refusal and the engine page show the full Windows path (`D:\Tax 2025`, `C:\Users\Mia\Documents\Contracts`, `C:\Users\Mia\AutoByteus-Shared`), never `~` or `/mnt/…`. This settles F-5 for this ticket.
  - **The setup's failure screens (SR-017, DEC-021).** These use only the two accepted patterns, with no new component:
    - **The PC can't run it** (before the steps): the "Not enough free space" block, with its own title and line, for virtualization off, Windows too old (Check again) and an Arm PC (no action). Nothing is asked or downloaded.
    - **A step stops** (as "Windows didn't get your permission"): the step's line takes the place of its progress, with Try again. Copy details is added when the cause is technical.
    - WSL refused adds a sentence for work PCs.
    - When WSL reports its virtualization error, the failing step's line adds "Virtualization may be turned off in your PC's BIOS settings."
  - **Phones and other devices on Windows (DS-B12, DEC-019, DEC-020).**
    - **In WSL's NAT (its default):** Phone access shows a setup card in place of the no-network line. The card has three steps the user does once: two `.wslconfig` lines with Copy and a warning, a firewall command with Copy, and **Restart WSL and AutoByteus**, which asks first.
    - **State lines:** "Saved. WSL needs a restart to use it." while the setting waits; "Windows did not turn on mirrored networking on this PC." after a restart that didn't apply it.
    - **Nodes:** local-network visibility and the pairing Allow prompt say "Other devices on your Wi-Fi can't reach Your AutoByteus yet." with **Set it up**, and offer no Allow.
    - **A Docker node on the PC** shows the same card.
    - **In mirrored:** Allow is offered directly, and the Wi-Fi code adds the firewall step as help.
  - Baseline: Phone Setup was first brought up to the source (`phone-setup-baseline-refresh-792`, accepted and integrated at `personal` `7bad7bde`). The card builds on that refreshed baseline.
  - Retaken: VIS-024, 025, 026, 026b, 028, 029 and 030. Added: VIS-032…058.
- **Correction windows-docker-card-792 (2026-12-13, SR-019).** The Solution Designer accepted windows-sr014-792 with one correction to the card in a Docker node's window. The SD approved it under DEC-009's delegation (design-spec DS-B12 at `7d5be09095`). The changes:
  - **Lead.** In a Docker node's window, the card's lead says what is missing: "AutoByteus can't see this PC's networks yet, so it can't list the ways to reach {name}. Do these steps once; they work for every AutoByteus on this PC." Docker Desktop already publishes the node's port on Windows. The own window keeps its lead.
  - **Port.** The firewall step names Your AutoByteus's port in every window. The reference already did this: both windows read the port of the embedded entry (Your AutoByteus). The product's port is 29695, the desktop's fixed loopback port. The "docker" node is at `localhost:8001`. In the PC profile "with a Docker node", Your AutoByteus is at `127.0.0.1:29695`, so both windows show 29695 (VIS-054, VIS-059). In the other profiles the reference's own mock server stands in for Your AutoByteus at 4391 (VIS-047). The port is illustrative.
  - The SD's answers: a Docker node's published port needs no Hyper-V rule; "saved" versus "not turned on" comes from comparing the `.wslconfig` change time with WSL's VM start time, so nothing is remembered. The copy and the three layout decisions of windows-sr014-792 are confirmed.
  - Retaken: VIS-054. Added: VIS-059, VIS-060.

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Selected frontend application or product surface: the AutoByteus desktop app as the Windows app (`electron_internal` context in a simulated Windows PC)
- Pinned source commit or revision: `origin/personal@a8d348cd22` (checked at ticket start); Phone Setup and the Nodes local network refreshed to `origin/personal@631ac539d6` (`phone-setup-baseline-refresh-792`) before windows-sr014-792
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
  - later openings (starting, updating, not responding, update failed);
  - Your AutoByteus's screen in Computers, runtime sign-in, the folder-picker refusal and the still-seen row (windows-own-desktop-792);
  - the setup's failure screens, Windows paths, and which window shows Your AutoByteus's lines (windows-sr014-792);
  - the comparison page `/computers` (review aid, not product).
- Non-goals:
  - setup failures beyond B.12 item 6 (for example a PC managed by policy that blocks WSL with no prompt);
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
| 808 REQ-020, DEC-038 | The engine restart dialog names the computers it closes; on Windows it no longer lists Your AutoByteus | UIS-W3; VIS-031 |
| DEC-018, UC-B11, REQ-B13 | Your AutoByteus's screen in Computers; runtime sign-in in its browser | UXJ-W5, UXJ-W6; VIS-021…023, 027 |
| DEC-017, UC-B10, REQ-B12 | Only a folder inside AutoByteus-Shared or a shared folder can be used; others are refused with a link to the list; no Reset server data | UXJ-W7, UXJ-W4; VIS-024, 028, 026 |
| DS-B4 | Updating line; a failed update keeps the older version, with Continue | UXJ-W4; VIS-013, 026, 026b, 030 |
| DS-B3 | A removed folder that Windows still holds stays visible until Your AutoByteus restarts | UXJ-W8; VIS-025, 029 |
| B.12 item 5 (SR-014) | Your AutoByteus's tile, sign-in line and folder refusal only in its own window; the failed update's title; Windows paths in full | UXJ-W5…W8, UXJ-W11; VIS-024…026, 028…030, 032…034 |
| B.12 item 6 (SR-017), DEC-021, UC-B8, REQ-B8, AC-B9 | The PC can't run it: a notice before the steps; a stopped step: its line, Try again, Copy details; the work-PC sentence; the virtualization line | UXJ-W9, UXJ-W10; VIS-035…046 |
| DS-B12, DEC-019, DEC-020, UC-B12, AC-B15, SR-019 | NAT: the setup card (own node and a Docker node on the PC, with the Docker lead), the restart and its lines; Nodes NAT line without Allow; mirrored: Allow offered directly, firewall help | UXJ-W12…W14; VIS-047…060 |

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
| WindowsFirstStartView | The first-start screen, shared by both entries | steps (a step can be `problem` with its own line); ready; drive line (changeable / locked / no Change for one drive); drive list; no-space alert; the PC can't run it (same block, own title and line, Check again or no action) | `components/windows/WindowsFirstStartView.vue`, `prototype/windows-pc/firstStartSteps.ts` |
| WindowsSetup | The Windows app's screen until Your AutoByteus answers | setup (WindowsFirstStartView, with Try again and Copy details on a stopped step); starting; restarting; updating; not responding | `components/server/WindowsSetup.vue`, `stores/windowsSetupStore.ts` |
| Your AutoByteus row (ComputersManager) | AutoByteus itself as a computer | detail line "Version {v} · {gb} GB on {drive}:"; menu note, Restart, footnote | `components/settings/sharedFolders/ComputersManager.vue` |
| RowMenu | Adds the optional `footnote` under the items | with or without footnote | `components/settings/sharedFolders/RowMenu.vue` |
| Restart Your AutoByteus dialog | Confirms the own restart (D-9) | default | `components/settings/sharedFolders/ComputerDialogs.vue` |
| Your AutoByteus tile (ComputersPanel) | The node desktop tile, titled in the Windows app's own window (`managedComputersStore.yourAutoByteusWindow`) | View only / Control (existing) | `components/workspace/tools/ComputersPanel.vue` |
| Sign-in waiting line (AgentRuntimeRow) | Names Your AutoByteus's browser in the Windows app's own window; Open its screen | waiting | `components/settings/agent-runtimes/AgentRuntimeRow.vue`, `composables/useGoToComputer.ts` |
| WindowsFolderPick | Windows' folder picker, then the refusal for a folder that isn't shared; only in the Windows app's own window | picking; refused (full Windows path) | `components/windows/WindowsFolderPick.vue`, `stores/windowsFolderPickStore.ts`, `plugins/12.windows-folder-pick.client.ts` |
| Still-seen row (SharedFoldersPanel) | A removed folder Windows still holds | greyed, no actions | `components/settings/sharedFolders/SharedFoldersPanel.vue`, `stores/sharedFoldersStore.ts` |
| WindowsSetup update failed | The not-responding block for a failed update | its own title, body, details, Continue |
| WslNetworkSetupCard (new) | Phone access on Windows while WSL runs NAT: three steps | default; saved; not turned on; restarting; confirmation | `components/settings/phone/WslNetworkSetupCard.vue`, `utils/phoneAccess/wslFirewallCommand.ts` |
| PhonesPanel | Shows the card for `blockedReason === 'wsl_nat'`, in place of the blocked line and the ways | NAT; otherwise as the baseline | `components/settings/phone/PhonesPanel.vue`, `stores/phoneAccessStore.ts`, `utils/phoneAccess/phoneConnectionWays.ts` |
| PhoneCodeBlock | Firewall help under a Wi-Fi code in mirrored mode | mirrored Wi-Fi code; otherwise as the baseline | `components/settings/phone/PhoneCodeBlock.vue` |
| LocalNetworkVisibility, LocalAllowPrompt | The NAT line with Set it up; no Allow | NAT; otherwise as the baseline | `components/settings/nodes/…`, `stores/privateNetworkNodesStore.ts` (`wslNat`) |
| WindowsSetup restarting WSL | "Restarting WSL and AutoByteus…" over the page, which stays mounted | — | `components/server/WindowsSetup.vue`, `stores/windowsSetupStore.ts`, `app.vue` | `components/server/WindowsSetup.vue`, `stores/windowsSetupStore.ts` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-W1 | Windows user, PC with C: and D:, WSL off | AutoByteus just installed | Set up AutoByteus | Computer Engine page; Your AutoByteus Running on D: | DEC-001, 002, 006, 009 D-8 |
| UXJ-W2 | Windows user, PC without room | AutoByteus just installed | Learn what is needed; continue after freeing space | Setup continues from step 1 | DEC-009 D-8 |
| UXJ-W3 | Windows user, AutoByteus set up | Computer Engine page | Restart Your AutoByteus | Reconnected; other computers still running | DEC-009 D-9, TR-011 |
| UXJ-W4 | Windows user, later opening | App opened again | Use AutoByteus | The app after "Starting AutoByteus…" (or updating; or Restart AutoByteus if it doesn't answer; or Continue on the older version if the update fails) | DEC-002, DS-B4, DEC-017 |
| UXJ-W5 | Windows user, in a conversation | Computers tab | See and use Your AutoByteus's screen | The tile "Your AutoByteus", View only, with Control | DEC-018 |
| UXJ-W6 | Windows user, runtime not signed in | Settings → Agent Runtimes, Codex "Not signed in" | Sign in to the runtime | Codex "Signed in" after finishing on Your AutoByteus's screen | DEC-018, UC-B11 |
| UXJ-W7 | Windows user, picking a folder | New workspace (or application, skill source, integration import) → Windows' folder picker | Use a folder | A folder inside AutoByteus-Shared or a shared folder is used; another is refused | DEC-017, REQ-B12 |
| UXJ-W8 | Windows user, a file in a shared folder is open in a Windows program | Shared folders list | Remove the folder | The folder stays greyed with the still-seen line until Your AutoByteus restarts | DS-B3 |
| UXJ-W9 | Windows user whose PC can't run it (virtualization off, Windows 10, Arm processor) | AutoByteus just installed | Learn why; fix it if they can | Setup continues after Check again finds the PC ready; an Arm PC has nothing to do | SR-017, DEC-021 |
| UXJ-W10 | Windows user, a setup step stops (download, damaged download, set up, C: running low, start) | Setup in progress | Finish setup | Try again goes on from the stopped step to ready | SR-017, DEC-021 |
| UXJ-W12 | Windows user, WSL in NAT (the default) | Nodes → Phone Setup | Connect a phone | The setup card; after the steps and the restart, Phone Setup's ways (UXJ-W13) | DS-B12, DEC-019 |
| UXJ-W13 | Windows user, mirrored networking on | Nodes → Phone Setup → Same Wi-Fi or LAN | Connect a phone over Wi-Fi | "Allow and show QR code" at once; the code with the firewall help | DS-B12 |
| UXJ-W14 | Technical user with a Docker node on the PC | Nodes → Open on the Docker node → Phone Setup; or Manage Nodes in NAT | Connect a phone; make this node visible; pair | The same setup card; Nodes says the Wi-Fi can't reach Your AutoByteus yet, with Set it up | DEC-020, DS-B12 |
| UXJ-W11 | Windows user with a Docker node or another node in the node list | Nodes → Open on that node | Use that node in its own window | The window shows today's tile, sign-in line and picker for that node; Your AutoByteus's lines stay in the app's own window | B.12 item 5 |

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
  - If the update fails (VIS-026, 026b, 030): the bar stops and the same block shows its own title, "The update didn't finish", with "The update to 1.6.1 didn't finish. Continue opens version 1.6.0; your work is kept.", Show details and **Continue** (in place of Restart AutoByteus). The details name the app version, the step where the update stopped, and what is kept. Continue shows "Starting AutoByteus…", then the app at the older version.
  - The Windows screen never has Reset server data: on Windows it would delete Your AutoByteus's agents and data (DEC-017).
- **Which window (windows-sr014-792).** UXJ-W5, W6 and W7's Your AutoByteus behavior holds only in the Windows app's own window, the one on Your AutoByteus. That is the condition `ComputersManager.vue` already uses (`isEmbeddedWindow && !nodeSharesThisComputer` with the app on Windows); the reference names it `managedComputersStore.yourAutoByteusWindow`. A window on another node is UXJ-W11.
- **UXJ-W5** (VIS-021, 023):
  - In a conversation's Computers tab, the agents' computers come first (for example "Research Assistant's computer"), then the node desktop tile titled **Your AutoByteus**. Your AutoByteus is not listed again as a computer tile.
  - The tile is the existing node desktop tile: View only by default, with Control, and the same expand and focus behavior.
  - Open on the Your AutoByteus row (Settings → Computer Engine) also leads here and focuses that tile.
- **UXJ-W6** (VIS-022, 023, 027):
  - Codex reads "Not signed in". Sign in starts its sign-in, and the row's waiting line reads "Finish signing in to Codex in Your AutoByteus's browser. Its screen is in Computers.", with **Open its screen** and Cancel.
  - Open its screen goes to the last conversation's Computers tab with the Your AutoByteus tile focused (UXJ-W5). The user takes Control there to finish the sign-in page.
  - Back in Settings → Agent Runtimes, the row reads "Signed in" when the runtime confirms.
- **UXJ-W7** (VIS-024, 028):
  - The picker is Windows' own folder dialog (a stand-in in the reference).
  - A folder inside AutoByteus-Shared or inside a folder of the Shared folders list (not missing) is used, as on the Mac.
  - Any other folder opens the dialog "Share this folder first": the chosen path in full Windows form (`C:\Users\Mia\Documents\Contracts`), "AutoByteus can use a Windows folder only after you share it. Add it in Settings → Extensions → Computer Engine → Shared folders.", the link **Open Shared folders**, then Cancel and **Choose another folder**.
  - Open Shared folders closes the dialog and opens Settings → Extensions → Computer Engine. Choose another folder opens the picker again. Cancel ends the pick, as cancelling Windows' dialog does.
- **UXJ-W8** (VIS-025, 029):
  - Remove works as in 808 (its confirm and, with agent computers running, its restart bar).
  - When Windows cannot let go of the folder at once, the folder stays in the list, greyed (slate-500 name, slate-400 path, a slate-100 icon), with no actions and the line "Removed. Your AutoByteus can still see this folder until it restarts."
  - It leaves the list when Your AutoByteus restarts (its row's Restart, or the next opening).
- **UXJ-W9** (VIS-035…037, 041):
  - The PC is checked before setup asks anything, as free space is. When it can't run Your AutoByteus, the steps wait (step 1 waiting, no permission prompt). In place of the drive line, the amber block shows the check's title and line:
    - virtualization off: "Virtualization is turned off on this PC", with **Check again**;
    - Windows too old: "This version of Windows is too old", with **Check again**;
    - an Arm PC: "This PC isn't supported yet", with no action.
  - Nothing is downloaded and nothing on the PC changes (DEC-021).
  - Check again checks the PC again. If it is ready now, setup goes on as at a first opening: the space check, then Windows' permission (or step 2 when WSL is on). Otherwise the block stays as it is.
- **UXJ-W10** (VIS-038…040, 042, 043):
  - A step that stops turns amber. Its line takes the place of its progress (no bar) and says what happened, with **Try again**. When the cause is technical it also has **Copy details**, the link style of the not-responding screen. The raw text is never shown inline. Copy details copies the starter's text and shows "Copied".
  - The lines:
    - Download: "The download didn't finish…" (Try again continues where it stopped); "The download was damaged…" (Try again downloads the damaged part again).
    - Set up: "Setting up on D: didn't finish. Nothing was left half set up."; "Stopped so that C: keeps at least 5 GB free for Windows…" (no Copy details).
    - Start: "Your AutoByteus didn't start."
  - Try again goes on from the stopped step. The earlier steps stay Done and the drive stays locked.
  - When WSL's answer carries its virtualization error (`HCS_E_HYPERV_NOT_INSTALLED`, 0x80370102), the failing step's line adds "Virtualization may be turned off in your PC's BIOS settings." It goes on whichever step's WSL answer carries the code: Set up (`wsl --import` first starts WSL's VM) or Start. The reference's profile shows it on Set up. Try again fails the same way until virtualization is on. It is a fallback; the check before the steps normally stops setup first (the SD, spec `ce83acc9f6`).
  - The two C: guards are separate (the SD): about 10 GB is kept free on C: when the drive is chosen, before setup; C_BELOW_5_GB is the hard stop during setup when C: fills from elsewhere.
  - WSL refused (UXJ-W1's No) reads "Windows didn't get your permission. AutoByteus needs it to turn on Linux. On a work PC, your IT department may need to turn on WSL."
- **UXJ-W12** (VIS-047…051, 057):
  - Phone Setup on Windows with WSL in NAT shows the setup card in place of the no-network line. The four ways are hidden: none of them can reach the node until the steps are done. Phone access and Connected phones stay.
  - The card:
    - title "Let other devices reach {node}" (the panel's node name), with the amber warning icon;
    - the lead "For now, Windows lets only this PC reach it. Do these steps once; they work for every AutoByteus on this PC.";
    - **1** "Add these two lines to %USERPROFILE%\.wslconfig:", with the two lines in a code box and Copy. Below, in slate-500, the warning "This changes networking for all of WSL on this PC, including Docker Desktop and your own Linux. Microsoft recommends it; you can undo it by removing the lines.";
    - **2** "Allow AutoByteus in WSL’s firewall: run this once in PowerShell as administrator:", with the `New-NetFirewallHyperVRule …` command (Your AutoByteus's port) and Copy;
    - **3** the primary button **Restart WSL and AutoByteus**.
  - Copy turns into "Copied" with a check for about 2 s.
  - When `.wslconfig` asks for mirrored but WSL still runs NAT, step 3 begins with "Saved. WSL needs a restart to use it." (VIS-049).
  - Restart WSL and AutoByteus first asks "Restart WSL and AutoByteus?" with "Your other WSL Linux programs and Docker Desktop will stop once.", Cancel and Restart (VIS-048).
  - Restart covers the window with "Restarting WSL and AutoByteus…" and the thin bar (VIS-050). The page stays mounted underneath. When Your AutoByteus answers again (about 15 s), the user is back on Phone Setup:
    - mirrored running: the ways show (UXJ-W13);
    - still NAT: the card's step 3 reads "Windows did not turn on mirrored networking on this PC." in amber, and Restart stays offered (VIS-051).
- **UXJ-W13** (VIS-052, 053):
  - With mirrored networking, the Same Wi-Fi or LAN way is ready as soon as the node reports a Wi-Fi/LAN address and the network is allowed; no check from the PC is needed.
  - When the network is not allowed yet, the tab shows the existing question "Allow phones on this network?" with "Allow and show QR code" at once (VIS-052). It does not wait for a refusal.
  - After Allow, the code shows. Under its footnote: "Phone can’t connect? Check the firewall step:", the command on one line (truncated, full text on hover) and Copy (VIS-053).
- **UXJ-W14** (VIS-054…056, 058…060):
  - A Docker node on the PC uses the PC's network, so in NAT its window's Phone Setup shows the same card ("Let other devices reach docker"); one setup serves every node on the PC. Its lead says what is missing: "AutoByteus can't see this PC's networks yet, so it can't list the ways to reach docker. …" (Docker Desktop already publishes the node's port). The firewall step names Your AutoByteus's port, the same as in the own window (VIS-054, VIS-059, VIS-060).
  - Manage Nodes in NAT: "Visible on my local network" is off and cannot be turned on. Below its help, the line "Other devices on your Wi-Fi can’t reach Your AutoByteus yet." with the link **Set it up**, which opens Nodes → Phone Setup (VIS-055).
  - Pairing by an address on the Wi-Fi, where the baseline would ask "Allow and pair", shows the same line with Set it up and Cancel, and no Allow (VIS-056).
- **UXJ-W11** (VIS-034):
  - Nodes → Open on a node opens the Windows app's window on that node, titled "AutoByteus — {node}".
  - That window has no "Your AutoByteus" tile title, its sign-in line is today's (a remote node shows "Status only"), and its folder picker is today's dialog with no refusal.
  - The app's own window is unchanged.

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-W1 | Windows first start (changes 808 UIS-007) | Windows app's first opening; reference page `/windows-first-start` | Set up; choose the drive | title, lead, four steps, footer (drive line / list / no-space / ready) | VIS-001…007, 016, 017 |
| UIS-W2 | Your AutoByteus row and menu (extends 808 UIS-007) | Settings → Extensions → Computer Engine → Computers | Open; restart | row with detail line; menu with note, items, footnote | VIS-008, 009, 018 |
| UIS-W3 | Restart Your AutoByteus dialog and reconnecting overlay | the row's menu → Restart | Confirm the restart | alertdialog; overlay (808 TR-011) | VIS-010, 011, 019 |
| UIS-W5 | Computer Engine card and page on Windows | Settings → Extensions → Computer Engine | Read what the engine does; manage folders and computers | card (808) with the Windows description; Needed on Windows; the extension's page: How it works, What it brought to this PC | VIS-008, 020 |
| UIS-W4 | Later-opening screens | Windows app's later openings | Wait, or recover | centered line and bar; not-responding block (no Reset server data); update-failed block with Continue | VIS-012…014, 026, 026b, 030 |
| UIS-W6 | Your AutoByteus tile | a conversation → Computers tab | See Your AutoByteus's screen; take Control | the agents' computer tiles, then the node desktop tile titled "Your AutoByteus" | VIS-021, 023 |
| UIS-W7 | Runtime sign-in waiting line on Windows | Settings → Agent Runtimes → a runtime's Sign in | Open its screen | waiting line; Open its screen; Cancel | VIS-022, 027 |
| UIS-W8 | Folder not shared dialog | any folder picker in the Windows app | Choose a shared folder | alertdialog: title, path, body, link, Cancel, Choose another folder | VIS-024, 028 |
| UIS-W10 | First start, the PC can't run it / a step stops (changes UIS-W1) | Windows app's first opening | Learn why; Check again / Try again | the no-space block's place: title, line, Check again; a stopped step: amber, its line, Try again, Copy details | VIS-035…046 |
| UIS-W11 | WSL network setup card | Nodes → Phone Setup on Windows, WSL in NAT (own window, or a Docker node's window) | Do the three steps; Restart WSL and AutoByteus | card in place of the no-network line; ways hidden | VIS-047…051, 054, 057, 059, 060 |
| UIS-W12 | Mirrored Wi-Fi way | Phone Setup → Same Wi-Fi or LAN | Allow and show QR code | as the baseline, with Allow offered directly and the firewall help under the code | VIS-052, 053 |
| UIS-W13 | Nodes NAT line | Manage Nodes → Local network; pair by address | Set it up | slate line with amber icon and link; switch off and disabled; no Allow | VIS-055, 056, 058 |
| UIS-W9 | Still-seen row | Settings → Extensions → Computer Engine → Shared folders | Know the folder is still seen | greyed row under the added folders, no actions | VIS-025, 029 |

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
| TR-W8 | UIS-W4 updating | The update fails | The bar stops | Update-failed block | the older version stays | Show details; Continue |
| TR-W9 | UIS-W4 update failed | Continue | "Starting AutoByteus…" | The app at the older version | none | the app |
| TR-W10 | UIS-W7 waiting | Open its screen | The last conversation opens | Computers tab, Your AutoByteus tile focused (UIS-W6) | none | Control; back to Settings |
| TR-W11 | UIS-W7 waiting | The user finishes on Your AutoByteus's screen | none on that screen | The row reads "Signed in" | runtime signed in | — |
| TR-W12 | Windows' folder picker | Choose a folder not inside a shared folder | The dialog opens, Cancel focused | UIS-W8 | nothing is used | Open Shared folders; Cancel; Choose another folder |
| TR-W13 | UIS-W8 | Choose another folder / Open Shared folders / Cancel | The dialog closes | the picker again / the Computer Engine page / the pick ends unused | none | — |
| TR-W14 | Shared folders, Remove confirm | Remove, and Windows cannot let go at once | The row turns grey with the line | UIS-W9 | the folder is no longer shared; it is still seen until restart | 808's restart bar when agent computers run |
| TR-W15 | UIS-W9 | Your AutoByteus restarts | The row goes | The list without it | — | — |
| TR-W16 | UIS-W10 PC can't run it | Check again | The PC is checked again | Ready: the space check, then the prompt (or step 2); not ready: unchanged | none | Check again |
| TR-W17 | UIS-W10 stopped step | Try again | The step turns active again (blue, its progress) | Setup goes on from that step | a download continues where it stopped; a damaged part downloads again | — |
| TR-W18 | UIS-W10 stopped step | Copy details | "Copied" toast | unchanged | the starter's text (with WSL's own error) on the clipboard | Try again |
| TR-W19 | UIS-W11 | Copy (step 1 or 2) | The button reads "Copied" with a check, about 2 s | unchanged | the lines or the command on the clipboard | — |
| TR-W20 | UIS-W11 | Restart WSL and AutoByteus | The confirmation | dialog | none | Cancel; Restart |
| TR-W21 | UIS-W11 confirmation | Restart | "Restarting WSL and AutoByteus…" over the window (every app window hears it; another window's card shows "Restarting…") | mirrored: UIS-W12; still NAT: the not-turned-on line | Your AutoByteus stops cleanly, `wsl --shutdown`, it starts again | — |
| TR-W22 | UIS-W12, not allowed | Allow and show QR code | The button is busy | The code with the firewall help; the allowed switch | the network is allowed (today's PUT) | Close; Copy |
| TR-W23 | UIS-W13 | Set it up | Nodes → Phone Setup opens | UIS-W11 | none | — |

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
| UIS-W4 update failed | the update stops | title; update-failed body; details (three lines) | Show details / Hide details; Copy details; Continue | Continue | VIS-026, 026b, 030 |
| UIS-W5 engine status | no agent computer running | "Stopped: starts when a computer starts" (Your AutoByteus does not count) | — | — | VIS-008 |
| UIS-W6 | Windows, node desktop available | tile titled "Your AutoByteus" after the agents' computers | View only / Control | — | VIS-021, 023 |
| UIS-W7 | Sign in on Windows | waiting line (Your AutoByteus's browser) | Open its screen; Cancel | Cancel; or "Sign-in didn't finish. Try again." | VIS-022, 027 |
| UIS-W8 | a folder not inside a shared folder | dialog copy below; the chosen path | Open Shared folders; Cancel; Choose another folder | Esc = Cancel | VIS-024, 028 |
| UIS-W9 | Remove, Windows still holds the folder | greyed row with the still-seen line | none | restart of Your AutoByteus | VIS-025, 029 |
| UIS-W10 PC can't run it | virtualization off / Windows too old / Arm | amber block (title, line); step 1 waiting; no prompt | Check again (not on Arm) | — | VIS-035…037, 044 |
| UIS-W10 stopped step | a step fails | amber step with its line (no bar) | Try again; Copy details (not for C: below 5 GB) | Try again | VIS-038…043, 045 |
| UIS-W1 WSL refused | No at the prompt | the line with the work-PC sentence | Try again | — | VIS-046 |
| UIS-W11 default | NAT, nothing saved | three steps | Copy; Restart WSL and AutoByteus | — | VIS-047, 054, 057, 059, 060 |
| UIS-W11 saved | `.wslconfig` asks for mirrored, WSL runs NAT | "Saved. WSL needs a restart to use it." | Restart | Restart | VIS-049 |
| UIS-W11 not turned on | still NAT after a restart the card asked for | amber "Windows did not turn on mirrored networking on this PC." | Restart | — | VIS-051 |
| UIS-W11 restarting | Restart confirmed | full-window "Restarting WSL and AutoByteus…"; another window's button "Restarting…", disabled | none | — | VIS-050 |
| UIS-W12 | mirrored | Allow offered directly; firewall help under the Wi-Fi code | Allow and show QR code; Copy | — | VIS-052, 053 |
| UIS-W13 | NAT | Nodes line; switch disabled; no Allow | Set it up; Cancel (pairing) | — | VIS-055, 056, 058 |
| 808 engine restart and update dialogs, Windows | Restart now / Update | 808's copy without the Your AutoByteus line | as 808 | as 808 | VIS-031 |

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
  - Removed in windows-own-desktop-792: `computers.restartDialog.own` ("Your AutoByteus restarts too…") and `sharedFolders.restartBar.laterOwn`. The engine restart and update no longer restart Your AutoByteus; the restart bar uses 808's `sharedFolders.restartBar.later`.
  - `computers.yourAutoByteus` (the tile's title): "Your AutoByteus" / "你的 AutoByteus"
  - `settings.agentRuntimes.signIn.waitingYourAutoByteus`: "Finish signing in to {name} in Your AutoByteus’s browser. Its screen is in Computers." / "请在你的 AutoByteus 的浏览器中完成 {name} 的登录。它的屏幕在“电脑”中。"
  - `settings.agentRuntimes.signIn.openScreen`: "Open its screen" / "打开它的屏幕"
  - `windowsFolderPick.title`: "Share this folder first" / "请先共享这个文件夹"
  - `windowsFolderPick.body`: "AutoByteus can use a Windows folder only after you share it. Add it in Settings → Extensions → Computer Engine → Shared folders." / "AutoByteus 只能使用你共享过的 Windows 文件夹。请在 设置 → 扩展 → 计算机引擎 → 共享文件夹 中添加它。"
  - `windowsFolderPick.openList`: "Open Shared folders" / "打开共享文件夹"
  - `windowsFolderPick.again`: "Choose another folder" / "选择其他文件夹"; Cancel is the product's "Cancel" / "取消"
  - `sharedFolders.stillSeen`: "Removed. Your AutoByteus can still see this folder until it restarts." / "已移除。在你的 AutoByteus 重启之前，它仍能看到这个文件夹。"
  - `windowsSetup.updating`: "Updating AutoByteus to {version}…" / "正在将 AutoByteus 更新到 {version}…" (existing)
  - `windowsSetup.updateFailed.body`: "The update to {version} didn’t finish. Continue opens version {current}; your work is kept." / "更新到 {version} 没有完成。点“继续”会打开 {current} 版本，你的工作会保留。"
  - `windowsSetup.updateFailed.title`: "The update didn’t finish" / "更新没有完成"
  - `windowsSetup.updateFailed.continue`: "Continue" / "继续"
  - Update-failed details (from the starter, illustrative wording): "AutoByteus 1.6.1 (Windows app)"; "Your AutoByteus: update from 1.6.0 to 1.6.1 stopped at step 2 of 3 (importing the new version)"; "Kept: version 1.6.0 on D:, with your agents and data".
  - Computer Engine card description on Windows (the extension's text, `windowsDescription` in the simulated node): "Runs computers for you and your agents in a small Linux virtual machine inside Your AutoByteus on this PC. Set up with Your AutoByteus at its first start. Each kind of computer downloads its image the first time (about 1.2 GB, or 2.3 GB with AutoByteus)." / "在这台电脑上你的 AutoByteus 内的一个小型 Linux 虚拟机中为你和你的智能体运行计算机。在第一次启动时随你的 AutoByteus 一起设置。每种计算机第一次使用时下载它的镜像（约 1.2 GB，带 AutoByteus 的为 2.3 GB）。"
  - The engine's page on Windows (the extension's own page, English only, as on the Mac and Linux):
    - "How it works": "Computers run in a small Linux virtual machine inside Your AutoByteus on this PC. It starts with the first computer and stops when none is running. It sees only your AutoByteus-Shared folder, the folders you add to Shared folders, and each computer's own workspace. A computer sees only the folders it was given, with the access you chose."
    - "What it brought to this PC": "Everything is kept in this extension's own folder inside Your AutoByteus. Uninstalling AutoByteus removes it." Then the Linux engine's list, as on Linux: Lima 2.3.1; Ubuntu 26.04 cloud image; Docker Engine 29.10.2; Docker CLI 29.10.2, each with its licence and source.
    - It no longer mentions WSL, AutoByteus itself or your data.
  - The later-opening texts are `windowsSetup.starting`, `restarting`, `updating` and `notAnswering.*`, as in the catalogs. `windowsSetup.restartingWsl`: "Restarting WSL and AutoByteus…" / "正在重启 WSL 和 AutoByteus…".
  - Windows paths (C-W3): the full Windows path in every visible place, `D:\Tax 2025`, `C:\Users\<name>\AutoByteus-Shared`; a drive root reads `C:\`. Never `~` or `/mnt/…`.
  - SR-017 (en / zh-CN, design-spec B.12 item 6 at `ce83acc9f6`):
    - `windowsFirstStart.blocked.VIRTUALIZATION_OFF.title`: "Virtualization is turned off on this PC" / "此电脑已关闭虚拟化"; `.line`: "AutoByteus runs in a small virtual machine, which needs virtualization. Turn it on in your PC's firmware (BIOS) settings, often called Intel VT-x, AMD-V or SVM, then check again." / "AutoByteus 运行在一个小型虚拟机中，需要虚拟化。请在电脑的固件（BIOS）设置中开启它（通常叫 Intel VT-x、AMD-V 或 SVM），然后再次检查。"
    - `windowsFirstStart.blocked.WINDOWS_TOO_OLD.title`: "This version of Windows is too old" / "此 Windows 版本太旧"; `.line`: "AutoByteus needs Windows 11. Update Windows, then check again." / "AutoByteus 需要 Windows 11。请更新 Windows，然后再次检查。"
    - `windowsFirstStart.blocked.NOT_X64.title`: "This PC isn't supported yet" / "暂不支持此电脑"; `.line`: "AutoByteus for Windows needs a PC with an Intel or AMD processor. PCs with an Arm processor aren't supported yet." / "Windows 版 AutoByteus 需要 Intel 或 AMD 处理器的电脑，暂不支持 Arm 处理器的电脑。"
    - `windowsFirstStart.failure.DOWNLOAD_FAILED`: "The download didn't finish. Check your internet connection; Try again continues where it stopped." / "下载没有完成。请检查网络连接；点“重试”会从中断处继续。"
    - `windowsFirstStart.failure.ARCHIVE_MISMATCH`: "The download was damaged. Try again downloads the damaged part again." / "下载的文件已损坏。点“重试”会重新下载损坏的部分。"
    - `windowsFirstStart.failure.IMPORT_FAILED`: "Setting up on {drive}: didn't finish. Nothing was left half set up." / "在 {drive}: 盘上的设置没有完成，没有留下未完成的内容。"
    - `windowsFirstStart.failure.C_BELOW_5_GB`: "Stopped so that C: keeps at least 5 GB free for Windows. Free up space on C:, then try again." / "已停止，以便 C: 盘为 Windows 保留至少 5 GB 空间。请清理 C: 盘后重试。"
    - `windowsFirstStart.failure.START_FAILED`: "Your AutoByteus didn't start." / "你的 AutoByteus 没有启动。"
    - `windowsFirstStart.failure.virtualization` (added to the failing step's line): "Virtualization may be turned off in your PC's BIOS settings." / "电脑的 BIOS 设置中可能关闭了虚拟化。" (zh joins without a space)
    - `windowsFirstStart.linux.refused`: "Windows didn't get your permission. AutoByteus needs it to turn on Linux. On a work PC, your IT department may need to turn on WSL." / "…如果这是工作电脑，可能需要你的 IT 部门来开启 WSL。"
    - Actions reuse `windowsFirstStart.checkAgain` ("Check again" / 「再次检查」), `windowsFirstStart.tryAgain` ("Try again" / 「重试」) and `windowsSetup.notAnswering.copyDetails` ("Copy details" / 「复制详情」).
  - DS-B12 (`localization/messages/{en,zh-CN}/windowsNetworkSetup.ts`):
    - `windowsNetwork.title`: "Let other devices reach {name}" / "让其他设备连接到 {name}"
    - `windowsNetwork.lead`: "For now, Windows lets only this PC reach it. Do these steps once; they work for every AutoByteus on this PC." / "目前 Windows 只允许这台电脑访问它。下面的步骤只需做一次，对这台电脑上的所有 AutoByteus 都有效。"
    - `windowsNetwork.leadDocker` (the card in a Docker node's window): "AutoByteus can't see this PC's networks yet, so it can't list the ways to reach {name}. Do these steps once; they work for every AutoByteus on this PC." / "AutoByteus 还看不到这台电脑的网络，所以无法列出连接到 {name} 的方式。下面的步骤只需做一次，对这台电脑上的所有 AutoByteus 都有效。"
    - `windowsNetwork.step1`: "Add these two lines to %USERPROFILE%\.wslconfig:"; the lines `[wsl2]` / `networkingMode=mirrored`
    - `windowsNetwork.step1Warning`: "This changes networking for all of WSL on this PC, including Docker Desktop and your own Linux. Microsoft recommends it; you can undo it by removing the lines."
    - `windowsNetwork.step2`: "Allow AutoByteus in WSL’s firewall: run this once in PowerShell as administrator:"; the command `New-NetFirewallHyperVRule -Name AutoByteus -DisplayName AutoByteus -Direction Inbound -VMCreatorId '{40E0AC32-46A5-438A-A0B2-2B479E8F2E90}' -Protocol TCP -LocalPorts <port>`
    - `windowsNetwork.restart`: "Restart WSL and AutoByteus" / "重启 WSL 和 AutoByteus"; `.restarting`: "Restarting…"
    - `windowsNetwork.saved`: "Saved. WSL needs a restart to use it."; `.notTurnedOn`: "Windows did not turn on mirrored networking on this PC."
    - `windowsNetwork.copy` / `.copied`: "Copy" / "Copied" (「复制」/「已复制」)
    - `windowsNetwork.confirm.title`: "Restart WSL and AutoByteus?"; `.body`: "Your other WSL Linux programs and Docker Desktop will stop once."; `.cancel`: "Cancel"; `.restart`: "Restart"
    - `windowsNetwork.nodes.notYet`: "Other devices on your Wi-Fi can’t reach Your AutoByteus yet." / "你 Wi-Fi 上的其他设备暂时还无法连接到你的 AutoByteus。"; `.setUp`: "Set it up" / "去设置"
    - `windowsNetwork.firewallHelp`: "Phone can’t connect? Check the firewall step:"
    - The zh-CN text of every key is in the catalog; the en text above is normative.
- Empty, error, and recovery messages: the no-space alert, the not-responding block, the update-failed block, the folder-not-shared dialog and the still-seen line.

### Form And Input Validation

| Field / Control | Input Type | Required | Validation Rule | Validation Trigger | Exact Message |
| --- | --- | --- | --- | --- | --- |
| Drive | radio | one | fits: free ≥ 10 GB; for C:, free − 10 GB ≥ 10 GB | shown on render | "Too little free space" / "Would leave too little space for Windows" (row disabled) |
| Picked folder (Windows) | Windows' folder dialog | one | inside AutoByteus-Shared, or inside a Shared folders entry that is not missing | on choosing | UIS-W8 dialog (title and body above) |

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
  - the dialog's Cancel, then Restart;
  - the folder-not-shared dialog: Open Shared folders, Cancel (focused on open), Choose another folder;
  - the sign-in waiting line: Open its screen, then Cancel.
- Keyboard interaction:
  - the radios use arrow keys within one name group;
  - Esc closes the menu and the dialog.
- Roles, names, states, and live announcements:
  - the drive list is a `fieldset` with a `legend`;
  - the steps are an ordered list with progress bars (`role=progressbar` with value);
  - the no-space block is `role=alert`; the ready line and later-opening screens are `role=status`;
  - the dialog is `role=alertdialog` with its title as label; the overlay is `role=status`;
  - the folder-not-shared dialog is `role=alertdialog`, labelled by its title and described by its body;
  - the still-seen line is `role=status`; the update-failed block keeps the not-responding block's roles;
  - the Your AutoByteus tile's name is its title.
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
| Shared folder paths | Shared folders list, picker refusal | a Windows PC world for the user "Mia" (`useWindowsPaths()` in `prototype/shared-folders/sharedFoldersWorld.ts`): C:, D:, E: (missing), the picker stand-in with This PC and drive labels | the Windows path in full (C-W3 converts it); AutoByteus sees it as `/mnt/<drive>/<path>` (F-5 settled) |
| Windows' surfaces | permission prompt, restart, Settings → Storage / Apps | drawn by `/windows/pc` | Windows' own |
| Your AutoByteus's screen | UIS-W6 tile | the existing node desktop tile with its illustrative picture (`windows_own` / `windows_own_computer` presets of `prototype/computers/computersWorld.mjs`) | the image's own desktop in its Linux, reachable only through AutoByteus (REQ-B13) |
| Runtime sign-in | UIS-W7 | in the Windows app, Codex starts "Not signed in" and is signed in after 8 status reads (`node-settings-fixtures.mjs`); nothing is drawn on the tile | the runtime's sign-in page in Your AutoByteus's browser |
| Folder picker | UIS-W8 | a design-only stand-in for Windows' dialog (`SystemFolderPicker`) with Mac-style paths; the check uses AutoByteus-Shared and the Shared folders list | Windows' dialog; the Linux path of the chosen shared folder (C-W3, F-5) |
| Remove that Windows still holds | UIS-W9 | the folder "Scans" is held (`HELD_BY_WINDOWS` in `stores/sharedFoldersStore.ts`); cleared when Your AutoByteus restarts | when both unmounts fail (DS-B3) |
| PC checks and setup failures | UIS-W10 | PC profiles on `/windows` (`pcCheck`, `setupFails`, `virtualizationOffUnchecked`); each failure happens once, then Try again goes on (virtualization off fails every time); Copy details copies illustrative text | the starter's checks (build, processor, virtualization) and its error codes and messages (design-spec B.12 item 6, DEC-021) |
| WSL networking | UIS-W11…W13 | the PC state's `wslNetworking` / `wslNetworkingRequested` / `mirroredUnsupported`; the frame answers `getYourAutoByteusInfo` and `restartWsl`; the simulated PC applies mirrored at the restart; the node's `/remote-access/network` reports `wslNetworking` and, in NAT, no addresses | `wslinfo --networking-mode` at each start; `your-autobyteus:get-info` (`wslNetworkingRequested`); `your-autobyteus:restart-wsl` (stop, `wsl --shutdown`, start). The product tells "saved" from "not turned on" by comparing the `.wslconfig` change time with WSL's VM start time (get-info `wslConfigNewerThanVm`, SR-019); nothing is remembered. The reference keeps its simulation on the PC state |
| Firewall port | UIS-W11, W12 | Your AutoByteus's port (the embedded entry's) in every window: 29695 in the profile "with a Docker node" (both windows, VIS-054/059), 4391 where the reference's mock server stands in for Your AutoByteus (VIS-047). Never the Docker node's port (`localhost:8001`). Illustrative | Your AutoByteus's fixed port (29695); a Docker node's published port needs no Hyper-V rule |
| Docker node on the PC | UXJ-W14 | PC profile "AutoByteus set up, with a Docker node" (scenario `nodes_user`: "docker" at `localhost:8001`) | recognized as `local_container`; on Windows, this computer's addresses come from `this-computer:addresses` (IR4-F4); not drawn |
| A failed update | UIS-W4 | PC profile "The app was just updated, but the update fails" stops at 56 % | the starter's failure; its message goes in the details (DS-B4) |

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
| VIS-021 | UIS-W6 Computers tab | 1440 | `visual-references/VIS-021-computers-tab-your-autobyteus.png` | "Research Assistant's computer", then the tile "Your AutoByteus"; no Your AutoByteus computer tile | the conversation, the screen pictures |
| VIS-022 | UIS-W7 waiting | 1440 | `visual-references/VIS-022-sign-in-waiting-your-autobyteus.png` | waiting line naming Your AutoByteus's browser; Open its screen; Cancel | other runtimes' rows |
| VIS-023 | UIS-W6 after Open its screen | 1440 | `visual-references/VIS-023-your-autobyteus-screen.png` | the Computers tab with the Your AutoByteus tile focused, View only | screen picture, conversation |
| VIS-024 | UIS-W8 | 1440 | `visual-references/VIS-024-folder-not-shared.png` | title, the full Windows path, body, Open Shared folders, Cancel, Choose another folder | the folder |
| VIS-025 | UIS-W9 | 1440 | `visual-references/VIS-025-removed-still-seen.png` | greyed "Scans" row with "Removed. Your AutoByteus can still see this folder until it restarts.", no actions; Windows paths; 808's restart bar (an agent computer runs) | folder names, paths |
| VIS-026 | UIS-W4 update failed | 1440 | `visual-references/VIS-026-update-failed.png` | the title "The update didn’t finish", update-failed body, Show details, Continue; no Reset server data | versions |
| VIS-026b | UIS-W4 update failed, details | 1440 | `visual-references/VIS-026b-update-failed-details.png` | the details block with its three lines and Copy details | versions, step wording |
| VIS-031 | 808 engine restart dialog on Windows | 1440 | `visual-references/VIS-031-engine-restart-dialog-windows.png` | 808's dialog naming the agent computer it closes; no Your AutoByteus line | computer names |
| VIS-027 | UIS-W7, Chinese | 1440 | `visual-references/VIS-027-zh-sign-in-waiting-your-autobyteus.png` | zh copy | as VIS-022 |
| VIS-028 | UIS-W8, Chinese | 1440 | `visual-references/VIS-028-zh-folder-not-shared.png` | zh copy | as VIS-024 |
| VIS-029 | UIS-W9, Chinese | 1440 | `visual-references/VIS-029-zh-removed-still-seen.png` | zh copy | as VIS-025 |
| VIS-030 | UIS-W4 update failed, Chinese | 1440 | `visual-references/VIS-030-zh-update-failed.png` | zh copy | as VIS-026 |
| VIS-032 | Shared folders on Windows | 1440 | `visual-references/VIS-032-shared-folders-windows-paths.png` | `C:\Users\Mia\AutoByteus-Shared`, `D:\Tax 2025`, `D:\Archive\Scans`, `E:\Photos 2019` (Missing) | names, the user name |
| VIS-033 | VIS-032, Chinese | 1440 | `visual-references/VIS-033-zh-shared-folders-windows-paths.png` | zh copy; same paths | as VIS-032 |
| VIS-034 | UXJ-W11 node window | 1440 | `visual-references/VIS-034-node-window.png` | the app's window on another node, "AutoByteus — Prototype Remote Node", over the app's own window | the node |
| VIS-035 | UIS-W10 virtualization off | 1440 | `visual-references/VIS-035-virtualization-off.png` | steps waiting; amber block title, line, Check again; no prompt | — |
| VIS-036 | UIS-W10 Windows too old | 1440 | `visual-references/VIS-036-windows-too-old.png` | as VIS-035 with its copy | — |
| VIS-037 | UIS-W10 Arm PC | 1440 | `visual-references/VIS-037-pc-not-supported.png` | block without an action | the drive on the line |
| VIS-038 | UIS-W10 download stopped | 1440 | `visual-references/VIS-038-download-failed.png` | step 2 amber with its line; Try again; Copy details | — |
| VIS-039 | UIS-W10 damaged download | 1440 | `visual-references/VIS-039-download-damaged.png` | as VIS-038 with its line | — |
| VIS-040 | UIS-W10 set up stopped | 1440 | `visual-references/VIS-040-setup-failed.png` | step 3 amber "Setting up on D: didn't finish…"; Try again; Copy details | drive |
| VIS-041 | UIS-W10 C: below 5 GB | 1440 | `visual-references/VIS-041-c-below-5-gb.png` | step 3 line; Try again only | — |
| VIS-042 | UIS-W10 start stopped | 1440 | `visual-references/VIS-042-start-failed.png` | step 4 "Your AutoByteus didn't start."; Try again; Copy details | — |
| VIS-043 | UIS-W10 virtualization line | 1440 | `visual-references/VIS-043-virtualization-line.png` | step 3 line with the added BIOS sentence | which step carries it (Set up or Start) |
| VIS-044 | VIS-035, Chinese | 1440 | `visual-references/VIS-044-zh-virtualization-off.png` | zh copy, 「再次检查」 | — |
| VIS-045 | VIS-038, Chinese | 1440 | `visual-references/VIS-045-zh-download-failed.png` | zh copy, “重试” quotes | — |
| VIS-046 | UIS-W1 WSL refused | 1440 | `visual-references/VIS-046-wsl-refused-work-pc.png` | the line with the work-PC sentence; Try again | — |
| VIS-047 | UIS-W11 default | 1440 | `visual-references/VIS-047-setup-card.png` | title, lead, three steps, code boxes with Copy, warning, Restart; ways hidden; Phone access and Connected phones kept | node name, port |
| VIS-048 | UIS-W11 confirmation | 1440 | `visual-references/VIS-048-restart-wsl-confirm.png` | title, body, Cancel, Restart | — |
| VIS-049 | UIS-W11 saved | 1440 | `visual-references/VIS-049-setup-card-saved.png` | "Saved. WSL needs a restart to use it." above Restart | port |
| VIS-050 | UIS-W11 restarting | 1440 | `visual-references/VIS-050-restarting-wsl.png` | "Restarting WSL and AutoByteus…" with the bar | bar position |
| VIS-051 | UIS-W11 not turned on | 1440 | `visual-references/VIS-051-not-turned-on.png` | amber line above Restart | port |
| VIS-052 | UIS-W12 Allow | 1440 | `visual-references/VIS-052-mirrored-allow.png` | the Wi-Fi tab with the question and Allow and show QR code, offered without a refusal | node name |
| VIS-053 | UIS-W12 code | 1440 | `visual-references/VIS-053-mirrored-code-firewall-help.png` | the code; under the footnote, the firewall help with the one-line command and Copy | QR, timer, port |
| VIS-054 | UXJ-W14 Docker node | 1440 | `visual-references/VIS-054-docker-node-setup-card.png` | the card in the Docker node's window ("Let other devices reach docker"), the Docker lead, the firewall step with Your AutoByteus's port | node name, port |
| VIS-055 | UIS-W13 visibility | 1440 | `visual-references/VIS-055-nodes-not-yet.png` | switch Off (disabled); the line with Set it up | the node list |
| VIS-056 | UIS-W13 pairing | 1440 | `visual-references/VIS-056-pair-not-yet.png` | the line with Set it up and Cancel in place of Allow and pair | the address |
| VIS-057 | VIS-047, Chinese | 1440 | `visual-references/VIS-057-zh-setup-card.png` | zh copy | as VIS-047 |
| VIS-058 | VIS-055, Chinese | 1440 | `visual-references/VIS-058-zh-nodes-not-yet.png` | zh copy, no space before 「去设置」 | as VIS-055 |
| VIS-059 | UXJ-W14, own window, same profile | 1440 | `visual-references/VIS-059-own-window-docker-profile.png` | the own window in the profile "with a Docker node": its lead, and the firewall step with the same port as VIS-054 | node name, port |
| VIS-060 | VIS-054, Chinese | 1440 | `visual-references/VIS-060-zh-docker-node-setup-card.png` | zh Docker lead | as VIS-054 |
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
- Relevant journey, transition, or scenario IDs: UXJ-W1…W8, TR-W1…W15; PC profiles home_off, home_on, small_c, c_only, no_space, virtualization_off, windows_too_old, arm_pc, download_fails, download_damaged, setup_fails, c_fills_up, start_fails, virtualization_unknown, set_up, not_answering, updated, update_fails, wsl_saved, wsl_unsupported, wsl_mirrored, docker_node. UXJ-W12 uses set_up (NAT), wsl_saved and wsl_unsupported; UXJ-W13 wsl_mirrored (or wsl_saved after the restart); UXJ-W14 docker_node and set_up. UXJ-W5…W8 use set_up (Research Assistant's computer runs) or home_on; the folder held by Windows is "Scans".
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
  - the engine restart and update do not restart Your AutoByteus and do not mention it; Your AutoByteus does not count as a running computer;
  - the Your AutoByteus tile in Computers, the sign-in waiting line with Open its screen;
  - the shared-folder check on every folder picker, and the refusal dialog with its link;
  - the still-seen row;
  - the update-failed block with its own title and Continue; no Reset server data on Windows;
  - Your AutoByteus's lines only in the app's own window; Windows paths in full;
  - the PC checks before anything is asked; the stopped-step line in place of progress, Try again from that step, Copy details only for technical causes;
  - the setup card in NAT for the own node and a Docker node on the PC, its three steps, the confirmation and the two state lines; the page kept under the restart screen;
  - mirrored: Wi-Fi ready on allowed without a probe, Allow offered directly, firewall help under the Wi-Fi code;
  - Nodes in NAT: no Allow, the line and Set it up.
- UI reference state, fixtures, and simulated mechanisms that do not prescribe production architecture: the simulated PC (`/windows/pc`), its localStorage state, the frame plugins (`0.windows-app-frame`, `12.windows-folder-pick`), the folder-picker stand-in, `HELD_BY_WINDOWS`, the sign-in read count, the scripted timings.
- Fixture content or visible details allowed to vary: version numbers, sizes measured at release, drive labels and free space, progress values, example folders and computers.
- Permitted responsive or platform variation: the window size.
- Existing design-system constraints: shared-folders-808's components and tokens.

## Out Of Scope

- Setup failures beyond B.12 item 6 (for example a PC whose policy blocks WSL with no prompt).
- `restart-wsl` failures (`STOP_FAILED`, `SHUTDOWN_FAILED`, `START_FAILED`): not drawn; the restart screen gives way to the not-responding screen as any start that does not answer.
- Editing `.wslconfig` or the firewall from AutoByteus: the user does both (DEC-019).
- The Docker node's own sign-in line ("VNC Viewer"): FU-792-06.
- Removable or network drives.
- The installer and uninstaller windows. They are drawn only as context.
- The Browser tab: unchanged. Agents get no app-browser tools on Windows (REQ-B13); that is not visible UI.
- A "Share it" action in the refusal dialog (FU-792-04).
- Opening files and dropping files on Windows (REQ-B12): no visible change.
- A runtime's Update on Windows: unchanged.

## Open Decisions And Risks

- The sizes and times are from one PC; they may change with the release build.
- The 10 GB Windows reserve on C: is a design value accepted in D-8.
- The SR-011 architecture review ran in parallel with windows-own-desktop-792; a change from it may need another correction.
- The copy the designer added beyond the request ("Share this folder first", "Choose another folder", "Open its screen", the update-failed body) was confirmed by the Solution Designer.
- Confirmed by the Solution Designer (SR-019): the copy the designer added in windows-sr014-792: the card's title "Let other devices reach {name}" and lead; the confirmation title "Restart WSL and AutoByteus?" with Cancel/Restart; "Restarting…" / "Restarting WSL and AutoByteus…"; "Set it up"; "Phone can’t connect? Check the firewall step:".
- Confirmed by the Solution Designer (SR-019): the design decisions in windows-sr014-792: in NAT the four ways are hidden under the card; "Visible on my local network" is disabled in NAT; the page stays mounted under "Restarting WSL and AutoByteus…".
- Answered (SR-019): the firewall rule names Your AutoByteus's port in every window; a Docker node's published port needs no Hyper-V rule (Windows' own firewall applies). A Docker node's ways without this setup are FU-792-08.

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
