# UI/UX Specification: App Builder, and apps that open directly

## Status

- Status: `Approved` by the user on 2027-01-02, through the Solution Designer: "Yeah. Okay, go ahead.", to the question whether he approves the page, apps opening directly (part 2), and a beta first. Approved: part 1 `9895eff7`, part 2 `ca8d5829`
- Request / ticket: Project Task autobyteus-1083, design ticket `app-builder-page-1083`, package `autobyteus-1083-app-builder-page`
- Corrected on 2027-01-02 on the user's word, in the rows of the left menu only: a click on the row also unfolds it, and nothing slides ("Conversations and team in the left menu"; ticket `app-builder-rows-1083`)
- Changed on 2027-01-02: the word Continue became Improve, as on Agent Builder's page, with a new second line. His words: "Yes, use the improve. I like your wording." (ticket `app-builder-improve-1083`)
- Requirements: `requirements-doc.md` SR-001, in the requester's ticket folder
- Where to see it: `/app-builder` and `/applications` in the design repository's default branch; how to start it: `ui-reference-runbook.md`
- His words on single points: of the words Build and Change, which stood at the top first: "Yeah, then take it out."; he then found the line above the apps, which had taken their place, not clean and wanted the two ways back with a better text (first Create and Continue, now Create and Improve); of the run lists' team rows, which he wants here too, with a picture: "I like this"; "the app builder menu item should be under applications, right?"
- Source compared: `autobyteus-web` at `origin/personal` `11cfd092e6`. Design base `52b6eadf`
- Last check in the browser: 2027-01-02, all journeys and pictures below, English and Chinese, from 870 x 738 to 1580 x 819

## In short

**App Builder** is a menu item below Applications and the sibling of Agent Builder. Somebody writes which app he wants and gets a conversation with the App Builder. His apps stand beside the field, each with one line on where it stands. He opens one with a click, or puts it into the field and says what comes next. While a team builds a part, it stands below the conversation in the left menu. When the App Builder writes that an app is ready, a button in that message opens it.

**Open goes straight into an app** everywhere, when nothing is missing. Its settings are one click away.

Everything not written here is as in Agent Builder (`tickets/done/evaluations-927/ui-ux-spec.md`), in New chat and in the app's run lists.

## Decisions

| | Decision | Why |
| --- | --- | --- |
| D1 | A page of its own, built from Agent Builder's parts | It is found in the menu at once, and there is nothing new to learn |
| D2 | In the menu: ..., Agent Builder, Applications, App Builder, Projects, Skills, ... | The builder stands below what it makes, as Agent Builder below agents, teams and orgs |
| D3 | Create and Improve at the top, as on Agent Builder's page, two short lines each. Without an app, or without the App Builder, only Create | Otherwise Improve would speak of apps that are not there |
| D4 | The tab Apps has no text of its own | The page already says what to do with them |
| D5 | One line per app: what is being built, stopped, ready, new, or that it can't be opened. No percent, no time left | AutoByteus knows these five, not more |
| D6 | With an app in the field, a message goes into the conversation that handed out its open part, when there is one | Only that conversation can wake the team, and an app is not managed by two |
| D7 | In that case the field offers no folder, approval or model | That conversation keeps its own; a choice here would do nothing |
| D8 | The first sentence below the field follows from where the app stands | "Go on with the work." is what somebody with a stopped app needs |
| D9 | The way into an app is an ordinary link in the App Builder's message; alone in its paragraph it looks like a button | The agent can write it anywhere, and the page needs to know nothing of the agent |
| D10 | The team stands below the conversation with the app's own rows | He knows them from the run lists, and can look, answer and stop there |
| D11 | The tab is called Messages, and the conversation opens on Activity | The product's rule for a single agent's conversation (autobyteus-565) |
| D12 | Open goes straight into the app; when something is missing, it opens the settings page instead | The page in between was the one hurdle for somebody who doesn't program |
| D13 | Two words only: Open and Settings. Enter and Configure are gone on the desktop | One act, one word |
| D14 | Settings is the first entry of the card's menu, no gear on the card | It is needed rarely |

