# UI/UX Specification: the look of a refused application (refused-app-look-816)

Package autobyteus-816 (installed apps contract cut), "Visual State Of A Refused App" (SR-005, DEC-008). This spec
replaces the interim class list of that section: it keeps the founder's direction (grey card, bright Update) and fixes
what the interim list left on the screen.

## Status And User Confirmation

- Status: **Approved** (2026-12-13), round SR-008d + SR-008e + SR-008g + SR-008h (autobyteus-816 design-spec
  `e927b8df8e`, `fb7e645661`, `5838408340`; SR-008f's disabled buttons were superseded by SR-008g before they were
  shown). The card's grey styling is unchanged and approved; this round adds the info icon and popover and changes which
  footers have a button.
- Approval: the Solution Designer, 2026-12-13: the reference at `5ddcf8e4` passes the 11-rule consistency check
  (autobyteus-816 `ui-consistency-checklist.md`, commit `8e7cf58ea7`), under the founder's standing word that a
  consistent design is approved automatically. The empty footer on cards without a button is accepted. One string
  changed before integration (SR-008h): the needs-minimum popover sentence is "Needs AutoByteus {minimum}+."
  (需要 AutoByteus {minimum}+。), matching the button and the Available card.
- Styling approval: the Solution Designer (run `solution_designer_56b5592895ea429e9a346b7eeef9f0d8`), at the founder's
  request, 2026-12-13: "your refused-app styling (05859a8a) is approved as the final styling".
- Round SR-007e (autobyteus-816 design-spec Words table, commit `3c9ab83a39`, DEC-012): the founder found the logic
  strange ("Update needed, but no update yet. What is that?"). Now the label says what is wrong, the footer says what to
  do, and Details is shown only on Broken cards. Superseded by SR-008 below.
- Direction: the founder, 2026-12-13 (DEC-008): "why not make the card like grey, but make the update version itself
  light".
- Round SR-008/SR-008a (design-spec `a3b228060c`, DEC-013, DEC-014; the founder: "Just keep it short. Keep it simple"):
  one amber line and at most one button, and the line always matches the button. This replaces SR-007e's labels,
  footer texts and Details.
- Round SR-008b (design-spec `ae5e4ba491`, `85e890df54`, DEC-015; the founder: "Still the same button, but the card
  is grey. But that update is not grey … it's the same like a reinstall"): the card is the working card's layout,
  greyed. A card with a button shows no line, and the button is the working card's own white Update button (Reinstall
  is the same button). A card without a button shows the one line in grey in the footer. This supersedes the filled
  blue buttons and the amber line.
- Round SR-008c (design-spec `d3fbc3c329`, DEC-016; the founder: "Needs AutoByteus {minimum}+"): where the listing
  names the release an app needs (new optional listing field), the line reads "Needs AutoByteus {minimum}+" (zh-CN
  "需要 AutoByteus {minimum}+"), on the refused card and on the Available card. Elsewhere, and always on the phone, it
  stays "Needs a newer AutoByteus".
- Round SR-008d (DEC-017): no text line on the card; the reason left the footer. Update AutoByteus is a button that
  opens Settings → Updates.
