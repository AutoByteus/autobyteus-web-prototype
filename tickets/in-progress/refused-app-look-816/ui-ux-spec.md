# UI/UX Specification: the look of a refused application (refused-app-look-816)

Package autobyteus-816 (installed apps contract cut), "Visual State Of A Refused App" (SR-005, DEC-008). This spec
replaces the interim class list of that section: it keeps the founder's direction (grey card, bright Update) and fixes
what the interim list left on the screen.

## Status And User Confirmation

- Status: **Awaiting review, round SR-007e/f** (texts and the Details rule only; the styling is unchanged and approved).
- Styling approval: the Solution Designer (run `solution_designer_56b5592895ea429e9a346b7eeef9f0d8`), at the founder's
  request, 2026-12-13: "your refused-app styling (05859a8a) is approved as the final styling".
- Round SR-007e (autobyteus-816 design-spec Words table, commit `3c9ab83a39`, DEC-012): the founder found the logic
  strange ("Update needed, but no update yet. What is that?"). Now the label says what is wrong, the footer says what to
  do, and Details is shown only on Broken cards. The references below show SR-007e.
- Direction: the founder, 2026-12-13 (DEC-008): "why not make the card like grey, but make the update version itself
  light".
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
| 5 | Details `summary` | `text-slate-500 hover:text-slate-700` | **`text-slate-600 hover:text-slate-900`** |
| 6 | Details message `p` (mono) | `bg-slate-50` | **`bg-white`** (keep `text-slate-700`) |
| 7 | Footer row `div` | `border-t border-slate-100` | **`border-t border-slate-200`** |
| 8 | Busy spinner `span` | `border-slate-200 border-t-blue-600` | **`border-slate-300 border-t-blue-600`** |

Unchanged (on purpose):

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

## States (desktop; texts from the autobyteus-816 Words table, SR-007e; each sits in the same grid as working cards)

Rules (SR-007e):

- The label (amber, semibold) says what is wrong. The footer says what to do: a button when AutoByteus can do it, else a
  short instruction or the plain fact. No end periods.
- **Subtitle under the name (SR-007f, `e06d29fdec`):** the working card's rule (`ApplicationCard.sourceLabel`). A listing
  app shows its version bare ("0.2.2"). A folder install shows "From a folder" and a file install "From a file" (title:
  the file name). A window without the owner's rights shows no subtitle. Class unchanged:
  `mt-0.5 truncate text-xs tabular-nums text-slate-600`.
- The update button reads "Update {version}": the working card's words (`card.update` + a `tabular-nums` version span,
  `aria-label` "Update to {version}"), in this card's blue primary style.
- **Details only on Broken cards**, owner only, **closed by default**. Made for older / newer AutoByteus cards and
  non-owner cards have none.