Tried and dropped: Build and Change as words; Continue with "Say which feature comes next."; the line "Choose an app to change it." above the apps; "Change one of your apps"; a state "Next: ..."; a gear on every card; "by App Builder" below the title, which says the same twice.

## Surfaces

| ID | What | Where | Pictures |
| --- | --- | --- | --- |
| UIS-001 | Main page | `/app-builder` | VIS-001 to 015, 025, 036, 038, 039 |
| UIS-002 | Conversation | `/app-builder/<id>` | VIS-016 to 024, 028 to 030, 032 to 034 |
| UIS-003 | Rows in the left menu | every page | VIS-019 to 027, 038, 039 |
| UIS-004 | The App Builder in New chat | `/chat` | VIS-035 |
| UIS-005 | Applications | `/applications` | VIS-101 to 103, 111, 114 |
| UIS-006 | Settings page of an app | `/applications/<id>` | VIS-104 to 106, 112 |
| UIS-007 | The app itself | `/applications/<id>?view=app` | VIS-031, 107 to 110, 113 |

## Main page

The layout, heights, widths, title, font of the two words, field, sentences and narrow windows are those of Agent Builder's page (its spec, "Main page"). Different:

**Title.** "App Builder". The line "by ..." below it appears only when the builder has another name than the page. The page finds its builder by the category `app-builder`, as Agent Builder does by its own; with several, the title has the same arrow and menu.

**Create and Improve** (VIS-001), with exactly these line breaks:

| | First line | Second line |
| --- | --- | --- |
| **Create** | Describe the app you want. | No programming needed. |
| **Improve** | Drag and drop one of your apps. | Say what to add or change. |
| **新建** | 描述你想要的应用， | 不需要会编程。 |
| **改进** | 把你的应用拖进来， | 说说想加什么、改什么。 |

Create alone stands in the middle (VIS-006).

**Field.** Hint while it is empty: "Which app do you want?". With an app in it (picture, name, ×) the hint is "What should be different?" (VIS-002). One app at a time; another one takes its place. An app alone can't be sent: his words are needed. The model used here last is chosen again; the first time it is New chat's.

**Sentences.** Four, without "More". They behave and look as in Agent Builder: a click writes the sentence and never sends; those with "…" end with a colon and wait for his words (VIS-005).

| In the field | Sentences |
| --- | --- |
| nothing | I want an app that keeps my recipes and plans the week. · I need an app for my club: members, dates and fees. · Build an app that quizzes me on what I have to learn. · I do this on paper today: … |
| an app that is Ready or New, or without a line | I want to add something new: … · Something doesn't work: … · Make it simpler to use. · What could it do next? |
| Stopped | **Go on with the work.** · then the first three above |
| Building | **How is it going?** · then the first three above |
| Can't be opened | **It can't be opened. Please repair it.** · then the first three above |

**What is sent** with an app in the field:

- **The App Builder gets the app's name and its folder** (the folder of its Project), and his words. A name alone is not safe: two apps can have the same one, and a name can change.
- **The chat shows only the name**: "Workshop Bookings: I want to add something new: a waiting list for dates that are full."

**Where it goes** (D6):

| The app | His message |
| --- | --- |
| has an open part (Building or Stopped), and the conversation that handed it out still exists | goes to the end of that conversation, which opens (VIS-029). The field on the main page shows neither folder, approval nor model (VIS-003); they come back when the app is taken out |
| the same, and that conversation was begun in **New chat** | opens that conversation in New chat (`/chat?id=...`) |
| has no open part, or that conversation was deleted | begins a new conversation |

### Tab Apps

It is the page's own tab, first and always in sight, as the tab Builder is on Agent Builder's page. The right side is open at first and remembered for this page. Without an app, or without an App Builder on the node, the tab is absent and the right side is closed at first, as in New chat.

