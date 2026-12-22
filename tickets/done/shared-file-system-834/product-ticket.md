# Product Ticket: shared-file-system-834 (the Shared File System extension)

## Identity And Scope

- Ticket / request ID: `shared-file-system-834` (package `autobyteus-834-shared-file-system`, Project Task autobyteus-834)
- Requester: Solution Designer, run `solution_designer_b2b085ced16d45479c46350d19ae49a2`
- Status: `Completed`. Approved by the founder through the Solution Designer's check (2026-12-22, at `b61c3b4f`): "if you find No problem, then it's automatically approved from my side as well". Final documents: `ui-ux-spec.md` and `visual-references/` (59 pictures). The spec is the authority where this record's older sections differ.
- Mode: Product Experience UI/UX Design (evolves the accepted Settings → Extensions baseline; adds one small hint to the composer's workspace menu)
- Inputs (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-834-shared-file-system/tickets/in-progress/autobyteus-834-shared-file-system/{product-design-request.md, requirements-doc.md, investigation-notes.md}` (UC-001…007, REQ-001…007, DEC-834-01…05)
- In scope: Settings → Extensions → Shared File System (card and its own page) on a storage computer and on a computer that uses a share; the one administrator step per computer (macOS's own password window; a terminal command on Linux); refusals; Docker and Windows not available; not reachable and back; Stop sharing, Disconnect, Remove; the plain notes; using a share as an agent's workspace. en and zh-CN; 1440 and 390 px.
- Not shown as certain (unproven, brief): the traffic through AutoByteus's node-to-node link (no UI of its own), automatic reconnection (shown as the intended behaviour; fallback below), speed across the internet (a plain note only).

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/shared-file-system-834` / `design/shared-file-system-834`
- Accepted design base: `e4da8253` (`origin/personal`, 2026-12-22; merged before the final pictures). Earlier: `dd20807a`, `3c327d02`. First base: `82677150` (2026-12-14)
- Source (read only): `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web`. Extensions baseline: the card, dialogs and page frame of `computers-baseline-refresh-808` (`a8d348cd22`) plus accepted designs 808/792. Checked 2026-12-14 against `origin/personal@b8485fcf1b`: `ExtensionPageFrame.vue` is identical; the other differences in `ExtensionCard.vue`, `ExtensionDialogs.vue`, the store and catalogs are the accepted 808/792 design changes and the source's own implementation of 808 (Computer Engine update steps), which this ticket does not touch. No refresh needed for this scope.
- Runtime: dev server `127.0.0.1:4834` from this worktree (pid in `/tmp/sfs834/dev.pid`, log `/tmp/sfs834/dev.log`); tailnet review entry `https://normys-macbook-pro.tail0347f8.ts.net:8452` (this ticket's own Serve entry; remove with `tailscale serve --https=8452 off`). Shares state: localStorage `autobyteus.prototype.sharedFsWorld` (reset: remove it, or change `autobyteus.prototype.sharedFs`).

## Review

- Review URL: `http://127.0.0.1:4834/settings?section=extensions` (phone/tailnet: `https://normys-macbook-pro.tail0347f8.ts.net:8452/settings?section=extensions`). A desktop window on this computer's node: localStorage `autobyteus.prototype.context = electron_internal`, `autobyteus.prototype.scenario = nodes_user`, then reload. Open the Shared File System card → Show settings. An agent's browser tab: wait about 20 s after opening; the dev server renders late in a hidden tab.
- Starting states (`autobyteus.prototype.sharedFs`, then reload): (none) installed nowhere · `first_time` (installed; no node shares anything: the empty list) · `installed` (this computer's node and linux-box; nothing shared; no computer set up) · `sharing` (linux-box shares projects; this computer not set up) · `connected` · `unreachable` (linux-box off; back after about 20 s) · `nearly_full` (bigdisk 96 GB left) · `two_connected` · `stopped` (linux-box stopped sharing while this computer was connected) · `disk_unplugged` (connected; linux-box's bigdisk is not there; back after about 30 s) · `mac_disk` (this Mac with the external BigDisk, 4 TB; nothing shared from it) · `mac_disk_sharing` (this Mac shares BigDisk/Projects; linux-box connected) · `mac_disk_unplugged` (the same, BigDisk unplugged; back after about 30 s) · `mac_disk_permission` (Share on BigDisk makes macOS ask) · `mac_disk_not_allowed` (this Mac shares BigDisk/Projects and macOS doesn't allow the disk any more; allowed again after about 30 s) · `folder_permission` (Connect makes macOS ask about the folder) · `same_name` (connected to linux-box's projects; Office Mac shares a projects too) · `connect_fails` / `share_fails` (the first one fails, Try again works).
- linux-box's window: Nodes → linux-box → Open (opens a tab of its own, linux-box's AutoByteus), then Settings → Extensions. Its terminal (for the one Linux step): `/computers/terminal` in another tab (Paste, Enter, any password, Enter).
- A node in Docker: `autobyteus.prototype.context = electron_external` (Docker 8001's window). Windows: `autobyteus.prototype.computerEngine = windows`.
- Workspace use: a new chat's composer → workspace chip → "Shared File System" group (in `connected`).

## Journeys built

1. Storage (linux-box's window, `installed`): Show settings → Shared from this computer → Share a folder… → Folder (disk chips: bigdisk /mnt/bigdisk · 3.4 TB free) → Name (suggested from the folder; "Your other computers see it at /Volumes/autobyteus-files/projects.") → Share → first time: "One step first on linux-box" with the command and Copy → run it in linux-box's terminal → the page goes on by itself → Sharing projects (Folder, Free space, Path on your computers, Connected nodes).
   Refusals (inline, under Folder): a whole disk (`/mnt/bigdisk`, `/`), a system folder (`/etc`, `/usr`, `/System`, …), a folder holding keys or passwords (`~/.ssh`, `~/.gnupg`, `~/.aws`, `~/.kube`, `~/.docker`, `~/.config/gh`, `~/Library/Keychains`, `~/.autobyteus`), a folder containing one (the home folder), `/Volumes/autobyteus-files` itself, a place the computer can't write to; a name another node already uses.
2. Use (this computer's own window, `sharing`): Shares on your nodes (projects · linux-box · 3.4 TB free · Connect; photos · Office Mac · not reachable) → Connect → first time: "One step first on Embedded Node" + macOS's own password window (AutoByteus never sees the password) → Connected, path `/Volumes/autobyteus-files/projects`, Copy path, Disconnect → the composer's workspace menu lists it under "Shared File System". Cancel in the password window: "The password window was closed. Nothing was changed." with Try again / Cancel.
3. Not reachable (`unreachable`): the card turns "Not ready" with "projects on linux-box can't be reached. Agents working in it get errors until it is back."; the row says the same and "it reconnects by itself"; back to Connected by itself.
4. Stop: Stop sharing (confirm names the connected nodes; files stay in the folder) · Disconnect (confirm; files stay on linux-box) · Remove (the dialog says it stops sharing and disconnects first; the files and the one-time setup stay).
5. Plain notes at the page's foot: "If two computers save the same file at the same moment, the last save wins." "Works best on the same home or office network. Over the internet, saving many small files or using git here can take minutes; large files are fine." (strengthened 2026-12-15 after the relay probe: about 100 ms round trip made small-file and git work 300–700× slower) Nearly full: an amber line on the storage page and on each connected row below 5% free.
6. Not available: a node in Docker ("This node runs in Docker; Shared File System works for AutoByteus running directly on a computer."); Windows (no build, offered for macOS and Linux).
7. Keep it on (G1): while sharing, under the facts: Mac "Keep this Mac awake with AutoByteus open: while it sleeps or AutoByteus is closed, your other computers can’t reach this folder."; Linux "Keep linux-box on with AutoByteus running: while it is off, your other computers can’t reach this folder." No link to the Mac's sleep setting: the page opens web links only, so there is no product path to System Settings.
8. Nothing shared yet (G2, `first_time`): "None of your nodes shares a folder yet." + "To share one, open Shared File System on the computer with the disk (Settings → Extensions) and choose Share a folder. If that computer isn’t one of your nodes yet, add it under Nodes first."

## Design decisions (proposed; for the Solution Designer's consistency check)

- D1 One page, two sections, stable order: "Shares on your nodes" first (the everyday use), "Shared from this computer" second (the folder form opens from "Share a folder…", so a computer that only uses shares is not crowded by a form); plain notes at the foot.
- D2 One share per computer (the brief's recommendation): after sharing, the form is gone until Stop sharing.
- D3 Connect per share (the brief's recommendation); nothing connects by itself.
- D4 The one administrator step comes with the first Share or Connect on a computer, not as a separate setup screen; a hint says so beforehand. macOS: its own password window (with a prompt naming /Volumes/autobyteus-files). Linux: one terminal command with Copy (works on a headless storage computer and over SSH); the page goes on by itself when it is done.
- D5 The storage computer takes the same step, so its agents also use `/Volumes/autobyteus-files/<name>` (DEC-834-05: the same path on every computer). See question Q1.
- D6 Free space: on the storage page (of the disk) and on every row of Shares on your nodes; the warning below 5% free.
- D7 Folder input: a typed path (the product's pattern for a node's folder, as the workspace form in a remote window) plus the computer's disks as chips that fill the mount point; a folder that doesn't exist yet is made when shared ("New folder: linux-box makes it when you share.").
- D8 Not reachable: no button (nothing to press); it reconnects by itself (see Q3).
- D9 A share being used as a workspace: one more group in the composer's workspace menu, "Shared File System", listing this node's connected shares (name; node · path). A share already used as a workspace shows under Your workspaces only.
- D10 The card's status line stays current while Settings → Extensions is open (read every 4 s when nothing installs). Today the line is read only when the page opens or while something installs, so a page action or a lost share left it stale (Tailscale's "Trying again by itself" has the same gap).

## Questions for the Solution Designer (and the founder where it changes direction)

- Q1 (D5) The storage computer also needs the administrator step for the same path. Alternative: no step on the storage computer, and its agents use the real folder (`/mnt/bigdisk/projects`), with AutoByteus translating paths in delegation (REQ-007). Recommended: the same step (one rule for every computer; agents' paths identical).
- Q2 (D9) The workspace-menu group is a small core change (the menu reads the extension's connected shares). Alternative: only "Copy path" on the page, and the user pastes it into "Open another folder…".
- Q3 Automatic reconnection is unproven. If it can't be built in the first version, the not-reachable row gets "Connect again" instead of "it reconnects by itself" (same place; card line unchanged).
- Q4 (D10) The 4-second read of the Extensions list is a change to the shared page, used by every extension. (2026-12-22: now part of the accepted baseline through voice-input-providers-853; nothing left to decide.)
- Q5 On a Mac seen through another node's window (e.g. Office Mac's window), the password window opens on that Mac's screen; the text says "macOS asks for it in its own window on that computer". Confirm that is acceptable for the first version (no remote step).

## Review round 1 (2026-12-22; `product-design-review-1.md` in the Solution Designer's ticket)

Replaces the older wording of the journeys and D1, D7, D9, D10 above where they differ.

- A1 The Folder, Name and Share fields are on the page from the start. A2 Headings "Shared from other computers" / "Shared from this computer" (zh 其他电脑共享的文件夹 / 这台电脑共享的文件夹), the same before and after sharing; the share's name is the first detail. A3 "No other computer shares a folder yet." with the guidance line.
- B1 No button for the system disk. An external disk's button fills in a folder that can be shared (`<disk>/shared`, the last part selected to type over). B2 BigDisk on this Mac. B3 Storage side: what to do and that sharing goes on by itself; connected side: "Disk not connected"; a path under a disk that is not there is refused ("No disk is connected at /Volumes/BigDisk. …"). B4 The page recovers after Off and On and keeps what was typed. B5 The switch asks first when something is shared or connected; while off, one plain line on the page and nothing in the workspace menu. B6 The computer's own share is in its workspace menu ("This computer · /Volumes/autobyteus-files/<name>"), also in linux-box's window. B7 "No longer shared" row until Dismiss; the card says "linux-box stopped sharing projects." B8 "Copied" only when it was; else "Not copied. The text is selected: copy it yourself."
- C1 Browse… in the computer's own window only. C2 "this Mac" / "this computer" there, the node's name elsewhere. C3 The card says what is lost, the row what it means; no sentence twice. C4 The card is read again at once when the page's status changes. C5 The status line is translated. C6 Paths break only between folders; on a phone each detail has its own line.
- Also: the one-time password hint moved to the notes at the foot (it was shown twice with the form always open); a storage computer whose extension is off is told apart from an unreachable one; Windows shows Not available with every starting state.

### Step after round 1 (2026-12-22: the founder's order of the fields; the Solution Designer's five wording decisions)

Replaces round 1 and the journeys above where they differ.

- The form's order is Name, Folder (Browse…, disk buttons), Share, as in the details after sharing. Name has the placeholder "projects". A name the user typed is never replaced; an empty one is filled from the folder. The line "Your other computers see it at …" stays with Name; while Name is empty it says "Your other computers see it under /Volumes/autobyteus-files.", so the Folder field doesn't move while its first letter fills in the name.
- Enter in Name goes on to a Folder still empty, otherwise it shares. Share says everything that is wrong at once and focuses the first field with a problem; the extension's `share` answers `refused: { name?, folder? }`.
- In another computer's window the second heading is "Shared from linux-box" (zh "linux-box 共享的文件夹").
- The administrator password is said in the card's description only, and in the one-time step itself when it comes. The hint at the foot is gone.
- One note at the foot: "Best on the same network: over the internet, git and many small files are slow. If two computers save the same file at once, the last save wins."
- "Computers", not "nodes", on the card and its page. Exceptions: the sentence that points to the Nodes page; the app's own Remove and Turn off questions and its "Not available" texts.
- The card's description is shorter; the off line is "While it is off, nothing is shared or connected."

### Review round 2 (2026-12-22; `product-design-review-2.md`)

- D1 The path is `/Volumes/autobyteus-files/<name>` everywhere (`autobyteus-shared` already names `~/AutoByteus-Shared`).
- D2 macOS doesn't let AutoByteus use the disk or the folder. Share refused: the reason and where to allow it (System Settings → Privacy & Security → Files and Folders → AutoByteus) above the button, which says Try again. Taken away while sharing: the same reason instead of "Connect BigDisk"; sharing goes on by itself. Connected Mac: "Not allowed by macOS" in the row, where to allow it; goes on by itself. Computers connected to a storage Mac that is refused its disk see "Not allowed by macOS" and which Mac. Also on the card and in the workspace menu. macOS's question is drawn like the password window, not product UI; after Don't Allow, macOS doesn't ask again, and the reference allows it after about 30 s as if the user had done so in System Settings.
- D3 A failed Connect says why in its row, a failed Share above its button; the same button says Try again and what was typed stays. Reasons: the name is already used here by a folder from another computer (which one; disconnecting it frees the name) or by this computer's own share (stopping it frees the name); anything else "It didn't work. View log has the details.", and View log has a line for it. Changing a field takes the failed Share's message away; a name that is free again takes the failed Connect's message away.
- D4 The empty list's guidance says the two computers must be paired. It isn't shown under a list that has shares: one more permanent line, against the clean page the founder asked for.
- On a phone the line under Name always has room for two lines, so the Folder field doesn't move while typing.

Proposed additions to the extension contract (engineering owns the final form):

- DC-005 Page message `{ id, pickFolder: true }` → `{ path }` (null when closed): AutoByteus opens this computer's folder window, only in its own window; the page learns `ownComputer` with its `locale`.
- DC-006 `statusTranslations` beside the English status line, like `translations` for the name; English when a language is missing.
- DC-007 `turnOffWarning` (translated the same way): the extension says what turning it off stops now; the card's switch asks first when there is one.
- DC-008 Page message `{ statusChanged: true }`: the card reads the status at once instead of at its next 4-second turn.
- DC-009 A refused page call carries its `code`, so the page says it in its own words. Folder and name refusals are answered as a reason with values; the page writes the sentence.

## Findings

- F1 The extension page frame is sandboxed without forms: a `<form>` submit never fires in it. The page uses plain buttons and Enter on its fields. Engineering should do the same for Shared File System's page.
- F2 The cards' status lines are not refreshed after an extension page's action (source `extensionsStore.callAction`); see D10.
- F3 The card's status line is the extension's English text in every language (Your VPN and Tailscale today). Solved for Shared File System by DC-006; the others can use the same field.
- F4 A page served as a `data:` document has no clipboard, and the page said "Copied" anyway. The reference now serves it like Voice Input's (`srcdoc`), and the page reports what happened.

## Simulation (no backend; every value invented)

- `prototype/shared-file-system/sharedFileSystemWorld.mjs`: the shares of the owner's nodes (Embedded Node = this Mac, linux-box with "bigdisk", Office Mac with "photos"), setup per computer, connections, reachability, folder checks, scripted delays; kept in localStorage so the two windows agree.
- `prototype/nodes/private-network-world.mjs`: the catalog entry, install/remove, card status, container rule, page and actions.
- `plugins/sfs-macos-prompt.client.ts`: macOS's own password window (the operating system's, not product UI). `pages/computers/terminal.vue`: linux-box's terminal (not product UI). `plugins/0.node-window.client.ts` + `install-host-scenario.js`: Nodes → Open on linux-box opens its window in a tab.

## Status History

- 2026-12-14 In Progress: worktree created from `origin/personal@82677150`; baseline checked (no refresh needed).
- 2026-12-14 Awaiting User Review: review package sent to the Solution Designer.
- 2026-12-14 Solution Designer's consistency check: consistent (A–E, refusals, one share per computer, Connect per share, the one-time step and its cancel, not reachable, the notes, Remove, Docker/Windows). His views for the founder: Q1 yes; technically the storage computer's `/Volumes/autobyteus-files/<name>` is a link to the real folder (local speed), still the same one administrator step, no screen change. Q2 yes. Q3 keep "reconnects by itself" while he proves it; if the proof fails the row becomes "Connect again". Q4 yes (also fixes Tailscale's stale line). Q5 acceptable as written (a Mac storage far away needs someone at it, or Screen Sharing, for the first step only). F1–F3 noted for engineering. Waiting for the founder's own words.
- 2026-12-15 Solution Designer, from the proofs: Q3 proven (Linux recovers at once, a Mac within about 30 s), so "reconnects by itself" stays; the distance note strengthened (above). Still waiting for the founder.
- 2026-12-16 Solution Designer's G1 (keep the storage computer on) and G2 (the empty list says what to do) added as wording/state only (journeys 7–8, seed `first_time`); checked at 1440 and 390 px, Mac, Linux and zh. Still waiting for the founder.
- 2026-12-22 The founder found the baseline old: `origin/personal` `3c327d02` merged (121 commits). Conflicts resolved: the baseline's own node-window plugin (853), window binding and 4 s card refresh replace this ticket's equal versions; Shared File System's parts of the extensions world stay. What the baseline changed on these screens: the card fills the new settings layout (up to 72rem), Remove is red, the phone has the slim Settings bar, linux-box's window opens on Agents instead of the chat. No design change was needed. Checked with a click-through of every journey and starting state, at 1440 and 390 px. Still waiting for the founder; his findings come separately.
- 2026-12-22 Review round 1 (the founder's decisions and the Solution Designer's findings) built: every item A1–C6. Checked by a scripted click-through at 1440 and 390 px in English and Chinese. Waiting for the Solution Designer's check, then the founder.
- 2026-12-22 Name before Folder and the five wording decisions built and checked at 1440 and 390 px in English and Chinese, on the Mac with the external disk and in linux-box's window. Waiting for the Solution Designer and the founder.
- 2026-12-22 The founder left the approval of the screens to the Solution Designer's check. Review round 2 (D1–D4) built and checked at 1440 and 390 px in English and Chinese, with rounds before it again. DC-005 to DC-009 accepted in principle by the Solution Designer.
- 2026-12-22 Approved at `b61c3b4f`, with Q1, Q2, Q3 and Q5 as drawn. Open and noted in the spec: "goes on by itself" after the macOS permission is given, macOS's own wording, and its asking only once. Newest `personal` merged, every check run again (1440 and 390 px, English and Chinese), 59 pictures taken, spec written.
- 2026-12-22 Completed: integrated into `personal`. Cleanup pending on purpose: the worktree, the branch, the preview on port 4834 and the tailnet entry 8452 stay until the Solution Designer says the founder is done with the preview.
