# Design review notes: applications-on-phone-781 (round 1, 2026-12-11)

Review on the phone: <https://normys-macbook-pro.tail0347f8.ts.net:8449/mobile> (Tailscale, your devices only), or
<http://127.0.0.1:3781/mobile> on this computer. Screens of every state: `review-round-1/`.

All names, descriptions, icons and application pages are invented (Atlas Notebook, Signal Desk, Tide Planner stand in
for Lead Radar and Proofline). The node is called "Embedded Node" in the reference.

## What I designed, and why

1. **Where Applications lives: one button in the run list's header**, between the node and ⋮, with the desktop's
   Applications icon (four squares). It opens Applications as a screen like a run's views (← goes back to your runs).
   - Why: it costs no height on the run list and adds no second level of navigation to a phone app that has one main
     screen. One tap from the first screen is enough to show someone.
   - Not chosen: a Runs | Applications switch (44 px of height on every visit to the runs, for something used now and
     then); a bottom tab bar (height, and it fights the round +); a row in the run list (mixes two kinds of things).
   - Shown on every paired node (774 removes the Applications switch; DEC-011). Not shown in the iOS demo (DEC-010).
2. **Applications**: the 48 px bar (← and "Applications"), then one row per installed application: icon (44 px, or the
   initials, as the desktop card draws it), name, the desktop's Running mark (green dot + "Running"; "Starting…" while
   it starts), and the description in two lines at most. Tap a row to open it. Nothing else: no install, update,
   remove, configure, no "Available".
3. **An application open**: the application's page fills the whole screen under one 48 px row, **"← Applications"**.
   - The application's own page already shows its icon and name right at its top (Lead Radar and Proofline both do),
     so the bar does not repeat them: it only says where ← goes. That is the frame's whole height: 48 px of 844.
   - The phone's Back key does the same as ←: both leave the application at once (DEC-012).
   - Kept page (DEC-012, as on the desktop): opening the same application again in the session shows it as you left
     it; opening another application replaces it.
4. **States**, all in the same place below the bar, with the application's icon:
   - list: loading (three grey rows), empty ("No applications on Embedded Node" / "Install them from AutoByteus on your
     computer."), node not reachable (the phone's usual amber banner with Check, and "Couldn't load applications." with
     Retry);
   - opening: "Opening Atlas Notebook…"; failed: "Couldn't open Atlas Notebook", the node's reason, Try again;
   - **not running, (a) recommended**: tapping it starts it: "Starting Signal Desk…" (the list shows "Starting…"), then
     it opens and the list shows Running. Start failed: "Couldn't start Signal Desk", the node's reason, Try again;
   - **not running, (b)**: "Signal Desk isn't running" / "Start it from AutoByteus on your computer." / Try again
     (opens it if it runs now);
   - the node restarted while it was open: "Embedded Node restarted" / "Atlas Notebook stopped." / Try again (which
     starts it again under (a), or shows (b));
   - the phone was removed while it was open: the node refuses the phone, and the phone does what it always does then:
     the session ends and it shows its pairing screen (in the Android app, its start screen);
   - node not reachable while open: the amber banner under the bar; the page stays.
5. **Outside link**: when the application asks to open a link (only when you tap a link in it that leaves the
   application; its own pages and buttons never ask), the phone asks "Open pubmed.ncbi.nlm.nih.gov in your browser?"
   with Cancel and Open; Open hands it to the phone's browser. It asks every time (DEC-006); no "don't ask again".
   It is the phone's usual confirmation sheet (like Unpair); on an iPad a card.
6. **iPad landscape**: the shell's rule stays: runs on the left (380 px), Applications and the open application in the
   right pane. The header button stays marked (light blue) while Applications or an application is on the right; tap a
   run to leave. The application then has about 800 px of width, enough for these pages; it keeps the runs one tap away.
   Not chosen: the application over the whole screen (it would be the only screen that hides the runs).

## How to try it (on the phone link)

Runs → the four-squares button → Atlas Notebook (running, opens at once) → ← Applications → Signal Desk (not running:
Starting…, then it opens) → tap "pubmed.ncbi.nlm.nih.gov" in it (the link question). The other states (b, failures,
restart, removed, empty, not reachable, loading) are seeded starting states; their screens are in `review-round-1/`.

