# UI/UX Specification: New chat leads to the import of the ready-made agents and agent teams

"He" is the user. "The package" is the AutoByteus agent package, `https://github.com/AutoByteus/autobyteus-agents`. The pictures are normative; what is
only an example in them is listed under "Illustrative In The Pictures".

## Status And Confirmation

- Status: `Completed`
- Request / ticket: `chat-package-hint-1068`, package `autobyteus-1068-chat-package-hint`, requirements SR-002
- Related IDs: REQ-001 to REQ-006; UC-001 to UC-006; AC-001 to AC-007; DEC-003, DEC-004
- Approval: the Solution Designer, 2027-01-01, for design commit 637d5273, under the user's standing rule ("if you think there's no problem, it's automatic
  approved"). The user is informed; this is not his own confirmation
- His words this design follows, 2027-01-01: not "needs", but that he has not imported it yet, and to import it in Settings; and, on the first version: "Is there a link there?"
- Accepted design base: `63fa11ca` (`personal`). Source: autobyteus-web at `origin/personal` `e2b11d6e4c`

## The Hint

One row under the message field: a sentence, a button, a link.

| Part | English | Chinese | What it does |
| --- | --- | --- | --- |
| Sentence | You haven't imported the ready-made agents and agent teams yet. | 你还没有导入现成的智能体和智能体团队。 | Plain text, no link inside |
| Button | Import in Settings | 在设置中导入 | Opens `/settings?section=agent-packages&source=<the package's address>` in the same window. The address stands in the field, the cursor is there; he presses Import Package himself |
| Link | View on GitHub ↗ | 在 GitHub 上查看 ↗ | Opens the package's page in the browser, in a new tab. Its tooltip is the address |

Nothing is imported by the hint.

## Why So

- **A real button for the import.** He asked twice whether there is a link. The button is the one thing in the row that looks pressable at once. In the first version the
  longer blue link went to GitHub and the import came second.
- **The sentence says "agents and agent teams"**, which is what a new user asks for. "Agent package" means nothing to him, and with "AutoByteus" the row would not fit beside its actions.
- **White, no box, no icon, no colour.** The page is for writing; field and Send stay the strongest things on it.
- **It cannot be closed.** Importing ends it. A closed hint would hide the answer to the question that caused this ticket, and would be one more control and one more stored choice.
- **Rejected:** a grey strip under the field (a second box beside the field); a light blue button (competes with Send); a title with the actions below it (twice the height for the same words).

## When It Is There

| State | The hint | Picture |
| --- | --- | --- |
| UIS-001: the package is not on the node, whichever agent or team is chosen | There | VIS-001, VIS-002 |
| UIS-002: a team is chosen | There, below the members line | VIS-005 |
| UIS-003: a message is starting | Away. Only "Starting …" stands under the field | VIS-010 |
| UIS-004: the package is imported, in whatever version, as a fork, or as a local folder named `autobyteus-agents` | Away | VIS-012 |
| UIS-005: the list of packages is not known yet, or cannot be read | Away. Never show it and take it back | |
| UIS-006: the import failed | Settings says so, as today; the hint stays | |
| UIS-007: only other packages are there | There | VIS-001 |

If a start fails and New chat stays, the hint is there again.

## Transitions

| ID | What happens | Result |
| --- | --- | --- |
| TR-001 | He presses Import in Settings | VIS-011. What he was writing stays as a draft under Chat |
| TR-002 | He imports there and goes back to Chat | The hint is gone, without a reload |
| TR-003 | The package is imported in another window or client while New chat is open | The hint goes, without a reload |
| TR-004 | The package is removed in another window or client while New chat is open | The hint comes, without a reload |

It comes and goes at once, without motion.

## Place And Measures

- It is as wide as the message field (at most 768 px), centred, and begins 24 px under the field, or under the members line. 24 px are free below it.
- **It takes no part in the page's layout.** Heading, field and members line stand at the same place with and without it (measured at 1440x900, 1024x640, and with a team).
  In a low window it can be reached by scrolling.
- Between sentence, button and link: 16 px.
- **Where the row does not fit, button and link go below the sentence together**, centred, 12 px under it. This follows the width of the page, not of the window, so it also holds with the tools or
  the member settings open (VIS-006, VIS-008). In the narrowest page the sentence takes two lines, and its last line is never a single word (`text-wrap: pretty`, VIS-007).

| Part | Look |
| --- | --- |
| Sentence | 14/20 px regular, `gray-700` |
| Button | 32 px high, 12 px left and right, 14 px medium `gray-800`, white, 1 px `gray-300` border, 8 px corners, never broken. Under the pointer `gray-50` |
| Link | 14/20 px regular, `gray-600`. 4 px after it the arrow out of a box, 14 px, the one on the Agent Builder's line. Under the pointer `gray-900` and underlined |
| Keyboard focus | 2 px `blue-500` ring; on the button with 1 px distance (VIS-004) |

The colours are the app's own tokens.

## Accessibility

- Button and link are links (`a`), so a screen reader says that they lead somewhere. The arrow is hidden from it.
- Order with the Tab key: the field and its controls, the members line, Import in Settings, View on GitHub. The cursor stays in the field when the page opens; the hint never takes it.

## Not Changed

The Agent Builder's line, its words, look and links. Settings → Agent Packages. New chat's heading, field, members line and "Starting …". The phone does not show this page.

## Pictures

| ID | File in `visual-references/` | Shows |
| --- | --- | --- |
| VIS-001 | `VIS-001-new-chat-en-1440x900.png` | The page in English |
| VIS-002 | `VIS-002-new-chat-zh-1440x900.png` | The page in Chinese |
| VIS-003 | `VIS-003-hint-close-en-3x.png` | The row, three times enlarged |
| VIS-004 | `VIS-004-hint-keyboard-focus-3x.png` | The button with keyboard focus |
| VIS-005 | `VIS-005-team-1440x900.png` | A team is chosen |
| VIS-006 | `VIS-006-narrow-page-1024x640.png` | The actions below the sentence |
| VIS-007 | `VIS-007-narrowest-390x780.png` | The narrowest page |
| VIS-008 | `VIS-008-tools-open-1280x800.png` | The tools are open |
| VIS-009 | `VIS-009-long-text-1440x900.png` | A long text in the field |
| VIS-010 | `VIS-010-starting-1440x900.png` | A message is starting |
| VIS-011 | `VIS-011-settings-address-filled-in.png` | Where the button leads |
| VIS-012 | `VIS-012-after-the-import.png` | New chat after the import |

### Illustrative In The Pictures

Agents, teams, conversations, folders, models and the packages' numbers. Settings → Agent Packages (VIS-011) shows only the filled-in address: the app's page is newer (it has a GitHub connection row) and
stays as it is.

## Running Reference And Its Limits

- `/chat`. Starting state: localStorage `autobyteus.prototype.builderPackage` = `missing`; or press Remove beside `autobyteus-agents` in Settings → Agent Packages.
- Files: `components/chat/ChatPackageHint.vue`, placed in `components/chat/ChatNewSurface.vue`; words `chat.package.*` in `localization/messages/*/chat.ts`.
- The import and the removal are simulated, and other windows follow through the browser's storage. How the app knows that the package is there is the requirements' REQ-003 and REQ-004.
- Written here as rules, not shown by the running reference: UIS-005, UIS-006, and in UIS-004 the fork and the local folder.
- Not checked: a screen reader by ear.