- Round SR-008e (DEC-018; the founder: "as an info next to the app name itself … that's how people typically show
  info"): the reason sits in an info icon right after the name, with a popover. The ⋯ stays actions only.
- Round SR-008g (the founder: "when there's no version, then why there's still update button? What's the reason?"): a
  card shows a button only when clicking it acts now for this viewer. There are no disabled buttons; the info icon says
  why there is none. The phone row's line is the info icon's sentence.
- No behavior, data or layout structure change beyond the Words table.

## Repository And Baseline Provenance

- Design repository: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`), ticket branch
  `design/refused-app-look-816`, base `origin/personal@18ba3737`.
- Source: autobyteus-816 worktree `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-816-installed-apps-contract-cut`,
  branch `codex/autobyteus-816-installed-apps-contract-cut`. Read only. The two components were compared at `1ec804085f`
  (the interim SR-005 styling, committed and code-reviewed).
- The Applications page baseline was not refreshed (another project is updating a different baseline). The design
  copies the two components from the source branch exactly, with this spec's class changes, and shows them in the
  design's Installed grid and phone list.

## Problem And Design Rationale

The interim styling (VIS-I1, VIS-I2 in `evidence/`) made the refused card `bg-slate-50`. That is the page's own colour:

1. The card reads as a hole in the page, not as a grey card. Only its border separates it from the background.
2. The Details box (`bg-slate-50`) disappears into the card: the node's message floats without its box.
3. The footer divider (`border-slate-100`) is almost invisible on slate-50.

The design keeps the interim direction and makes the card truly grey (`bg-slate-100`). Text tones are raised so that every
text keeps at least 4.5:1 on the grey. The working cards stay white with a shadow. The refused cards sit flat and grey
beside them, and the blue Update button is the only bright control on a grey card.

Alternatives considered:

- **Interim slate-50.** Rejected for the three problems above.
- **Opacity on the whole card.** Rejected: it dims Update and the reason, and drops text below 4.5:1.
- **Grey phone rows (a row background).** Rejected: `active:bg-slate-50` is the tap feedback of working rows, so a grey
  row would look pressed. The phone stays a white list, and only the tile and the name are muted.

## Scope

- Desktop `autobyteus-web/components/applications/ApplicationUnavailableCard.vue`: every state (a)–(h).
- Phone `autobyteus-web/components/mobile/applications/MobileUnavailableApplicationRow.vue`.
- Out of scope: the working card, the page, the ⋯ menu component, words, behavior.

## Exact Class Changes (from the committed interim `1ec804085f`)

### Desktop card: `ApplicationUnavailableCard.vue`

| # | Element | Interim (SR-005) | Final |
| --- | --- | --- | --- |
| 1 | Card root `div` | `bg-slate-50` | **`bg-slate-100`** (keep `border border-slate-200`, `shadow-none`, `rounded-xl p-5`) |
| 2 | `ApplicationIconTile` (size `card`) | `class="grayscale opacity-60"` | **`class="!bg-slate-200 !text-slate-500"`** (no opacity, no grayscale) |
| 3 | Name `h3` | `text-slate-500` | **`text-slate-600`** |
| 4 | Version `p` | `text-slate-500` | **`text-slate-600`** |
| 5 | Details `summary` | `text-slate-500 hover:text-slate-700` | removed with Details (SR-008) |
| 6 | Details message `p` (mono) | `bg-slate-50` | removed with Details (SR-008) |
| 7 | Footer row `div` | `border-t border-slate-100` | **`border-t border-slate-200`** |
| 8 | Busy spinner `span` | `border-slate-200 border-t-blue-600` | **`border-slate-300 border-t-blue-600`** |

Unchanged (on purpose), as of SR-005 (later rounds changed the line and the buttons: see States):

- reason line `text-amber-800` with `text-amber-500` icon;
- Update button `bg-blue-600 … hover:bg-blue-700`, focus ring `ring-blue-500 ring-offset-2`;
- remedy text and busy text `text-slate-600`;
- red error box `border-red-200 bg-red-50 text-red-800`;
- the ⋯ menu.

Notes:

- **The tile.** A refused tile always shows initials (`iconAssetPath: null`), so `grayscale` has no effect. The
  ApplicationIconTile's own `bg-slate-100 text-slate-700` would vanish into a slate-100 card. The `!` (important)
  modifiers make the override win regardless of CSS order. The tile is `aria-hidden`, so it is decorative.
- **No opacity on the whole card**, as SR-005 already says.

### Phone row: `MobileUnavailableApplicationRow.vue`

| # | Element | Interim (SR-005) | Final |
| --- | --- | --- | --- |
| 9 | Name `span` | `text-slate-500` | **`text-slate-600`** (same tone as the desktop name; stays above the slate-500 remedy) |

Unchanged:

- tile `mt-0.5 grayscale opacity-60` (a faded tile on the white list);
- reason `text-amber-800 font-medium`;
- remedy `text-slate-500`;
- row background white (not tappable).

## States (desktop; texts and rules from the autobyteus-816 Words table, SR-008d/e/g)

Rules:

- **Layout:** the working card's layout, greyed: tile, name + info icon, subtitle, divider, footer and ⋯ (Remove…
  when removable, owner window only). No Open, no running state, no text line anywhere on the card.
- **Subtitle** (SR-007f): a listing app shows its version bare; "From a folder"; "From a file"; nothing in a non-owner
  window.
- **Info icon (SR-008e)**, right after the name, on every refused card:
  - Name row: `div.flex.min-w-0.items-center.gap-1`; the `h3` keeps `min-w-0 truncate text-lg font-semibold
    text-slate-600`, so a long name truncates and the icon stays visible.
  - Button: `relative z-10 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-500
    transition-colors hover:bg-slate-200 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-blue-500`; while open also `bg-slate-200 text-slate-700`. Icon `heroicons:information-circle`,
    `h-4 w-4` (16 px), `aria-hidden`. 24 px hit area.
  - `aria-label` "Why it can't open" (为何无法打开), `aria-expanded`, and `aria-describedby` / `aria-controls` pointing
    to the popover while it is open.
  - Opens on hover (120 ms grace so the pointer can move into the popover) and on keyboard focus (`:focus-visible`
    only, so a mouse click does not also latch it open). A click pins or unpins it. Esc, a click outside or a scroll
    closes it.
- **Popover:** the ⋯ menu's surface, teleported to `body` and placed 6 px under the icon, starting 12 px left of it
  (clamped 8 px inside the window): `fixed z-[70] w-64 rounded-lg border border-slate-200 bg-white px-3 py-2.5
  text-left shadow-lg`, `role="tooltip"`.
  - One sentence per line: `text-sm leading-5 text-slate-700`. First the reason, then (only when the card has no
    button) why there is no button.
  - Owner window only: the node's message under a hairline, `mt-2 break-words border-t border-slate-100 pt-2
    font-mono text-xs leading-5 text-slate-500`, `lang="en"` (the former Details).
- **The button (SR-008g): only when clicking it acts now.** It is the working card's own Update button, and Reinstall
  and Update AutoByteus are the same button. It is the only thing on the card that is not grey: white on the grey card.
  - Classes: `relative z-10 inline-flex items-center rounded-md border border-blue-200 bg-white px-3 py-1.5 text-sm
    font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-blue-500`. It is never disabled, so the `disabled:` class is dropped.
  - Update reads "Update" + `<span class="ml-1 tabular-nums">{version}</span>` (aria-label "Update to {version}").
    Update AutoByteus reads "Update AutoByteus" + `<span …>{minimum}+</span>` when the listing names it.
- **No button:** the footer keeps its divider and height (`min-h-[3.1875rem]`) and stays empty, so dividers line up
  across a grid row and the card has the same shape as its neighbours (VIS-002: Draft Ledger, Quote Builder, Snippet
  Vault).
- **Busy:** "Updating…" / "Reinstalling…" with the working card's spinner line (track `border-slate-300`). A folder
  reload and a file replace also show "Reinstalling…".
- **Failure:** the red box with the node's message above the divider, then the button again.
- **Non-owner window:** no button, no ⋯, no subtitle; the popover shows the reason and "Only the node's owner can fix
  it.", without the node's message.

| State | Footer | Popover | Click | VIS |
| --- | --- | --- | --- | --- |
| (a) List app, made for older, newer version listed | **Update {version}** | Made for an older AutoByteus. + message | listing update | VIS-003, VIS-015…017, VIS-029 |
| (b) List app, made for older, nothing newer listed | — | Made for an older AutoByteus. / No new version yet. + message | — | VIS-004, VIS-023 |
| (b′) the same, the list unreachable | — | … / Can't reach the app list. + message | — | (rule only) |
| (c) Folder install, made for older | **Reinstall** | Made for an older AutoByteus. | folder reload → Reinstalling… | VIS-005, VIS-018 |
| (d) Made for newer AutoByteus, or a refused built-in app | **Update AutoByteus 1.5.17+** (minimum listed), else **Update AutoByteus** | Needs AutoByteus 1.5.17+. (else Made for a newer AutoByteus.) + message | Settings → Updates (a remote node's window: the Nodes page) | VIS-006, VIS-025, VIS-026 |
| (e1) List app, broken, same version listed | **Reinstall** | Its files are damaged. + message | listing reinstall | VIS-007, VIS-028 |
| (e2) File install, broken or old | **Reinstall** | Its files are damaged. | Install-from-file dialog | VIS-008, VIS-019 |
| (e3) Folder install, broken | **Reinstall** | Its files are damaged. | folder reload | VIS-009 |
| (e4) Reinstalling… | spinner line | as (e1) | — | VIS-010 |
| (e5) List app, broken, no longer listed | — | Its files are damaged. / No longer listed. + message | — | VIS-011, VIS-024 |
| (f) Window without the owner's rights | — (no ⋯) | the reason / Only the node's owner can fix it. | — | VIS-012, VIS-027 |
| (g) Updating… | spinner line | as (a) | — | VIS-013, VIS-017 |
| (h) Update or reinstall failed | red box, then the button | as (a) | — | VIS-014 |

A list app that is broken but has a newer version listed shows **Update {version}**, the same as (a).

The Available card keeps its needs-newer footer line (`text-sm text-slate-500` on white): Quill Ledger reads "Needs
AutoByteus 1.5.17+" (VIS-022).

**Phone row (SR-008g):** the name (`text-slate-600`) and the info icon's sentence as the one line (`text-sm
font-medium leading-5 text-amber-800`): "Made for an older AutoByteus." / "Needs AutoByteus {minimum}+." or
"Made for a newer AutoByteus." / "Its files are damaged." No "… on your computer". The phone reads no list, so the
fixture's Pulse Board says "Made for a newer AutoByteus." (VIS-021). The amber stays: a phone row is not greyed, and
the line is its only signal. The row does not open.

zh-CN: 为何无法打开 / 为旧版 AutoByteus 制作。/ 为新版 AutoByteus 制作。/ 需要 AutoByteus {minimum}+。/
文件已损坏。/ 暂无新版本。/ 无法连接应用列表。/ 已不在列表中。/ 仅节点所有者可处理。/ 更新 + version / 重新安装 /
更新 AutoByteus / 正在更新… / 正在重新安装…

The fixture's names, versions and node messages are illustrative.

## Contrast Check (WCAG 2.x, Tailwind v3 palette)

| Text or graphic | Colours | Ratio |
| --- | --- | --- |
| Name (18 px semibold), subtitle (12 px), Updating… / Reinstalling… | slate-600 on slate-100 | 6.92 |
| Update {version}, Reinstall, Update AutoByteus (outlined white button) | blue-700 on white (hover on blue-50: 6.16) | 6.70 |
| Popover sentences | slate-700 on white | 10.35 |
| Popover node message (12 px mono) | slate-500 on white | 4.76 |
| Info icon (graphic, needs 3:1) | slate-500 on slate-100; hover/open slate-700 on slate-200 | 4.34; 8.40 |
| Error box | red-800 on red-50 | 7.60 |
| Phone name | slate-600 on white | 7.58 |
| Phone line (the sentence) | amber-800 on white | 7.09 |

slate-500 *text* on slate-100 would be 4.34 (fails), which is why the card's texts are slate-600. The icon is a graphic
(3:1), so slate-500 is enough and keeps it quieter than the name.

**Dark theme:** the app has none for these surfaces. `tailwind.config.js` sets no `darkMode`, and the Applications page
and the phone list use no `dark:` classes. Nothing to check there.

## Accessibility, Responsive, Motion

- Focus order per card: info icon → ⋯ → the footer button. The info icon shows a blue-500 focus ring and opens the
  popover on keyboard focus (VIS-029); Esc closes it.
- The popover is a tooltip of the icon (`aria-describedby`), and screen readers hear the sentence after "Why it can't
  open". It holds no controls.
- Two-column grid (`md`, 1024 px, VIS-020) and one column below `md`: the card is the same. The popover is clamped
  inside the window.
- The phone at 390 px (VIS-021): no icon and no hover; the sentence is the line.
- Motion: the spinner keeps `motion-reduce:animate-none`; the popover has no animation.

## Final Visual Reference Inventory (`visual-references/`)

| ID | State | Viewport |
| --- | --- | --- |
| VIS-001 | Applications page, refused cards beside working cards | 1440×900 |
| VIS-002 | Installed grid with every state beside the working cards Atlas Notebook, Signal Desk and Tide Planner | 1440 wide |
| VIS-003…014 | One card per state: (a), (b), (c), (d), (e1)–(e5), (f), (g), (h) | 1440 wide |
| VIS-015 | (a) Update focused by keyboard | 1440 wide |
| VIS-016 | (a) Update hovered | 1440 wide |
| VIS-017 | (a) right after clicking Update: Updating… | 1440 wide |
| VIS-018 | (c) folder card right after clicking Reinstall: Reinstalling… | 1440 wide |
| VIS-019 | (e2) file card's Reinstall opens the Install-from-file dialog | 1440×900 |
| VIS-020 | Installed grid, two columns | 1024 wide |
| VIS-021 | Phone: refused rows (name + the sentence) under the working rows | 390×844 |
| VIS-022 | Available section: Quill Ledger "Needs AutoByteus 1.5.17+" | 1440 wide |
| VIS-023 | (b) popover on hover: reason, "No new version yet.", node message | 1440 wide |
| VIS-024 | (e5) popover pinned by a click: "Its files are damaged." / "No longer listed." + message | 1440 wide |
| VIS-025 | (d) Update AutoByteus opens Settings → Updates | 1440×900 |
| VIS-026 | (d) popover: "Needs AutoByteus 1.5.17+." + message | 1440 wide |
| VIS-027 | (f) non-owner popover: reason + "Only the node's owner can fix it.", no message | 1440 wide |
| VIS-028 | (e1) popover on a card that has a button: the reason only + message | 1440 wide |
| VIS-029 | (a) info icon focused by keyboard (after the scripted failed update of VIS-017) | 1440 wide |

The interim look, for comparison (older texts):

- `evidence/interim-SR-005-grid-1440w.png`
- `evidence/interim-SR-005-phone-390x844.png`

The working cards show initials here (fixture). In the product they show coloured icons.

## Runnable Reference And Mock Boundaries

- Run the design repository (`corepack pnpm dev`, README).
- Set `localStorage['autobyteus.prototype.refusedApps'] = 'all'` and reload.
- Desktop: `/applications`. Phone: `/mobile` → the Applications button.
- The refused list comes from `prototype/applications/refusedApplications.ts` (invented data, one entry per state).
  State (f) is shown by passing `owner: false` to that one card. In the product, a window without the owner's rights
  shows every card that way.
- Clicking Update, or Reinstall on a list or folder card, shows Updating… / Reinstalling… for 2.5 s, then a scripted failure. Reinstall on the file card opens the Install-from-file dialog. Update AutoByteus opens `/settings?section=updates`.
- The node messages in the popovers are invented (`detail` in the fixture).

## Suggestions (not in this ticket)

- The ⋯ menu trigger's dots (slate-400) are 2.3–2.6:1 on both white and grey cards, below the 3:1 for graphics.
  This applies to every card on the page; raise it to slate-500 in a later page pass.
- On a grey card the ⋯ trigger's hover background (`hover:bg-slate-100`) equals the card, so its hover shows only as
  darker dots. That is acceptable for this ticket; the same later pass could use `hover:bg-slate-200` on refused cards.
