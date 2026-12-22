# UI/UX Specification: Shared File System (shared-file-system-834)

One of the owner's computers shares one folder. His other computers connect to it and see it at the same path, `/Volumes/autobyteus-files/<name>`, so agents on any of them work in the same files.

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: `shared-file-system-834` (engineering package `autobyteus-834-shared-file-system`, Project Task autobyteus-834)
- IDs: UC-001 to UC-007; REQ-001 to REQ-007; DEC-834-01 to DEC-834-08
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL: `/settings?section=extensions` (Linked UI Reference Evidence says how to open each state)
- Explicit user-confirmation reference: the founder, 2026-12-22, relayed by the Solution Designer (run `solution_designer_b2b085ced16d45479c46350d19ae49a2`): "if you find No problem, then it's automatically approved from my side as well". The Solution Designer the same day: "the screens are approved at b61c3b4f … I clicked through round 2 on b61c3b4f and found none. This covers the screens with Q1, Q2, Q3 and Q5 as drawn, not the building."
- Final check date: 2026-12-22

## Repository And Baseline Provenance

- Source repository / surface: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web`, Settings → Extensions, and the workspace menu of the chat's composer
- Pinned source revision: `origin/personal` `08e2a74b86` (2026-12-22). The touched files (`ExtensionCard.vue`, `ExtensionDialogs.vue`, `ExtensionPageFrame.vue`, `extensionsStore.ts`, `extensionPageBridge.ts`, `ChatWorkspaceMenu.vue`) were compared; what differs in the product is outside this design (Windows folder refusal, slots, the projects tab)
- UI reference: approved at `b61c3b4f` on `design/shared-file-system-834`. After that only newer accepted baseline work was merged (phone accounts, 902) and the documents were added; every check was run again on the merged version
- Ticket folder: `tickets/done/shared-file-system-834/`
- Baseline report: `ui-baseline-report.md` (repository root) plus the accepted design tickets on `personal`

## Problem And Design Rationale

- **Problem.** The owner has several computers and one big disk. Agents on every computer should work in the same files, with the same paths.
- **One page, two lists, the same order everywhere.** What others share comes first (everyday use), what this computer shares second. The headings never change, so sharing or not sharing doesn't move things around.
- **The form is there from the start.** Name, Folder, Share. No extra button to open it.
- **One share per computer, Connect per share.** Nothing connects by itself the first time; afterwards everything comes back by itself.
- **The one administrator step appears when it is needed**, inside the row or the form that needs it, in the operating system's own window or terminal.
- **Said once.** The card says that something can't be used. The row says what that means and what happens next.
- **A button shows only when it does something.** A failed action is tried again with the same button, not with a second one.
- **"Computers", not "nodes"**, on the card and the page. Exceptions: the sentence that points to the Nodes page, and the app's own texts for every extension (Remove, Turn off, Not available).
- **Few words.** One note at the foot of the page, one description on the card.
- **Rejected:** a "Share a folder…" button that opens the form (one more step); a separate setup screen; a disk button for the system disk (a whole disk is refused); a second Try again button; a permanent hint under a list that has shares; translating paths between computers in place of the same path.

## Scope And Experience Goal

- **Actor:** the owner of the computers, in the desktop app or in a browser window of one of his nodes. Agents use the folder as an ordinary one.
- **Goal:** share a folder once; use it on every computer at the same path.
- **Observable success:** the row says Connected with the path, and the folder is in the chat's workspace menu.
- **In scope:** the card and its page on a computer that shares and on one that connects; macOS and Linux; refusals and failures; turning off, removing; the workspace menu; English and Chinese; desktop and phone width.
- **Non-goals:** other people's nodes, nodes in Docker, Windows, sync, backup, file locking between computers.

## Related Requirements And Acceptance Criteria

| ID | UI obligation | Where |
| --- | --- | --- |
| UC-001, REQ-001 | choose a folder, name it, share it; unsafe folders are refused with the reason; not available in Docker | UXJ-001, UIS-003, UIS-006 |
| UC-002, REQ-003 | the owner's shares are listed with computer and free space; Connect; one administrator step; the same path everywhere | UXJ-002, UIS-002, UIS-004 |
| UC-003, REQ-004 | the shared folder is a workspace in one click, or its path is copied | UXJ-003, UIS-005 |
| UC-004, REQ-005 | not reachable is said at once and it comes back by itself | UXJ-004 |
| UC-005 | Stop sharing, Disconnect, Turn off, Remove: each says what stops and that the files stay | UXJ-005 |
| UC-006 | after a restart everything is connected again, with no step for the user | no screen of its own; the page shows Connecting…, then Connected |
| UC-007, REQ-007 | the same name and path on every computer | the path on the page and in the menu |
| REQ-002 | only the owner's own, paired computers appear | UIS-002, the empty list's guidance |
| REQ-006 | the page and the card show the state | State Behavior |

## Visual Language

- **Existing language to preserve:** the extension card, its switch, "Show settings", View log, Remove, the page frame, the dialogs and the workspace menu are the product's own. Only what is listed below is new.
- **Layout.** In the card, below "Hide settings": others → hairline → this computer → hairline → note. 20 px between these blocks, 16 px between fields, 6 px inside a field. Text blocks are at most 640 px wide, the Folder row 560 px (field and Browse…), Name 240 px. The list and the step box use the full width.
- **Typography.** The product's font. Headings and body 14 px (headings 600), notes and second lines 12/16 px. Paths and commands in the product's monospace, 12/18 px in text, 13 px in the field.
- **Colours.** Text `#111827`, second lines `#6b7280`, labels `#374151`. Primary button `#2563eb`, hover `#1d4ed8`. Text link `#1d4ed8` (Stop sharing); quiet actions `#4b5563`. Errors `#b91c1c`, field border with an error `#fca5a5`. Amber box `#fffbeb` with border `#fde68a` and text `#78350f`.
- **Pills** (12 px, with a 6 px dot): Connected `#047857` on `#ecfdf5`; Not reachable, Disk not connected, Not allowed by macOS `#b45309` on `#fffbeb`; No longer shared `#4b5563` on `#f3f4f6`.
- **Surfaces.** List with a 1 px `#e5e7eb` border and 8 px radius, hairlines between rows, row padding 12 × 14. Step and question boxes `#f9fafb` with the same border and radius. Fields 6 px radius. Disk buttons are round, 12 px, with the disk's name in medium weight.
- **States.** Fields get the product's 2 px blue focus outline, buttons the same with 1 px offset. A disabled button has 60% opacity. While one step waits, the other Connect buttons and Share are disabled.
- **Paths break only between folders**, never inside a name that fits the line.

### New Or Changed Components

