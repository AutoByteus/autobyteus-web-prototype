# Product Ticket: app-builder-page-1083 (App Builder)

## Identity And Scope

- Ticket / request ID: `app-builder-page-1083` (package `autobyteus-1083-app-builder-page`, Project Task autobyteus-1083)
- Requester: Solution Designer, run `solution_designer_ee73d8c163d6483da4c02451badf5685`
- Status: `Completed`. Approved by the user on 2027-01-02, both parts
- Mode: Product Experience UI/UX Design (a new main menu place in the accepted product shell)
- Requirements (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-1083-app-builder-page/tickets/in-progress/autobyteus-1083-app-builder-page/requirements-doc.md`, SR-001 (draft)
- In scope: the page App Builder with the tab Apps; its conversations in the left menu; from a message into the app in one click; the way there from Applications; a node without the App Builder, or with an older package; the App Builder's picture; English and Chinese; narrow desktop windows.
- Its own part, to be decided by the user alone: Open on the Applications page goes straight into an app that has nothing missing. Own branch and preview.
- Not in scope: phone, a computer without Node.js, npm or git (1082), publishing (1072), Windows (1074), the agent's own text.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/app-builder-page-1083` / `design/app-builder-page-1083`
- Part two: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/app-builder-page-1083-open-straight` / `design/app-builder-page-1083-open-straight`
- Accepted design base: `52b6eadf59fb9d70b9c1e2b5e0e0cde2c5d53414` (`origin/personal`)
- Source compared (read only): `autobyteus-web` at `origin/personal` `11cfd092e6`. The Agent Builder and Applications there come from this repository's designs; no baseline refresh needed.
- Mock data: every app, conversation and message was invented for this reference. Nothing was copied. The package, the agent and the team have their real, public names.
- Runtime: dev servers `127.0.0.1:3083` (part one, log `/tmp/ab1083-dev.log`) and `127.0.0.1:3084` (with part two, log `/tmp/ab1083-dev2.log`).
- Integration and cleanup: see the end.

## Review

- URL: `http://127.0.0.1:3083/app-builder`; part two: `http://127.0.0.1:3084/applications`
- Starting states (localStorage, no visible control): `autobyteus.prototype.appBuilder` = not set | `none` | `one` | `many` | `setting_up` | `tools_missing`; `autobyteus.prototype.builderPackage` = `missing` | `older`.

### Round 1, Solution Designer, 2027-01-01

`design-review-1.md` in the requester's ticket folder: nine changes, all made.

| # | Change |
| --- | --- |
| 1 | What he writes with an app that has open parts goes into the conversation that handed them out; otherwise into a new one. A part agreed while another is being built comes after it. |
| 2 | The state Next is gone: Building, Stopped, Ready, New, Can't be opened. |
| 3 | The delete question names the part that stops. |
| 4 | An app shows the parts that are in it; a new one is the example that writes a short text on a topic. An app that is open when a part comes in shows it at once. |
| 5 | The blue button stands at the first "your app is there" too. |
| 6 | The heading of a conversation has the dot and word of its row. |
| 7 | Part two: no gear on the cards; Settings is the first entry of ⋯. |
| 8 | Part two: Holiday Planner lacks a model, so that Open leads to its page. |
| 9 | Without the package only Build stands above. |

The App Builder answers in New chat as on its page, so that the button is seen there.

### Round 2, Solution Designer, 2027-01-01

`design-review-2.md`: round 1 is in; two small changes, both made.

1. With an app whose message goes into an existing conversation, the field offers no folder, approval or model; that conversation keeps its own.
2. Part two: "Open" is the word everywhere an app is opened, also on its settings page and on the card while it runs.

For the specification:

- A conversation begun in New chat follows the rules of Workspaces. What he writes on the App Builder page for an app whose open work was handed out in such a conversation opens that conversation.
- The sentence about the missing model is an example; the product keeps its own text for an app that can't run yet.

### The user's first look, 2027-01-01 (through the Solution Designer)

"Yeah, then take it out.": the words Build and Change with their sentences are gone in every state. Above the apps stands "Choose an app to change it."; clicking and dragging both work. The design as a whole is not approved yet.

For the specification: when an app is in the field, the App Builder gets its name and its folder; the chat shows only the name.

Then, agreed with the Solution Designer: where the right side with the tab Apps is not shown, a link below the sentences, "Change one of your apps", opens it. Only with apps, and with none in the field.

For the specification: the link in the App Builder's message carries the short id the App Builder chose (`/applications/vocabulary-trainer`). The product's real id is a long code made from the folder path; AutoByteus finds the installed app to the short id.

### Round 3, 2027-01-01 (the user's words through the Solution Designer)

1. The two big words are back, with new sentences: Create ("Describe the app you want. / No programming needed.") and Continue ("Drag and drop one of your apps. / Say which feature comes next."); 新建 and 继续. Without apps, or without the package, only Create. The line above the apps is gone. The link below the sentences reads "Choose one of your apps".
2. While a team builds a part, or stands still with it, an arrow folds and unfolds the team below the conversation: the rows of the app's run lists (`AgentRunTaskRows.vue`), folded at first. A part that is done takes its team away; the next part's team takes its place.
3. A team or a member opens its conversation as in the run lists; the App Builder's own is one click on its row away. The red square stops the team ("Stopped: …"); "Go on with the work.", or a word to a member, wakes it.
4. The tab Team with the messages between the App Builder and the team, for every conversation that gave a part away.
5. The raised hand: in the example Reading Group the solution designer asks the user something. Folded, the hand is on the conversation's row.

For the specification:

- In Workspaces (a conversation begun in New chat) the same rows are there, as for every run.
- The Projects of the apps stand in Projects, with their Tasks; the small line under a team leads to its Task.
- A part that is done while one of its members is open leads back to the App Builder's conversation.
- In the design only: `viewRun` in `agentRunCollaborationStore.ts`, which the refreshed run view already read.

### After round 3, 2027-01-01 (the user, and the Solution Designer's check of `5f755429`)

1. The left menu: ..., Agent Builder, Applications, App Builder, Projects, Skills, ... Running apps stay under Applications, the conversations under App Builder.
2. The upper part of the left menu brings the open page's row and the first row under it (or the open one) into sight after every change of the page (`useOpenNavRowInSight.ts`). Rows in sight don't move; once he scrolls, clicks or types in the menu, it stays as he left it until the next page.
3. From autobyteus-565: the tab of a single agent's conversation is called Messages (消息), also with a team's member open; the conversation opens on Activity; the tab is there before the first message too ("No messages yet"). Not taken over, since no example shows them: the computer's name on messages from another node, and "Load more" after 50 messages.

### Part 2, walked again with the new menu order, 2027-01-01

1. The card's ... menu opens upwards when there is no room below it. Before, in a low window, Settings (now only there) was cut off.
2. One name for one thing: the running app's own ... menu said "Configure" for what the card calls "Settings". Both say Settings (设置), with the same icon; the panel's title is "Reading Group: settings".

### Approval, 2027-01-02 (the user's words through the Solution Designer)

"Yeah. Okay, go ahead.", to the question whether he approves the page, apps opening directly (part 2), and a beta first. Approved: part 1 `9895eff7` and part 2 `ca8d5829`; the branch of part 1 was fast-forwarded to part 2, so both are one result.

Final check in the browser on 2027-01-02 on that state: all journeys of the specification, English and Chinese, 1512 x 862, 1580 x 819, 1100 x 640 and 870 x 738. Nothing in the reference was changed for it.

## Final Artifacts

- `ui-ux-spec.md`
- `visual-references/`: VIS-001 to VIS-039, VIS-101 to VIS-114
- The App Builder's picture: `public/prototype-assets/app-builder-avatar.png`

## Integration And Cleanup

- `origin/personal` was still at the base `52b6eadf` when it was fetched on 2027-01-02: nothing to merge.
- Integration: `Completed`, 2027-01-02. `5abfcb0d` was fast-forward pushed to `origin/personal` from `52b6eadf`, and the canonical checkout was fast-forwarded to it. The commit after it holds only this record.
- Default-entry check after integration, from `personal`: the start page, App Builder in the left menu, Applications, Open on Reading Group: both pages are there, and the app opens directly.
- Cleanup: the servers on 3083, 3084 and 3985, the scratch folder, both worktrees and both local branches were removed after this record was pushed. Nothing was shared over Tailscale.