## Answers from the Solution Designer (2026-12-11, requirements-doc DEC-010..DEC-012)

- Q1 agreed: Applications is hidden in the iOS demo (DEC-010).
- Q2: there is no "Applications off" after 774; the button shows on every paired node, a node without applications
  shows the empty state (DEC-011). The hidden-when-off case is removed from the reference.
- Q3 agreed, plus the kept page: the same application opened again shows as it was left; another one replaces it
  (DEC-012). Built in the reference (nothing changes visually).
- Phone removed (E-27 path) and node restarted ("<node> restarted / <app> stopped.", Try again): agreed.

## For the founder

- DEC-003 is still yours: (a) the phone starts it (what the link shows) or (b) "Start it from AutoByteus on your
  computer". Both are designed; I recommend (a).

# Round 2 (2026-12-11): the Solution Designer's consistency check with the desktop (DEC-013, DEC-014)

The founder tried round 1 and likes it. Two changes, decided by the Solution Designer:

- **Reload page (DEC-013)**: a ⋮ at the right end of the "← Applications" row with one item, "Reload page" (the
  desktop's words, with the reload icon). It gives a fresh page of the same running application ("Opening …" for a
  moment); nothing is asked of the node and the application keeps running. The ⋮ shows only while the page is there
  (the state screens have Try again). It is the phone's ⋮ (as on the run list and the run screen), not the desktop's ⋯.
  Nothing else in it: Stop (DEC-015, still with the founder), Configure, Agent activity and Full screen stay on the
  desktop.
- **Stopped on the desktop while open on the phone (DEC-014)**: "Atlas Notebook was stopped" / "Stopped from your
  computer." / Try again (starts it under DEC-003 a, shows the b message under b). The kept page is dropped; the list
  loses its Running mark. Starting state `stopped_on_desktop` (5 s after it opens).

Screens: `review-round-2/1-reload-page-and-stopped-on-desktop.png` (menu, reloading, reloaded, stopped, list after).

# Round 3 (2026-12-11): not set up (UC-011) and Configure on the phone (DEC-016, UC-012, REQ-009)