| Component | Purpose | Variants and states | UI reference location |
| --- | --- | --- | --- |
| Shared File System page | the extension's own page | all of State Behavior | `prototype/extensions/pages/shared-file-system/index.html` |
| Catalog entry | name, description, computers it is offered for | English and Chinese | `prototype/nodes/private-network-world.mjs` |
| Extension card (changed) | translated status line; the switch asks first | asks only when the extension names something that stops | `components/settings/extensions/ExtensionCard.vue` |
| Turn off dialog (new) | says what stops | the extension's own text | `components/settings/extensions/ExtensionDialogs.vue` |
| Remove dialog (changed) | text for this extension | | the same file |
| Page frame (changed) | folder window, own-computer flag, status change | | `ExtensionPageFrame.vue`, `services/extensions/extensionPageBridge.ts` |
| Workspace menu (changed) | the group "Shared File System" | own, connected, not usable now with the reason | `components/chat/ChatWorkspaceMenu.vue` |

## Journey Inventory

| Journey | User / context | Starting state | Goal | Completion | IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 Share | owner, on the computer with the disk | installed, nothing shared | share a folder | details with the path | UC-001 |
| UXJ-002 Connect | owner, on another computer | a share is listed | use it here | Connected | UC-002 |
| UXJ-003 Work in it | owner or agent | connected, or sharing | start a chat in the folder | the folder is the workspace | UC-003 |
| UXJ-004 Something is missing | any | connected or sharing | know why, and that it comes back | back to normal by itself | UC-004, UC-006 |
| UXJ-005 End it | owner | connected or sharing | stop, disconnect, turn off, remove | nothing shared; the files stay | UC-005 |

## Journey Details

### UXJ-001 Share a folder

1. Settings → Extensions → Shared File System → Install, then Show settings. The page shows both lists and the form (VIS-01, VIS-02).
2. **Name.** The placeholder is "projects". The line below says where the other computers will see it.
3. **Folder.** Three ways: type a path; press a disk button, which fills in `<disk>/shared` with "shared" selected to type over (VIS-04, VIS-20); or Browse…, only in the computer's own window (VIS-21).
   - Choosing or typing a folder fills an empty Name from the folder's last part, in lowercase with dashes ("Big Disk Backup" → `big-disk-backup`). It follows the folder until the user writes a name of his own; a name he wrote is never replaced.
   - A folder that doesn't exist is allowed: "New folder: this Mac makes it when you share."
   - The folder is checked when the field is left and again on Share.
4. **Share**, or Enter. Enter in Name goes on to Folder while Folder is empty. If something is wrong, every message shows at once and the first wrong field gets the focus (VIS-05, VIS-06).
5. **The one step**, only the first time on this computer. On a Mac, macOS's own password window opens (VIS-11 shows it for Connect); on Linux the page shows one command with Copy (VIS-07). The page goes on by itself when it is done. Closing the password window changes nothing and offers Try again and Cancel (VIS-12, VIS-52). Cancel brings the form back with what was typed.
6. "Sharing…", then the details (VIS-09, VIS-22).
7. **On a Mac with an external disk macOS may ask first** whether AutoByteus may use it (VIS-25). After Don't Allow the form is back with the reason, and the button says Try again (VIS-26).
8. **Any other failure:** "It didn't work. View log has the details.", with Try again (VIS-33, VIS-32). Changing a field takes the message away and the button says Share again.

### UXJ-002 Connect

1. The list shows the shares of the owner's other computers, with computer and free space (VIS-10). The form stays below.
2. **Connect.** The first time on this computer the one step appears inside the row (VIS-11, VIS-12).
3. "Connecting…", then Connected with the path, Copy path and Disconnect (VIS-13). Copy path says "Copied" for 1.6 s (VIS-42); if the browser refuses, the page says so and selects the path (VIS-44).
4. **The name is already in use here** by a folder from another computer or by this computer's own share: the row says which one and how to free the name (VIS-30). When the name is free the message goes away and the button says Connect.
5. **macOS may ask** whether AutoByteus may use the folder. After Don't Allow the row says "Not allowed by macOS" and where to allow it (VIS-29).
6. **Any other failure** as above, in the row (VIS-31).

### UXJ-003 Work in the shared folder

1. New chat → the workspace button → group "Shared File System", after Your workspaces. Each entry: name, then "computer · path", or "This computer · path" on the computer that shares it (VIS-15, VIS-40, VIS-55).
2. Choosing it makes the folder the chat's workspace, as "Open another folder…" does. From then on it is under Your workspaces only.
3. A share that can't be used now stays in the group with the reason in place of the path (VIS-41). While the extension is off the group isn't there.

### UXJ-004 Something is missing

| What | Seen on a connected computer | Seen on the computer that shares |
| --- | --- | --- |
| computer or connection away | Not reachable (VIS-16) | nothing: it is away |
| Shared File System is off there | Not reachable; the text names the reason | the card is Off |
| disk unplugged | Disk not connected (VIS-19) | amber box: connect it again (VIS-24) |
| macOS there doesn't allow the disk | Not allowed by macOS; the text names the computer (VIS-28) | amber box: where to allow it (VIS-27) |
| macOS here doesn't allow the folder | Not allowed by macOS; where to allow it (VIS-29) | nothing |

In each case the card turns to "Not ready" and names what can't be used, agents working in the folder get errors, the row has only Disconnect (the sharing computer: Stop sharing), and everything goes on by itself when the cause is gone. Below 5% free space an amber line warns on both sides (VIS-17, VIS-18).

### UXJ-005 End it

- **Disconnect** and **Stop sharing** ask in place, with the focus on Cancel (VIS-14, VIS-23). The files stay.
- **The other computer stopped sharing:** the row stays as "No longer shared" until Dismiss, and the card says so (VIS-34). If the same share comes back, the row becomes an ordinary one.
- **Turn off:** the switch asks only when something is shared or connected (VIS-35). While off, the page has one line (VIS-36). Turning it on again brings everything back, and what was typed in the form is still there.
- **Remove:** the app's own dialog with this extension's text (VIS-37). It stops sharing and disconnects first; the files and the one-time setup stay.

## Screen And Surface Specification