| State | Label | Footer | VIS |
| --- | --- | --- | --- |
| (a) Update available | Made for older AutoByteus | blue button **Update {version}** | VIS-003 |
| (b) No newer version listed | Made for older AutoByteus | No new version yet (listing unreachable: Can't check for new versions) | VIS-004 |
| (c) Folder install (file: Install a newer file) | Made for older AutoByteus | Rebuild for this AutoByteus | VIS-005 |
| (d) Needs newer AutoByteus (own embedded node with an offered update) | Made for newer AutoByteus | Update AutoByteus to {available} (otherwise: Update AutoByteus) | VIS-006 |
| (e1) Broken, listing app at the listed version | Broken | blue button **Reinstall** (a newer listed version: **Update {version}**; otherwise Can't check for new versions / No longer listed) | VIS-007, VIS-019 (Details opened) |
| (e2) Broken, file install | Broken | Reinstall its file | VIS-008 |
| (e3) Broken, folder install | Broken | Fix its folder | VIS-009 |
| (e4) Reinstalling… | Broken | spinner + Reinstalling… | VIS-010 |
| (f) Window without the owner's rights | (label as above) | Owner can fix this (no ⋯, no Details, no button) | VIS-011 |
| (g) Updating… | Made for older AutoByteus | spinner + Updating… | VIS-012, VIS-016 |
| (h) Update or reinstall failed | (label as above) | red box with the node's message, then the button again | VIS-013 |

A built-in install shows "Update AutoByteus" and has no Remove.

**Reinstall button:** exactly the Update button's classes:
`inline-flex items-center rounded-md bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white transition-colors
hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2`.
Its pending line is the same busy line as Updating… (`text-slate-600`, slate-300/blue-600 spinner).

**Phone rows (two lines under the name; the phone never claims an update unless it knows the version):**

| Case | Line 1 (amber-800, medium) | Line 2 (slate-500) |
| --- | --- | --- |
| Made for older, version known | {version} available | Update on your computer |
| Made for older, no known version | Made for older AutoByteus | Check on your computer |
| Made for newer | Made for newer AutoByteus | Update AutoByteus on your computer |
| Broken (listing same version, or file) | Broken | Reinstall on your computer |
| Broken, newer version known | Broken | Update on your computer |
| Broken (folder, or listing otherwise) | Broken | Check on your computer |
| Built-in | (label) | Update AutoByteus on your computer |

zh-CN for every string is in the Words table. The reference carries all of them.

The fixture's names, versions and node messages are illustrative.

## Contrast Check (measured in the browser, rendered colours, WCAG 2.x)

| Text | Colours | Ratio |
| --- | --- | --- |
| Name (18 px semibold), bare version (12 px), Details, footer text, Updating… / Reinstalling… | slate-600 on slate-100 | 6.92 |
| Label "Made for older AutoByteus" / "Made for newer AutoByteus" / "Broken" | amber-800 on slate-100 | 6.47 |
| Update {version}, Reinstall | white on blue-600 (hover blue-700: 6.70) | 5.17 |
| Node's message (Details) | slate-700 on white | 10.35 |
| Error box | red-800 on red-50 | 7.60 |
| Phone name | slate-600 on white | 7.58 |
| Phone line 1 ("0.3.0 available", labels) | amber-800 on white | 7.09 |
| Phone line 2 ("Update / Check / Reinstall on your computer") | slate-500 on white | 4.76 |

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
| VIS-003…013 | One card per state: (a), (b), (c), (d), (e1)–(e4), (f), (g), (h) | 1440 wide |
| VIS-014 | (a) Update focused by keyboard | 1440 wide |
| VIS-015 | (a) Update hovered | 1440 wide |
| VIS-016 | (a) right after clicking Update: Updating… | 1440 wide |
| VIS-017 | Installed grid, two columns | 1024 wide |
| VIS-018 | Phone: refused rows under the working rows | 390×844 |
| VIS-019 | (e1) with Details opened | 1440 wide |

The interim look, for comparison (older texts):

- `evidence/interim-SR-005-grid-1440w.png`
- `evidence/interim-SR-005-phone-390x844.png`

The design's working cards show initials (fixture). In the product they show the application's coloured icon, which
makes the difference from the grey tiles larger, not smaller.

## Runnable Reference And Mock Boundaries

- Run the design repository (`corepack pnpm dev`, README).
- Set `localStorage['autobyteus.prototype.refusedApps'] = 'all'` and reload.
- Desktop: `/applications`. Phone: `/mobile` → the Applications button.
- The refused list comes from `prototype/applications/refusedApplications.ts` (invented data, one entry per state).
  State (f) is shown by passing `owner: false` to that one card. In the product, a window without the owner's rights
  shows every card that way.
- Clicking Update or Reinstall shows Updating… / Reinstalling… for 2.5 s, then a scripted failure.

## Suggestions (not in this ticket)

- The ⋯ menu trigger's dots (slate-400) are 2.3–2.6:1 on both white and grey cards, below the 3:1 for graphics.
  This applies to every card on the page; raise it to slate-500 in a later page pass.
- On a grey card the ⋯ trigger's hover background (`hover:bg-slate-100`) equals the card, so its hover shows only as
  darker dots. That is acceptable for this ticket; the same later pass could use `hover:bg-slate-200` on refused cards.