- All apps the App Builder built on this node, by name. A row: picture (or the first letters), name, one line, and **Open** at its end.
- A click on the row, or dragging it anywhere onto the page, puts the app into the field. The row is then pale blue with a blue name (VIS-002). While he drags, the field has a blue border (VIS-004), and the app hangs on the pointer as a small card.
- **Open** goes into the app; an app with something missing opens its settings page.
- With more than eight apps a search stands above the list (VIS-009).

| Line | When |
| --- | --- |
| **Building: Questions for the evening**, with the blue dot | a team is at work on that part |
| **Stopped: A waiting list** | a part is open, and no team is at work |
| **Ready** | no part is open, and at least one is in the app |
| **New** | nothing was agreed yet |
| **Can't be opened** | AutoByteus refuses it; picture and name are grey, and there is no Open |
| no line | its state can't be read |

The part is the title of its Task, in his language; the App Builder wrote it. The list shows no raised hand.

**Right side not in sight** (he closed it, or a narrow window): below the sentences stands a link, **"Choose one of your apps"** (VIS-010, 011, 013). It opens the right side at Apps; in a narrow window over the page (VIS-012), where choosing an app closes it again (VIS-025). The link is there only with at least one app and with none in the field.

### No App Builder on this node

The sentence stands in place of the field and the sentences; only Create stands above, and there is no tab Apps. Conversations stay readable, with the same sentence where he would write.

- Package missing (VIS-007): "App Builder needs the AutoByteus agent package. Add it in Settings." Both links as in Agent Builder.
- Package there, but from before the App Builder (VIS-008): "App Builder needs the latest AutoByteus agent package. Update it in Settings." The second link opens Agent Packages.

## Conversation

The app's own view of a conversation with one agent (VIS-019). Nothing in it belongs to this page: no progress, no cards, no list of parts. ＋ leads to the App Builder's main page.

- **Tabs** (D11): **Activity** is open at first, also when a team is there. **Messages** is always there, also before the first message: "No messages yet" (VIS-028), and also while a member of the team is open. It lists what the open agent wrote and received (VIS-022, 023). In Chinese 消息.
- **The dot and word in the heading** say the same as the row: working while the App Builder or its team works (VIS-019).
- **The field follows the App Builder alone.** While only the team works he can write, and there is no stop button. The stop button, while the App Builder itself works, doesn't stop the team.
- What the App Builder writes, asks and proposes is the agent's; the texts in the pictures are examples. Missing programs on the computer are said there too (VIS-017).

### The link into an app

- **Form.** An ordinary Markdown link: `[Open Family Kitchen](/applications/family-kitchen)`. It carries **the app's short id** (`/applications/<short id>`), which the App Builder chose itself. The id AutoByteus uses inside is a long code made from the folder's path; the agent doesn't write it. AutoByteus finds the installed app to the short id.
- **Alone in its paragraph** it is a button: blue (`blue-600`), 8 px corners, 8 px of room above and below, 16 px at the sides, text 15 px semibold in white; `blue-700` under the pointer (VIS-018, 030).
- **In a sentence** it is a link like any other. No example shows it.
- **An app that is gone** leaves the same words as plain text, in both cases, and nothing happens on a click (VIS-034).
- A click goes straight into the app, or to its settings page when something is missing.
- It must be right for an app that was installed a moment ago: when the App Builder's message is there, its button is there.
- This holds in every conversation on the desktop, also in New chat (VIS-035).

## Conversations and team in the left menu

His conversations stand below App Builder, as Agent Builder's below its item: the newest five, those that work and the open one, then "Earlier"; on other pages only those that work or had a message in the last 24 hours. A row is named after the app he put into the field, or else after his first words. They are not listed in Workspaces.

