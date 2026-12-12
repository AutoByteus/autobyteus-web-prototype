# Design review notes: windows-first-run-792 (round 1 and round 2, 2026-12-12)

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
