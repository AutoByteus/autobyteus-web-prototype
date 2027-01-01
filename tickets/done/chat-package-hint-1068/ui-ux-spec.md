# UI/UX Specification: New chat leads to the import of the AutoByteus agent package

"He" is the user. "The package" is the AutoByteus agent package, `https://github.com/AutoByteus/autobyteus-agents`. The pictures are normative; what is
only an example in them is listed under "Illustrative In The Pictures".

## Status And User Confirmation

- Status: `Completed`. This is revision 2. It replaces revision 1 (637d5273, a row with a button below the field), which the user rejected
- Request / ticket: `chat-package-hint-1068`, package `autobyteus-1068-chat-package-hint`, requirements SR-004
- Related IDs: REQ-001 to REQ-006; UC-001 to UC-006; AC-001 to AC-007; DEC-001, DEC-003, DEC-004
- User confirmation: 2027-01-01, on the running page (f94beac0): "Approved."
- His words on revision 1: not noticeable, "very small font and no color highlight at all", and below the field instead of at the top of the page, where there is room and where people look first.
  He showed the Agent Builder's line as the better design
- Accepted design base: `2cc1b537` (`personal`). Source: autobyteus-web at `origin/personal` `e2b11d6e4c`

## The Hint

Two centred lines at the top of New chat, above the title. Each is a sentence with one link.

| Line | English | Chinese |
| --- | --- | --- |
| 1 | You haven't imported the **AutoByteus agent package ↗** yet. | 你还没有导入 **AutoByteus 智能体包 ↗**。 |
| 2 | **Import it in Settings** to get ready‑made agents and agent teams. | **在设置中导入**，即可获得现成的智能体和智能体团队。 |

| Link | What it does |
| --- | --- |
| AutoByteus agent package ↗ | Opens the package's page on GitHub in the browser, in a new tab. Its tooltip is the address |
| Import it in Settings | Opens `/settings?section=agent-packages&source=<the package's address>` in the same window. The address stands in the field, the cursor is there; he presses Import Package himself |

Nothing is imported by the hint. In English, "ready‑made" has a non-breaking hyphen (U+2011), so that a line never ends with "ready-".

## Why So

- **At the top, above the title:** there the page has room, and there the eye goes first. Near the field it was overlooked.
- **The look of the Agent Builder's line, larger:** one look for the same message on both pages. Dark text and two blue links are seen at once; nothing is small or grey.
- **No button, no box, no icon of its own.** The words and the blue links are enough.
- **It cannot be closed.** Importing ends it, and a closed hint would hide the answer to "do you have default agents?".

## When It Is There

| State | The hint | Picture |
| --- | --- | --- |
| UIS-001: the package is not on the node, whichever agent or team is chosen; also when other packages are there | There | VIS-101, VIS-102, VIS-106 |
| UIS-002: a message is starting | There, unchanged | VIS-112 |
| UIS-003: the package is imported, in whatever version, as a fork, or as a local folder named `autobyteus-agents` | Away | VIS-114 |
| UIS-004: the list of packages is not known yet, or cannot be read | Away. Never show it and take it back | |
| UIS-005: the import failed | Settings says so, as today; the hint stays | |

## Transitions

| ID | What happens | Result |
| --- | --- | --- |
| TR-001 | He presses Import it in Settings | VIS-113. What he was writing stays as a draft under Chat |
| TR-002 | He imports there and goes back to Chat | The hint is gone, without a reload |
| TR-003 | The package is imported in another window or client while New chat is open | The hint goes, without a reload |
| TR-004 | The package is removed in another window or client while New chat is open | The hint comes, without a reload |

It comes and goes at once, without motion.

## Look

| Part | Look |
| --- | --- |
| Text | Regular, `gray-700`, centred |
| Links | Medium, `blue-600`. Under the pointer underlined (VIS-104). Keyboard focus: 2 px `blue-500` ring, 4 px corners (VIS-105) |
| Arrow out of a box | `heroicons:arrow-top-right-on-square`, 16 px, 4 px after the words, part of the link |