- **While a part is open**, also when its team stands still, the row has an arrow, and the team stands below it, folded at first: **the app's own rows** of the run lists (`AgentRunTaskRows.vue`), with the team, its Task, its members, their dots and pictures (VIS-020).
- A team or a member opens as in the run lists (VIS-021); he can write to a member there. The App Builder's own conversation is one click on its row away.
- **A click on the row opens the conversation and unfolds it**, as the run lists do with a team's row:

  | Click on | Result |
  | --- | --- |
  | The row of a conversation that isn't open | It opens, and the rows below it unfold; they stay unfolded when they were |
  | The row while its team or a member is open | The App Builder's conversation opens; the rows are unfolded |
  | The row of the conversation that is open itself | It folds or unfolds its rows. Without rows below, nothing changes |
  | The arrow | It folds or unfolds, and opens nothing |

  - Once unfolded by a click, a conversation stays so until he folds it: on every page, for the next part's team, and also when it was opened before its team was there. Without such a click it is folded at first: when he begins it, when a message from the main page leads into it, and after the app starts anew.
  - Enter on the row does the same as the click. The row tells a screen reader, as the arrow does, whether it is unfolded; Agent Builder's row of a team does so too.
  - Narrow window, where the menu lies over the page: opening a conversation closes the menu, and the rows are unfolded when he opens it again. Folding and unfolding the open one leaves the menu there.
  - The line with the Task never folds a row.
- **Nothing slides, in the rows below App Builder and below Agent Builder.** Unfolded rows stand in their final place at once, complete with the line of the Task; folded ones are gone at once, also the members below the team's own arrow. Rows below them are at their new place at once, also when a row above them grows or comes. Only the arrow turns. One motion stays: the row of a finished part fades and closes in 200 ms, with the members below it, as in the run lists. Workspaces and Projects keep their motion.
- **The dot of the conversation's row** is the highest state of the App Builder and the team: blue while either works.
- **A member that waits for him** has the raised hand. Folded, the hand stands on the row above it, up to the conversation's row (VIS-019).
- **The red square** at the team stops it, as in the run lists: its dots turn grey, and the app says "Stopped: ..." (VIS-024). "Go on with the work." or a word to a member wakes it. A member's question stays open meanwhile, and his answer wakes the team too.
- **When a part is done**, its team leaves the menu, and the next part's team takes its place. If one of its members is open at that moment, the App Builder's conversation opens.
- The line below the team's name leads to its Task in Projects (VIS-037).
- **A conversation begun in New chat** follows the rules of Workspaces and stands there with the same rows, like every run.

**Delete.** Under the pointer a bin takes the place of the age (VIS-026). "Delete this conversation?" then says:

- while a team builds: "The work on “Questions for the evening” stops. This can't be undone. Your apps stay.", button **Stop and delete** (VIS-027). **It stops the team it gave an open part to**, not only the App Builder. The app then says "Stopped: ...", and the next message about it begins a new conversation.
- otherwise: "This can't be undone. Your apps stay.", button **Delete**, or **Stop and delete** while the App Builder itself works.

## The open page's row comes into sight

This holds for the whole left menu, whatever page is opened. Agent Builder's rows and a running app would otherwise push App Builder out of sight in a low window.

**Area:** the upper part of the menu, above Workspaces, which scrolls by itself. Workspaces is not part of it, and neither is the strip of icons when the menu is closed (VIS-036).

**When:** after every change of the page, and when the app starts. A page is its address without what follows the question mark: another conversation in App Builder or Agent Builder is another page, another conversation in Chat is not.

**What comes into sight:**

1. the row of the open page, and
2. the first row below it; or, when one of the rows below it is open, that one, at the deepest level (for example the open member of a team).

A page without rows below it: only 1. A page without a row in this part, such as Settings: nothing moves.

**How:**

- When both are in sight, nothing moves.
- Otherwise the menu scrolls by the smallest distance that shows both, with 4 px of room. It jumps there, without motion.
- When both don't fit, the lower one (2) counts.
- When rows arrive later, or the window's height changes, the same rule is applied again, measured from where the menu stood when the page was opened.

**After that it stays as he left it:** from his first wheel, touch, click or key in this part on, nothing moves it until the next change of the page.

Checked at 1512 x 862, 1100 x 640 and 870 x 738, with a running app and Agent Builder's rows: App Builder's own row and its first conversation are in sight without scrolling (VIS-011, 013, 038, 039).

## Applications (part 2)

