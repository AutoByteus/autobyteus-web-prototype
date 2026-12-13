# Product Ticket: windows-own-desktop-792

## Identity And Scope

- Ticket / request ID: `windows-own-desktop-792`. It is a result correction of `windows-first-run-792` (design round 2, SR-011), for package autobyteus-792-windows-computer-engine, Project Task autobyteus-792.
- Title: Your AutoByteus's own desktop, the Windows folder picker, a failed update, and Remove while Windows holds the folder.
- Status: `Completed`
- Requested by: Solution Designer run `solution_designer_203abb71c38646eba7fc166f1d02fb3c`, 2026-12-13, by message (no Task), under the founder's delegation (DEC-009). Basis: SR-011 (DEC-017, DEC-018; design-spec DS-B3, DS-B4, C-W3).
- Changes, all on Windows only:
  1. Your AutoByteus's screen is the node desktop tile in Computers, titled "Your AutoByteus". Runtime sign-in waits on its browser, with "Open its screen".
  2. A folder picker accepts only a folder inside AutoByteus-Shared or a shared folder. Any other folder is refused with a link to Shared folders.
  3. A failed update shows the not-responding screen with Continue, which opens the older version.
  4. When Windows cannot let go of a removed folder, it stays greyed with "Removed. AutoByteus can still see this folder until it restarts."
  5. No Reset server data. This was already true.
- Follow-on changes from DEC-014: Your AutoByteus is no longer counted as an engine computer, and the engine restart and update no longer restart it.
- Non-goals:
  - the Mac and Linux behavior (unchanged);
  - the Browser tab;
  - a "Share it" action (FU-792-04);
  - Windows paths (F-5).

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`).
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/windows-own-desktop-792`.
- Branch: `design/windows-own-desktop-792`.
- Accepted design base: `7df845f8` (`origin/personal`, fetched 2026-12-13; local `personal` is equal).
- Baseline: the accepted design `windows-first-run-792`, with its corrections windows-one-download-792 and windows-engine-card-792.
- Runtime isolation:
  - dev server `127.0.0.1:3797` (this ticket's);
  - review aids under `/tmp/w792od/` (disposable).
- Ticket folder: `tickets/done/windows-own-desktop-792/`.

## Delivery

### Changed files

- **Item 1:**
  - `components/workspace/tools/ComputersPanel.vue`
  - `components/settings/agent-runtimes/AgentRuntimeRow.vue`
  - new `composables/useGoToComputer.ts`, extracted from `ComputersManager.vue`
  - `prototype/computers/computersWorld.mjs`
  - `plugins/0.windows-app-frame.client.ts`
  - `prototype/source-observation/node-settings-fixtures.mjs`
- **Item 2:**
  - new `stores/windowsFolderPickStore.ts`
  - new `components/windows/WindowsFolderPick.vue`
  - new `plugins/12.windows-folder-pick.client.ts`
  - `app.vue`
  - `plugins/00.prototype-state.client.ts`
- **Item 3:**
  - `stores/windowsSetupStore.ts`
  - `components/server/WindowsSetup.vue`
  - `prototype/windows-pc/windowsPcWorld.ts` (profile `update_fails`)
- **Item 4:**
  - `stores/sharedFoldersStore.ts`
  - `components/settings/sharedFolders/SharedFoldersPanel.vue`
- **DEC-014 changes:**
  - `stores/managedComputersStore.ts`
  - `components/settings/sharedFolders/ComputerDialogs.vue`
  - `components/settings/extensions/ExtensionDialogs.vue`
  - `prototype/shared-folders/sharedFoldersWorld.ts`
- **Catalogs, en and zh-CN:** `windowsSetup`, `sharedFolders`, `agentRuntimesSettings`.

### Specification and references

- Specification: the correction record, UXJ-W5…W8, UIS-W6…W9 and TR-W8…W15 in `tickets/done/windows-first-run-792/ui-ux-spec.md`. Notes are in its `design-review-notes.md`.
- Retaken references: VIS-008, 009, 010, 018, 019, 020.
- New references: VIS-021…031 and VIS-026b.

### Final check

Run on 127.0.0.1:3797 with no page errors:

- `set_up`: the Computers tab shows "Research Assistant's computer | Your AutoByteus".
- Remove: "Tax 2025" goes with no restart bar. "Scans" stays as a greyed row with the line, next to 808's restart bar.
- The engine restart dialog has no Your AutoByteus line.
- The engine reads "Stopped: starts when a computer starts" when only Your AutoByteus runs.
- Folder picker: "Contracts" is refused with the dialog. Choose another folder → `AutoByteus-Shared/Reports` is added as a workspace.
- Sign-in: the waiting line → Open its screen → Computers with the Your AutoByteus tile → back in Settings, Codex reads "Signed in".
- `update_fails`: the failed screen → details → Continue → the app.
- `home_on` in en and zh-CN.
- The Mac app: Open on a kept computer still goes to its tile.

## Outcome And Handoff

- Integration into `personal`: Completed.
  - Ticket commit `4fcdcb9f` was pushed as a fast-forward from base `7df845f8`.
  - The canonical checkout was fast-forwarded to `4fcdcb9f`.
- Check from the canonical checkout (127.0.0.1:3798), with no page errors:
  - `home_on`;
  - `set_up`: the tiles, Remove of Scans with the still-seen line, the restart dialog without a Your AutoByteus line;
  - the folder picker refusal, then Reports added;
  - sign-in through Open its screen to "Signed in";
  - `update_fails` through Continue to the app.
- This record follows as the next commit on `personal`.
- Cleanup:
  - dev servers 3797 and 3798 stopped;
  - worktree removed and branch `design/windows-own-desktop-792` deleted;
  - `/tmp/w792od` deleted after this record.
- Design Completed; reported to the Solution Designer.
