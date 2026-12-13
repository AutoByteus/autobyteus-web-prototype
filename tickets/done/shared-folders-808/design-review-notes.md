# Design review notes: shared-folders-808 (settled flow, round 2, 2026-12-12)

Try it on your phone or this Mac (your Tailscale devices only):
<https://normys-macbook-pro.tail0347f8.ts.net:8451/review-808>. On this Mac: <http://127.0.0.1:3808/review-808>.
Tap a starting point; everything after it is real clicks. The review page is not part of the product.

Authority: `shared-folders-flow.md` (SR-008 to SR-014, DEC-024 to DEC-029, flow 5.1, 5.3, 5.11 and 7 as updated after the Solution Designer's review). Screens: `/tmp/sf808/r3/`, `/tmp/sf808/r4/` (disposable).

## Where it is

Settings → Extensions → **Computer Engine** → Show settings. Above the engine's own page, two sections:
**Shared folders**, then **Computers**. A conversation's Computers tab has a link at its bottom, "Manage computers and
shared folders", that opens this card (the way back to managing, DEC-027).

## Shared folders

- **AutoByteus-Shared** is one row (DEC-025): `~/AutoByteus-Shared · always shared`, the line "Put files or folders
  here, then tell your agent: “Use my folder …”." (DEC-028), its access, **Open**, and ⋯ (Copy path; the
  menu says "Anything in it can reach computers. To stop sharing something, move it out or delete it in Finder.").
  The folders inside it are not listed; agents name any of them, checked on the disk when asked.
- **Add folder** (blue, the only button, DEC-028) → the system picker → listed under **Other folders** ("3 of 10")
  with its own name. The picker has its own **New Folder** (asks the name, makes it where the picker is, selects it),
  so a new folder can be made anywhere and added in one go. A folder whose name a computer cannot take asks for one.
  Refusals in one amber line with the reason (home, credentials, Library, AutoByteus data, system, already listed,
  already in AutoByteus-Shared, the 11th folder; the 11th is refused before the picker opens). ⋯ has Copy path and
  Remove from list. A missing folder shows "Missing" and keeps only ⋯. There is no "New shared folder" any more.
