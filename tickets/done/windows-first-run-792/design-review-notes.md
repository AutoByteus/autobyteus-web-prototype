# Design review notes: windows-first-run-792 (rounds 1 and 2, 2026-12-12; round 3, 2026-12-13)

Try it: <http://127.0.0.1:3792/windows> on this Mac (a desktop browser; the PC is drawn at 1440×900 and scaled to fit).
Screens of every state: `review-round-1/` (01–36).

## How the review works

- You pick a PC (a home laptop, a work PC, a PC that can't run it, a PC already set up…). It opens as a Windows desktop.
  From there everything is clicks, as on a real PC: double-click **AutoByteus Setup**, then follow the app.
- Only the **AutoByteus window's content** is the design (plus the installer and uninstaller pages AutoByteus ships).
  Windows around it (desktop, taskbar, the permission prompt, the restart, the folder dialog, Settings → Apps) is drawn
  only so you can walk the whole journey. The PC picker page is not part of the product.
- Sizes, times and versions are examples (1.2 GB download, about 6 GB of disk, 8 GB memory, Windows 10 22H2): they are
  slots for measured values, not promises. The download plays in about 12 seconds.

## The experience, step by step (the "home laptop" PC)

1. **Install**: double-click AutoByteus Setup → a small "Installing AutoByteus…" window (no questions) → the app opens.
2. **Set up AutoByteus** (one card in the app window): one line on what it is ("AutoByteus runs in its own protected
   space on this PC. You set it up once."), then the whole plan as three steps, so nobody is surprised later:
   1 Turn on a Windows feature ("Windows asks for your permission, then restarts your PC once."),
   2 Download AutoByteus (about 1.2 GB), 3 Start AutoByteus. Under it: "Needs about 6 GB of free space on C:". One button: **Set up**.
   The app checks the PC before it shows this card, so a PC that can't run it never sees Set up (see 6).
3. **Windows' permission prompt**: Windows' own "Do you want to allow this app to make changes to your device?" → Yes.
   The step says "Choose Yes in the Windows window." while it waits.
4. **Restart**: "Restart your PC to finish." with "Save your work in other apps first. After the restart, AutoByteus
   opens by itself and continues." → **Restart now** or **Later**. Later keeps only Restart now on the card; closing
   and reopening the app comes back to the same card; restarting from the Start menu works the same.
5. **After the restart**: Windows signs in, AutoByteus opens by itself, says "Welcome back. Setup continues." and
   downloads (MB of total, time left, Cancel) → Start AutoByteus → all three ticked → the normal AutoByteus window.
   There is no access code, no pairing, no Linux, Docker or terminal anywhere.
6. **PCs that can't run it** (checked when the app opens; one card with the reason and what to do):
   virtualization off in the BIOS ("Show me how" opens a help page, "Check again"); Windows too old ("Open Windows
   Update"); not enough disk ("Open storage settings"); not enough memory (only "System requirements": nothing to fix).
7. **Work PC** (not an administrator): the first step says it needs an administrator's password; Windows asks for an
   admin name and password. Without one: the step turns amber, "This PC is managed by your organization. Ask your IT
   administrator to turn on Windows Subsystem for Linux and Virtual Machine Platform. AutoByteus does the rest." with
   **Copy request for IT** (the exact request and command for IT) and Try again. This is the only place where the
   features are named, because IT needs the names.
8. **Other setup failures**: No on the permission prompt ("Windows didn't get your permission…", Try again); the
   download stops ("Check your internet connection and try again", Try again continues where it stopped, Cancel
   leaves nothing: "Setup was cancelled. Nothing was installed."); the app closed during the download ("Setup isn't
   finished. It continues where it stopped." with Continue setup).
9. **Later openings**: the logo, "Starting AutoByteus…" and a thin bar, then the normal window. After an app update:
   "Updating AutoByteus to 1.6.1…" with a bar, then the same start. Not answering: "AutoByteus isn't responding /
   Restarting it usually helps. Your work is kept." with **Restart AutoByteus** and Show details (for support).
10. **Folders**: when you choose a folder anywhere in AutoByteus (e.g. + next to Workspaces), Windows' own folder dialog
    opens; the folder you pick is the permission. Settings → **This PC** (Windows only) lists "Folders AutoByteus can
    use" (Add folder, Remove with a confirmation: "Nothing in it is deleted."), and "AutoByteus on this PC" (Running,
    version, disk used, Restart AutoByteus, and how to remove it).
11. **Removing it**: Windows Settings → Apps → AutoByteus → Uninstall → our uninstaller: "This frees about 4.6 GB." and
    an unticked "Also delete my AutoByteus data (1.8 GB) / Agents, conversations, settings and API keys." "Your own
    folders, such as your projects, are never deleted." Kept data comes back on a new install ("Your agents,
    conversations and settings from before are still on this PC. Setup keeps them."). Windows' Linux feature stays on.

## Why this design

- **A first-run card in the app, not an extension in Settings.** On the Mac the Computer Engine is optional; on Windows
  AutoByteus can't run without it, so the app sets it up before anything else. The same card carries the user through
  the restart, so there is one place to look.
- **Show the whole plan up front, including the restart.** A restart that comes as a surprise is what makes people give
  up. The steps stay on screen and tick off, and the app opens by itself afterwards.
- **No technical words** in our text. "Windows feature" and "its own protected space" are enough to act; the real names
  appear only in Windows' prompt (Windows' text) and in the request for IT.
- **The app checks the PC first**, so a PC that can't run it gets the reason and the fix before any download or restart.
- **Folders when needed, not as a setup step.** Picking a folder in Windows' dialog is the consent; Settings → This PC
  shows and changes the list. A folder step during setup would ask a question nobody can answer yet.
- Not chosen: a setup wizard with Next/Back pages (more clicks, no extra information); asking for the restart only after
  the download (the user would wait 5 minutes, then be interrupted); a tray icon or a background service (not needed for
  the decision; see D-5); showing this card on the Mac too (the Mac start screen is unchanged).

## What is not proven (drawn as the target, not as fact)

- That one Windows prompt plus one restart turns everything on, on Windows 10 and 11, for normal users. The prompt shown
  ("Windows Subsystem for Linux", Microsoft) is what we expect if the app runs Windows' own installer; the real Windows
  test decides.
- That the app opens by itself after the restart and continues (Windows can do this; not tried).
- That the app connects to AutoByteus inside without an access code (the design has no pairing step at all).
- Every size, time, version and memory value.
- Folder speed: shared Windows folders are slower than folders inside; nothing in the design shows it. If it is much
  slower, we may need a hint where people choose a big folder.

## Decisions for you (product, not visual)

- **D-1. Use this as the target experience** for the requirements (your question "should we simulate that UI": this
  reference is that simulation; the engineering team builds against it once you approve).
- **D-2. One-click installer.** Today's Windows installer is a multi-page wizard (choose folder, Next, Finish). I
  recommend one click, per user, no questions (as drawn).
- **D-3. Sign the Windows app.** I found no Windows code signing in the build or release setup (only the Mac is signed).
  An unsigned download makes Windows show "Windows protected your PC / Unknown publisher" before step 1, with Run
  anyway hidden under More info. Most normal users stop there. A code-signing certificate
  costs money each year; I recommend signing before Windows is offered to normal users. (Not drawn: the design shows the
  signed path.)
- **D-4. Uninstall keeps the user's data unless they tick "Also delete…"** (as drawn). Recommended: a reinstall then
  brings everything back.
- **D-5. Closing the window stops AutoByteus** (agents stop until the next opening). That is what the Windows app does
  today (closing the last window quits it; on the Mac, quitting the app does). The other choice, keep it running in the
  background with a tray icon, is a bigger product decision; I recommend today's behaviour for the first version.
- **D-6. AutoByteus inside updates with the app** at the next opening (as drawn), never separately.

## Questions for the Solution Designer

- Q-1: the minimum Windows version and memory to state (drawn: Windows 10 22H2, 8 GB).
- Q-2: which program the permission prompt will name, after the Windows test.
- Q-3: whether "Restart AutoByteus" (This PC, not-responding screen) keeps or stops running agents (drawn: "Your work is kept").
- Q-4: Settings → Extensions on Windows. Round 1 proposed hiding the Computer Engine card there. Round 2 replaces that
  with D-7 (show it as built in). If the founder takes D-7, the Windows build of the extension needs its own description
  and page (drawn), and the list needs the two proposed fields below.

# Round 2 (2026-12-12): Mac, Linux and Windows side by side

The founder asked to see the three systems next to each other, "so I can see the whole business".

## How to review it

- Open `http://127.0.0.1:3792/computers`.
  - At the top: a diagram per system of what runs where.
  - Below it: one table with eight rows, where tinted cells are the ones that differ.
  - At the bottom: a button for each simulated computer.
- The Mac and Linux buttons open that system's desktop with AutoByteus open at Settings → Extensions. Everything from there
  happens by clicking:
  - Mac: menu bar and Dock.
  - Linux: Ubuntu top bar, dock and a working Terminal.
- The Windows buttons open the round-1 PC. `/windows` still lists all 11 Windows PCs, and now has a link back.
- Screens: `review-round-2/` (00 overview, 10–19 Mac, 20–28 Linux, 30–31 Windows).

## What each system shows

- **Mac** (Computer Engine autobyteus-770: merged, not released):
  - The card uses the extension's real description, install messages ("Downloading Lima 2.3.1 (1 of 4)" … "Creating the
    virtual machine", "Installing Docker in the virtual machine"), status ("Stopped: starts when an agent creates a
    computer") and page.
  - Closing the window keeps AutoByteus running; the Dock dot stays and clicking it brings the window back. Quit stops it.
    The Computer Engine stays installed after a quit and reopen.
- **Linux** (autobyteus-800, proposed; founder's decisions pending):
  - Without QEMU, Install first checks the computer ("Checking this computer for KVM and QEMU"). It then fails with a
    named step and the command, with Copy. Nothing is downloaded.
  - The person pastes the command in Terminal, types their password and confirms. Then Install again runs the same
    install as on the Mac.
  - Closing the window quits AutoByteus.
- **Windows** (this ticket): round 1 unchanged. Settings → Extensions shows the Computer Engine as **Built in**:
  - On, with its own Windows description and page.
  - No switch, no Remove; a note says uninstalling AutoByteus removes it.

## Decisions for you (round 2)

- **D-7. On Windows, show the Computer Engine in Settings → Extensions as "Built in"** (drawn), instead of hiding it
  (round 1's Q-4). It tells the person where AutoByteus and their computers live, and shows it cannot be removed on its
  own. The other choice is to hide it; then nothing on Windows names the engine. This also answers your round-1
  question of whether the person should see the computer named: drawn, it is named only there and in Settings → This PC.

## Findings for the Solution Designer

- F-1 (Linux): the Computer Engine's one catalog description ends "No administrator password." On Linux without QEMU the
  person runs one `sudo` command, so that sentence is wrong there. Either:
  - the description differs per platform, or
  - the sentence is dropped.
- F-2 (contract, proposed): the card needs two new fields on an extension item:
  - `hostCommand`: the command a failed install names, shown with Copy (Linux QEMU).
  - `builtIn`: comes with the app; no switch, no Remove (Windows).
  Both are design proposals. Neither exists in the extension contract today.
- F-3 (Linux): the drawn QEMU command and its size (`sudo apt install --no-install-recommends qemu-system-x86 qemu-utils`,
  about 19 MB) come from autobyteus-800's proposed DEC-001. The apt output in the simulated terminal is invented.

# Round 3 (2026-12-13): Windows on the shared-folders design

The founder asked to update this ticket, not close it ("why there is something like this PC so strange to me"). The
Solution Designer's two messages of 2026-12-13 set the scope. This round builds on the approved shared-folders-808
design (on `personal`), so Windows follows the same model as the Mac.

## What changed

- **This PC is removed.** Settings has no This PC section on Windows.
  - Folders are the **Shared folders** list in Settings → Extensions → Computer Engine, as on the Mac.
  - AutoByteus itself is the **Your AutoByteus** row in the Computer Engine's Computers list (808 UIS-007, UXJ-009).
    It keeps 808's row: Open, status, the menu with Edit folders, no Delete. The engine shows "Needed on Windows" with
    no switch and no Remove.
- **What This PC had that is useful moved into that row and its menu:**
  - a second line on the row: "Version 1.6.0 · 6.4 GB on D:", with the drive it is set up on;
  - a **Restart** item in its menu. It opens 808's restart dialog, then 808's reconnecting overlay (TR-011);
  - the remove note at the bottom of the menu: "To remove AutoByteus, uninstall it in Windows Settings → Apps. You
    choose there whether your data is kept."
- **One first-start design.** The simulated PC's app now shows 808's first-start screen. It is the same component as
  `/windows-first-start`: four steps, with step 1 as in the DEC-006 correction. Round 1's own setup screen is gone.
  After setup, the app opens at Settings → Extensions → Computer Engine, as on `/windows-first-start`.
- **No "A" badge.** The founder: "it shows A, and afterwards some texts, i think just remove the A words". The badge is
  removed from the first start, and no logo is shown on the later-opening screens (starting, updating, not responding).
  The title-bar icon of the standalone window is the AutoByteus icon, as in the Windows app's own title bar.
- **The space line names the drive.**
  - It reads "Needs about 8 GB of free space on D:." with **Change**. Change lists the drives with their free space.
  - The drive offered first is a drive other than C: with room: the one with the most free space ("use Drive:D as much
    as possible").
  - C: is offered only when at least 10 GB stays free on it for Windows. Otherwise its row is disabled with the
    reason "Would leave too little space for Windows". A drive with less than 8 GB free reads "Too little free space".
  - The drive can change until step 2 starts. Setup waits while the drives are open. After that the line reads
    "Setting up on D: (about 8 GB)." with no Change, and step 2 ends "Done · on D:".
  - A PC with only C: shows the line without Change.
- **Free space is checked before setup asks anything.** With no drive that can take it, the screen says "Not enough
  free space", lists the drives, and offers **Check again**. Step 1 waits, and Windows' permission prompt does not
  appear. In the simulation, Windows Settings → System → Storage → "Clean up temporary files" frees space on C:. Check
  again then finds the room and asks for permission. This is a minimal case; the fuller failure screens come with your
  later brief.
- **Facts from the founder's PC are used:**
  - step 2 downloads about 420 MB ("Downloading · 140 of 420 MB"), then "Setting up · about 10 seconds";
  - a later opening shows "Starting AutoByteus…" for about 4 seconds;
  - the Computer Engine's Windows page says that Windows starts it when the app opens and stops it when nothing uses it.
- The restart dialog's Windows line no longer says "(about a minute)". It also said "It takes about 20 seconds", so the
  two times disagreed.
- **The comparison page** (`/computers`) is updated: the Windows column, and the rows for folders, disk, opening again
  and closing the window.
- Round 1's PCs that only showed failures (work PC with IT, weak internet, virtualization off, old Windows) are removed
  until the failure-screens brief. The simulated PCs are now:
  - **first time:** C: and D:, WSL already on, small C:, only C:, no space;
  - **later openings:** set up, not responding, updated.

## How to review it

- `http://127.0.0.1:3792/windows-first-start` (the shared-folders reference page).
- `http://127.0.0.1:3792/windows`: pick a PC. The first card is the main journey: double-click AutoByteus Setup, Yes,
  Restart now. Setup continues on D:, then the app opens at the Computer Engine. Then try the Your AutoByteus row's ⋯
  menu, Restart.
- `http://127.0.0.1:3792/computers`: the three systems side by side.

## Decisions for you (round 3)

- **D-8. The drive rule:** another drive first; C: only with 10 GB left for Windows; changeable until step 2. The 10 GB
  reserve and the "about 8 GB" need are design values to confirm with the real setup's size.
- **D-9. Restart lives in the Your AutoByteus menu** and restarts the Computer Engine with it, using 808's dialog. On
  Windows the two cannot restart separately. The alternative, a Restart button on the row, would add a third button
  next to Open; it is not drawn.
- **D-10. The remove note is a footnote in the Your AutoByteus menu.** That is where someone looking for Delete looks.

## Findings for the Solution Designer (round 3)

- F-2 is reduced: `builtIn` is no longer needed. 808's "Needed on Windows" (required on win32) replaces it.
  `hostCommand` (Linux) remains a proposal.
- F-4: the real setup's disk need (drawn "about 8 GB") and the AutoByteus download (drawn "about 2.2 GB") are not
  measured. The founder's test gives only the Linux part (about 420 MB, about 11 seconds).
- F-5: Windows paths for Shared folders (808 draws Mac paths) remain for the later brief, as you said.

## Round 3 approval (2026-12-13, DEC-009)

- D-8 and D-10 accepted as designed.
- D-9 changed: Restart in Your AutoByteus's menu restarts only Your AutoByteus. It has its own dialog ("Restart Your
  AutoByteus? This window reconnects by itself. Your other computers keep running. It takes about 15 seconds.") and the
  reconnecting overlay. The engine restart stays as 808 has it.
- F-4 measured on the founder's PC: about 0.42 GB of Linux plus 2.3 GB of AutoByteus (about 2.7 GB); about 10 GB on disk
  (1.1 + 8.1 GB); AutoByteus ready about 9 seconds after its start. The space line now reads "about 10 GB". C: takes
  it only with 20 GB free (10 GB stays for Windows). Your AutoByteus uses 9.2 GB. A later opening takes about 13
  seconds (Linux about 4 s, AutoByteus about 9 s).
- The canonical description is `ui-ux-spec.md`; the round-3 notes above are history.

## Correction windows-one-download-792 (2026-12-13)

- DEC-014: AutoByteus and its own Linux are one 2.3 GB download, so step 2 is "Download your AutoByteus" and step 3
  "Set up on {drive}:" ("About 30 seconds"). The 420 MB Linux step is gone. The drive locks when the download starts.
- Your AutoByteus sees every folder in Shared folders, so its menu has no Edit folders; the note says so.
- Wording kept: the SD wrote "Download AutoByteus" and "Start"; the screen keeps the existing "Download your
  AutoByteus" and "Start your AutoByteus", which match the title "Setting up your AutoByteus…".
- Open: the Computer Engine card on Windows still says it "Runs AutoByteus itself, your data and the computers … in
  WSL", and "What it brought to this PC" lists Ubuntu for WSL. Left as is (B.12: every other screen stays); for the
  Solution Designer to confirm under DEC-014.

## Correction windows-engine-card-792 (2026-12-13)

- The Solution Designer accepted windows-one-download-792 (wording "Download your AutoByteus" / "Start your AutoByteus"
  kept) and asked to fix the open finding: under DEC-014 the Computer Engine on Windows is the Linux build inside Your
  AutoByteus, so its card and page read as on Linux. Done: card description, "How it works", "What it brought to this
  PC" (the Linux engine's list instead of Ubuntu for WSL).
- Wording choice: the SD wrote "each [computer] in its own small virtual machine". The Linux page (808) says "Computers
  run in a small Linux virtual machine", and the engine's code makes each computer a container in that one machine
  (`computer-docker.ts`). I kept the Linux page's wording, with "inside Your AutoByteus on this PC", so the two read the
  same; to change if the Linux engine (800) gives each computer its own machine.

## Correction windows-own-desktop-792 (2026-12-13, SR-011)

- Your AutoByteus's screen: I used the existing node desktop tile, titled "Your AutoByteus", instead of a new computer
  tile. It already has View only / Control and is what a Docker node shows (DEC-018). Your AutoByteus is no longer
  listed again as a computer tile on Windows; Open on its row focuses that tile.
- Sign-in: the waiting line names Your AutoByteus's browser and adds "Open its screen", because the user must go to
  Computers to finish; without the button they would need to know where that is. Alternative not drawn: opening the
  screen automatically when sign-in starts (it would take the user out of Settings unasked).
- Folder picker: a refusal dialog after Windows' dialog, not a disabled folder in the picker, because Windows' dialog
  cannot be changed. "Choose another folder" reopens the picker; "Open Shared folders" is the link the SD asked for.
  No "Share it" action (FU-792-04).
- Failed update: the not-responding screen with Continue in place of Restart AutoByteus, since restarting would only try
  the update again; the details say where it stopped and what is kept.
- Still seen: the folder stays in the list greyed, with no actions, so the user sees why it is still reachable; it goes
  at the next restart of Your AutoByteus.
- DEC-014 consequences I applied (not in the request; for the SD to confirm): Your AutoByteus is the Linux the engine runs
  in, so it no longer counts as a running engine computer; the engine restart and update no longer restart it, and their
  "Your AutoByteus restarts too" line is gone; the restart bar's later line is 808's; the engine reads "Stopped: starts
  when a computer starts" when no agent computer runs.

## windows-sr014-792 (2026-12-13): SR-014, SR-017, DEC-021, DS-B12

The Solution Designer requested these under DEC-009's delegation: a result correction of windows-own-desktop-792, plus two additions.

- **Which window.** The reference had keyed Your AutoByteus's tile, sign-in line and folder refusal on "the app runs on Windows". There is now one fact, `managedComputersStore.yourAutoByteusWindow`: the embedded window, with the app on Windows. The simulated PC can open the app's window on another node (Nodes → Open) to show the difference (VIS-034).
- **Windows paths.** The design had kept Mac paths until F-5. A Windows PC world for "Mia" replaces them on the PC. The picker stand-in reads "This PC" and drive labels, with "Select Folder".
- **SR-017.** No new component.
  - The pre-step checks reuse the no-space block in its place.
  - A stopped step reuses the "Windows didn't get your permission" pattern: amber number, the line in place of the progress, Try again. Copy details takes the not-responding screen's link style. The raw text is never shown inline.
  - SR-018 briefly dropped the checks and was withdrawn (DEC-021 final).
  - The SD agreed to my wording points (spec `ce83acc9f6`): 「再次检查」, typographic quotes, the virtualization line on whichever step's WSL answer carries the code, and the two separate C: guards.
- **DS-B12 card.**
  - **Placement.** The card takes the no-network line's place. Considered: keeping the four ways below it, as today's no-network state does. Chosen: hiding them. In NAT none of them can reach WSL, and four "not found" tabs under a set of instructions read as noise and contradict the card.
  - **Visual language.**
    - The slate panel with the amber warning icon is the existing `phones-blocked` treatment.
    - The steps are small ringed numbers, quieter than the first start's filled circles.
    - The code boxes and Copy follow Phone Setup's Advanced. The command wraps at spaces (`overflow-wrap:anywhere`), so it is readable before copying.
    - The confirmation is the accepted "Restart Your AutoByteus?" dialog.
  - **Restart.** It covers the window with the later-opening line and keeps the page mounted, so the user comes back to the card or to the ways. The first version unmounted the page and returned to Manage Nodes; I found that while walking the not-turned-on path.
  - **Firewall help.**
    - It was first placed between the scan hint and the timer. It pushed the code's primary actions down, so I moved it under the footnote as secondary help.
    - It is a one-line truncated command with Copy, as in Advanced.
    - A markup slip in that move broke the code block. I caught it in the final screenshot (VIS-053), fixed it and retook the screenshot.
  - **Nodes.** The NAT line is the same slate and amber line with the "Set it up" link to `/nodes?nodeTab=phoneSetup`, a route the product already has. The visibility switch is disabled rather than hidden, so the setting stays findable.
- **Baseline.** Phone Setup was behind the source: the D-6 Allow offer, `notAllowedYet`, `notConfirmed` and the port caution were missing. A scoped Bootstrapper refresh was accepted and integrated first (`phone-setup-baseline-refresh-792`, 88 steps compared against the source, copies byte-identical, invented fixtures).
- **Checks** (browser, port 3799):
  - every PC profile walked in en, and the key ones in zh-CN;
  - the Mac's Phone Setup (`wifi_refused`, `wifi_ask`) unchanged;
  - no page errors.

## Correction windows-docker-card-792 (2026-12-13, SR-019)

- The Solution Designer walked windows-sr014-792 at `77a39d36` and accepted it except for the card in a Docker node's window (design-spec DS-B12 at `7d5be09095`).
- **Lead.** Added `windowsNetwork.leadDocker` (en, zh-CN). The card takes `dockerNode` (PhonesPanel passes `kind === 'local_container'`). The own window keeps its lead.
- **Port.** The SD read 29695 in VIS-054 as the Docker node's port. In fact it is Your AutoByteus's port. Both windows already read the embedded entry's port. The product's desktop listens on 29695 (`autobyteus-server-ts/docker/README.md`: "the hub's desktop loopback URL (`http://127.0.0.1:29695`)"). The setup's own failure details use the same port. The Docker node is at `localhost:8001` (`prototype/nodes/network-world.mjs` l.705, the Docker README's `8001`). VIS-059 shows the own window in the same profile with the same 29695. 4391 in VIS-047 is the reference's mock server standing in for Your AutoByteus. I kept that, because changing the address would break the fixtures, and the port is illustrative. No code change was needed for the port.
- Walked docker_node in en and zh: the Docker window shows the Docker lead; the own window keeps its lead; both firewall steps say `-LocalPorts 29695`; no page errors.
- Visual check: the Docker lead wraps to two lines in both languages and the card layout is unchanged.