- **Build an app**, blue, first of the buttons at the top, leads to `/app-builder` (VIS-101). The buttons go below the title as one row where they don't fit beside it.
- **Open**, or a click anywhere on the card, goes **straight into the app** when nothing is missing (VIS-107). "Nothing missing" is the check that today allows the button on the settings page.
- **Something missing:** the settings page opens and says what (VIS-105). "Trip Helper has no model yet. Choose one below." **is only an example; the product's own text stays the product's.** The reason has a line of its own below name and button, at the right, so that the name keeps its width (VIS-106).
- **Settings** is the first entry of the card's ⋯, for every app, also while it runs (VIS-102). It opens the settings page (VIS-104), whose button is **Open** too; while the app runs, Stop stands beside it (VIS-112).
- **The card's ⋯ menu opens upwards when there is no room below it**, with at least 8 px to the window's edge (VIS-103). Before, its entries were cut off.
- **A running app:** its row stands below Applications, above App Builder; a click leads back into it. Its ⋯ says **Settings** where it said Configure, with the cog (VIS-108), and the panel is called "Reading Group: settings" (VIS-109). "Signal Desk couldn't start" has the button Settings too (VIS-113).
- The question before stopping says "It starts again the next time you open it." (VIS-110).
- The same way in holds for Open in the tab Apps and for the link in a message.

## The App Builder's picture

`public/prototype-assets/app-builder-avatar.png`, 512 x 512. It stands wherever the app shows an agent's picture: in the heading, at its messages, in New chat's agent menu. It belongs to the agent, and so into the package `autobyteus-agents`. The pictures of the three team members are examples.

## Journeys

| ID | Journey | Start | End |
| --- | --- | --- | --- |
| UXJ-001 | **A first app.** Click the sentence with the recipes, send; "Yes, please start."; the button at the end | `appBuilder` = `none` | In the app, with its three parts |
| UXJ-002 | **The next feature.** Family Recipes into the field, "I want to add something new: ...", send | default | A new conversation with a plan |
| UXJ-003 | **Go on.** Workshop Bookings into the field, "Go on with the work.", send | default | Its own conversation; the team works again |
| UXJ-004 | **Look and answer.** Click on Reading Group's conversation: it opens and unfolds. Open the solution designer, answer, stop the team, go on | default | The part goes on |
| UXJ-005 | **Delete while a part is built** | default | The app stays, "Stopped: Questions for the evening" |
| UXJ-006 | **From Applications.** Build an app; and back by the running app's row | default | The page; the app |
| UXJ-007 | **Straight in.** Open on a card; ⋯, Settings; Open there | default | In the app |
| UXJ-008 | **Something missing.** Open on Holiday Planner, choose a model, Save, Open | default | In the app |
| UXJ-009 | **In New chat.** Choose App Builder, write a wish | `/chat` | The same conversation with the button, listed in Workspaces |
| UXJ-010 | **Without the package, or with an older one** | `builderPackage` = `missing`, `older` | The field is there after adding or updating it |

## Words, keyboard, look

- Exact texts in both languages: `localization/messages/en/` and `zh-CN/`, file `appBuilder.ts`, and the changed lines in `applications.ts`, `shell.ts` and `workspace.ts`. In Chinese the name App Builder stays; Create and Improve are 新建 and 改进 (VIS-015, 032, 114).
- Menu icon: `heroicons:squares-plus`.
- Rows, Open, arrow and bin are buttons or links of their own, each with a name for screen readers; the arrow says whether it is unfolded, a row whether its app is in the field. A link to an app that is gone is not reached with Tab.
- Sizes, colours and everything else are the app's own. Both builders share `components/builder/`. New are `components/appBuilder/`, `useAppLinks.ts`, `useApplicationOpening.ts` and `useOpenNavRowInSight.ts`.
- The phone app doesn't have the page, as with Agent Builder.

## Requirements

