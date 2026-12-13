# UI/UX Specification: the look of a refused application (refused-app-look-816)

Package autobyteus-816 (installed apps contract cut), "Visual State Of A Refused App" (SR-005, DEC-008). This spec
replaces the interim class list of that section: it keeps the founder's direction (grey card, bright Update) and fixes
what the interim list left on the screen.

## Status And User Confirmation

- Status: **Awaiting review, round SR-008b/SR-008c** (the Solution Designer accepted the slate-600 footer line and the slate-300 spinner track) (texts and rules only; the styling is unchanged and approved).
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

## States (desktop; texts and rules from the autobyteus-816 Words table, SR-008b)

Rules:

- **Layout:** the working card's layout, greyed: tile, name, subtitle, divider, footer and ⋯ (Remove when removable).
  The card has no Open and no running state, and nothing in the body under the subtitle.
- **A card with a button shows no line.** The button is the working card's own Update button, identical, and
  **Reinstall is exactly the same button**. It is the only thing on the card that is not grey: white on the grey card.
  - Classes: `relative z-10 inline-flex items-center rounded-md border border-blue-200 bg-white px-3 py-1.5 text-sm
    font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-blue-500 disabled:opacity-60`.
  - Update reads "Update" + `<span class="ml-1 tabular-nums">{version}</span>` (aria-label "Update to {version}").
    Reinstall reads "Reinstall".
- **A card without a button shows the one line in the footer**: "Needs an update", "Needs reinstall" or "Needs a newer
  AutoByteus" (the page's `applicationsPage.card.needsNewer`).
  - Classes: `text-sm leading-5 text-slate-600`, with no amber and no icon.
  - The working card's own footer line is `text-slate-500` on white. On the grey card slate-500 would be 4.34:1, so it
    is slate-600 (6.92:1).
- **Subtitle** (SR-007f): a listing app shows its version bare; "From a folder"; "From a file"; nothing in a non-owner
  window.
- **Busy:** "Updating…" / "Reinstalling…" with the working card's spinner line. The track is `border-slate-300`, to stay
  visible on grey. A folder reload and a file replace also show "Reinstalling…".
- **Failure:** the red box with the node's message, then the button again.
- **Non-owner window:** the footer line only. No button, no ⋯, no subtitle.

| State | Footer | What the button does (existing actions) | VIS |
| --- | --- | --- | --- |
| (a) List app, made for older, newer version listed | **Update {version}** | listing update | VIS-003 |
| (b) List app, made for older, nothing newer listed or list unreachable | line "Needs an update" | — | VIS-004 |
| (c) Folder install, made for older | **Reinstall** | folder reload → "Reinstalling…" | VIS-005, VIS-018 |
| (d) Made for newer AutoByteus, or any refused built-in app | line "Needs AutoByteus {minimum}+" when the listing names the release (fixture: 1.5.17), else "Needs a newer AutoByteus" | — | VIS-006 |
| (e1) List app, broken, same version listed | **Reinstall** | listing reinstall | VIS-007 |
| (e2) File install, broken (or made for older) | **Reinstall** | opens the Install-from-file dialog | VIS-008, VIS-019 |
| (e3) Folder install, broken | **Reinstall** | folder reload | VIS-009 |
| (e4) Reinstalling… | spinner line | — | VIS-010 |
| (e5) List app, broken, not listed (or list unreachable) | line "Needs reinstall" | — | VIS-011 |
| (f) Window without the owner's rights | the line ("Needs an update" etc.) | — | VIS-012 |
| (g) Updating… | spinner line | — | VIS-013, VIS-017 |
| (h) Update or reinstall failed | red box above the divider, then the button | — | VIS-014 |

The Available card uses the same rule for its needs-newer footer line (unchanged `text-sm text-slate-500` on white): Quill
Ledger reads "Needs AutoByteus 1.5.17+" (VIS-022).

A list app that is broken but has a newer version listed shows **Update {version}**, the same as (a).

**Phone row:** the name (`text-slate-600`) and the same one line (`text-sm font-medium text-amber-800`). The phone row
is unchanged (Solution Designer, SR-008b). The amber stays there because a phone row is not greyed: the line is its only
signal. The row does not open.

zh-CN: 需要更新 / 需要重新安装 / `card.needsNewer`'s existing zh-CN / 需要 AutoByteus {minimum}+ / 更新 + version / 重新安装 / 正在更新… / 正在重新安装…

The fixture's names, versions and messages are illustrative.

## Contrast Check (measured in the browser, rendered colours, WCAG 2.x)

| Text | Colours | Ratio |
| --- | --- | --- |
| Name (18 px semibold), subtitle (12 px), Updating… / Reinstalling… | slate-600 on slate-100 | 6.92 |
| Footer line "Needs an update" / "Needs reinstall" / "Needs a newer AutoByteus" | slate-600 on slate-100 | 6.92 |
| Update {version}, Reinstall (outlined white button) | blue-700 on white (hover on blue-50: 6.16) | 6.70 |
| Error box | red-800 on red-50 | 7.60 |
| Phone name | slate-600 on white | 7.58 |
| Phone line ("Needs …") | amber-800 on white | 7.09 |

For comparison, the interim slate-500 on slate-50 was 4.55, and slate-500 on the new slate-100 would be 4.34 (fails).
That is why the text tones moved to slate-600.

**Dark theme:** the app has none for these surfaces. `tailwind.config.js` sets no `darkMode`, and the Applications page
and the phone list use no `dark:` classes (only a few chat renderers do). Nothing to check there.

## Accessibility, Responsive, Motion

- No change to roles, labels or focus order.
- The Update button's focus ring (blue-500, white 2 px offset) reads clearly on the grey card (VIS-011).
- Two-column grid (`md`, 1024 px, VIS-014) and one column below `md`: the card is the same.
- The phone at 390 px (VIS-015).
- Motion: the spinner keeps `motion-reduce:animate-none`.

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
| VIS-021 | Phone: refused rows (name + one line; Pulse Board "Needs a newer AutoByteus") under the working rows | 390×844 |
| VIS-022 | Available section: Quill Ledger "Needs AutoByteus 1.5.17+" | 1440 wide |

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
- Clicking Update, or Reinstall on a list or folder card, shows Updating… / Reinstalling… for 2.5 s, then a scripted failure. Reinstall on the file card opens the Install-from-file dialog.

## Suggestions (not in this ticket)

- The ⋯ menu trigger's dots (slate-400) are 2.3–2.6:1 on both white and grey cards, below the 3:1 for graphics.
  This applies to every card on the page; raise it to slate-500 in a later page pass.
- On a grey card the ⋯ trigger's hover background (`hover:bg-slate-100`) equals the card, so its hover shows only as
  darker dots. That is acceptable for this ticket; the same later pass could use `hover:bg-slate-200` on refused cards.
