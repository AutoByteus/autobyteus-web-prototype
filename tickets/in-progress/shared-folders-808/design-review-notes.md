# Shared folders (autobyteus-808): review notes, round 1

## How to open it

- On this Mac: <http://127.0.0.1:3808/settings?section=shared-folders>
- The page shows the desktop app's view only after this is run once in the browser console (then it stays):

```js
localStorage.setItem('autobyteus.prototype.context', 'electron_internal'); location.reload()
```

- Other starting states (console, then reload):
  - first use, no folders yet: `localStorage.setItem('autobyteus.prototype.sharedFolders', 'empty')` (remove the key to go back);
  - the app window of a node on another computer ("Office Mac"): context `electron_external`, plus `autobyteus.prototype.scenario` = `nodes_user`, `autobyteus.prototype.phonePairing` = `remote_lan`, `autobyteus.prototype.windowEntry` = `remote-office`;
  - a web browser: context `desktop`;
  - Chinese: `autobyteus.localization.preference-mode` = `zh-CN`.
- Finder and the system folder picker are **drawn stand-ins** so you can walk the journey; they are the operating system's
  windows, not AutoByteus design. Folder names, files and paths are examples (user "alex").

## The experience, step by step

1. **Where it lives.** Settings → **Shared Folders** (its own section, next to Extensions), and a "Shared folders" link at
   the bottom of the Computers tab, the place people look when they think about computers.
2. **The page.** Title "Shared folders" and one calm line: *"Your agents' computers can read these folders. They never
   change or delete your files."* Then **New shared folder** (blue) and **Add a folder you already have**.
3. **New shared folder (the main path).** A row opens at the top of the list with the cursor in the name box. Under the
   box, the place it will be made: `~/AutoByteus Shared/Invoices`, updated as you type. **Create** (or Enter):
   - the folder is made, listed at the top (a short blue flash), and **opens in Finder** (Files on Linux), empty, ready
     for your files;
   - under the list: *Tell your agent: “Use my folder Invoices.”*
   - Name rules show while you type: *"Use letters, digits, spaces and -."* (e.g. `Q3/2026`), *"Invoices is already in
     the list."* (also for `invoices`, because computers see names in lower case). Create stays off until the name is
     fine. Up to 40 characters; letters of any language.
   - If `~/AutoByteus Shared/Reports` already exists, it is listed as it is: *"This folder already existed. Its files are
     kept."*
4. **Add a folder you already have.** The system's folder picker opens. Pick any folder:
   - a folder with a usable name (e.g. `~/Documents/Contracts`, `/opt/datasets`, a folder on another disk) is listed at
     once under its own name;
   - a name agents can't use (e.g. `receipts_2024`) opens the name row with a fixed name (`receipts 2024`) and the folder
     path: you change it or press **Add**;
   - a refused place shows one amber line with its reason, and nothing is listed:
     - your home folder: *"Your home folder can't be shared as a whole. Pick a folder inside it."*
     - `/Users` or `/`: *"/Users contains your home folder, so it can't be shared."*
     - `~/.ssh`, `~/.aws` and other key folders: *"~/.ssh holds sign-in keys, so it can't be shared."*
     - `~/Library`: *"~/Library holds your apps' data and settings, so it can't be shared."*
     - AutoByteus's data: *"~/.autobyteus is AutoByteus's own data, so it can't be shared."*
     - `/System`: *"/System belongs to the operating system, so it can't be shared."*
     - a folder already listed: *"This folder is already in the list as Tax 2025."*
     - (not clickable in the mock) a new top-level folder made after the Computer Engine started: *"Computers can see
       /data after the Computer Engine's next start, when no computer is running."*
5. **Each folder.** Name, then its path (`~/…`). **Open** shows it in Finder/Files. **⋯** holds **Copy path** (the row
   says "Path copied" for 2 seconds) and **Remove from list**, which asks: *"Remove Invoices from the list? The folder and
   its files stay in ~/AutoByteus Shared/Invoices."* (blue button: nothing is deleted).
6. **Missing.** A folder that was moved, deleted, or whose disk isn't connected shows grey with an amber **Missing** tag
   (hover: *"Moved, deleted, or its disk isn't connected."*). No Open; Copy path and Remove still work.
7. **On another device.** In the app window of a node on another computer, the page names that computer
   ("Office Mac · 192.168.2.60:29695"). **New shared folder**, Copy path and Remove work (the folder is made on that
   computer: *"Created on Office Mac. Put files in it on that computer."*). **Open** and **Add a folder you already have**
   are not shown (they would open this computer's Finder), and one grey line says: *"To open these folders or add one you
   already have, use AutoByteus on Office Mac."* A web browser shows the same, ending *"…use the AutoByteus app on the
   node's computer."*

## Why this design

- **Settings → Shared Folders, plus a link in the Computers tab.** The list belongs to the node, not to one run, and is
  managed now and then, like the other node settings; a page of its own also lets Windows (792) use the same list later.
  The Computers tab is where people meet computers, so its link is the way in when they need it. Not chosen: the list
  inside the Computers tab (that tab is per run and filled with desktop tiles); inside the Computer Engine card under
  Extensions (hard to find, and the list does not depend on the engine being installed).
- **One sentence teaches the agent part.** The line under the list always uses the newest folder's real name, so the user
  sees exactly what to say. No per-row "copy sentence" button (more controls for the same thing).
- **Create opens Finder at once**, because the next thing the user does is drop files in.
- **Open is the one visible row action**; Copy path and Remove sit under ⋯ (the product's row-menu habit).
- **Remove is not red**: it deletes nothing.

## What is not promised

- No "instantly": nothing says how fast a running computer sees new files (not measured yet; REQ-010/ASM-001).
- Which computer uses which folder is not shown (non-goal).

## Decisions for you

- **D-1. Include "Add a folder you already have"** (requirements DEC-005). I recommend yes: it gives "any folder" by
  clicks to people who never type a path, and the refusals above keep the dangerous places out. Without it, the page
  keeps only New shared folder, and other folders need the agent and a typed path.
- **D-2. The phone shows no Shared folders.** On the phone you can't put files in a folder of the node anyway; you still
  tell the agent "use my folder Invoices" from the phone's chat.
