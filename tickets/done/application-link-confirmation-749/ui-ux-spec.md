# UI/UX Specification: application-link-confirmation-749 (749 part 2, the link box)

## Status And User Confirmation

- Status: `Approved` by the founder ("approved", 2026-12-07, after round 1), on the condition he set: "you will ask the solution designer to check for consistency, if consistent its automatically approve". The condition is met: the Solution Designer answered "consistent" on `d09248d0` (2026-12-07).
- Request / ticket: autobyteus-749 part 2, package `application-header-and-links-749`, design ticket `application-link-confirmation-749`
- Related requirements revision: SR-006 (`requirements-doc.md`, Approved; REQ-006/REQ-007's visible form follows this design)
- Related IDs: REQ-006, REQ-007, AC-006, DEC-003; under REQ-004's rules. Part 1 (the header, VIS-001…VIS-020) is `tickets/done/application-header-and-links-749/ui-ux-spec.md`; this part numbers its references VIS-021…VIS-030 so that IDs stay unique in the package.
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL: `http://127.0.0.1:4759/applications` (ticket worktree dev server; see `ui-reference-runbook.md`)
- Explicit user-confirmation reference: the founder, 2026-12-07, round 1 ("approved"; condition quoted above). Consistency check round 1 (2026-12-07): two fixes applied (DC-749-16). His question before it: "Basically for any clickable links, right?" was answered with the scope in Journey Details (UXJ-101, step 1) and the open note on `mailto:` (Open Decisions).
- Final check date: 2026-12-07

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo`, frontend `autobyteus-web` (read only)
- Pinned source revision: `origin/personal@032c69e8e1` for the entered-application surfaces (part 1's pin). This part adds a new box and a Configure section; the surfaces around them (entered application, Configure side panel, application page, the product's `ConfirmationModal`) are the accepted 732/749 design.
- Design ticket branch `design/application-link-confirmation-749`, worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/application-link-confirmation-749`
- Accepted design base: `personal@40ba3040` (749 part 1, integrated)
- UI reference revision: the ticket branch head that carries this file (see `product-ticket.md`)
- Ticket folder: `tickets/done/application-link-confirmation-749/`
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`

## Problem And Design Rationale

- **Why a box (DEC-003):** an application's link opens in the user's own browser. AutoByteus can't prove that the click was on that link rather than somewhere else in AutoByteus. A box that AutoByteus draws closes that gap, and it shows where the link goes. The founder chose the common practice (Slack, Discord): "If many apps already do it like this … then let's do it."
- **Key decisions:**
  1. **The product's confirmation dialog, not a new style.** The box has the Stop question's look (`ConfirmationModal`): centred, `max-w-md`, black/50 scrim, Cancel and a primary button at the bottom right. The user's own click opens it, like Stop, so it may cover the application while it is open. The founder's rule "nothing of AutoByteus over the app's page" is about permanent elements.
  2. **The app is named, the site stands out.** "Signal Desk wants to open this address in your browser." says who asks. The full address follows, with its host (`x.com`, `www.theverge.com`) in bold dark text and the rest grey, so a misleading link text can't hide the destination. "In your browser" is true for both platforms (desktop app: the default browser; remote access: a new tab), so the copy is the same.
  3. **Open is the default.** Open has focus when the box opens, so Enter opens. Esc cancels.
  4. **"Don't ask again for <app>" counts only with Open.** Ticking it and pressing Cancel remembers nothing.
  5. **Taking it back where the app's other settings are.** Configure (and the application page, which shows the same sections) gets a **Links** section with one switch, "Ask before opening". It's on by default, turns off with "Don't ask again", and applies at once. It shows for every application (consistency check: AutoByteus can't tell from a package whether the app can open links); for an app built with today's SDK the switch does nothing, because that app never asks.
- **Alternatives rejected (in words):**
  - A message after "Don't ask again" ("Links from Signal Desk now open without asking…"): it adds noise for little gain, because the switch is one click away in the ⋯ menu's Configure.
  - The site on its own line above the full address (as some apps do): it repeats the host. Emphasis within the one address says the same once.
  - A description under "Ask before opening": under the "Links" heading the label is clear. A "Links" heading with the label "Ask before opening links" repeats "links"; the switch's accessible name keeps the full phrase.
  - The Links switch inside "Settings": that section holds the application's own fields. This setting is AutoByteus's.
  - Showing the Links section only for applications that can open links (round 1): AutoByteus can't tell them apart (the SDK change raises no contract version, and the package declares nothing), so the section is for every application (consistency check).

## Scope And Experience Goal

- User: the person using an entered application in the desktop app or in a desktop browser through remote access.
- Goal: see where an application's link goes before it opens in the browser, and stop or allow the question per application.
- Observable success: a link click in the application shows AutoByteus's box. Open opens once, Cancel or Esc opens nothing. After "Don't ask again", the application's links open at once until "Ask before opening" is on again.
- In-scope surfaces: the link box; the Links section in Configure (side panel) and on the application page.
- Non-goals: when the box appears (engineering: on a link request from the application); apps built with the current SDK (they never ask); the phone (no Applications); part 1's surfaces (unchanged).

## Related Requirements And Acceptance Criteria

| ID | UI/UX Obligation | Covered |
| --- | --- | --- |
| REQ-006 | AutoByteus's own box: the full address with the site emphasized, Open (default, Enter), Cancel (Esc), "Don't ask again for <app>"; nothing opens without Open | UXJ-101; VIS-022…024, VIS-028, VIS-029 |
| REQ-007 | "Don't ask again" remembered per application; later links open at once; "Ask before opening links" in that application's Configure takes it back | UXJ-102; VIS-025…027, VIS-030 |
| REQ-004 | No box (and nothing opens) unless the request comes from the application on screen with nothing of AutoByteus open over it, and the address is `http`/`https` and not AutoByteus's own | State Behavior "Refused" |
| AC-006 | Cancel/Esc opens nothing; Open opens once; after trusting, links open directly; after taking it back, the box returns | UXJ-101, UXJ-102 |

## Visual Language

- **Preserved:** the entered application and its navigation row (part 1), the Configure side panel and the application page (732), the product's `ConfirmationModal` style and the 732 Stop question.
- **The box** (VIS-022):
  - layer: `fixed inset-0 z-[60]`, scrim `bg-black/50`, `p-4` from the window's edges, centred; it covers the whole window (navigation included), like the Stop question;
  - panel: `max-w-md` (448 px), `rounded-lg`, white, `p-6`, `shadow-xl`;
  - title: `text-lg font-semibold gray-900`;
  - line: `mt-2 text-sm gray-600`;
  - address: `mt-3`, `rounded-md border border-gray-200 bg-gray-50 px-3 py-2.5`, `text-sm leading-5`, `break-all`, up to 6 lines (`max-h-[7.75rem]`), then it scrolls inside. Scheme and `//` in `gray-500`, host `font-semibold gray-900`, path, query and fragment in `gray-500`. The address is shown as given (after URL normalization), never shortened;
  - checkbox row: `mt-4`, 16 px checkbox (`rounded border-gray-300`, checked `indigo-600`, focus ring `indigo-500`), label `text-sm gray-700`, `gap-2.5`, the whole row clickable;
  - buttons: `mt-6`, right-aligned, `gap-3`. Cancel: white, `border-gray-300`, `text-sm font-medium gray-700`, hover `bg-gray-50`. Open: `bg-indigo-600`, hover `bg-indigo-700`, `text-sm font-medium` white. Both `px-4 py-2 rounded-md shadow-sm`, focus `ring-2 ring-indigo-500 ring-offset-2` (`ConfirmationModal` values). Open shows its focus ring when the box opens, which marks it as the default.
- **Links section** (VIS-025, VIS-026, VIS-027):
  - side panel: the panel's section style, `border-t border-slate-200 pt-6` after Settings; on the application page, the page's card (`rounded-xl border-slate-200 bg-white p-6 shadow-sm`);
  - heading "Links" `text-base font-semibold slate-900`, as "Agents" and "Settings";
  - row `mt-4`: label "Ask before opening" `text-sm font-medium slate-700` at left, switch at right;
  - switch: the product's 44×24 switch (`rounded-full`, 20 px white knob with `shadow-sm`); on `bg-blue-600` (the page's primary blue), off `bg-slate-300`; focus-visible `ring-2 ring-blue-500 ring-offset-1`.

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Link box (new) | Ask before an application's link opens | short / long address; "Don't ask again" unticked / ticked | `components/applications/fullMode/ApplicationLinkConfirm.vue` (mounted by `ApplicationFullModeHost.vue`) |
| Links section (new) | Ask before opening links, per application | on / off; panel / page | `components/applications/setup/ApplicationLinksSection.vue` (in `ApplicationLaunchSetupPanel.vue`, after Settings) |
| Link trust (design state) | Pending link; which applications don't ask | — | `stores/applicationLinksStore.ts` |
| Signal Desk's page (fixture) | An application built with the new SDK: a "Latest signals" list with links | — | `prototype/applications/fullModePage.mjs` |