| Where | Letters / line | First line begins at |
| --- | --- | --- |
| Ordinary | 20 / 33 px | 64 px from the top of the page |
| Window lower than 720 px | 18 / 30 px | 28 px |
| Page narrower than 640 px, in any height | 18 / 28 px | 48 px, clear of the button for the tools |

- "Page" is New chat's own width, not the window's: the tools and the member settings take from it (VIS-110).
- 16 px are free on the left and right, 24 px from a window width of 640 px on.
- In a narrow page each sentence wraps in itself into lines of similar length (`text-wrap: balance`), and never inside a word, also in Chinese (`word-break: keep-all`) (VIS-108, VIS-109). "Import it in Settings" is never broken.

## Place

- **Title, subtitle, field and members line stand where they stand without the hint.** Measured the same at 1440x900 and 1024x640.
- **It never lies over the title.** Under the hint the page keeps 72 px to the title's place in the layout; the title itself is drawn 40 px higher (24 px in a window narrower than 640 px), as before,
  so at least 32 px are seen between them. Where the window is too low for that, title and field move down just enough, and the page scrolls (VIS-111).
- How the reference does it: the page is a column of three parts. The upper part begins with 14 % of the window's height and the lower part, under the field, with 40 px; what is left is shared
  equally between them, which gives the same places as the centring before. The hint stands in the upper part, which is never lower than the hint.

## Accessibility

- Both are links (`a`) with their own words, so a list of links is understood without the sentence. The arrow is hidden from screen readers.
- Order with the Tab key: the two links, the title's menu, then the field. The cursor is in the field when the page opens; the hint never takes it.

## Not Changed

The Agent Builder's line. Settings → Agent Packages. New chat's title, subtitle, field, members line and "Starting …". The phone does not show this page.

## Pictures

| ID | File in `visual-references/` | Shows |
| --- | --- | --- |
| VIS-101 | `VIS-101-new-chat-en-1440x900.png` | The page in English |
| VIS-102 | `VIS-102-new-chat-zh-1440x900.png` | The page in Chinese |
| VIS-103 | `VIS-103-hint-close-en-3x.png` | The hint, three times enlarged |
| VIS-104 | `VIS-104-hint-pointer-3x.png` | The pointer on a link |
| VIS-105 | `VIS-105-hint-keyboard-focus-3x.png` | Keyboard focus on a link |
| VIS-106 | `VIS-106-team-1440x900.png` | A team is chosen |
| VIS-107 | `VIS-107-low-window-1024x640.png` | A low window |
| VIS-108 | `VIS-108-narrow-page-en-390x780.png` | The narrowest page, English |
| VIS-109 | `VIS-109-narrow-page-zh-390x780.png` | The narrowest page, Chinese |
| VIS-110 | `VIS-110-tools-open-1280x800.png` | The tools are open |
| VIS-111 | `VIS-111-low-window-long-text-team-1100x560.png` | A low window with a team and a long text: the page scrolls |
| VIS-112 | `VIS-112-starting-1440x900.png` | A message is starting |
| VIS-113 | `VIS-113-settings-address-filled-in.png` | Where the second link leads |
| VIS-114 | `VIS-114-after-the-import.png` | New chat after the import |

### Illustrative In The Pictures

Agents, teams, conversations, folders, models and the packages' numbers. Settings → Agent Packages (VIS-113) shows only the filled-in address: the app's page is newer (it has a GitHub connection row) and
stays as it is.

## Running Reference And Its Limits

- `/chat`. Starting state: localStorage `autobyteus.prototype.builderPackage` = `missing`; or press Remove beside `autobyteus-agents` in Settings → Agent Packages.
- Files: `components/chat/ChatPackageHint.vue`, placed in `components/chat/ChatNewSurface.vue`; words `chat.package.*` in `localization/messages/*/chat.ts`.
- The import and the removal are simulated, and other windows follow through the browser's storage. How the app knows that the package is there is the requirements' REQ-003 and REQ-004.
- Written here as rules, not shown by the running reference: UIS-004, UIS-005, and in UIS-003 the fork and the local folder.
- Not checked: a screen reader by ear.
