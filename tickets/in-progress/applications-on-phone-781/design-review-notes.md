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
   - Not shown: in the iOS demo (it has no node and no applications), and when the node has Applications turned off
     (as the desktop hides its Applications entry). See Q1, Q2.
2. **Applications**: the 48 px bar (← and "Applications"), then one row per installed application: icon (44 px, or the
   initials, as the desktop card draws it), name, the desktop's Running mark (green dot + "Running"; "Starting…" while
   it starts), and the description in two lines at most. Tap a row to open it. Nothing else: no install, update,
   remove, configure, no "Available".
3. **An application open**: the application's page fills the whole screen under one 48 px row, **"← Applications"**.
   - The application's own page already shows its icon and name right at its top (Lead Radar and Proofline both do),
     so the bar does not repeat them: it only says where ← goes. That is the frame's whole height: 48 px of 844.
   - The phone's Back key does the same as ←.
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

## Questions for the Solution Designer

- Q1. Applications is hidden in the iOS demo (no node, no applications; and App Review should not meet a list of
  "mini apps" in a demo). Agree?
- Q2. Applications is hidden when the node has Applications turned off (the desktop hides its entry then). Can the phone
  read that switch (the node's applications capability)? If not, the screen would show the empty state instead.
- Q3. The phone's Back key and ← leave the application at once; they do not walk back inside the application's own
  pages. Agree?

## For the founder

- DEC-003 is still yours: (a) the phone starts it (what the link shows) or (b) "Start it from AutoByteus on your
  computer". Both are designed; I recommend (a).