## Journey Inventory

| Journey ID | Starting State | Goal | Completion State | IDs |
| --- | --- | --- | --- | --- |
| UXJ-101 | Signal Desk entered, running, asks before opening (default) | Open a link from the application | Box → Open: the address opens once in the browser; Cancel/Esc: nothing opens | REQ-006, AC-006 |
| UXJ-102 | The box is open | Stop the question for this application, then take it back | "Don't ask again" + Open; later links open at once; Configure → Links → Ask before opening on; the box again | REQ-007, AC-006 |

## Journey Details

- **UXJ-101: a link from the application.**
  1. In the entered application, the user clicks a link to a web address outside the application: any `http`/`https` link, opening in a new tab or a plain link, or a button that opens a link through the SDK's call. Links to the application's own pages stay inside the application (no box).
  2. The box appears (VIS-022; a long address VIS-023). Focus is on **Open**.
  3. **Open** (click, or Enter anywhere in the box except on Cancel): the box closes and the address opens once. Desktop app: in the default browser. Browser (remote access): in a new tab. Focus returns to the application's page.
  4. **Cancel** (click, Esc, or Enter on Cancel): the box closes; nothing opens; focus returns to the application's page.
  5. Tab and Shift+Tab move among the checkbox, Cancel and Open and stay inside the box. The scrim takes no clicks (a click on it does nothing; the box stays until the user chooses).
