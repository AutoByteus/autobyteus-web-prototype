# Product Ticket: windows-sr014-792

## Identity And Scope

- Ticket / request ID: `windows-sr014-792`. It is a result correction of `windows-own-desktop-792` (SR-014), for package autobyteus-792-windows-computer-engine, Project Task autobyteus-792.
- Title: Your AutoByteus's lines only in its own window; the failed update's title; the still-seen line; Windows paths; the Phone access setup card on Windows.
- Status: `Completed`. All items are designed, checked and specified. The result is integrated into `personal` (see Integration).
- Requested by: Solution Designer run `solution_designer_203abb71c38646eba7fc166f1d02fb3c`, 2026-12-13, by message, under DEC-009's delegation.
- Basis: design-spec B.12 item 5 and DS-B12 (DEC-019, DEC-020), at `fd2d8482e5`.
- Items:
  1. **Which window.** The "Your AutoByteus" tile title, the sign-in line with "Open its screen", and the folder picker's refusal show only in the Windows app's own window (embedded window and Windows). A Windows app window on another node keeps today's.
  2. **Failed update title:** "The update didn’t finish" / "更新没有完成". The body, Continue and details are unchanged.
  3. **Still-seen line:** "Removed. Your AutoByteus can still see this folder until it restarts." / "已移除。在你的 AutoByteus 重启之前，它仍能看到这个文件夹。"
  4. **Windows paths in full** in the Shared folders list, the picker's refusal and the engine page. Never `~` or `/mnt/…`. This settles F-5 for this ticket.
  5. **Phone access setup card** (DS-B12):
     - in NAT: the three steps, the restart, and the saved / not-turned-on lines;
     - Nodes visibility and Allow in NAT;
     - the same card for a Docker node on the PC;
     - in mirrored: Allow offered directly, and "check the firewall step" in the help.
  6. **SR-017 (added by the SD on 2026-12-13, design-spec B.12 item 6; final at `b7a8f3b3cb`, then `32b1a1d74a`).** The setup's failure screens:
     - before the steps, the "Not enough free space" block: VIRTUALIZATION_OFF and WINDOWS_TOO_OLD (Check again), NOT_X64 (no action); nothing is asked or downloaded;
     - on a step's line: DOWNLOAD_FAILED, ARCHIVE_MISMATCH, IMPORT_FAILED, START_FAILED (Try again · Copy details) and C_BELOW_5_GB (Try again);
     - WSL refused adds the work-PC sentence;
     - DEC-021: when WSL reports its virtualization error, the failing step's line adds "Virtualization may be turned off in your PC's BIOS settings."
     - An interim SR-018 dropped the pre-step checks; the SD withdrew it (DEC-021 final), so SR-017 stands.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`).
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/windows-sr014-792`.
- Branch: `design/windows-sr014-792`.
- Accepted design base: `0af209a2` (`origin/personal`, fetched 2026-12-13; local `personal` is equal).
- Baseline: the accepted design `windows-first-run-792`, with its corrections.
  - Phone Setup is behind the source. The design lacks the phone-setup follow-ups `e869d08331`: the D-6 Allow offer, `notAllowedYet`, `notConfirmed` and the Advanced port caution.
  - A scoped refresh was sent on 2026-12-13: ticket `phone-setup-baseline-refresh-792`, worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-setup-baseline-refresh-792`.
  - Item 5 starts after its acceptance and integration, and after merging `personal` into this branch.
- Runtime isolation:
  - dev server `127.0.0.1:3799` (this ticket's);
  - review aids in `/tmp/w792sr/` (disposable).
- Ticket folder: `tickets/in-progress/windows-sr014-792/`.

## Progress

- Item 1:
  - `managedComputersStore.yourAutoByteusWindow` is the one owner of the fact. `ComputersPanel.vue`, `AgentRuntimeRow.vue` and `plugins/12.windows-folder-pick.client.ts` use it.
  - The simulated PC opens the app's window on another node: Nodes → Open through `electronAPI.openNodeWindow`, which goes to `pages/windows/pc.vue`. The frame name is `autobyteus-windows-node:<entry>`, with context `electron_external`.
  - Checked: in a window on the remote node the folder dialog is today's and there is no "Your AutoByteus". The main window still refuses folders that are not shared.
- Items 2 and 3: the catalogs (en, zh-CN) and `WindowsSetup.vue` are updated.
- Item 4: the Windows PC world is in `prototype/shared-folders/sharedFoldersWorld.ts` (`useWindowsPaths`).
  - User Mia: `C:\Users\Mia\AutoByteus-Shared`, `D:\Tax 2025`, `D:\Archive\Scans`, `E:\Photos 2019` (missing), and `C:\Users\Mia\Documents\Contracts` (not shared).
  - The picker stand-in shows "This PC" and the drive labels, with Select Folder.
  - The File Explorer stand-in shows the Windows path.
- Item 6 (SR-017):
  - `prototype/windows-pc/firstStartSteps.ts` owns the failure model: `PcCheck`, `SetupFailure`, `FAILURE_STEP`, and `runSetup`, which stops once and goes on from the stopped step.
  - `WindowsFirstStartView.vue` shows the pre-step block (`windows-pc-blocked`); `WindowsSetup.vue` adds Try again and Copy details to the stopped step.
  - Nine new first-time PC profiles: `virtualization_off`, `windows_too_old`, `arm_pc`, `download_fails`, `download_damaged`, `setup_fails`, `c_fills_up`, `start_fails`, `virtualization_unknown`.
  - Checked en and zh-CN:
    - every block and line renders with its actions;
    - Copy details shows "Copied";
    - Try again reaches ready, except with virtualization off, which fails again by design;
    - no page errors.
  - Wording kept to the accepted terms: zh "Check again" stays 「再次检查」 (the spec's 「再检查一次」 differs), and zh quotes are “重试”.
- Item 5 so far:
  - `WslNetworkSetupCard.vue`: three steps, Copy, the warning, the saved / not-turned-on line, the confirmation and "Restarting…".
  - `restartWsl` on the simulated PC (`pages/windows/pc.vue`), and the main window's "Restarting WSL and AutoByteus…" phase.
  - `getYourAutoByteusInfo` and `restartWsl` on the frame's `electronAPI` (plugin 12).
  - PC profiles `wsl_saved`, `wsl_unsupported`, `wsl_mirrored`, `docker_node`.
- Item 5 (done after the baseline was integrated at `7bad7bde` and merged into this branch):
  - `NodeNetwork.wslNetworking`, threaded through the simulated network (`wslNetworking` seed, answered by the Windows frame from the PC state). NAT reports no addresses; mirrored reports the PC's Wi-Fi as "Home PC".
  - `phoneConnectionWays`:
    - `blockedReason` `wsl_nat` for the own node and a `local_container` node;
    - in mirrored, `local_network` is ready on allowed, with no probe;
    - in mirrored, `wifiAllowOffer` offers Allow directly.
  - `PhonesPanel` shows the card in NAT and hides the ways. `PhoneCodeBlock` adds the firewall help in mirrored.
  - `privateNetworkNodesStore.wslNat` drives the Nodes NAT line in `LocalNetworkVisibility` and `LocalAllowPrompt`.
  - `app.vue` keeps the page mounted during "Restarting WSL and AutoByteus…".
  - Checked: NAT card and confirmation; saved, then restart, then mirrored Allow and the code with the firewall help; not turned on; the Docker node window's card; the Nodes line and the pairing line; zh-CN; the Mac's Phone Setup unchanged; no page errors.
- Final check and references: VIS-024…026b and 028…030 retaken; VIS-032…058 added (`tickets/done/windows-first-run-792/visual-references/`). The spec and review notes are updated in `tickets/done/windows-first-run-792/`.
- Approval: the Solution Designer's requests of 2026-12-13 under DEC-009's delegation (SR-014; SR-017 and DEC-021 final; wording agreed at spec `ce83acc9f6`). New designer copy and three layout decisions are listed for confirmation in the spec's Open Decisions.

## Integration

- Ticket commit `e56060e7` on `design/windows-sr014-792`. It contains the baseline merge from `7bad7bde`. Pushed to `origin/personal` as a fast-forward from `7bad7bde`. Canonical `personal` was fast-forwarded to `e56060e7`.
- Default-entry check, from the canonical checkout on port 3801, entering at `/windows`:
  - `set_up` → Nodes → Phone Setup shows the setup card;
  - Manage Nodes shows the NAT line with Set it up;
  - `download_fails` shows the stopped download line with Try again and Copy details;
  - no page errors.
- Integration: `Completed`.
- Cleanup: the dev servers (3799, 3801) stopped; the worktree removed; the branch deleted; `/tmp/w792sr` deleted.
