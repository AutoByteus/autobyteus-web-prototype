# UI/UX Specification: the look of a refused application (refused-app-look-816)

Package autobyteus-816 (installed apps contract cut), "Visual State Of A Refused App" (SR-005, DEC-008). This spec
replaces the interim class list of that section: it keeps the founder's direction (grey card, bright Update) and fixes
what the interim list left on the screen.

## Status And User Confirmation

- Status: Final styling for autobyteus-816.
- Direction: the founder, 2026-12-13 (DEC-008): "why not make the card like grey, but make the update version itself
  light". In other words, grey the card so it reads as "cannot be opened now", and keep the Update button bright.
- Approval basis: the direction is the founder's own. The remaining choices are visual (which grey, which text tone),
  and the founder's standing rule is that the designer decides visual questions ("You're the product UI designer … You'll
  make sure that the UI looks nice"). The Solution Designer requested this design and receives it as the final styling.
  If the Solution Designer or the founder rejects the look, that is a new design round on this ticket.
- No words, behavior, data or layout structure change.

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

## States (desktop, the Words table texts; each sits in the same grid as working cards)

| State | What shows | VIS |
| --- | --- | --- |
| (a) Needs an update, update available | grey card, amber reason, blue **Update to {version}** | VIS-003 |
| (b) Needs an update, not out yet | grey card, amber reason, footer "A newer version is not out yet." | VIS-004 |
| (c) File / folder install | footer "Install a newer version of its folder." (file: "… of its file.") | VIS-005 |
| (d) Needs a newer AutoByteus | reason "Needs a newer AutoByteus.", footer "Update AutoByteus." | VIS-006 |
| (e) Its files have a problem (INVALID) | reason "Its files have a problem." (DEC-010; was "Can't be opened."), Details open with the node's message in a white box, empty footer | VIS-007 |
| (f) Window without the owner's rights | footer "The node's owner can update it.", no ⋯, no button | VIS-008 |
| (g) Updating… | footer spinner (slate-300 track, blue arc) + "Updating…" | VIS-009, VIS-013 |
| (h) Update failed | red error box with the node's message above the footer, Update to {version} stays | VIS-010 |

The fixture's names, versions and messages are illustrative. The failure message is the node's own text.

Phone remedy for INVALID: "See why in AutoByteus on your computer." (DEC-010; zh-CN "请在电脑上的 AutoByteus 中查看原因。"). Desktop label zh-CN: "它的文件有问题。".

## Contrast Check (measured in the browser, rendered colours, WCAG 2.x)

| Text | Colours | Ratio |
| --- | --- | --- |
| Name (18 px semibold), version (12 px), Details, remedy, Updating… | slate-600 on slate-100 | 6.92 |
| Reason "Needs an update." / "This version…" | amber-800 on slate-100 | 6.47 |
| Update to {version} | white on blue-600 (hover blue-700: 6.70) | 5.17 |
| Node's message (Details) | slate-700 on white | 10.35 |
| Error box | red-800 on red-50 | 7.60 |
| Phone name | slate-600 on white | 7.58 |
| Phone reason | amber-800 on white | 7.09 |
| Phone remedy | slate-500 on white | 4.76 |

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

| ID | File | Viewport |
| --- | --- | --- |
| VIS-001 | `VIS-001-applications-page-refused-and-working-1440x900.png` | 1440×900 |
| VIS-002 | `VIS-002-installed-grid-all-states-1440w.png` (all states (a)–(h) beside the working cards Atlas Notebook, Signal Desk, Tide Planner) | 1440 wide |
| VIS-003…010 | one card per state (a)…(h) | 1440 wide |
| VIS-011 | (a) Update focused by keyboard | 1440 wide |
| VIS-012 | (a) Update hovered | 1440 wide |
| VIS-013 | (a) right after clicking Update: Updating… | 1440 wide |
| VIS-014 | `VIS-014-installed-grid-two-columns-1024w.png` | 1024 wide |
| VIS-015 | `VIS-015-phone-applications-refused-rows-390x844.png` (refused rows under working rows) | 390×844 |

The interim look, for comparison:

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
- Clicking Update shows Updating… for 2.5 s, then a scripted failure.

## Suggestions (not in this ticket)

- The ⋯ menu trigger's dots (slate-400) are 2.3–2.6:1 on both white and grey cards, below the 3:1 for graphics.
  This applies to every card on the page; raise it to slate-500 in a later page pass.
- On a grey card the ⋯ trigger's hover background (`hover:bg-slate-100`) equals the card, so its hover shows only as
  darker dots. That is acceptable for this ticket; the same later pass could use `hover:bg-slate-200` on refused cards.