| Requirement | Where |
| --- | --- |
| REQ-001, DEC-001, DEC-008 | D1, D2; title |
| REQ-002, DEC-002, DEC-007 | Create and Improve; field; sentences |
| REQ-003, REQ-004, DEC-003 | Tab Apps |
| REQ-005 | The link into an app |
| DEC-006 | What is sent |
| REQ-006, REQ-011, REQ-012 | Conversations and team in the left menu; tabs |
| REQ-007 | Applications: Build an app |
| REQ-008, DEC-004 (decided by the user on 2027-01-02) | Applications (part 2) |
| REQ-009 | Agent Builder's page and conversations are unchanged; the menu's rule for the open row holds there too |
| REQ-010 | Words; narrow windows; phone |

## Pictures

In `visual-references/`. 1512 x 862, the size of his window, unless they say otherwise.

| ID | Shows |
| --- | --- |
| VIS-001 | Main page |
| VIS-002 | An app that is ready in the field |
| VIS-003 | An app with an open part in the field: no folder, approval or model |
| VIS-004 | While dragging an app |
| VIS-005 | A sentence clicked |
| VIS-006 | No app yet |
| VIS-007 | Package missing |
| VIS-008 | Package from before the App Builder |
| VIS-009 | Many apps: the search, one that can't be opened, one without a line, a new one |
| VIS-010 | Right side closed, with the link to his apps |
| VIS-011 | Narrow window, 870 x 738 |
| VIS-012 | Narrow window, his apps over the page |
| VIS-013 | Low window, 1100 x 640 |
| VIS-014 | 1580 x 819 |
| VIS-015 | Main page in Chinese |
| VIS-016 | An app is being set up |
| VIS-017 | Programs missing on the computer |
| VIS-018 | The app is there: the button and the plan |
| VIS-019 | A part is being built; the hand on the folded row |
| VIS-020 | The team unfolded |
| VIS-021 | A member asks him something |
| VIS-022 | Messages of a member |
| VIS-023 | Messages of the App Builder |
| VIS-024 | The team stopped, seen from the main page |
| VIS-025 | Narrow window, an app in the field |
| VIS-026 | A row under the pointer |
| VIS-027 | Delete question while a team builds |
| VIS-028 | No messages yet |
| VIS-029 | "Go on with the work." in the conversation that handed out the part |
| VIS-030 | Ready, with the button |
| VIS-031 | The app behind the button |
| VIS-032 | Conversation in Chinese |
| VIS-033 | Narrow window, conversation |
| VIS-034 | The app was removed: its name as plain text |
| VIS-035 | The App Builder in New chat |
| VIS-036 | Left menu closed |
| VIS-037 | The app's Project with its Tasks |
| VIS-038 | With a running app |
| VIS-039 | The same, 1100 x 640 |
| VIS-101 | Applications |
| VIS-102 | The card's menu |
| VIS-103 | The card's menu upwards, 1100 x 640 |
| VIS-104 | Settings page |
| VIS-105 | Something missing |
| VIS-106 | The same, 870 x 738 |
| VIS-107 | Inside the app |
| VIS-108 | The running app's menu |
| VIS-109 | Settings beside the app |
| VIS-110 | The question before stopping |
| VIS-111 | Applications with a running app |
| VIS-112 | Settings page while it runs |
| VIS-113 | An app that couldn't start |
| VIS-114 | Applications in Chinese |

Only examples, not required: all apps, conversations, parts, Tasks, messages, times, model names and folders, what the apps look like, the contents of Workspaces, and every sentence an agent writes.

## Not real in the reference

- App Builder and team are scripted; a part takes seconds. Any wish gets an answer, most of them a general one.
- The short id is the example app's only id; nothing is looked up.
- That the App Builder gets the folder is not shown anywhere.
- Adding and updating the package downloads nothing.
- A conversation reloaded with the browser can stand a little above its end; opened from the menu it stands at its end.
- From autobyteus-565 not drawn, because no example shows them: the computer's name on messages from another node, and "Load more" after 50 messages. They stay as in the product.

## Open, outside this design

- For the technical design: what happens when two installed apps have the same short id.
- The phone app was not part of this ticket. An app's settings there are still called Configure, and how a link to an app behaves in a conversation there is not designed.
- FU-001 of the Solution Designer: on a settings page in a narrow window, the second list of the model menu goes below the left menu.