- **Access** (DEC-029): one per list entry (AutoByteus-Shared and each added folder): **Read** (default, "Computers
  can’t change files.") / **Read, write** ("Computers can change and delete files."); no write-only. "Read, write" is
  greyed out where it is not allowed: "Folders with programs or settings: Read only." Everything
  inside a folder has its access.

### What triggers the restart prompt, and what doesn't

| Action | Computers running | No computer running |
| --- | --- | --- |
| Anything put in AutoByteus-Shared, its access | Works at once; after an access change: "Computers already running keep the access they had." | Works at once |
| Add folder | Row: "Waiting for the Computer Engine to restart"; bar: "3 computers are running. Restart the Computer Engine to use the change now?" **Restart now** / **Later** | Usable at once, no line |
| Access of an added folder | Same as above | At once |
| Remove an added folder | Dialog adds "Computers running now keep it until the Computer Engine restarts."; the bar says "Removed for new computers: Tax 2025…" | Gone at once |

- **Later** turns the bar quiet: "The change applies by itself once no computer is running." with Restart now still
  there. When the last computer stops or closes (you stop yours, agents finish), the waiting lines go away by themselves.
- **Restart now** asks first, in the flow's words: "This closes 2 agents' computers:" with each agent and conversation,
  "Pages open in them and their logins are lost; the files in their workspaces stay. Computers you made stop and keep
  everything. It takes about 20 seconds." → **Restart**. The card then says "Restarting the Computer Engine (about 20
  seconds)…"; agents' computers are gone, yours come back Stopped. No "instant" anywhere: the reference plays it in 4 s.

## Computers

- **One list** (flow 5.1): no group headings; running first, then stopped, each by name. The line under the title says
  "Linux desktops your agents work in. Temporary ones close when their agent is done."
- **A kept computer**: name, Running / Stopped, kind and folders ("Plain · Invoices, Drafts"); **Open**, **Start** or
  **Stop**, ⋯ (Edit, Delete). A missing folder: "Starts without Photos 2019: missing."
- **An agent's temporary computer**: "Research Assistant's computer" with a small **Temporary** tag, its conversation;
  **Open** and **Close** (asked first) only (DEC-026). A computer that stays is made with New computer.
- **New computer** (dialog): name, kind (**Plain**, default / **With AutoByteus** (DEC-030), each with its line), folders
  ticked from the list (AutoByteus-Shared whole, and the added folders) with their access (one still waiting for the restart is greyed "After the
  restart"). The first computer of a kind says "Your first computer downloads its desktop once: about 1.2 GB, about 2
  minutes." After Create the row shows the download with progress ("0.5 of 1.2 GB · about 2 min left"), then it runs
  and opens in the Computers tab. With 4 running it is made stopped and says why; with 4 kept, New computer is disabled with the
  reason.
- **Open** (DEC-027) goes to the conversation view's right-side **Computers** tab with that computer selected, no
  window over the page: an agent's computer in its conversation; a kept one (and Windows' Your AutoByteus) in the
  conversation you last had open, or New chat when there is none (the tab lists kept computers in every conversation).
  A stopped computer starts first; a starting one shows Starting… in the tab. On a phone the tab opens as the drawer.
- **The Computers tab** (flow 5.3) is one list, no headings: this conversation's agents' computers (named after their
  agent, tagged Temporary) and your kept ones (by their name), running first, then stopped, each by name. With no
  conversation open it shows your kept computers. A stopped computer is a card the size of a running one: its header
  (name, grey dot, no Disconnect, fullscreen or View only) over a black "off" screen with "Stopped" and **Start**.
  Start turns it on in place: "Starting…" (with its download when it has one), then its screen where the black was.
  Managing (New computer, Stop, Edit, Delete, Close) stays on the card; the tab's bottom link goes back to it.
- **Open its AutoByteus** (DEC-031, zh 打开它的 AutoByteus; in ⋯ of a computer you made With AutoByteus; Books in the
  mock): it is paired with this node and controlled by this app from its creation, no code to type. It opens Books'
  AutoByteus in its own window, the same way the Nodes page opens a controlled node (Open → its window). A stopped
  computer starts first, on its row ("Starting…", with its release download when it has one), then the window opens.
  That window's Agents view says "Books has no agents yet · It is a separate AutoByteus with its own agents. Make its
  first one here." with **New agent**. This window stays as it was. Windows' Your AutoByteus has no Open its AutoByteus
  (the app already is it); an agent's temporary computer is paired only, without it.
- **Nodes** (DEC-031): Books is under Controlled nodes, Paired, with the "computer" label (zh 电脑), as the app labels
  computers today. While Books is stopped its row says **Stopped** (grey dot); its Open starts it first ("Starting…"),
  then opens its window.
- **Edit**: name at once; changed folders show "Its files, logins and browser settings stay. Programs you installed
  into its system are reset." and, when it runs, **At its next start** (default) / **Restart it now**.
- **Delete** (red, asked first): "Its logins, browser settings and programs go. Its workspace folder stays on this
  computer."
- Empty: one line on what a computer is, and New computer.

## The engine card

- Its status line follows the computers: "Running", or "Stopped: starts when a computer starts".
- **Update** asks first: "Update the Computer Engine to 1.1.0? New: Lima 2.3.2 and Docker 29.10.3, with security fixes.
  Running computers stop; agents' temporary computers close. Computers you made stay. It takes under a minute." The
  progress then shows the in-place steps (stopping the machine, replacing Lima, starting, updating Docker): no
  "Creating the virtual machine".
- When an update step can't be done by itself: an amber box under the status with numbered steps (illustrative text).
- **Remove** names the computers you made that go ("…with the computers you made:"), and says their workspace folders
  and your shared folders stay.
- The catalog description: "Runs computers for you and your agents in a small Linux virtual machine…", with the sizes
  as measured (about 1.2 GB, or 2.3 GB with AutoByteus).
- "How it works" now says the flow's part 7 text, opening with "Computers run in…" (was "Agents' computers run in…").
- Turned off: "Turn the Computer Engine on to use shared folders and computers." In another node's window: "Shared
  folders and computers are managed in AutoByteus on <node> itself." In a web browser: the Extensions page's existing
  note (extensions are managed in the desktop app).

## Windows (flow 5.11, built later in autobyteus-792)

- First start, in the AutoByteus window: **Setting up your AutoByteus…**, four steps that tick off: Turn on Windows'
  built-in Linux, Install the Computer Engine, Download your AutoByteus (2.2 GB with progress and time left), Start
  your AutoByteus → "Your AutoByteus is ready. Opening it…".
- When Windows needs it, step 1 says so plainly: "Windows asks for your permission. Choose Yes in the Windows window."
  (Windows' own prompt is drawn), then "Windows needs to restart once to finish. Save your work in other apps first.
  AutoByteus opens by itself after the restart and continues." **Restart now** / **Later**; after it: "Welcome back.
  Setup continues." No permission → the reason and Try again. If Linux is already on, only the progress.
- In the Computer Engine card: **Your AutoByteus** · With AutoByteus · used by this app; **Open**; no Stop, no
  Delete; ⋯ has the line "This app runs in it: it holds your agents and data. It updates with the app." and **Edit
  folders** (applies when AutoByteus next starts). The engine shows "Needed on Windows" instead of its switch, and no
  Remove. New computer works as on the Mac.
- Your AutoByteus always runs, so an added folder or access change always waits. **Later** says "The change applies the
  next time Your AutoByteus starts." **Restart now** and an engine **Update** restart it too; both dialogs add "Your
  AutoByteus restarts too; this window reconnects by itself (about a minute)." While it restarts the window shows
  "Your AutoByteus is restarting · This window reconnects by itself (about a minute)."; then the waiting folders apply.
- This overlaps the `windows-first-run-792` round-2 design (its "Set up AutoByteus" card); that ticket will take this
  shape over when it resumes.

## Decisions I made (visual, not product)

- Two stacked sections in the card rather than tabs: both stay visible, and the restart bar sits next to the folders it
  is about.
- One restart bar under the list instead of buttons on every waiting row: several waiting folders still mean one
  restart. Each waiting row keeps its own clock line.
- Row actions: the frequent ones visible (Open, Start/Stop; Open/Close on agents' computers), the rare ones under ⋯.
- On a phone (390 px) a row's ⋯ moves to its top-right corner so the access and Open fit on one line.
- The Computers tab's bottom link stays, renamed "Manage computers and shared folders": the tab only shows screens, so
  it is the way back to managing (DEC-027 left it to me).
- The tab keeps each computer where it first showed while you look at it, so Start turns it on in place; the order
  (running first) applies the next time the tab opens.
- On a phone a stopped card keeps the header height of a running one (whose controls wrap to a second line), so the
  cards stay even.
- The Temporary tag sits on the status line in the tab (the header there is narrow) and beside the name on the card.

## Answered by the Solution Designer (2026-12-12, flow parts 2.4, 5.2, 7)

- Download sizes (measured): Plain about 1.2 GB / 2 min; the first With AutoByteus about 2.3 GB / 4 min, or about
  1.1 GB / 2 min when a Plain computer already downloaded the desktop. Built: New computer says the right one.
- Added: after an AutoByteus update, a computer with AutoByteus says "Gets AutoByteus 1.6.1 at its next start
  (downloads about 1.1 GB). Its data, agents and logins stay." and starting it shows that download on its row (Books).
- Engine status: "Stopped: starts when a computer starts".
- The engine page's missing size report is in this ticket's scope; the reference fix is right.
- AutoByteus-Shared has its own access ("Read" default, "Read, write" allowed).
- The founder's changes: one access per entry (DEC-024, SR-009); the folders inside AutoByteus-Shared are not listed
  (DEC-025, SR-010); agents' computers have Open and Close only, no Keep (DEC-026, SR-011); Open goes to the
  Computers tab (DEC-027, SR-012; its two groups later became one list); one Add folder button whose picker makes
  new folders, no New shared folder (DEC-028, SR-013); short access labels "Read" / "Read, write" everywhere (DEC-029, SR-014); the stopped computer as a full-size
  off screen with Start, and one list without headings in both places (flow 5.1, 5.3). All built.

## Not proven / limits

- Sizes, times and versions are the flow's measured examples or illustrative.
- Windows paths: the Windows card still shows `~/AutoByteus-Shared`; Windows folder paths belong to 792.
- The OS windows (picker and its New Folder, Finder, Windows' prompt and restart) are drawn only to walk the journey.
- The Computers tab's run computers come from the reference's computers world (any conversation shows the same two).
- Books' own window is a new browser tab (the desktop app opens a window); only its Agents view is drawn as Books'
  (the empty state); its sidebar, workspaces and other pages still show this node's fixtures. On the Nodes page a
  starting Books shows "Starting…" without the download progress, which is on the Computer Engine card. A computer made
  With AutoByteus during the walk-through gets Open its AutoByteus but is not added to the Nodes page.