| Surface | Name | Route / entry | Purpose and primary action | Layout and key sections | Visual |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Extension card | `/settings?section=extensions` | state in one line; install, switch, remove | the product's card | VIS-01, 13, 16, 36 |
| UIS-002 | Shared from other computers | the card → Show settings | Connect | heading, bordered list or the empty text | VIS-02, 10, 13, 43 |
| UIS-003 | Shared from this computer (another computer's window: "Shared from linux-box") | the same page | Share | Name, Folder, Share; after sharing the details | VIS-02, 03, 09, 22 |
| UIS-004 | The one step | after the first Share or Connect | the administrator step | box in the row or in place of the form | VIS-07, 11, 12 |
| UIS-005 | Workspace menu | chat composer → workspace button | choose a shared folder | group after Your workspaces | VIS-15, 40, 41, 55 |
| UIS-006 | Not available | the card | says why | the product's card without Install | VIS-38, 39 |
| UIS-007 | Dialogs | switch; Remove; View log | confirm; read | the product's dialogs | VIS-32, 35, 37 |

Row order in UIS-002: no longer shared, connected, can be connected, can't be reached; by name within each group.
Order of the details in UIS-003: Name, Folder, Free space, Path on your computers, Connected computers.

## Interaction And State Transitions

| ID | From | Action or trigger | Immediate feedback | Result | Next |
| --- | --- | --- | --- | --- | --- |
| TR-001 | not installed | Install | the card's installing state | On, "Not sharing or connected yet." | Show settings |
| TR-002 | form | type or choose a folder | Name follows while the user hasn't written one | values, hint | Share |
| TR-003 | form | Share with something wrong | all messages; focus in the first wrong field | form | correct it |
| TR-004 | form or row | first Share or Connect on this computer | the step box | waits for the system | Cancel |
| TR-005 | step | password accepted, or the command has run | goes on by itself | Sharing… or Connecting… | |
| TR-006 | step (Mac) | password window closed | message | nothing changed | Try again, Cancel |
| TR-007 | Sharing… | done | the card changes at the same time | details | Stop sharing |
| TR-008 | Sharing… | refused by macOS, or failed | reason above the button | form with the typed values | Try again |
| TR-009 | Connecting… | done | the card changes at the same time | Connected | Copy path, Disconnect |
| TR-010 | row | Connect while the name is in use here | reason at once, no waiting | the same row | Try again; free the name |
| TR-011 | Connecting… | failed | reason in the row | the same row | Try again |
| TR-012 | connected or sharing | cause of UXJ-004 begins | pill or amber box; card Not ready | not usable | Disconnect or Stop sharing |
| TR-013 | not usable | cause ends | | connected or sharing, by itself | |
| TR-014 | connected | Disconnect → confirm | "Disconnecting…" | the row offers Connect | Connect |
| TR-015 | sharing | Stop sharing → confirm | "Stopping…" | empty form here, "No longer shared" on connected computers | Share |
| TR-016 | no longer shared | Dismiss | the row goes | | |
| TR-017 | on, in use | switch | the question | off, or unchanged | switch on |
| TR-018 | off | switch on | Connecting… | as before | |
| TR-019 | workspace menu | choose a share | the menu closes | the chat works in that folder | |

The page asks for its status about once a second; the card reads it at once when the page reports a change, otherwise every 4 s as today.

## State Behavior

| Surface / state | Trigger | Presentation | Actions | Exit | Visual |
| --- | --- | --- | --- | --- | --- |
| UIS-001 Not ready | something shared or connected can't be used | amber pill and line | | by itself | VIS-16, 19, 27, 29 |
| UIS-002 empty | no other computer shares | the empty text and how to get a share | | a share appears | VIS-02 |
| UIS-002 can't be reached, not connected | the other computer is away, off, without its disk, or not allowed by macOS | "computer · reason" in the second line | none | Connect appears by itself | VIS-10 (photos) |
| UIS-002 connected | | pill, path, computer, free space | Copy path, Disconnect | | VIS-13 |
| UIS-002 failed | TR-010, TR-011 | red reason | Try again | success, or the name is free | VIS-30, 31 |
| UIS-003 form | nothing shared from here | the form | Share | | VIS-02, 03 |
| UIS-003 sharing | | details; how to keep it reachable | Stop sharing | | VIS-09, 22 |
| UIS-003 disk away or not allowed | | amber box; free space "Unknown until …"; no keep-awake line | Stop sharing | by itself | VIS-24, 27 |
| page, off | the extension is off | one line | | switch on | VIS-36 |
| page, no answer | the extension doesn't answer | "Shared File System doesn't answer. Trying again…" | | by itself | no picture |
| UIS-006 Docker | the node runs in a container | the app's text | | | VIS-38 |
| UIS-006 Windows | no build for it | the app's text | | | VIS-39 |

## Content, Labels, Validation, And Feedback

- **Conventions.** Plain words, short sentences. "this Mac" / "this computer" in the computer's own window, the computer's name in another one. Straight statements of cause, then what to do.
- **Placeholders below:** `{this Mac}` = "this Mac" on a Mac, "this computer" on Linux, the computer's name in another computer's window. `{macOS}` = "macOS", in another computer's window "macOS on {computer}". `{where}` = "System Settings → Privacy & Security → Files and Folders → AutoByteus". `{root}` = `/Volumes/autobyteus-files`.

### The page

| English | Chinese |
| --- | --- |
| this Mac | 这台 Mac |
| this computer | 这台电脑 |
| Enter the folder to share. | 请输入要共享的文件夹。 |
| Enter the full path, starting with /. | 请输入以 / 开头的完整路径。 |
| {root} is where shared folders appear. Choose another folder. | {root} 是共享文件夹出现的位置。请选择其他文件夹。 |
| / is the whole system disk. Choose a folder of your own. | / 是整个系统磁盘。请选择你自己的文件夹。 |
| {path} is a whole disk. Choose a folder on it, for example {example}. | {path} 是整个磁盘。请选择其中的一个文件夹，例如 {example}。 |
| No disk is connected at {mount}. Connect it first, then share a folder on it. | {mount} 处没有连接磁盘。请先连接磁盘，再共享其中的文件夹。 |
| {path} is a system folder. Choose a folder of your own. | {path} 是系统文件夹。请选择你自己的文件夹。 |
| {path} holds keys or passwords. It can’t be shared. | {path} 存放着密钥或密码，不能共享。 |
| {path} contains your keys and passwords ({found}). Choose a folder inside it that doesn’t. | {path} 包含你的密钥和密码（{found}）。请选择其中不包含它们的文件夹。 |
| AutoByteus can’t write to {path}. Choose a folder in your home folder or on a disk. | AutoByteus 无法写入 {path}。请选择你的主文件夹中或某个磁盘上的文件夹。 |
| Enter a name. | 请输入名称。 |
| Use lowercase letters, digits, - and _ (up to 40). | 请使用小写字母、数字、- 和 _（最多 40 个）。 |
| {computer} already shares a folder named {name}. Choose another name. | {computer} 已经共享了一个名为 {name} 的文件夹。请换一个名称。 |
| System Settings → Privacy & Security → Files and Folders → AutoByteus | “系统设置” → “隐私与安全性” → “文件和文件夹” → AutoByteus |
| macOS on {computer} | {computer} 上的 macOS |
| {macOS} doesn’t let AutoByteus use {disk}. Allow it in {where}. | {macOS} 不允许 AutoByteus 使用 {disk}。请在{where} 中允许。 |
| {This Mac} already uses a folder named {name}, from {other computer}. Disconnect that one to free the name. | {this Mac}已经在使用 {other computer} 共享的同名文件夹 {name}。断开它即可腾出这个名称。 |
| {This Mac} shares a folder named {name} itself. Stop sharing it to free the name. | {this Mac}自己也共享了一个名为 {name} 的文件夹。停止共享它即可腾出这个名称。 |
| It didn’t work. View log has the details. | 没有成功。“查看日志”中有详细信息。 |
| Turn on Shared File System to share a folder or connect to one. | 打开共享文件系统后，即可共享文件夹或连接到共享文件夹。 |
| Shared File System doesn’t answer. Trying again… | 共享文件系统没有响应。正在重试… |
| Best on the same network: over the internet, git and many small files are slow. If two computers save the same file at once, the last save wins. | 最好在同一个网络中使用：通过互联网时，git 和大量小文件会很慢。如果两台电脑同时保存同一个文件，以最后保存的为准。 |
| Copied | 已复制 |
| Not copied. The text is selected: copy it yourself. | 没有复制成功。文字已选中，请自行复制。 |
| Cancel | 取消 |
| One step first on {this Mac} | 先在{this Mac}上完成一步 |
| Shared folders go in {root}, the same place on all your computers. Making it needs the administrator password, once. | 共享文件夹位于 {root}，在你所有电脑上的位置都相同。创建它需要输入一次管理员密码。 |
| macOS asks for it in its own window; AutoByteus never sees it. | macOS 会用它自己的窗口询问；AutoByteus 永远看不到密码。 |
| macOS asks for it in its own window on {this Mac}; AutoByteus never sees it. | macOS 会在 {this Mac} 上用它自己的窗口询问；AutoByteus 永远看不到密码。 |
| The password window was closed. Nothing was changed. | 密码窗口已关闭。没有做任何更改。 |
| Try again | 重试 |
| Waiting for the password in the macOS window… | 正在等待你在 macOS 窗口中输入密码… |
| Run this in a terminal on {this Mac}; it asks for the password there: | 请在{this Mac}的终端中运行下面的命令；它会在那里询问密码： |
| Copy | 复制 |
| Continues by itself when it’s done. | 完成后会自动继续。 |
| Disk not connected | 磁盘未连接 |
| Agents working in it get errors until {disk} is connected to {other computer} again; it goes on by itself. | 在 {disk} 重新连接到 {other computer} 之前，在其中工作的智能体会收到错误；它会自动继续。 |
| Not allowed by macOS | macOS 不允许 |
| Agents working in it get errors until you allow it in {where}; it goes on by itself. | 在你于{where} 中允许之前，在其中工作的智能体会收到错误；它会自动继续。 |
| Agents working in it get errors until macOS on {other computer} lets AutoByteus use {disk}; it goes on by itself. | 在 {other computer} 上的 macOS 允许 AutoByteus 使用 {disk} 之前，在其中工作的智能体会收到错误；它会自动继续。 |
| Not reachable | 无法访问 |
| Agents working in it get errors until Shared File System is on again on {other computer}; it reconnects by itself. | 在 {other computer} 重新打开共享文件系统之前，在其中工作的智能体会收到错误；它会自动重新连接。 |
| Agents working in it get errors until {other computer} is back; it reconnects by itself. | 在 {other computer} 恢复之前，在其中工作的智能体会收到错误；它会自动重新连接。 |
| {free} free | 可用 {free} |
| Disconnect | 断开连接 |
| No longer shared | 不再共享 |
| {other computer} · agents working in it get errors | {other computer} · 在其中工作的智能体会收到错误 |
| Dismiss | 知道了 |
| Connected | 已连接 |
| Copy path | 复制路径 |
| Connecting… | 正在连接… |
| its disk isn’t connected | 它的磁盘未连接 |
| macOS there doesn’t let AutoByteus use its disk | 那里的 macOS 不允许 AutoByteus 使用它的磁盘 |
| Shared File System is off there | 那里的共享文件系统已关闭 |
| not reachable | 无法访问 |
| Connect | 连接 |
| {other computer}’s disk is nearly full: {free} left. When it is full, saving in {name} fails on every computer. | {other computer} 的磁盘快满了：只剩 {free}。满了之后，在每台电脑上向 {name} 保存都会失败。 |
| Disconnect {name}? | 断开 {name}？ |
| The files stay on {other computer}. Agents working in it here get errors. | 文件保留在 {other computer} 上。在这里工作的智能体会收到错误。 |
| Disconnecting… | 正在断开… |
| Shared from other computers | 其他电脑共享的文件夹 |
| No other computer shares a folder yet. | 还没有其他电脑共享文件夹。 |
| To use a folder from another computer, share it there: Settings → Extensions → Shared File System on that computer. If that computer isn’t paired with this one yet, pair them under Nodes first. | 要使用另一台电脑上的文件夹，请在那台电脑上共享它：设置 → 扩展 → 共享文件系统。如果那台电脑还没有与这台电脑配对，请先在“节点”中将它们配对。 |
| Shared from this computer | 这台电脑共享的文件夹 |
| Shared from {computer} | {computer} 共享的文件夹 |
| Sharing… | 正在共享… |
| Connect {disk} to {this Mac} again. The shared folder is on it, so no computer can use it until then. Sharing goes on by itself. | 请将 {disk} 重新连接到{this Mac}。共享的文件夹在这个磁盘上，在此之前所有电脑都无法使用它。连接后共享会自动继续。 |
| Mount {disk} at {mount} again. The shared folder is on it, so no computer can use it until then. Sharing goes on by itself. | 请将 {disk} 重新挂载到 {mount}。共享的文件夹在这个磁盘上，在此之前所有电脑都无法使用它。挂载后共享会自动继续。 |
| The shared folder is on it, so no computer can use it until then. Sharing goes on by itself. | 共享的文件夹在这个磁盘上，在此之前所有电脑都无法使用它。允许后共享会自动继续。 |
| {disk} is nearly full: {free} left. When it is full, saving in {name} fails on every computer. | {disk} 快满了：只剩 {free}。满了之后，在每台电脑上向 {name} 保存都会失败。 |
| Stop sharing {name}? | 停止共享 {name}？ |
| {computers} is/are disconnected. Agents working in it get errors. | {computers} 会断开连接。在其中工作的智能体会收到错误。 |
| The files stay in {folder}. | 文件保留在 {folder}。 |
| Stop sharing | 停止共享 |
| Keep {this Mac} awake with AutoByteus open: while it sleeps or AutoByteus is closed, your other computers can’t reach this folder. | 请让{this Mac}保持唤醒并打开 AutoByteus：它睡眠或 AutoByteus 关闭时，你的其他电脑无法访问这个文件夹。 |
| Keep {this Mac} on with AutoByteus running: while it is off, your other computers can’t reach this folder. | 请让{this Mac}保持开机并运行 AutoByteus：它关机时，你的其他电脑无法访问这个文件夹。 |
| Name | 名称 |
| Folder | 文件夹 |
| Free space | 可用空间 |
| Unknown until the disk is back | 磁盘恢复后才能知道 |
| Unknown until macOS allows it | macOS 允许后才能知道 |
| {free} free of {size} on {disk} | {disk} 上可用 {free}（共 {size}） |
| Path on your computers | 在你的电脑上的路径 |
| Connected computers | 已连接的电脑 |
| No computer yet | 还没有电脑 |
| Stopping… | 正在停止… |
| Browse… | 浏览… |
| Share | 共享 |
| New folder: {this Mac} makes it when you share. | 新文件夹：共享时{this Mac}会创建它。 |
| Your other computers see it at {path}. | 你的其他电脑会在 {path} 看到它。 |
| Your other computers see it under {root}. | 你的其他电脑会在 {root} 下看到它。 |

In another computer's window the row of a refused folder also names that computer after `{where}`.

### The card's line

| English | Chinese |
| --- | --- |
| {name} can’t be used: {disk} isn’t connected. | {name} 无法使用：{disk} 未连接。 |
| {name} can’t be used: macOS doesn’t let AutoByteus use {disk}. | {name} 无法使用：macOS 不允许 AutoByteus 使用 {disk}。 |
| {name} on {computer} can’t be used: its disk isn’t connected. | 无法使用 {computer} 上的 {name}：它的磁盘未连接。 |
| {name} on {computer} can’t be used: macOS doesn’t let AutoByteus use it. | 无法使用 {computer} 上的 {name}：macOS 不允许 AutoByteus 使用它。 |
| {name} on {computer} can’t be used: macOS there doesn’t let AutoByteus use its disk. | 无法使用 {computer} 上的 {name}：那里的 macOS 不允许 AutoByteus 使用它的磁盘。 |
| {name} on {computer} can’t be used: Shared File System is off there. | 无法使用 {computer} 上的 {name}：那里的共享文件系统已关闭。 |
| {name} on {computer} can’t be reached. | 无法访问 {computer} 上的 {name}。 |
| Connecting to {name} on {computer}… | 正在连接 {computer} 上的 {name}… |
| {computer} stopped sharing {name}. | {computer} 已停止共享 {name}。 |
| Not sharing or connected yet. | 还没有共享或连接。 |
| While it is off, nothing is shared or connected. | 关闭期间，不共享也不连接任何文件夹。 |
| Sharing {name} with your other computers. | 正在与你的其他电脑共享 {name}。 |
| Connected to {name} on {computer}. | 已连接 {computer} 上的 {name}。 |
| Connected to {n} shares. | 已连接 {n} 个共享。 |

When this computer shares and is connected, both sentences follow each other: "Sharing projects with your other computers. Connected to photos on Office Mac."

### Card description, dialogs, workspace menu

| Where | English | Chinese |
| --- | --- | --- |
| Name | Shared File System | 共享文件系统 |
| Description | Use one folder on all your computers, at the same path on each, so agents can work in it. Only your own computers can use it; it is never opened to the internet. Asks for the administrator password once on each computer. | 在你所有的电脑上使用同一个文件夹，每台电脑上的路径都相同，智能体可以在其中工作。只有你自己的电脑可以使用它；它永远不会暴露到互联网。每台电脑需要输入一次管理员密码。 |
| Turn off, title / button | Turn off Shared File System? / Turn off | 关闭 共享文件系统？ / 关闭 |
| Turn off, text | {node} stops sharing {name} and disconnects from {names}. Agents working in that folder (those folders) get errors until you turn it on again. The files stay where they are. | {node} 会停止共享 {name}并断开 {names}。在你重新打开之前，在其中工作的智能体会收到错误。文件保持原样。 |
| Remove, text | This deletes Shared File System from {node}. It stops sharing and disconnects first; agents working in those folders get errors. The files stay on the computer that shares them, and the one-time setup stays. | 这会从 {node} 删除共享文件系统。它会先停止共享并断开连接；在这些文件夹中工作的智能体会收到错误。文件保留在共享它们的电脑上，一次性设置也会保留。 |
| Menu, group | Shared File System | 共享文件系统 |
| Menu, line | {computer} · {path} / This computer · {path} | {computer} · {path} / 这台电脑 · {path} |
| Menu, not reachable / off | {computer} can't be reached / Shared File System is off on {computer} | 无法访问 {computer} / {computer} 上的共享文件系统已关闭 |
| Menu, disk | Its disk isn't connected to {computer} (this computer) | 它的磁盘未连接到 {computer}（这台电脑） |
| Menu, not allowed | macOS doesn't let AutoByteus use it / macOS on {computer} doesn't let AutoByteus use its disk | macOS 不允许 AutoByteus 使用它 / {computer} 上的 macOS 不允许 AutoByteus 使用它的磁盘 |
| In the Mac's password window | Shared File System wants to create /Volumes/autobyteus-files for your shared folders. | English only in the reference |

Texts use typographic apostrophes (’) as in the UI reference.

### Form And Input Validation

| Field | Input | Required | Rule | When | Message |
| --- | --- | --- | --- | --- | --- |
| Name | text, no autocorrect or capitals | yes | 1 to 40 of `a-z 0-9 - _`, starting with a letter or digit | on Share | Enter a name. / Use lowercase letters, digits, - and _ (up to 40). |
| Name | | | not the name of a known share of another computer | on Share | {computer} already shares a folder named {name}. Choose another name. |
| Folder | path; `~` allowed | yes | full path | on leaving the field and on Share | Enter the folder to share. / Enter the full path, starting with /. |
| Folder | | | not `/`, not a whole disk | the same | / is the whole system disk. … / {path} is a whole disk. … |
| Folder | | | not a system folder | the same | {path} is a system folder. … |
| Folder | | | not a place of keys or passwords, and not a folder that contains one (so not the home folder itself) | the same | {path} holds keys or passwords. … / {path} contains your keys and passwords … |
| Folder | | | not inside `/Volumes/autobyteus-files` | the same | {root} is where shared folders appear. … |
| Folder | | | its disk is connected; the folder is never made on the system disk in its place | the same | No disk is connected at {mount}. … |
| Folder | | | AutoByteus can write there | the same | AutoByteus can't write to {path}. … |

An empty Folder is not marked when the field is left, only on Share. The exact places of keys in the reference (`~/.ssh`, `~/.gnupg`, `~/.aws`, `~/.kube`, `~/.docker`, `~/.config/gh`, `~/.netrc`, `~/Library/Keychains`, `~/.autobyteus`) are a starting list; engineering owns the final one.

## Responsive And Platform Behavior

| Context | Condition | Layout | Interaction |
| --- | --- | --- | --- |
| Desktop | page wider than 560 px | row actions at the right; details in two columns | |
| Phone width | page up to 560 px | row actions below the text; each detail's label above its value; two lines of room under Name, so Folder doesn't move while typing | the command scrolls sideways in its box |
| The computer's own window | desktop app on that computer | "Shared from this computer", "this Mac" | Browse… |
| Another computer's window, or a browser | | "Shared from {computer}", its name in the texts | no Browse…; a Mac's password window opens on that Mac's screen, and the page says so |
| macOS / Linux | | placeholders `/Users/you/folder` / `/mnt/disk/folder`; "Keep this Mac awake…" / "Keep this computer on…" | password window / terminal command |
| Docker, Windows | | not available | |

## Accessibility And Keyboard Behavior

- **Target:** the product's present level; no separate requirement was given.
- **Order:** the page's two parts from top to bottom; in the form Name, Folder, Browse…, disk buttons, Share.
- **Focus:** opening the page doesn't take the focus. After a refused Share the first wrong field has it. A disk button puts it in Folder with "shared" selected. Questions in the page and the Turn off dialog start on Cancel; Escape closes the dialogs.
- **Keyboard:** Enter as in UXJ-001 step 4. The page frame has no form submission, so Enter is handled by the fields; not while an input method is composing (Chinese).
- **Names and states:** each field has its label and is described by the line below it; `aria-invalid` with a message; messages have `role="status"`; the dialogs are `alertdialog` with title and text.
- **Contrast:** second lines `#6b7280` on white are 4.8:1. Every state is written in words, never only a colour.

## Motion And Transitions

- One 14 px spinner beside Sharing…, Connecting…, Stopping… and the waiting lines, 1 s per turn. Buttons change colour in 150 ms. Nothing else moves.
- Reduced motion: the spinner stands still.

## Data, Contract, And Mock Boundaries

| Boundary | UI needs | UI reference | Production: required or still open |
| --- | --- | --- | --- |
| The extension's status | this computer, its external disks with free space, its share, the other shares, a waiting step, the last failure | `sharedFileSystemWorld.mjs` | the extension's action answers; the shape is not prescribed |
| Share's answer | every reason at once, for Name and Folder | `refused: { name?, folder? }` with a code and values; the page writes the sentence | as here in effect |
| **DC-004** Workspace menu reads the shares | name, computer, path, reason when not usable | read directly from the simulation | how core learns them from the extension is engineering's |
| **DC-005** Folder window and own computer | page message `{ id, pickFolder: true }` → `{ path }`, null when closed, only in the computer's own window; `ownComputer` comes with `locale` | page bridge | accepted in principle by the Solution Designer, who owns the final form |
| **DC-006** Status line in other languages | `statusTranslations`, English when a language is missing | extension item | the same |
| **DC-007** Question before turning off | `turnOffWarning`, translated the same way; none when nothing stops | extension item | the same |
| **DC-008** Status changed | page message `{ statusChanged: true }`; the card reads at once | page bridge | the same |
| **DC-009** Reason of a refused call | the call's `code` reaches the page | page bridge | the same |
| Copy in the page | a frame in which the clipboard works | `srcdoc`, as Voice Input | as in the product |
| macOS's password window, macOS's questions, System Settings, the folder window, the terminal | outside AutoByteus | drawn to walk the journey | the operating system's own |
| Names, disks, sizes, paths, delays, log lines | | invented | illustrative |

## Final Visual Reference Inventory

All pictures are in `visual-references/`, taken on 2026-12-22 after the approval, in desktop Chromium. "linux-box" in the state column means linux-box's window. Illustrative in every picture: names, disks, sizes, paths after `/Volumes/autobyteus-files/`, the other cards, and everything marked "outside AutoByteus". All other visible details are requirements.

| Visual | Surface / state | Starting state | Viewport | Image | Look at |
| --- | --- | --- | --- | --- | --- |
| VIS-01 | Extensions, not installed | (none) | 1440 × 1000 | [VIS-01-not-installed.png](visual-references/VIS-01-not-installed.png) | Card position between Computer Engine and Network providers; description; Install |
| VIS-02 | First use on this Mac: nothing shared anywhere | `first_time` | 1440 × 1000 | [VIS-02-nothing-shared-form.png](visual-references/VIS-02-nothing-shared-form.png) | Empty-list text and guidance; Name before Folder; Browse…; no disk button (no external disk); one note |
| VIS-03 | The same form in linux-box's window | `installed`, linux-box | 1440 × 1000 | [VIS-03-linux-form.png](visual-references/VIS-03-linux-form.png) | Heading "Shared from linux-box"; no Browse…; disk button |
| VIS-04 | A disk button was pressed | `installed`, linux-box | 1440 × 1000 | [VIS-04-linux-disk-button.png](visual-references/VIS-04-linux-disk-button.png) | `<disk>/shared` filled in, the last part selected; Name filled; "New folder" hint |
| VIS-05 | Share with both fields empty | `first_time` | 1440 × 1000 | [VIS-05-name-and-folder-missing.png](visual-references/VIS-05-name-and-folder-missing.png) | Both messages; focus in Name |
| VIS-06 | A name and a folder refused | `first_time` | 1440 × 1000 | [VIS-06-refused.png](visual-references/VIS-06-refused.png) | Message under its own field; focus in Name |
| VIS-07 | The one step on Linux | `installed`, linux-box | 1440 × 1000 | [VIS-07-linux-one-step.png](visual-references/VIS-07-linux-one-step.png) | Command with Copy; waiting line; Cancel |
| VIS-08 | linux-box's terminal (outside AutoByteus) | `/computers/terminal` | 1440 × 1000 | [VIS-08-linux-terminal-outside.png](visual-references/VIS-08-linux-terminal-outside.png) | Illustrative: only the outcome matters |
| VIS-09 | Sharing, no computer connected yet (Linux) | `installed`, linux-box | 1440 × 1000 | [VIS-09-linux-sharing.png](visual-references/VIS-09-linux-sharing.png) | Details in this order; the keep-it-on line; Stop sharing |
| VIS-10 | A share that can be connected | `sharing` | 1440 × 1000 | [VIS-10-connect.png](visual-references/VIS-10-connect.png) | Row with computer and free space; Connect |
| VIS-11 | The one step on a Mac | `sharing` | 1440 × 1000 | [VIS-11-mac-one-step.png](visual-references/VIS-11-mac-one-step.png) | The step box in the row. macOS's window is illustrative; its request text is ours |
| VIS-12 | The password window was closed | `sharing` | 1440 × 1000 | [VIS-12-password-closed.png](visual-references/VIS-12-password-closed.png) | Message; Try again; Cancel; Share is disabled while a step waits |
| VIS-13 | Connected | `connected` | 1440 × 1000 | [VIS-13-connected.png](visual-references/VIS-13-connected.png) | Pill; path; computer and free space; Copy path; Disconnect |
| VIS-14 | Disconnect asks | `connected` | 1440 × 1000 | [VIS-14-disconnect-question.png](visual-references/VIS-14-disconnect-question.png) | Question in the row |
| VIS-15 | Workspace menu with a connected share | `connected` | 1440 × 1000 | [VIS-15-workspace-menu.png](visual-references/VIS-15-workspace-menu.png) | Group "Shared File System" after Your workspaces |
| VIS-16 | The other computer can't be reached | `unreachable` | 1440 × 1000 | [VIS-16-not-reachable.png](visual-references/VIS-16-not-reachable.png) | Card Not ready with its line; pill; row text; no Connect |
| VIS-17 | The other computer's disk is nearly full | `nearly_full` | 1440 × 1000 | [VIS-17-nearly-full.png](visual-references/VIS-17-nearly-full.png) | Amber line in the row |
| VIS-18 | This computer's disk is nearly full | `nearly_full`, linux-box | 1440 × 1000 | [VIS-18-nearly-full-storage.png](visual-references/VIS-18-nearly-full-storage.png) | Amber line above the details |
| VIS-19 | The other computer's disk is not connected | `disk_unplugged` | 1440 × 1000 | [VIS-19-disk-not-connected.png](visual-references/VIS-19-disk-not-connected.png) | Pill; row text; card line |
| VIS-20 | External disk on the Mac | `mac_disk` | 1440 × 1000 | [VIS-20-mac-disk-button.png](visual-references/VIS-20-mac-disk-button.png) | BigDisk button; Browse…; "this Mac" |
| VIS-21 | Browse… (outside AutoByteus) | `mac_disk` | 1440 × 1000 | [VIS-21-browse.png](visual-references/VIS-21-browse.png) | Illustrative: the system's own folder window |
| VIS-22 | Sharing from the Mac | `mac_disk` | 1440 × 1000 | [VIS-22-mac-sharing-no-computer-yet.png](visual-references/VIS-22-mac-sharing-no-computer-yet.png) | Keep-awake line for a Mac |
| VIS-23 | Stop sharing asks | `mac_disk_sharing` | 1440 × 1000 | [VIS-23-stop-question.png](visual-references/VIS-23-stop-question.png) | Question names the connected computers and the folder |
| VIS-24 | The shared disk is unplugged | `mac_disk_unplugged` | 1440 × 1000 | [VIS-24-disk-unplugged-storage.png](visual-references/VIS-24-disk-unplugged-storage.png) | Amber box; free space unknown; no keep-awake line |
| VIS-25 | macOS asks for the disk (outside AutoByteus) | `mac_disk_permission` | 1440 × 1000 | [VIS-25-macos-asks-outside.png](visual-references/VIS-25-macos-asks-outside.png) | The page says Sharing… meanwhile. macOS's window is illustrative and not verified |
| VIS-26 | Share refused by macOS | `mac_disk_permission` | 1440 × 1000 | [VIS-26-share-not-allowed.png](visual-references/VIS-26-share-not-allowed.png) | Reason and where to allow it; Try again in the place of Share; typed values stay |
| VIS-27 | Permission taken away while sharing | `mac_disk_not_allowed` | 1440 × 1000 | [VIS-27-not-allowed-while-sharing.png](visual-references/VIS-27-not-allowed-while-sharing.png) | Amber box; free space unknown; card line |
| VIS-28 | The storage Mac may not use its disk, seen from linux-box | `mac_disk_not_allowed`, linux-box | 1440 × 1000 | [VIS-28-not-allowed-on-the-storage-mac.png](visual-references/VIS-28-not-allowed-on-the-storage-mac.png) | Pill; row names the Mac and the disk |
| VIS-29 | macOS refuses the connected folder | `folder_permission` | 1440 × 1000 | [VIS-29-folder-not-allowed.png](visual-references/VIS-29-folder-not-allowed.png) | Pill; where to allow it |
| VIS-30 | The name is already in use here | `same_name` | 1440 × 1000 | [VIS-30-same-name.png](visual-references/VIS-30-same-name.png) | Reason in the row; Try again |
| VIS-31 | Connect failed for another reason | `connect_fails` | 1440 × 1000 | [VIS-31-connect-failed.png](visual-references/VIS-31-connect-failed.png) | Reason in the row; Try again |
| VIS-32 | View log after a failure | `connect_fails` | 1440 × 1000 | [VIS-32-view-log.png](visual-references/VIS-32-view-log.png) | There is a line about the failure; its wording is illustrative |
| VIS-33 | Share failed for another reason | `share_fails` | 1440 × 1000 | [VIS-33-share-failed.png](visual-references/VIS-33-share-failed.png) | Reason above the button; Try again |
| VIS-34 | The other computer stopped sharing | `stopped` | 1440 × 1000 | [VIS-34-no-longer-shared.png](visual-references/VIS-34-no-longer-shared.png) | Grey pill; Dismiss; card line |
| VIS-35 | Turn off asks | `connected` | 1440 × 1000 | [VIS-35-turn-off-question.png](visual-references/VIS-35-turn-off-question.png) | New dialog; blue Turn off; focus on Cancel |
| VIS-36 | Off | `connected` | 1440 × 1000 | [VIS-36-off.png](visual-references/VIS-36-off.png) | Card line; one line on the page |
| VIS-37 | Remove asks | `connected` | 1440 × 1000 | [VIS-37-remove-question.png](visual-references/VIS-37-remove-question.png) | The text for this extension |
| VIS-38 | A node in Docker | context `electron_external` | 1440 × 1000 | [VIS-38-not-available-docker.png](visual-references/VIS-38-not-available-docker.png) | Not available and why |
| VIS-39 | Windows | `autobyteus.prototype.computerEngine` = `windows` | 1440 × 1000 | [VIS-39-not-available-windows.png](visual-references/VIS-39-not-available-windows.png) | Not available and why |
| VIS-40 | Workspace menu on the computer that shares | `mac_disk_sharing` | 1440 × 1000 | [VIS-40-workspace-menu-own-share.png](visual-references/VIS-40-workspace-menu-own-share.png) | "This computer · path" |
| VIS-41 | Workspace menu, share not usable now | `folder_permission` | 1440 × 1000 | [VIS-41-workspace-menu-not-usable.png](visual-references/VIS-41-workspace-menu-not-usable.png) | The reason in the place of the path |
| VIS-42 | Copied | `connected` | 1440 × 1000 | [VIS-42-copied.png](visual-references/VIS-42-copied.png) | "Copied" for 1.6 s in the place of Copy path |
| VIS-43 | Two connected shares | `two_connected` | 1440 × 1000 | [VIS-43-two-connected.png](visual-references/VIS-43-two-connected.png) | Sorted by name; card counts them |
| VIS-44 | Not copied | `connected` | 1440 × 1000 | [VIS-44-not-copied.png](visual-references/VIS-44-not-copied.png) | Message; the path is selected |
| VIS-50 | Form on a phone | `mac_disk` | 390 × 1240, 2x | [VIS-50-390-form.png](visual-references/VIS-50-390-form.png) | Two lines of room under Name |
| VIS-51 | Disk button on a phone | `mac_disk` | 390 × 1240, 2x | [VIS-51-390-disk-button.png](visual-references/VIS-51-390-disk-button.png) | As the desktop reference, in this layout |
| VIS-52 | Password window closed, on a phone | `mac_disk` | 390 × 1240, 2x | [VIS-52-390-one-step-closed.png](visual-references/VIS-52-390-one-step-closed.png) | As the desktop reference, in this layout |
| VIS-53 | Sharing on a phone | `mac_disk` | 390 × 1240, 2x | [VIS-53-390-sharing.png](visual-references/VIS-53-390-sharing.png) | Each detail has its label above it |
| VIS-54 | Connected on a phone | `connected` | 390 × 1240, 2x | [VIS-54-390-connected.png](visual-references/VIS-54-390-connected.png) | Row actions below the text |
| VIS-55 | Workspace menu on a phone | `connected` | 390 × 1240, 2x | [VIS-55-390-workspace-menu.png](visual-references/VIS-55-390-workspace-menu.png) | As the desktop reference, in this layout |
| VIS-56 | macOS refuses the folder, on a phone | `folder_permission` | 390 × 1240, 2x | [VIS-56-390-folder-not-allowed.png](visual-references/VIS-56-390-folder-not-allowed.png) | As the desktop reference, in this layout |
| VIS-57 | Permission taken away, on a phone | `mac_disk_not_allowed` | 390 × 1240, 2x | [VIS-57-390-not-allowed-while-sharing.png](visual-references/VIS-57-390-not-allowed-while-sharing.png) | As the desktop reference, in this layout |
| VIS-58 | Name in use, on a phone | `same_name` | 390 × 1240, 2x | [VIS-58-390-same-name.png](visual-references/VIS-58-390-same-name.png) | As the desktop reference, in this layout |
| VIS-59 | The one step on Linux, on a phone | `installed`, linux-box | 390 × 1240, 2x | [VIS-59-390-linux-one-step.png](visual-references/VIS-59-390-linux-one-step.png) | The command scrolls sideways in its box |
| VIS-60 | Form in Chinese | `mac_disk` | 1440 × 1000 | [VIS-60-zh-form.png](visual-references/VIS-60-zh-form.png) | As the desktop reference, in this layout |
| VIS-61 | Connected in Chinese | `connected` | 1440 × 1000 | [VIS-61-zh-connected.png](visual-references/VIS-61-zh-connected.png) | As the desktop reference, in this layout |
| VIS-62 | Sharing in Chinese | `mac_disk_sharing` | 1440 × 1000 | [VIS-62-zh-sharing.png](visual-references/VIS-62-zh-sharing.png) | As the desktop reference, in this layout |
| VIS-63 | Share refused by macOS, Chinese, phone | `mac_disk_permission` | 390 × 1240, 2x | [VIS-63-390-zh-share-not-allowed.png](visual-references/VIS-63-390-zh-share-not-allowed.png) | As the desktop reference, in this layout |
| VIS-64 | Connected, Chinese, phone | `connected` | 390 × 1240, 2x | [VIS-64-390-zh-connected.png](visual-references/VIS-64-390-zh-connected.png) | As the desktop reference, in this layout |

Numbers 45 to 49 are not used.

## Linked UI Reference Evidence

- **Run:** `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm dev --port <port>` in the design repository.
- **Open:** set local storage `autobyteus.prototype.context` = `electron_internal`, `autobyteus.prototype.scenario` = `nodes_user`, `autobyteus.prototype.sharedFs` = the starting state; reload; `/settings?section=extensions` → Shared File System → Show settings. The runbook (`ui-reference-runbook.md`, section shared-file-system-834) lists all starting states.
- **linux-box's window:** Nodes → linux-box → Open. Its terminal: `/computers/terminal`.
- **Reset:** remove `autobyteus.prototype.sharedFsWorld`, or change the starting state.
- **Ticket record:** `product-ticket.md` in this folder: every decision by round, and the findings for engineering (F1 to F4).
- **Checked:** scripted click-throughs on the merged version, at 1440 and 390 px, English and Chinese, every state above; no page errors, no sideways scrolling.
- **Not checked:** a real phone, Safari, real touch.

## Implementation Fidelity Boundary

- **Must be the same:** the texts, the order of the parts and fields, which actions show in which state, the focus rules, and that everything in UXJ-004 comes back by itself.
- **Not prescribed:** the simulation, its delays, polling and data shapes; the names of files and test ids.
- **May vary:** names, disks and sizes; the wording of log lines; the operating system's own windows; the setup command's path and name.
- **Existing constraints:** the page is an extension page in its sandboxed frame: no form submission, no browser dialogs, web links only.

## Out Of Scope

- Other people's nodes, Docker nodes, Windows, sync and backup, file locking, the technical design and the build.
- A button that opens System Settings: a page can open web links only.
- A permanent hint about pairing below a list that has shares.

## Open Decisions And Risks

| ID | Open point | Consequence for the UI |
| --- | --- | --- |
| O-1 | **"It goes on by itself" after the user allows the disk or folder in System Settings is not proven.** It will be tested with the real signed app | if AutoByteus must be restarted, only these sentences change: the amber box ("Sharing goes on by itself.") and the row ("it goes on by itself") for "not allowed by macOS" |
| O-2 | **Not verified: the wording of macOS's questions** ("“AutoByteus” would like to access files on a removable (network) volume.") | none; it is macOS's window |
| O-3 | **Not verified: that macOS asks only once** and refuses silently after Don't Allow | if macOS asks again, Try again simply leads to its question |
| O-4 | **Not verified: when macOS asks.** It may ask earlier than on Share, for example when the folder is checked or its free space is read | the refusal should still show in the form, above the button |
| O-5 | The path in System Settings was not checked against every supported macOS version | the sentence must match what the user finds there |

Proven by the Solution Designer and no longer open: the password is needed only once, a restart included; reconnecting by itself; two Macs and the storage Mac writing at the same time.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed to define the approved experience has an applicable final visual reference: `Yes`, except "no answer" (one line of text, no picture)
- Every section covers the affected scope or is marked: `Yes`
- Recorded values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality, without placeholders, clipping, overlap or drift: `Yes`
- Every visible detail is requirements-defining unless stated otherwise: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Artifact and visual-reference paths agree with this specification: `Yes`