- **UXJ-102: Don't ask again, and taking it back.**
  1. In the box, tick **Don't ask again for Signal Desk** and press **Open** (VIS-024). The link opens, and the choice is kept on the node for Signal Desk.
  2. Later links from Signal Desk open at once, with no box (still only under REQ-004's rules).
  3. ⋯ → **Configure**: the Links section shows **Ask before opening** off (VIS-025). The same section is on the application page (VIS-027, on).
  4. Switch it on: it applies at once (no Save) (VIS-026). The next link shows the box again.
  5. Removing the application forgets the choice (REQ-007); nothing to show.

## Screen And Surface Specification

| Surface ID | Surface | Route / Entry | Purpose And Primary Action | Layout | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-101 | Link box | over `/applications/:id?view=app`, on a link request | Open (default) or Cancel | Centred dialog over the whole window | VIS-022…024, 028, 029 |
| UIS-102 | Links section | ⋯ → Configure (side panel); `/applications/:id` (page) | Ask before opening on/off | Last section, after Settings | VIS-025…027, 030 |

## Interaction And State Transitions

| ID | From | Trigger | Feedback | Result | Side Effect |
| --- | --- | --- | --- | --- | --- |
| TR-201 | Entered, asks | Link request from the application on screen | Box; focus on Open | Box open | — |
| TR-202 | Box | Open / Enter | Box closes | Entered | Address opens once (browser / new tab); focus to the page |
| TR-203 | Box | Cancel / Esc | Box closes | Entered | Nothing opens; focus to the page |
| TR-204 | Box, "Don't ask again" ticked | Open / Enter | Box closes | Entered, trusted | Opens once; trust kept on the node |
| TR-205 | Entered, trusted | Link request | — | Entered | Opens at once, no box |
| TR-206 | Configure / page | Ask before opening switch | Switch moves | Asks / trusted | Kept at once |
| TR-207 | Any | A request that REQ-004 refuses | Nothing | Unchanged | Nothing opens |

## State Behavior

| Surface / State | Required Presentation And Copy | Visual ID |
| --- | --- | --- |
| Box, short address | "Open link?" · "Signal Desk wants to open this address in your browser." · address · unticked checkbox · Cancel, Open (focused) | VIS-022 |
| Box, long address | The full address wraps (`break-all`), up to 6 lines, then scrolls inside its box | VIS-023 |
| Box, "Don't ask again" ticked | Checkbox ticked; same buttons | VIS-024 |
| Configure, after "Don't ask again" | Links · Ask before opening, off | VIS-025 |
| Configure, default / taken back | Links · Ask before opening, on | VIS-026 |
| Application page | The same section as a card | VIS-027 |
| Application built with today's SDK (e.g. Atlas Notebook) | The Links section shows as for every application; its switch does nothing, because the app never asks. Its links stay blocked as today; never a box | — |
| Refused (REQ-004) | No box and nothing opens when: a ⋯ / strip menu, a side panel, the Stop question or the narrow drawer is open; another link box is open; the request isn't from the application on screen or is still starting/stopping; the address isn't `http`/`https` (`mailto:`, `file:`, `javascript:`, `data:`) or is AutoByteus's own; no recent click | — |
| Full screen | The box shows over the application in Full screen. In the browser and the desktop app alike, Esc while in Full screen is the screen's (Chromium's, A-02): one press leaves Full screen and cancels the box. Nothing opens; focus returns as after Cancel (to the application's page, now beside the navigation) | — |
| Narrow (390 px) | The box fits with 16 px margins; buttons stay on one row | VIS-028 |

## Content, Labels, Validation, And Feedback

- New labels (en / zh-CN):
  - "Open link?" / "打开链接？" (box title)
  - "{{name}} wants to open this address in your browser." / "{{name}} 想在你的浏览器中打开此地址。"
  - "Don't ask again for {{name}}" / "不再为 {{name}} 询问"
  - "Open" / "打开"; "Cancel" / "取消"
  - "Links" / "链接" (section heading)
  - "Ask before opening" / "打开前询问" (switch label)
  - "Ask before opening links" / "打开链接前询问" (the switch's accessible name)
- `{{name}}` is the application's name as in its navigation row.
- No validation; no success message after Open or after the switch.

## Responsive And Platform Behavior

| Context | Layout | Interaction |
| --- | --- | --- |
| Desktop, any panel state | Box centred over the window | Open opens the default browser (desktop app) or a new tab (browser) |
| Narrow (390 px) | Box `w-full` inside 16 px margins (358 px); address wraps | Same |
| Full screen | Box over the application | See State Behavior "Full screen" |
| Phone | N/A (no Applications) | — |

## Accessibility And Keyboard Behavior

- Box: `role="dialog"`, `aria-modal="true"`, labelled by its title, described by its line and the address. Focus on Open when it opens; Tab stays inside; Enter = Open (except on Cancel); Esc = Cancel; Space toggles the checkbox; focus returns to the application's page (its frame) after either choice.
- Checkbox: a real `checkbox` with its label; the whole row is the label.
- Switch: `role="switch"`, `aria-checked`, accessible name "Ask before opening links".
- Contrast: host `gray-900` and the rest `gray-500` on `gray-50`; button colours are `ConfirmationModal`'s.

## Motion And Transitions

- Box fades in and out in 150 ms; no fade with reduced motion.
- Switch knob slides (product switch); none with reduced motion.

## Data, Contract, And Mock Boundaries

| Boundary | UI Reference | Production: Required Or Unknown |
| --- | --- | --- |
| Link request | Signal Desk's synthetic page catches link clicks and posts `autobyteus.application.link.open` with the URL to the host (origin `"null"`); the host hears only the application on screen | The SDK passes the click (REQ-005); engineering owns the message and the checks (REQ-004) |
| Opening | `window.open(url, '_blank', 'noopener,noreferrer')` in both contexts | Desktop app: the default browser; browser: a new tab |
| Trust per application | `localStorage` `autobyteus.prototype.linkTrust` | Kept on the node per application; forgotten when the application is removed |
| Which apps ask | Fixture: only Signal Desk's page sends link requests | The Links section is for every application; only apps built with the new SDK ever ask |
| Recent-click rule | Not simulated (every request comes from a real click) | REQ-004 |

## Final Visual Reference Inventory

All captured 2026-12-07 after the founder's approval, with reduced motion, from the ticket worktree's normal entry point (`/applications/signal-desk?view=app`, reached as Enter does; VIS-027 at `/applications/signal-desk`). Illustrative: the application, its page (header, "Sorting incoming signals…", counts, the "Latest signals" titles), the addresses, and the Configure fields above Links.

| Visual ID | Surface / State | Viewport | Image Path | Requirements-Defining Details |
| --- | --- | --- | --- | --- |
| VIS-021 | Entered application with links (trigger) | 1440×900 | `visual-references/VIS-021-entered-app-with-links-1440x900.png` | Nothing of AutoByteus on the page before a click (part 1) |
| VIS-022 | Link box | 1440×900 | `visual-references/VIS-022-link-box-1440x900.png` | Title, line, address with bold host, unticked checkbox, Cancel + focused Open; scrim over the whole window |
| VIS-023 | Link box, long address | 1440×900 | `visual-references/VIS-023-link-box-long-address-1440x900.png` | Full address wraps; host bold |
| VIS-024 | Link box, "Don't ask again" ticked | 1440×900 | `visual-references/VIS-024-link-box-dont-ask-again-1440x900.png` | Ticked checkbox |
| VIS-025 | Configure, Links off | 1440×900 | `visual-references/VIS-025-configure-links-off-1440x900.png` | Links section last; "Ask before opening" off after "Don't ask again" |
| VIS-026 | Configure, Links on | 1440×900 | `visual-references/VIS-026-configure-links-on-1440x900.png` | Switch on (blue) |
| VIS-027 | Application page, Links card | 1440×900 | `visual-references/VIS-027-application-page-links-1440x900.png` | The same section as a card after Settings |
| VIS-028 | Link box, narrow | 390×844 | `visual-references/VIS-028-narrow-link-box-390x844.png` | Fits; address wraps; buttons on one row |
| VIS-029 | Link box, zh-CN | 1440×900 | `visual-references/VIS-029-zh-link-box-1440x900.png` | 打开链接？ · 不再为 Signal Desk 询问 · 取消 / 打开 |
| VIS-030 | Configure Links, zh-CN | 1440×900 | `visual-references/VIS-030-zh-configure-links-1440x900.png` | 链接 · 打开前询问 |

## Linked UI Reference Evidence

- Runnable UI reference: the ticket worktree; `ui-reference-runbook.md`.
- Ticket record: `product-ticket.md`; change history: `design-change-log.md` (DC-749-13…15); interim captures (not normative): `review/`.

## Implementation Fidelity Boundary

- **Must preserve:** the box's copy, order (title, line, address, checkbox, Cancel · Open), the bold host within the complete address, Open as the focused default, Enter/Esc behaviour, focus back to the application's page; "Don't ask again" only with Open; the Links section's place (last, after Settings), its label, its switch applying at once; the section for every application; en and zh-CN labels; the refusals (State Behavior).
- **Not prescriptive:** the message name and how the host hears the page; how trust is stored on the node.
- **May vary:** fixture content (see the inventory note).

## Out Of Scope

- When the box appears (engineering); the recent-click check; apps built with the current SDK; the phone; links on other AutoByteus pages; part 1's surfaces.

## Open Decisions And Risks

- **For the Solution Designer (requirement scope, not changed here):** a `mailto:` link in an application does nothing (REQ-004 allows only `http`/`https`). The founder was told this when he asked "Basically for any clickable links, right?" and approved without asking for email links. If email links should open the mail app, that changes REQ-004.
- **Checked after the consistency check:** the box in Full screen, browser and desktop-app contexts: leaving the screen's full screen (what Esc does there) closes the box, nothing opens, focus is in the application's page. The real Esc key is the screen's and can't be pressed by the capture browser; engineering's probe covers it (A-02).

## Final Consistency Check

- User confirmation recorded: Yes (founder, conditional on the Solution Designer's consistency check, which passed)
- Repository, source pin and UI reference revision recorded: Yes
- Ticket record, folder and artifacts agree: Yes
- Every in-scope journey specified: Yes
- Every changed state has a final visual reference: Yes (Full screen and Refused have no visible change of their own)
- Values come from the product or the approved change: Yes
- UI reference, screenshots and this specification agree: Yes
- No unintended clipping or overlap: Yes
- Illustrative content marked: Yes
- Mocked boundaries and unproven behavior explicit: Yes