The founder wants Configure on the phone ("you can use your own runtime and subscription"; "set up happens once but I can
still have the configure right"). Keys and the folder stay show-only (DEC-017 with the founder, recommended).

- **Not set up (UC-011)**: the list row shows a quiet "Not set up" (slate, no pill) where Running sits. Tapping it:
  - only phone-settable parts missing (a model, a plain setting): "Tide Planner isn't set up yet" / the desktop's
    readiness words ("Choose a model for Week Planner first.") / **Configure** (blue, in Try again's place). Save there
    returns to the application, which then starts and opens (DEC-003 a);
  - a key (or folder) missing: "… isn't set up yet" / "Finish setting it up in AutoByteus on your computer." / Try again
    (opens it if it was set up since; nothing starts on the node). Starting states: default (Tide Planner needs a
    model), `not_set_up_key`, `set_up_later`, `all_set_up`.
- **Configure**: ⋮ → **Configure** (cog, above Reload page) → a phone screen with "← Signal Desk" at the top (Back
  closes it). The shape of the phone's run Settings: rows, the node's refusal in red, Save at the bottom.
  - Each agent and team once, by its own name with its initials (a team: the group icon), as on the desktop. Under it
    New run's **Runtime** and **Model** rows and the model's own settings (Thinking, Advanced), unchanged
    (`MobileRuntimeModelRows`), then **Folder**: the path, shown only, with a lock.
  - **Settings**: plain settings edit in their row (text and numbers, right-aligned like the other values); a key shows
    "Set" or "Not set" (amber), with a lock. One line at the end: "Keys and folders change in AutoByteus on your
    computer." (once, not under every row).
  - **Save** is off until something changed. With a change and the application running, the desktop's note shows above
    it: "Changes apply to Signal Desk's new work. Agents working now keep their current settings." Save returns to the
    application; the application keeps running. Refused: the node's reason in red, the screen stays
    (`configure_refused`).
  - Not on the phone: a team's member rows with their own models (see question).
- iPad: Configure fills the right pane like the application.

Question for the Solution Designer: a team's members with their own model (the desktop's member rows, Customized, Reset)
are not on the phone in this round: the phone sets the team's runtime and model, and members follow it as on the
desktop. Is that enough for v1, or should members be on the phone too?

## Solution Designer, after round 3 (2026-12-11)

- Round 3 checked: matches UC-011, UC-012, DEC-017; one keys-and-folders line at the end is fine.
- Team members: not on the phone in v1; the team's Runtime and Model are enough; a customized member shows nothing
  extra.
- DEC-015 decided: no Stop on the phone.
- On hold: the founder wants the phone simpler ("normally I would start the application at home … then I can use
  it"). The Solution Designer recommended a view-only Setup in place of an editable Configure (same screen and content,
  no pickers, no Save, no Configure button on "not set up"). Waiting for the founder's answer before round 4.

## Round 4 list from the Solution Designer (2026-12-11, DEC-017/DEC-018; on hold until the founder chooses view-only or editable)

Keep: each agent/team once by name; New run's rows; no member rows; one Save and a plain ←; running note; readiness words.

Change:
1. Keys: the desktop's words "Saved" / "Not set"; vault unavailable: "Can't be saved right now". Never "Set".
2. (editable only) Folder: New run's Folder row (`MobileRunSetup.vue`: folder list + "Open a folder by path"), no lock;
   end line "Keys change in AutoByteus on your computer."
3. Readiness notice at the top of Configure when the app can't run (runtime not signed in, model gone): the desktop's
   `ApplicationLaunchReadinessNotice` text, without the sign-in fix.
4. (editable only) "Couldn't start <app>" gets Configure beside Try again (desktop: Configure while starting and after
   a failed start).
5. (editable only) One Save, several parts: a refusal shows at its part (agent, team, settings); saved parts stay saved.

View-only variant: no pickers, no Save, no Configure buttons on state screens (2, 4, 5 go); 1 and 3 apply; the menu
item is "Setup".

# Round 4 (2026-12-11): editable Configure, the five changes (DEC-016 (b) chosen by the founder; DEC-017 keys show-only as recommended)

Screens: `review-round-4/` (1 Configure: plain, readiness notice, vault unavailable, a refused settings part; 2 the
Folder sheet and "Couldn't start"; 3 fixing it from "Couldn't start").

1. Keys read "Saved" (slate) or "Not set" (amber); when the node's key store can't be used, "Can't be saved right now"
   (amber). Keys keep the lock and are not editable on the phone.
2. Each agent and team has New run's Folder row: "Default folder" or the folder's name, opening the same sheet as New run
   (the node's folders, each with its path, and "Open a folder by path" + Open). The end line is now
   "Keys change in AutoByteus on your computer." and shows only when the app has keys.
3. The desktop's readiness notice sits at the top of Configure when the app can't run: "{app} can't run yet", the
   problem ("…set to use {runtime}, which isn't signed in on {node}." — the desktop says "on this computer"; on the
   phone it names the node), the effect, the fix ("Choose another runtime or model for {slot} below …, then press
   Save.") and Check again. No sign-in fix on the phone.
4. "Couldn't start {app}" shows Configure beside Try again. After a Save there, the app starts again at once
   (checked: Codex App Server → AutoByteus → Save → "Starting Signal Desk…" → the page).
5. One Save sends every changed part; a refused part shows the node's reason in a red box at that part (an agent, a
   team, or Settings); the parts that saved stay saved, and Save stays on for the refused part.

How to try (phone link): Applications › Atlas Notebook › ⋮ › Configure. The notice, vault and refusal cases are
starting states of the reference world (`runtime_not_ready`, `vault_unavailable`, `configure_refused`).

## Solution Designer, after round 4 (2026-12-11): two consistency fixes, no new round

1. "Open a folder by path" now works as in New run: no rule on the phone; the path goes to the node, Open reads
   "Loading…" meanwhile, and the node's own refusal shows under the field in New run's words
   (`workspacePathRefusalText`: "Enter a full path, starting with /." / "…starting with a drive like C:\." for a
   Windows-form path / "No folder at this path." / "This path is a file, not a folder."). Nodes can run on Windows.
   `review-round-4/4-folder-path-node-refusals.png`.
2. When the phone starts an app (DEC-003 (a), also after Save from "Couldn't start"), the screen shows
   "Starting {app}…" and then the page; there is no "Opening…" step after a start. "Opening {app}…" stays for an app
   that is already running. `review-round-4/5-after-save-starting-then-page.png`.
