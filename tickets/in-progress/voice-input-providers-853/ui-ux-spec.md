# UI/UX Specification: Voice Input's settings with transcription providers (voice-input-providers-853)

## Status And User Confirmation

- Status: `Approved` (revision 2: the Solution Designer's review for consistency and logical flow)
- Request / ticket: `voice-input-providers-853` (engineering package `voice-input-transcription-853`, task autobyteus-853)
- Related requirements revision ID: SR-004; design revision SR-005 (engineering package commit `83149eed88`, which adopts this revision's messages and the `nodeName` field in C-4, C-5 and C-6)
- IDs: UC-001, UC-003, UC-004, UC-005, UC-009, UC-012, UC-013, UC-014; REQ-002, REQ-004, REQ-005, REQ-011, REQ-012, REQ-018, REQ-019; AC-002, AC-005, AC-006, AC-007, AC-010, AC-011, AC-018
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL: `http://127.0.0.1:3853/settings?section=extensions`; on the user's tailnet devices `https://normys-macbook-pro.tail0347f8.ts.net:8450/settings?section=extensions`
- Explicit user-confirmation reference: revision 1 approved by the Solution Designer (run `solution_designer_e7ba4b3261bd4ae495334644d4fb1eb3`), 2026-12-16, under the founder's standing word. Revision 2 approved by the same run, 2026-12-16: "Consistent. Revision 2 (design/voice-input-providers-853 at 4a890602) resolves F1 to F5 and adds server-stopped and enter-server as agreed, so it is approved."
- Final check date: 2026-12-16

## Repository And Baseline Provenance

- Source repository: `AutoByteus/autobyteus-workspace` (`autobyteus-web`); Voice Input's page: `AutoByteus/autobyteus-extensions` (`voice-input/ui/index.html`, 1.0.0 at `88c44e8`)
- Selected surface: Settings → Extensions, Voice Input's card
- Pinned source revision: `origin/personal` `253308e508` (the touched UI files are unchanged since `b54f904a43`, compared)
- UI reference: revision 2 commit `4a890602`, merged with `personal` `a2ce51a1` (run settings only, no shared files); on `personal`
- Ticket folder: `tickets/done/voice-input-providers-853/`
- Baseline report: `ui-baseline-report.md` (repository root) plus the accepted design tickets on `personal`

## Problem And Design Rationale

- **Problem.** Voice Input runs only where its bundled speech model runs. It becomes a small extension on every node, and each node's owner must say where recordings are transcribed, see whether that works now, and, on a computer that runs a server, let other computers use it.
- **One status, at the top of the page.** Ready, Getting ready, Not ready yet or Not ready, with a sentence and the one action that helps. The card does not repeat it while its settings are open.
- **The page's word never disagrees with the card's pill.** While Voice Input cannot take a recording the word is "Not ready", with "yet" and a spinner while it is downloading or checking. "Getting ready" shows only while the model loads, when the pill is already On.
- **"This computer" only ever means the computer you sit at.** In another node's window the page says that node's name. Texts the node sends, and the card description, say "node".
- **Two choices, each with its own settings inside it.** "This computer" and "A transcription server". Opening a choice saves nothing; its button saves. So the owner can read what a choice means (1.8 GB download, what is kept, what other computers lose) before acting.
- **"A transcription server", not "endpoint".** One plain name for the thing, used on the page, in messages and in the help line.
- **A button shows only when it does something.** No disabled Save; no Save until something changed.
- **Consequences are asked about where they happen.** Turning sharing off and making a new key confirm inline (the frame forbids browser dialogs), because both cut off other computers.
- **Rejected:** tabs or a select for the choice (they hide one of the two and its reason for being unavailable); saving on selecting a radio (a stray click would start a 1.8 GB download or drop a saved key); a separate "connect" wizard (four fields do not need one).

## Scope And Experience Goal

- **Actor:** a node's owner, in the desktop app (Settings → Extensions of that node's window).
- **Goal:** choose where this node's recordings are transcribed, and know it works.
- **Observable success:** this Mac allows other computers; the Docker node's owner enters the Mac's address and key; both show Ready.
- **In scope:** Voice Input's page; the card description; the Remove text; the card's status line; the microphone panel's placement and one line; the note on another node's Extensions page; two places that said the speech model was starting; the node's name sent to the page.
- **Non-goals:** the phone app; desktop recording and composer layout; named cloud presets; other extensions.

## Related Requirements And Acceptance Criteria

| ID | UI obligation | Where |
| --- | --- | --- |
| REQ-002, UC-001, UC-012 | one provider per node, chosen by its owner | UIS-001, UIS-002 |
| REQ-003/UC-003, AC-011 | this computer: download, progress, unavailable with reason | UIS-002 |
| REQ-004, UC-004, UC-013, AC-006, AC-007 | off by default; addresses, key, New key | UIS-003 |
| REQ-005, REQ-018, UC-005, AC-005 | status with reason; the choice is never switched for the owner | UIS-001 |
| REQ-011, AC-010 | key only on request; plain http refused for public addresses | UIS-003, UIS-004 |
| REQ-012, AC-002 | where recordings go, language, status | UIS-001 |
| REQ-019, UC-014, AC-018 | microphone panel only on this computer's own node | UIS-006 |
| UC-009 | change language, provider, address, key, model | UIS-002 to UIS-005 |

## Visual Language

- **Preserved:** AutoByteus's extension card (header, pill, switch, description, footer), today's page styles (system font, 14 px body, 12 px hints, `#d1d5db` inputs, blue `#2563eb` primary), the microphone panel.
- **Layout (top to bottom):** status · "Where recordings are transcribed" (one bordered group, radius 10 px, two options divided by a `#e5e7eb` line; the open option's settings indented 40 px, 14 px below 420 px) · a divider · Language. Page width at most 640 px; 20 px between blocks.
- **Status colors:** ready = green dot `#22c55e`, gray-700 text, no box; getting ready and not ready yet = blue box (`#eff6ff`, border `#bfdbfe`, text `#1e3a8a`) with a spinner; not ready = amber box (`#fffbeb`, border `#fde68a`, text `#78350f`) with an amber dot.
- **Controls:** the sharing switch is the card's switch (44 × 24 px). Text actions (Show, Copy, Change, Remove, New key, Undo) are blue text buttons. "Turn off" is red; confirmations are amber boxes.
- **Secrets:** a saved key is eight bullets until Show; a shown key is monospace 12 px and wraps.

| Component | Purpose | States | UI reference |
| --- | --- | --- | --- |
| Status | say whether dictation works, and why not | ready, getting ready, not ready yet (with a bar while downloading), not ready (with Try again / Check again) | `prototype/extensions/pages/voice-input/index.html` `#status` |
| Choice group | pick where recordings are transcribed | none chosen, one saved, other one open ("In use" on the saved), this computer unavailable | `#option-here`, `#option-server` |
| This computer | download; what is kept; sharing | to download, to switch back, downloaded | `#here-details` |
| Sharing | allow other computers | off, restarting, on, key shown, turn-off confirm, new-key confirm | `.sharing` |
| Server form | address, key, model | new, saved, editing, key change/removal, another address, refused, saving | `#server-details` |
| Language | as today, moved to the bottom | saving, saved, error | `.language` |

## Journey Inventory

| Journey | Start | Goal | Completion |
| --- | --- | --- | --- |
| UXJ-001 Set up this computer | just installed: Not ready, nothing chosen | transcribe here | Ready · Recordings are transcribed on this computer. |
| UXJ-002 Allow other computers | ready on this computer | give another node an address and key | addresses and key copied |
| UXJ-003 Use a transcription server | Docker node (no build), just installed | transcribe on the Mac, own server or a service | Ready · Recordings go to {host}. |
| UXJ-004 Something is wrong | Not ready | know why and fix it | Ready |
| UXJ-005 Change or leave | ready | switch back, stop sharing, replace a key, turn off, remove | the new state |

## Journey Details

- **UXJ-001.** Install → card "Not ready · Choose where recordings are transcribed." → Show settings → open "This computer" (nothing is saved) → **Download and use this computer** → Not ready yet, with a moving bar and the download sentence → Getting ready · the speech model is loading (pill On) → Ready. Microphone buttons appear (existing rule). In another node's window the same steps name the node: **Download and use linux-box**. (VIS-002 to VIS-005, VIS-001, VIS-032, VIS-033)
- **UXJ-002.** Turn on "Allow other computers to use this computer" → "Restarting the server…" → addresses (one per network address), key hidden → Copy an address, Copy the key (the key stays hidden). (VIS-007, VIS-008)
- **UXJ-003.** In the Docker node's window: the choice "docker" is unavailable with the reason; "A transcription server" is already open and the status says "Enter the address of a transcription server." → address, key, model (only if needed) → **Use this server** → Not ready yet · checking {host} → Ready. A wrong key: Not ready · The transcription server refused the key. → **Change** → the right key → Enter. No microphone panel in this window. (VIS-019, VIS-020, VIS-024)
- **UXJ-004.** See State Behavior.
- **UXJ-005.** Switching from a server to this computer says "The server's address and key are not kept." Switching from a shared computer to a server says "Other computers will no longer be able to transcribe on this computer. Allowing them again makes a new address and key." The downloaded files stay ("Already downloaded. Kept until you remove Voice Input."). (VIS-012)

## Screen And Surface Specification

| ID | Surface | Contents and primary action | Visual |
| --- | --- | --- | --- |
| UIS-001 | Page top: status | status word · sentence; bar while downloading; Try again (this computer) or Check again (server) when not ready and something is chosen | VIS-001, 004, 006, 015, 016, 017, 031 |
| UIS-002 | This computer (another node's window: the node's name) | sub-line; to download: **Download and use this computer** / **Use this computer**; downloaded and in use: "Downloaded" (Transcription server {version}; Speech model {name} (English and Chinese)) | VIS-001, 003, 012, 032 |
| UIS-003 | Allow other computers (only when this computer is in use and downloaded) | switch; Addresses with Copy; Key with Show, Copy, New key; the help line | VIS-007 to 010, 033 |
| UIS-004 | A transcription server | Server address; Key; Model; **Use this server** (switching) or **Save** + Cancel (editing), shown only when something changed | VIS-012, 013, 014, 018 |
| UIS-005 | Language | unchanged control, below the choices | VIS-001 |
| UIS-006 | Card around the page (AutoByteus) | description; status line only while settings are closed and Voice Input is on, ending at the current status; microphone panel on this computer's own node only | VIS-021, 022 |
| UIS-007 | Extensions page of another node | the note under the cards | VIS-024 |
| UIS-008 | Remove dialog | new text | VIS-023, 030 |

## Interaction And State Transitions

| ID | From | Trigger | Immediate feedback | Result |
| --- | --- | --- | --- | --- |
| TR-001 | any | select the other radio | its settings open; "In use" marks the saved one | nothing saved |
| TR-002 | this computer not in use | Download and use this computer / Use this computer | button "Saving…" | `setProvider this-computer`; Getting ready → Ready |
| TR-003 | sharing off | turn the switch on | "Restarting the server…", status "the speech model is loading" | addresses and key |
| TR-004 | sharing on | turn the switch off | confirmation; focus on Cancel | Turn off → `setSharing false` (port and key forgotten); Cancel or Esc → nothing |
| TR-005 | sharing on | New key | confirmation; focus on Cancel | Make new key → `newApiKey`; a shown key hides |
| TR-006 | sharing on or saved server key | Show / Hide | `revealApiKey`; button says Hide | key visible / hidden |
| TR-007 | sharing on | Copy (key or address) | "Copied" for 2 s; if the clipboard is refused: the value is selected, "Press ⌘C to copy" / "Press Ctrl+C to copy" | clipboard |
| TR-008 | server form changed | Use this server / Save / Enter | "Saving…" | refused: reason under the address, focus on it; saved: Not ready yet · checking → Ready or Not ready |
| TR-009 | saved key | Change / Keep the saved key / Remove / Undo | the key row changes; focus follows | applied only on Save |
| TR-010 | saved key, address now of another origin | typing | note "The saved key belongs to {host}, so it is not sent to the new address." and an empty key field | saving sends the typed key, or none |
| TR-011 | editing | Cancel | form returns to the saved values | nothing saved |
| TR-012 | Not ready | Try again / Check again | Getting ready or Not ready yet | same choice saved again; sharing kept |
| TR-013 | any | the page re-reads (1 s while getting ready, else 4 s) | status and card update; unsaved input is kept | — |
| TR-014 | settings just closed, or open | the status changes | the card shows its pill and, closed, its status line | the card catches up within one 4 s read of the list; no finished "loading" or "checking" line stays |
| TR-015 | this computer listening | its server ends unexpectedly | Voice Input restarts it once by itself: Getting ready · the speech model is loading | Ready again; if it ends again within 10 minutes: Not ready · stopped, with Try again (sharing kept) |

## State Behavior

| State | Trigger | Presentation and copy (EN, desktop's own node) | Card pill | Actions | Visual |
| --- | --- | --- | --- | --- | --- |
| Loading | first read | "Loading…" | — | — | — |
| Off | switch off | "Voice Input is off. Turn it on to change its settings."; no status line on the card | Off | card switch | VIS-022 |
| Nothing chosen | new install | Not ready · Choose where recordings are transcribed. | Not ready | open a choice | VIS-002 |
| Nothing chosen, no build here | e.g. Linux ARM64 container | Not ready · Enter the address of a transcription server. The choice is unavailable: "Not available: there is no build for this computer (or the node's name). It needs macOS, Linux x86-64 or Windows x64." The server option is open | Not ready | enter a server | VIS-019 |
| Downloading | first use | Not ready yet · Downloading the transcription server and speech model, about 1.8 GB. This happens once and takes a few minutes. + moving bar | Not ready | switch choice | VIS-004 |
| Loading the model | after download, turn on, restart | Getting ready · The speech model is loading. (dictation waits and works) | On | all | VIS-005 |
| Ready, this computer | — | Ready · Recordings are transcribed on this computer. | On | all | VIS-001 |
| Checking a server | after save, Check again | Not ready yet · Checking {host}… | Not ready | edit | VIS-017 |
| Ready, server | check passed | Ready · Recordings go to {host}. | On | edit | VIS-014, 020 |
| Download failed | — | Not ready · The download did not finish: the connection was lost. | Not ready | Try again | VIS-006 |
| Port in use | start with sharing | Not ready · The transcription server could not start: port {n} is in use by another program. + "If another program keeps the port, turn “Allow other computers” off and on. Other computers then need the new address and key." | Not ready | Try again; switch off/on | VIS-011 |
| Other start failure | — | Not ready · The transcription server could not start: {the server's own line}. | Not ready | Try again | — (not scripted) |
| Server stopped | ended twice within 10 minutes | Not ready · The transcription server stopped: {its last error line}. | Not ready | Try again (restarts, keeps sharing); off and on | VIS-031 |
| Unreachable | — | Not ready · The transcription server at {host} cannot be reached. | Not ready | Check again; edit | VIS-015 |
| Key refused | — | Not ready · The transcription server refused the key. | Not ready | Change; Check again | VIS-016 |
| Other answer to the check | — | Not ready · The transcription server answered HTTP {n}. | Not ready | Check again; edit | — (not scripted) |
| Public http | Save | under the address: "Plain http is only for private network addresses: use https." | unchanged | correct it | VIS-013 |
| No network | sharing on, no address | "This computer has no network address right now." | unchanged | — | — (not scripted) |

## Content, Labels, Validation, And Feedback

### The page's own texts

| English | 简体中文 |
| --- | --- |
| Loading… | 正在加载… |
| Voice Input is off. Turn it on to change its settings. | 语音输入已关闭。请先开启，再更改设置。 |
| Ready / Getting ready / Not ready yet / Not ready | 就绪 / 准备中 / 尚未就绪 / 未就绪 |
| Recordings are transcribed on this computer. | 录音在这台电脑上转写。 |
| Try again / Check again | 重试 / 重新检查 |
| If another program keeps the port, turn “Allow other computers” off and on. Other computers then need the new address and key. | 如果端口一直被其他程序占用，请先关闭再开启“允许其他电脑”。之后其他电脑需要使用新的地址和密钥。 |
| Where recordings are transcribed | 在哪里转写录音 |
| This computer / A transcription server / In use | 这台电脑 / 转写服务器 / 使用中 |
| Voice Input downloads the AutoByteus Transcription Server here: about 1.8 GB, once. | 语音输入会在这里下载 AutoByteus 转写服务器：约 1.8 GB，仅需一次。 |
| Uses the AutoByteus Transcription Server. | 使用 AutoByteus 转写服务器。 |
| Already downloaded. Kept until you remove Voice Input. | 已下载。移除语音输入前会一直保留。 |
| Not available: there is no build for this computer. It needs macOS, Linux x86-64 or Windows x64. | 不可用：没有适用于这台电脑的版本。需要 macOS、Linux x86-64 或 Windows x64。 |
| Another computer’s, your own, or a service such as OpenAI or Groq. | 其他电脑的、你自己的，或 OpenAI、Groq 等服务。 |
| Download and use this computer / Use this computer | 下载并使用这台电脑 / 使用这台电脑 |
| The server’s address and key are not kept. | 服务器的地址和密钥不会保留。 |
| Downloaded / Transcription server / Speech model / {model} (English and Chinese) | 已下载 / 转写服务器 / 语音模型 / {model}（英文和中文） |
| Allow other computers to use this computer | 允许其他电脑使用这台电脑 |
| Stop allowing other computers? | 停止允许其他电脑使用？ |
| They can no longer transcribe here. Turning this on again makes a new address and key. | 它们将无法再在这里转写。重新开启后会生成新的地址和密钥。 |
| Turn off / Cancel | 关闭 / 取消 |
| Restarting the server… | 正在重启服务器… |
| Addresses / This computer has no network address right now. | 地址 / 这台电脑目前没有网络地址。 |
| Key / Show / Hide / Copy / Copied / Press {⌘C or Ctrl+C} to copy | 密钥 / 显示 / 隐藏 / 复制 / 已复制 / 按 {⌘C 或 Ctrl+C} 复制 |
| New key | 新密钥 |
| Make a new key? | 生成新密钥？ |
| The current key stops working. Every other computer must enter the new one. / Make new key | 当前密钥将失效。其他每台电脑都必须输入新密钥。/ 生成新密钥 |
| To use this computer, another computer enters one of these addresses and the key under “A transcription server”. Anyone who has both can transcribe here while Voice Input is on. | 其他电脑在“转写服务器”中输入其中一个地址和密钥，即可使用这台电脑。知道地址和密钥的人，在语音输入开启时都可以在这里转写。 |
| Server address / Your recordings are sent to this address. | 服务器地址 / 你的录音会发送到这个地址。 |
| Enter an address that starts with https:// or http://. | 请输入以 https:// 或 http:// 开头的地址。 |
| Only if the server needs one / Enter the key | 仅当服务器需要时填写 / 输入密钥 |
| Change / Remove / Keep the saved key / Undo | 更改 / 移除 / 保留已保存的密钥 / 撤销 |
| The saved key is removed when you save. | 保存时将移除已保存的密钥。 |
| The saved key belongs to {host}, so it is not sent to the new address. | 已保存的密钥属于 {host}，因此不会发送到新地址。 |
| Model / Optional | 模型 / 选填 |
| A service usually needs one, for example gpt-4o-mini-transcribe at OpenAI. | 服务通常需要填写模型，例如 OpenAI 的 gpt-4o-mini-transcribe。 |
| Other computers will no longer be able to transcribe on this computer. Allowing them again makes a new address and key. | 其他电脑将无法再在这台电脑上转写。以后重新允许时，会生成新的地址和密钥。 |
| Use this server / Save / Saving… / Saved | 使用此服务器 / 保存 / 正在保存… / 已保存 |
| Language; Auto (English or Chinese) / English / Chinese; hint unchanged from today | 语言；自动（英文或中文）/ 英文 / 中文；说明沿用现有文字 |

Model names shown: `whisper-small-mlx` and `faster-whisper-small` both read "whisper-small".

### In another node's window

The app sends the page `{ locale, nodeName? }` when it loads; `nodeName` is there only in a window that is not the desktop's own node (the node's name in Nodes). With it, the page's sentences that name the computer say the node instead. Everything else is the same.

| English | 简体中文 |
| --- | --- |
| {node} (the choice's name) | {node} |
| Recordings are transcribed on {node}. | 录音在 {node} 上转写。 |
| Voice Input downloads the AutoByteus Transcription Server to {node}: about 1.8 GB, once. | 语音输入会把 AutoByteus 转写服务器下载到 {node}：约 1.8 GB，仅需一次。 |
| Not available: there is no build for {node}. It needs macOS, Linux x86-64 or Windows x64. | 不可用：没有适用于 {node} 的版本。需要 macOS、Linux x86-64 或 Windows x64。 |
| Download and use {node} / Use {node} | 下载并使用 {node} / 使用 {node} |
| Allow other computers to use {node} | 允许其他电脑使用 {node} |
| They can no longer transcribe on {node}. Turning this on again makes a new address and key. | 它们将无法再在 {node} 上转写。重新开启后会生成新的地址和密钥。 |
| {node} has no network address right now. | {node} 目前没有网络地址。 |
| To use {node}, another computer enters one of these addresses and the key under “A transcription server”. Anyone who has both can transcribe on {node} while Voice Input is on. | 其他电脑在“转写服务器”中输入其中一个地址和密钥，即可使用 {node}。知道地址和密钥的人，在语音输入开启时都可以在 {node} 上转写。 |
| Other computers will no longer be able to transcribe on {node}. Allowing them again makes a new address and key. | 其他电脑将无法再在 {node} 上转写。以后重新允许时，会生成新的地址和密钥。 |

### What Voice Input must send (status and refusals)

`status` is `{ready, state, reason: {code, host?, port?, httpStatus?}, message}` (C-4, C-5). None of these says "this computer": the node does not know which window reads it. The card shows `message` as sent. The page also shows it as sent in English, with two differences: it words `ready-here` itself so it can name the computer, and it drops the "Getting ready: " that begins the `loading` message, which its status word already says. In a Chinese app the page translates by `reason.code` and its fields, and shows `message` for a code it does not know. For the three failures that read "<what happened>: <detail>" (`prepare-failed`, `start-failed`, `server-stopped`) it translates what happened and shows the detail as sent; the one detail it translates is a lost connection. Refusals carry no code and are recognized by their sentence.

| Condition | `state` / `ready` | `reason.code` | Message (the node's) | 简体中文 (the page's) |
| --- | --- | --- | --- | --- |
| nothing chosen | notReady / false | `none-chosen` | Choose where recordings are transcribed. | 请选择在哪里转写录音。 |
| nothing chosen, no build on this node | notReady / false | `enter-server` | Enter the address of a transcription server. | 请输入转写服务器的地址。 |
| downloading/preparing | gettingReady / false | `preparing` | Downloading the transcription server and speech model, about 1.8 GB. This happens once and takes a few minutes. | 正在下载转写服务器和语音模型，约 1.8 GB。仅需一次，需要几分钟。 |
| starting, also the one automatic restart | gettingReady / true | `loading` | Getting ready: the speech model is loading. | 正在加载语音模型。 |
| listening | ready / true | `ready-here` | Recordings are transcribed on this node. | 录音在这台电脑上转写。 (or on {node}) |
| preparation failed | notReady / false | `prepare-failed` | The download did not finish: {reason}. | 下载未完成：{reason} |
| port taken | notReady / false | `port-in-use` (`port`) | The transcription server could not start: port {n} is in use by another program. | 转写服务器无法启动：端口 {n} 被其他程序占用。 |
| other start failure | notReady / false | `start-failed` | The transcription server could not start: {its own line}. | 转写服务器无法启动：{its own line} |
| ended again within 10 minutes | notReady / false | `server-stopped` | The transcription server stopped: {its last error line}. | 转写服务器已停止：{its last error line} |
| server, not checked since saved | gettingReady / false | `checking` (`host`) | Checking {host}… | 正在检查 {host}… |
| server, check passed | ready / true | `ready-server` (`host`) | Recordings go to {host}. | 录音将发送到 {host}。 |
| unreachable | notReady / false | `unreachable` (`host`) | The transcription server at {host} cannot be reached. | 无法连接到 {host} 的转写服务器。 |
| key refused | notReady / false | `key-refused` | The transcription server refused the key. | 转写服务器拒绝了密钥。 |
| other answer to the check | notReady / false | `server-answered` (`httpStatus`) | The transcription server answered HTTP {n}. | 转写服务器返回了 HTTP {n}。 |
| refused save: public http | — | — | Plain http is only for private network addresses: use https. | 明文 http 只能用于私有网络地址：请使用 https。 |
| refused: no build | — | — | This node has no build of the transcription server. | 这个节点没有可用的转写服务器版本。 |

`{host}` is the address's host and port as the owner typed them.

Dictation errors (shown by the desktop composer, C-3) use the same name: "The recording is too long for the transcription server.", "The transcription server is busy: try again.", "The transcription server failed (HTTP {n}).", or the server's own message.

### AutoByteus texts

| Key | English | 简体中文 |
| --- | --- | --- |
| catalog description | Dictate instead of typing. Speech becomes text on the node itself, or on a transcription server you choose. Transcribing on the node downloads about 1.8 GB once. | 用说话代替打字。语音在节点上，或在你选择的转写服务器上转成文字。在节点上转写需要一次性下载约 1.8 GB。 |
| `extensions.remove.text.voice-input` | This deletes Voice Input from {{node}}: its settings and key, and the transcription server and speech model if it downloaded them. Until you set it up again, dictation through {{node}} stops, also for other computers that transcribe with it. Your microphone choice stays. | 这会从 {{node}} 删除语音输入：它的设置和密钥，以及下载过的转写服务器和语音模型（如有）。在重新设置之前，通过 {{node}} 的听写会停止，使用它转写的其他电脑也一样。你的麦克风选择会保留。 |
| `extensions.page.voiceOnThisNode` (new; another node that offers Voice Input) | Voice Input on {{node}} is used by phones connected to it. In this app, the microphone buttons in every window use the Voice Input of this computer’s own node. | {{node}} 上的语音输入供连接到它的手机使用。在本应用中，所有窗口的麦克风按钮都使用本电脑自身节点的语音输入。 |
| `extensions.voice.notReadyToTest` (new; on but not ready) | Voice Input is not ready yet. See its status above. | 语音输入尚未就绪。请查看上方的状态。 |
| `extensions.voice.firstNote` and the composer's slow note `voiceInput.status.slow` | Still transcribing. The first recording after a pause can take up to 30 seconds. | 仍在转写。停用一段时间后的第一段录音最多可能需要 30 秒。 |
| `extensions.voice.outcomeDescription.noSpeech` | The recording was silent or very quiet. | 录音是静音或声音极小。 |
| `extensions.voice.outcomeDescription.emptyTranscript` | Audio was recorded, but no text came back. | 已录到音频，但没有返回文字。 |

A node that does not offer Voice Input (older AutoByteus) keeps today's note (`extensions.page.voiceElsewhere`).

### Form And Input Validation

| Field | Required | Rule | When | Message |
| --- | --- | --- | --- | --- |
| Server address | yes | starts with `http://` or `https://` and has a host (page) | on save | Enter an address that starts with https:// or http://. |
| Server address | — | plain http only to private network addresses, this node's own loopback included (Voice Input) | on save | Plain http is only for private network addresses: use https. |
| Key | no | a saved key is kept only for the same origin (scheme, host, port); the page says so and Voice Input enforces it (REQ-011) | while typing the address; on save | The saved key belongs to {host}, so it is not sent to the new address. |
| Model | no | — | — | — |

## Responsive And Platform Behavior

| Context | Change |
| --- | --- |
| below 420 px of page width | the open option's indent is 14 px; "Downloaded" facts stack; rows of text actions wrap |
| Windows / Linux | "Press Ctrl+C to copy" |
| another node's window | no microphone panel; the note of UIS-007; the node's name instead of "this computer" |
| phone app | unchanged; the page is never shown there |

## Accessibility And Keyboard Behavior

- Target: the product's existing level.
- The choices are a radio group in a fieldset named "Where recordings are transcribed"; each radio is described by its sub-line. The sharing control is `role="switch"` with `aria-checked`, named by its label.
- Confirmations are `role="alertdialog"` with a title and text; focus goes to Cancel, Esc cancels, focus returns to the control that opened them. After Turn off and New key, focus returns to the switch or to New key.
- After a button that disappears (download, save, try again) focus moves to the chosen radio. Change, Remove, Undo and Keep move focus to what replaced them. A refused save focuses the address, which is `aria-invalid` with the reason as `role="alert"`.
- Status is `role="status"` (polite), rewritten only when it changes; the download bar is `role="progressbar"` named "Downloading".
- Show, Hide, Copy and each address's Copy have descriptive names ("Show the key", "Copy http://…").
- Enter in a server field saves.

## Motion And Transitions

- Spinner 1 s linear; download bar slides, 1.4 s; switch knob 150 ms (as the card's).
- Reduced motion: the spinner and the bar stand still (bar faded, full width).

## Data, Contract, And Mock Boundaries

| Boundary | Reference behavior | Production |
| --- | --- | --- |
| C-5 actions, C-4 status | `prototype/voice-input/voiceWorld.mjs` answers per node, shared between tabs through localStorage; download 9 s, loading 4.5 s, check 1.4 s. It does not script a start failure, an "answered HTTP" check or the one automatic restart | Voice Input 2.0.0 |
| Addresses, keys, hosts, error lines | invented (`100.88.10.10`, `192.168.2.10`, `100.88.30.30`, `192.168.2.50`, `192.168.2.25`, `sk-example-…`, `RuntimeError: out of memory.`) | real |
| Node window | Nodes → Open on docker or linux-box opens a tab (`plugins/0.node-window.client.ts`) | the desktop's node window |
| Node's name | `ExtensionPageFrame.vue` sends `nodeName` with the language | the same, in the extension page bridge |
| Page frame | `srcdoc` for this page so Copy works, as from a node | served by the node |
| Card follows page | the list is read every 4 s while the Extensions page is open (1 s while an install, update or start runs), as engineering's design says | the same |

### Design needs, resolved in SR-004

1. **Status shape:** `status.state` and `status.reason.code` are in C-4 and C-5.
2. **Messages:** SR-004 adopted revision 1's messages word for word; revision 2 changes the ones listed under it. Dictation errors say "transcription server". Code keeps the name `provider`.
3. **This computer again:** `setProvider {kind:"this-computer"}` while in use keeps the sharing port and key; it resumes a failed preparation, restarts a server that failed to start, and does nothing while it starts or listens.
4. **Check again:** saving a server always checks at once.
5. **Saved key and another address:** Voice Input also keeps it only for the same origin.
6. **AutoByteus web:** the card rules, the note for another node, the panel's not-ready line and the wording fixes are in the design's change scope. Revision 2 adds one optional field to the page bridge, `nodeName` in the locale message.
7. **Unknown model:** UC-001 now says it fails at dictation with the server's own message.
8. **Folder row:** dropped.
9. **1.8 GB:** an upper bound (ASM-003), to be measured on linux-x64; the wording is revisited if the result differs by more than half.
10. **The card's status line** stays English in a Chinese app, as for every extension.

### Revision 2: the review for consistency and logical flow

| Finding | Resolution | Visual |
| --- | --- | --- |
| F1 "this computer" meant two computers in another node's window | the page says the node's name (`nodeName`); node messages and the description say "node" | VIS-019, 032, 033 |
| F2 pill "Not ready" against page "Getting ready" | "Not ready yet" while `ready` is false; "Getting ready: " dropped from the downloading and checking messages | VIS-004, 017 |
| F3 "Choose…" with nothing to choose | `enter-server`: "Enter the address of a transcription server." | VIS-019 |
| F4 switching away from a shared computer | the warning also says a new address and key follow | VIS-012 |
| F5 turning Voice Input off stops other computers | the help line says "while Voice Input is on" | VIS-007 |
| Architecture review: a server that ends | `server-stopped`, Try again | VIS-031 |

## Final Visual Reference Inventory

Approved images of revision 2. Revision 1's images are in `personal` at `02336c30`.

| Visual ID | State | Journey / surface | Width, language | Image path |
| --- | --- | --- | --- | --- |
| VIS-001 | Ready on this computer (own node: card, page, microphone panel) | UXJ-001 · UIS-001, 002, 006 | 1440, en | `visual-references/VIS-001-ready-this-computer-1440-en.png` |
| VIS-002 | Nothing chosen | UXJ-001 · UIS-001 | 1440, en | `visual-references/VIS-002-nothing-chosen-1440-en.png` |
| VIS-003 | This computer opened, before download | TR-001 · UIS-002 | 1440, en | `visual-references/VIS-003-download-offer-1440-en.png` |
| VIS-004 | Downloading | UXJ-001 · State "Downloading" | 1440, en | `visual-references/VIS-004-downloading-1440-en.png` |
| VIS-005 | Sharing just turned on: restarting, model loading | TR-003 | 1440, en | `visual-references/VIS-005-model-loading-restarting-1440-en.png` |
| VIS-006 | Download failed | UXJ-004 | 1440, en | `visual-references/VIS-006-download-failed-1440-en.png` |
| VIS-007 | Sharing on, key hidden | UXJ-002 · UIS-003 | 1440, en | `visual-references/VIS-007-sharing-on-1440-en.png` |
| VIS-008 | Key shown | TR-006 | 1440, en | `visual-references/VIS-008-key-shown-1440-en.png` |
| VIS-009 | Turn-off confirmation | TR-004 | 1440, en | `visual-references/VIS-009-turn-off-confirm-1440-en.png` |
| VIS-010 | New-key confirmation | TR-005 | 1440, en | `visual-references/VIS-010-new-key-confirm-1440-en.png` |
| VIS-011 | Port in use | UXJ-004 | 1440, en | `visual-references/VIS-011-port-in-use-1440-en.png` |
| VIS-012 | Switching from this computer to a server | UXJ-005 | 1440, en | `visual-references/VIS-012-switching-to-server-1440-en.png` |
| VIS-013 | Public http refused | TR-008 | 1440, en | `visual-references/VIS-013-public-http-refused-1440-en.png` |
| VIS-014 | Server ready, saved key | UIS-004 | 1440, en | `visual-references/VIS-014-server-ready-1440-en.png` |
| VIS-015 | Unreachable | UXJ-004 | 1440, en | `visual-references/VIS-015-unreachable-1440-en.png` |
| VIS-016 | Key refused | UXJ-004 | 1440, en | `visual-references/VIS-016-key-refused-1440-en.png` |
| VIS-017 | Checking a server | TR-012 | 1440, en | `visual-references/VIS-017-checking-1440-en.png` |
| VIS-018 | Another address: the saved key is not sent | TR-010 | 1440, en | `visual-references/VIS-018-key-kept-for-its-own-address-1440-en.png` |
| VIS-019 | Docker node's window: choose; no microphone panel | UXJ-003 | 1440, en | `visual-references/VIS-019-docker-node-choose-1440-en.png` |
| VIS-019 | Docker node's window: choose; no microphone panel | UXJ-003 | 1440, zh-CN | `visual-references/VIS-019-docker-node-choose-1440-zh.png` |
| VIS-020 | Docker node's window: ready | UXJ-003 | 1440, en | `visual-references/VIS-020-docker-node-ready-1440-en.png` |
| VIS-020 | Docker node's window: ready | UXJ-003 | 1440, zh-CN | `visual-references/VIS-020-docker-node-ready-1440-zh.png` |
| VIS-021 | Card with settings closed | UIS-006 | 1440, en | `visual-references/VIS-021-card-settings-closed-1440-en.png` |
| VIS-022 | Off | State "Off" | 1440, en | `visual-references/VIS-022-off-1440-en.png` |
| VIS-023 | Remove dialog | UIS-008 | 1440, en | `visual-references/VIS-023-remove-dialog-1440-en.png` |
| VIS-024 | Another node's note | UIS-007 | 1440, en | `visual-references/VIS-024-docker-node-voice-note-1440-en.png` |
| VIS-024 | Another node's note | UIS-007 | 1440, zh-CN | `visual-references/VIS-024-docker-node-voice-note-1440-zh.png` |
| VIS-025 | Sharing on | UIS-003 | 1440, zh-CN | `visual-references/VIS-025-sharing-on-1440-zh.png` |
| VIS-026 | Server ready, narrow | Responsive | 390, zh-CN | `visual-references/VIS-026-server-ready-390-zh.png` |
| VIS-027 | Sharing on, narrow | Responsive | 390, en | `visual-references/VIS-027-sharing-on-390-en.png` |
| VIS-028 | Server ready, narrow | Responsive | 390, en | `visual-references/VIS-028-server-ready-390-en.png` |
| VIS-029 | Port in use | UXJ-004 | 1440, zh-CN | `visual-references/VIS-029-port-in-use-1440-zh.png` |
| VIS-030 | Remove dialog | UIS-008 | 1440, zh-CN | `visual-references/VIS-030-remove-dialog-1440-zh.png` |
| VIS-031 | Server stopped | TR-015 | 1440, en | `visual-references/VIS-031-server-stopped-1440-en.png` |
| VIS-031 | Server stopped | TR-015 | 1440, zh-CN | `visual-references/VIS-031-server-stopped-1440-zh.png` |
| VIS-032 | linux-box's window: before download | UXJ-001 · UIS-002 | 1440, en | `visual-references/VIS-032-other-node-download-offer-1440-en.png` |
| VIS-032 | linux-box's window: before download | UXJ-001 · UIS-002 | 1440, zh-CN | `visual-references/VIS-032-other-node-download-offer-1440-zh.png` |
| VIS-033 | linux-box's window: sharing on | UXJ-002 · UIS-003 | 1440, en | `visual-references/VIS-033-other-node-sharing-1440-en.png` |
| VIS-033 | linux-box's window: sharing on | UXJ-002 · UIS-003 | 1440, zh-CN | `visual-references/VIS-033-other-node-sharing-1440-zh.png` |

Illustrative: node names, addresses, ports, keys, microphone names, version numbers, timings, error lines. A spinner and the download bar are caught mid-motion. A blue ring on a choice is the focus the page keeps there.

## Linked UI Reference Evidence

- Start: in a checkout of the design repository's `personal`, `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm exec nuxt dev --port 3853 --host 127.0.0.1`.
- Open `/settings?section=extensions`; in the browser console set `localStorage['autobyteus.prototype.context']='electron_internal'`, reload, open Voice Input's **Show settings**.
- Starting states: `localStorage['autobyteus.prototype.voice']` = `''` (ready) · `fresh` · `downloading` · `download_failed` · `sharing` · `port_in_use` · `server_stopped` · `openai` · `unreachable` · `key_refused` · `no_build`; reload.
- Chinese: `localStorage['autobyteus.localization.preference-mode']='zh-CN'`.
- Two computers: also `localStorage['autobyteus.prototype.scenario']='nodes_user'`; turn on sharing, then Nodes → Open on "docker" (no build) or "linux-box" (has one); in that tab: Settings → Extensions → Install → Show settings.
- Start over: change the `voice` seed, or remove `localStorage['autobyteus.prototype.voiceWorld.sr004']`.
- Ticket record: `product-ticket.md` beside this file.

## Implementation Fidelity Boundary

- **Preserve:** the layout, states, copy, when buttons show, confirmations, focus behavior, and the card rules.
- **Not prescriptive:** the simulation, the node-window plugin, `srcdoc`, how the card re-reads its list (TR-014 is what must hold), the page's code structure.
- **May vary:** fixture values; model and version names as the server reports them.

## Out Of Scope

- Percent progress, remaining time, cancelling a download.
- Deleting downloaded files without removing Voice Input.
- Choosing a model for this computer; service presets.

## Open Decisions And Risks

- No open product decision.
- 1.8 GB is not yet measured on linux-x64 (ASM-003).
- The card catches up within one 4 s read (TR-014), so its pill can differ from the page's word for up to that long at a change.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed to define the approved experience has an applicable visual: `Yes` (start failure, "answered HTTP", "no network address" and "Loading…" are one line of text in the shown layouts and have none)
- Every section covers the affected scope or is marked `Unchanged — follows baseline` or `N/A`: `Yes`
- Recorded visual, content, responsive, accessibility, and motion values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Visuals are production-quality and contain no unintended placeholders, generic starter styling, clipping, overlap, or visual drift: `Yes`
- Every visible detail is requirements-defining unless an explicit illustrative or permitted-variation entry says otherwise: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Design repository artifact and visual-reference paths agree with this specification: `Yes`
