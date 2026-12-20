# UI/UX Specification: Settings → Key Vault (vault-settings-779)

## Status And Approval

- Status: `Awaiting approval` (revision 14)
- Request / ticket: `vault-settings-779` (engineering package `autobyteus-779-vault-server`, Project Task autobyteus-779)
- Requirements and data contract: revision SR-009
- IDs: UC-001 to UC-007, UC-009 to UC-011, UC-014, UC-016, messages of UC-008; REQ-001 to REQ-007, REQ-010, REQ-012, REQ-015, REQ-017, REQ-018, and REQ-008's refusals and local network address; AC-001 to AC-005, AC-007 to AC-009, AC-012, AC-015, AC-017
- Approver: the Solution Designer, run `solution_designer_d2fc1b76505e43e0b75ed6187d108c97`, who checks the logic under the founder's standing rule
- Order of approval, set by the founder (2026-12-19): the Solution Designer reviews until it passes, then the founder reviews the running design. Final captures and integration wait for his acceptance.
- Approval reference: none yet. Revision 1 (`f44171d7`) was reviewed by the Solution Designer: structure kept, nine changes requested (`product-design-review-1.md` in the engineering package)

### Revision 2

| ID | Change | Rule | Visual |
| --- | --- | --- | --- |
| R2-1 | Going back to the own keys asks first (DEC-019); since revision 5 the button is **Disconnect** | 27 | VIS-078, VIS-086, VIS-089 |
| R2-2 | A newly connected node takes the only usable Gemini mode and web-search service; with several the owner chooses (DEC-018) | 11a, 11b, 11c | VIS-079, VIS-080, VIS-087 |
| R2-3 | Qwen's address and key are tested before saving (DEC-020) | 9b | VIS-081 to VIS-083, VIS-088 |
| R2-4 | Qwen's base URL may start with `http://` | 9b | VIS-082 |
| R2-5 | ~~Failed-turn card when the other node refuses this node's network~~: withdrawn in revision 12, sharing accepts every network | | |
| R2-6 | Agent Runtimes of another node no longer says "Status only."; no choice on a relayed node | 35a, 35b | VIS-058, VIS-084 |
| R2-7 | No model counts in the provider list | DC-17 | VIS-001 |
| R2-8 | No dot for Ollama. The gray dot now also says, for screen readers, "keys not known now" or "not included in the access key" | DC-07 | VIS-023 |
| R2-9 | VIS-034 is captured in a taller window. The 11 px were scrolling: the page scrolls until the new access key is visible | none | VIS-034 |
| R2-10 | Others lists a stored Claude login token | 22a | VIS-085 |

### Revision 3

Asked for by the founder in his review (2026-12-19): the English name is **Key Vault**, not Vault. It changes the menu item, the page title, **Open Key Vault**, every "Settings → Key Vault", and "key vault" inside sentences. Chinese stays 密钥库, which already means key vault. Addresses (`section=vault`), message keys and behavior stay the same.

Other English texts of the product that say vault change too, so that one thing has one name (DEC-021): `ui-copy.md`, "One name everywhere".

Also from the founder: the first tab is **API keys** (API 密钥), not Keys, because the key vault will hold more than API keys. The order is API keys, Others, Sharing: first what the key vault contains, then who uses it. Addresses stay. The label "Keys" in the access key form stays: it says which keys the access key covers, not the tab.

### Revision 4

From the founder's review of the key list (SR-011):

- **Rename by clicking the label,** as on the Nodes page (DEC-022): rule 9, VIS-007 to VIS-009.
- ~~No "Replace key" in any form (DEC-023)~~: withdrawn by SR-013, see revision 6. The "…" menu is gone; **Remove** is in the row. VIS-017 is dropped and its number is not used again.
- **"Added {date}"** instead of "Changed {date}", and no date on a key from before this update: rule 9c, VIS-001, VIS-003.

### Revision 5

From the founder's review (SR-012, DEC-024 and DEC-025). His words: "why do you make the words look so complicated? Share keys with other nodes. Just enable sharing, that's it." "Use keys from this node, another node … really strange." "Since the user is already in the key vault page, why do you still have a header which has a key vault name? … can be completely removed."

- **No page title.** The tabs are the first thing on the page. The heading "Key Vault" stays for screen readers only.
- **Sharing has one screen per state** instead of the control "Use keys from": rules 23 to 32, VIS-029, VIS-030, VIS-037, VIS-049. VIS-042 is dropped and its number is not used again.
- **Connect, connected, disconnect** are the only words for using another node's keys. **Disconnect** takes the place of "Use this node's key vault".
- **Every text is as short as it can be.** A sentence that a label or a button already says is gone: `text-changes-revision-5.md` has every text before and after, in both languages.
- **Remove** is also the word for an access key ("Revoke" before), and is red text in both lists.

### Revision 6

From the founder's review (SR-013, which withdraws DEC-023). His words: "where is the field where i could input the keys. its not here now", and "i want to update that key … earlier we could also update that key, just by put in the field, and then click save right?"

- A saved key can be updated again. The **Edit** button of this revision was replaced in revision 7.
- **Add key** is a button with a border, no longer a text link: rule 2.
- The card of a run whose key was refused says "Update the key or choose another one in the Key Vault, then continue."

### Revision 7

From the founder, looking at revision 6 (SR-014): "the label is like a key and the value is a field … you can freely put it there and you can save. You save it so you update it. You just don't see it, it's shown as star. And then you can remove it, the same row. It's not like a separate."

- **One row per key: name, value field, Use, Remove.** The value is typed over in place, as on today's API Keys page: rules 5 and 9a to 9c, VIS-003, VIS-090 to VIS-095. No Edit button, no separate form.
- **A new key is the same row**, also a provider's first one: rules 1 and 2, VIS-002, VIS-004.

- Review URL: `http://127.0.0.1:3779/settings` (starting states: `prototype-scenarios.md`, section "Starting states of vault-settings-779")

### Revision 8

From the founder, looking at revision 7 (2026-12-19): "why do i feel like we have layout issue or something in the form? looks strange", "the save the button, and the remove so much space in between. the in use is after the label. Add key is below, instead of on the same row as Anthropic, i meant on the very right side of Anthropic". Layout only; no text and no behavior of the server changed.

- **Add key** is at the right end of the header, on the line of the provider's name (rule 2).
- **One place for "In use", Use and Save**, between the value and **Remove** (rules 3a, 9a). The name column holds only the name, and the fields do not change their width when **Save** comes.
- A saved key's dots look like typed ones.

### Revision 9

From the founder (2026-12-20). On his phone, about the "Open MCP Servers" part of Others: "needs to be improved … it's not so nice" (SR-015). About saving a key: "after I click save … it still shows like the editing mode".

- **Others** is grouped by kind, with one plain row per secret; the whole row is the link (rules 22a and 22b, VIS-028, VIS-085, VIS-098).
- **After Save, Enter or Esc the field is left**, so the dots are there at once and stay (rule 9a). In revision 8 the cursor stayed in the field, and coming back from another window brought "Enter new API key" again.
- Phone width: the three Gemini modes are on one line; the addresses on Sharing are on one line; key rows have the same space above and below; on Agent Runtimes a key in the Account line is level with its label.

### Revision 10

From the founder (2026-12-20, SR-016, DEC-027, DEC-028): in the office another computer connects over the local network, without Tailscale, and every connection uses `https`.

- **Sharing** lists the local network address.
- Every address starts with `https://`; any `http://` address is refused (rule 24).
- The access key is longer, still one text to copy (rule 24a). New refusals: not from the node at this address, and not pasted whole (rule 24b).

### Revision 11

After the Solution Designer's check of revision 10 (2026-12-20):

- "Can't reach {node}" names a changed address as a possible cause, on the page and in a failed run. Another computer at the address of an existing connection is the same state; "not from the node" exists only while connecting.
- **Change** with only a new address keeps the saved access key (rule 25).
- An older AutoByteus answers no `https`, so "up to date" is said where an address does not answer, no longer where an access key is refused.

### Revision 12

From the founder, looking at Sharing (2026-12-20, SR-017, DEC-029): "Why do I have to click allow? Why don't we just automatically show the three?"

- All addresses show at once when sharing is on (rule 30a). The question, its **Allow** and its texts are gone.
- No node refuses a network any more: that state, the refusal of Connect and the failed run for it are gone. VIS-056, VIS-099 to VIS-101 and VIS-104 are dropped and their numbers are not used again.

### Revision 13

From the founder (2026-12-20): "For other secrets, why don't we just write others?" The second tab is **Others** (其他), before "Other secrets". Only its name changed; the link `tab=other` and the text of the empty list, "No other secrets.", stay. This file says Others everywhere, also for earlier revisions.

### Revision 14

From the founder (2026-12-20), about Others: it was hard to understand; an application can have several keys; "you always have like a name and then you have a value" (SR-018, REQ-019, DEC-031).

- **Others** shows each application, MCP server, integration and custom provider once, in a box of its own, and in it every secret it has: name, then value (rules 22a and 22b). This replaces the rows with links of revision 9.
- The value is the field of API keys: dots, type, **Save**, dots again (rule 22c). A secret without a value is listed too, with "Not set".
- The name of the owner opens the place where it is set up, also the single application or MCP server (rule 22d).
- A custom provider's key can be changed for the first time, here only.

## Repository And Baseline Provenance

- Design repository: `/Users/normy/autobyteus_org/autobyteus-web-design`; branch `design/vault-settings-779`, based on `personal` at `4c96f7a9`
- Source of the accepted baseline: `autobyteus-web` at `84956db129` (Agent Runtimes, API Keys, Basics; `ui-baseline-report.md`)
- Complete copy, English and Simplified Chinese: [`ui-copy.md`](ui-copy.md). It is generated from the reference's message files. This document quotes the English texts where it explains a state.
- Decisions with the Solution Designer (Q1 to Q10): [`design-decisions.md`](design-decisions.md)

## Problem And Rationale

- **Problem.** A second account's key overwrites the first one, and the same key has to be typed into every node. The owner wants several keys with labels, one click to switch, and other nodes that use the same keys.
- **The common case did not get harder.** One node with one key per provider: open Settings, choose the provider, type the key, Save. The label is already filled in with "Default". Nothing about sharing is on that page (VIS-001, VIS-002).
- **Three tabs, one question each.** First what the key vault contains, then who uses it. **API keys**: which keys there are and which one is in use. **Others**: the secrets of its applications, MCP servers, integrations and custom providers. **Sharing**: share these keys, or connect to another node. Later contents get a tab of their own before Sharing.
- **The same list on every node.** A connected node shows the other node's keys in the same place and the same form. One line above says which node this one is connected to. Only the buttons that may not work are missing.
- **One thing at a time on Sharing.** A node shares, or is connected, or neither. Each has its own short screen, and one gray line says how to get to the other one.
- **Options with plain names.** "Sign-in | API key", "AI Studio | Vertex Express | Vertex project", "Serper | SerpApi | Vertex AI Search" are the same control.
- **A button shows only when it acts.** Save, Connect and Create are never gray because something is missing: they say what is missing.
- **Nothing falls back silently.** A missing key, a removed choice or an unreachable key vault is amber, says why, and names the way out.

Rejected: a separate "Key Vault" page beside API Keys (the same keys in two places); a key-in-use dropdown (hides the labels and has no room for rename and remove); a connection wizard (it is two fields); sharing at the top of API keys (most owners never need it); a separate "for all nodes" switch (Use asks it only where both are possible).

## Scope

- **Actor:** a node's owner, in that node's window. The page is always about the node of the window.
- **In scope:** the Key Vault page; the places it replaces; the Account column of Agent Runtimes; the failed-turn card for a key problem.
- **Not in scope:** the phone apps (the card there changes its text only), Claude login tokens, outside vaults, people accounts, switching keys at a limit, the use log (C5).

## Changes From Today

| ID | Change | Visual |
| --- | --- | --- |
| DC-01 | Settings' "API Keys" becomes **Key Vault**, in the same position. It is the page Settings opens with, as API Keys was. `/settings?section=api-keys` opens it. | VIS-001 |
| DC-02 | Three tabs: API keys, Others, Sharing (`tab=keys`, `other`, `sharing`). `?section=vault&tab=sharing` and `&provider=ANTHROPIC` open a tab or a provider. | VIS-001 |
| DC-03 | Each provider has a list of labelled keys instead of one key field. | VIS-003 |
| DC-04 | Web search (service, key, Vertex serving config path) moves here from Server Settings → Basics. Basics loses the card. | VIS-018, VIS-059 |
| DC-05 | Gemini's mode cards become one option control; each key mode has its own keys. | VIS-012 to VIS-015 |
| DC-06 | Each Qwen key has its own base URL. | VIS-016 |
| DC-07 | The provider list's dot has three meanings: green = a key is in use, amber = keys but none in use, gray = no key, or not known now, or not in the access key's range. Ollama has none. Screen readers hear the meaning. | VIS-011 |
| DC-08 | The page opens on the first provider that has keys, or on the one a link names. | VIS-001 |
| DC-09 | Ollama says "No key needed. Its address is in Server Settings → Basics." LM Studio says when it needs one. | VIS-023, VIS-024 |
| DC-10 | New tab Sharing: Enable sharing, or Connect to another node. | VIS-029 to VIS-051 |
| DC-11 | New tab Others: the node's other secrets by owner, each with its value field. | VIS-028 |
| DC-12 | Agent Runtimes: Claude, Codex, Grok and Antigravity get **Sign-in / API key**. | VIS-057 |
| DC-13 | Agent Runtimes: DeepSeek Harness names its key ("DeepSeek key: Default") instead of "API key set". Its hint to API Keys is replaced by the reason and **Open Key Vault**. | VIS-057, VIS-058 |
| DC-14 | The failed-turn card names the provider, key and key vault when a key is the cause. | VIS-060 |
| DC-15 | Every text that said "Settings → API Keys" says "Settings → Key Vault". | `ui-copy.md` |
| DC-17 | The provider list no longer shows how many models each provider has: beside keys, the number read as a key count. The models are below the keys, as before. | VIS-001 |
| DC-16 | Chinese: the model list's heading read "law master models" (法学硕士模型); now 大语言模型. | VIS-070 |

**Unchanged on purpose:** the models of each provider, Reload Models (only where today has it), the custom provider form with its probe, and Remove Provider.

## Rules In Words

### API keys

1. A provider with no key shows one open row: the name "Default" filled in, the key field, **Save**. The first key is in use as soon as it is saved.
2. **Add key** is a button with a border at the right end of the header, on the line of the provider's name (after **Reload Models** where that shows). It opens a new row at the end of the list: name field, key field, **Save**, **Cancel** (text), in the same columns as the keys. It is gone while that row is open, for a provider without a key (the open row is there already), for Gemini's Vertex project, and without the right to manage. For Gemini and Web search it adds to the mode or service shown. Every later key is kept and not in use, until the owner clicks **Use**.
3. If keys exist and none is in use (the one in use was removed), a new key is not put in use either. The page says "No key in use. Choose one."
3a. Between the value and **Remove**, each row says in one place whether its key is in use: the green mark "In use", or the button **Use**.
4. A label must differ from the provider's other labels. Upper and lower case and extra spaces do not count as a difference. At most 60 characters.
5. **The value field of a saved key shows 16 dots**, always the same number whatever the length of the key, drawn like the dots of a typed key. They are not the field's value: the page never gets a saved key. What is typed is hidden too; the eye, which is there once something is typed, shows it. After saving, the typed key is nowhere on the page.
6. Two or more keys: the line "A run that is running keeps its key until it stops." is under the list, because **Use** works for runs started or continued from then on. If this node shares with at least one access key, it adds "Connected nodes switch within a minute."
7. Every **Remove** asks first, inside the row. Under the question is only what else happens: nothing for a key that no node uses; for the key in use "It is in use. Anthropic has no key until you choose another one."; on a shared vault also what other nodes lose.
8. The key in use has no Use button. It can be updated, renamed and removed.
9. **Renaming is a click on the label,** exactly as on the Nodes page (`NodeRow.vue`). On hover the label gets a light background, a small pencil and the tooltip "Click to rename". A click turns it into a field in the same place, with the text selected. Enter or a click elsewhere saves, Esc cancels. An empty or existing label shows its message under the field, and the field stays. If saving fails, the field stays too. Without the right to manage the keys, the label is plain text. Renaming does not touch the date. In a narrow window the field has the row for itself.

9a. **A key is updated in its own field.** A click into it takes the dots away: "Enter new API key". Leaving it without typing brings them back, and nothing has changed. As soon as something is typed, **Save** is beside the field, in the place of "In use" or **Use**; these come back when it is saved or undone.

| What the owner does | What happens |
| --- | --- |
| **Save**, or Enter in the field | the key is updated; the dots are back; name, place and "In use" stay; "Anthropic key saved."; the field is left: it asks for a new key only after the next click into it. Save, Enter and Esc bring the dots back themselves, not by the field's blur event: a window in the background sends none |
| Esc | what was typed is gone, the dots are back, the field is left |
| empties the field | Save goes; "Enter new API key" shows until the field is left, then the dots |
| clicks somewhere else | nothing is saved and nothing is lost: the typed text and Save stay. Opening another provider or tab drops them |
| Save fails | the typed text and Save stay, with the message |

Where the owner may not manage the keys there is no field: the row has the name and **Use here**.

9b. **Qwen** has its base URL, **Vertex AI Search** its serving config path, as a second field below the key in the same row, visible and filled in. **Save** appears when either changed and saves both; an untouched key stays. **Qwen only** is tested first, a new key and a changed one: "Testing…" below the fields, which are locked; **Save** shows a spinner. Two refusals show in the row, and nothing is saved: the address does not answer, or Qwen refused the key. The base URL starts with `http://` or `https://`. Other providers save without a test, as today.
9c. **"Added {date}"** is under the label: the day the key was put in. A key that is typed over gets the day of that. Changing only the label, the base URL or the path does not change the date. A key from before this update has no date, because none was stored, and shows no line; the day of the update is never shown as its date. A key copied to another node's vault was added there on the day it was copied.

### Gemini and Web search

10. The option control only shows a mode or a service. **Use Vertex Express** (the button beside it) makes it the active one. The active one has a green dot. The button shows once there is something to use: a key, or a saved Vertex project.
11. The first mode or service saved is active at once.
11a. When a node without a mode (or service) connects, it takes the one that has a key in use, if there is exactly one.
11b. With several, the owner chooses: an amber box says "Choose a mode. Until then, Gemini does not work.", the dot is amber, and **Use AI Studio here** activates the one shown. The page opens on the first one that has a key.
11c. Keys without an active mode, or an active mode without a key in use while there are keys, are always amber, never gray.
12. A key in use in a mode that is not active (or while none is) shows gray "Used with Vertex Express" instead of green "In use".
13. Vertex project has a project ID and a location, no key. **Save** shows when both are filled and something changed.
14. The mode and the service belong to this node only, also when it is connected: the button then reads **Use Vertex Express here**. The keys come from the other node.
15. A Vertex AI Search key carries its serving config path. It can be changed in its field.

### A connected node

16. Above the list: "Connected to {node}" with its address and **Open Sharing**. The address always shows, because a Docker node's name can be a container ID.
17. Access key **Use**: each key has **Use here**. The line below says "Add or change keys on {node}."
18. Access key **Use and manage**: **Use** opens a menu with "Use on all connected nodes (except nodes that chose their own key)" and "Use here". Add, update, rename and remove work, on the other node's vault: "Changes are saved on {node}."
19. After "Use here", the chosen key shows "In use here", the other node's shows "In use on {node}" below its name, and **Use the same key as {node}** goes back. "Use on all connected nodes" does that too: with the right to manage, "In use here" is itself the menu button that offers it (VIS-097).
20. If the key this node chose is removed on the other node, nothing replaces it. The amber box names it, says "Choose another key." and offers **Use the same key as {node}**.
21. A provider outside the access key's range says "This node's access key does not include {provider}." This is different from "No {provider} key. Add one on {node}."
22. Custom providers, Gemini's mode, the web-search service and Others stay this node's own.
22a. **Others** has one group per kind, in this order: MCP servers, Applications, Integrations, Custom providers, Claude sign-in. A group without an owner is not shown. In a group every owner has its own box: its name, and below it one row per secret, in the order in which the owner declares them. An owner's secret without a value is listed too. There is no Use, no renaming, no Add and no Remove here: what exists is decided where the owner is set up. "Claude sign-in" has the plain line "Login token", only when there is one: no field, no link (REQ-018).
22b. The **name of a secret** is the owner's own: an application's label, as on its own page; an MCP server's variable or header. An owner's one unnamed secret is called "Token" (GitHub, an MCP server's own token) or "API key" (custom provider). A long name wraps, a variable after an underscore.
22c. The **value** works as in rule 9a: dots when there is one, "Enter new value" in focus, "Not set" when there is none; typing brings **Save**; Save or Enter saves, Esc undoes; then the dots. The toast names owner and secret: "Tide Planner: Service token saved." Applications and MCP servers save without a check. GitHub checks its token first, a custom provider its key and address: "Testing…", then saved, or the reason in the row, and the old value stays.
22d. The **owner's name is a link** with an arrow right after it: an application opens its own page (`/applications/<id>`), an MCP server its card on MCP Servers, an integration its card on Integrations, a custom provider its page on the tab API keys.

### Sharing

A node shares, or is connected, or neither; never both. The tab has one screen for each.

| State | The screen, from top to bottom | Visual |
| --- | --- | --- |
| Neither | **Enable sharing** with its switch, off · **Connect to another node** with **Connect** | VIS-029 |
| Sharing is on | **Enable sharing** with its switch, on · **Address**: the addresses with **Copy** · **Access keys**: the list, **Create access key** · gray: "Turn off sharing to connect to another node." | VIS-030 |
| Connected | "Connected to {node}", its address, "Use · All providers", **Change**, **Disconnect** · the warning of rule 26 · **This node's own keys** · gray: "Disconnect to enable sharing." | VIS-049 |

23. **Connect** opens Address and Access key in the same place, with **Connect** and **Cancel**. Above them: "Copy these from Sharing on the other node." It checks both first. A refusal changes nothing and stays in the form.
24. Any `http://` address is refused before anything is sent, also one on the same computer: "Use the address that starts with https://, as the other node shows it."
24a. An access key is `vak_`, 43 characters, a dot, 43 characters. It is shown once, on as many lines as it needs, and **Copy** takes it as one text.
24b. Connect also refuses an access key that was not pasted whole (the form sees it; nothing is sent), and one that is not from the node at the address ("Nothing was sent to it."). These checks need no step from the user, and no text speaks of certificates.
25. **Change** opens the same two fields in place of the connection, with the address filled in. An empty access key keeps the saved one ("Leave empty to keep the saved one"), also for a new address: it is sent only to the node it came from, so another node there is refused with "This access key is not from the node at …". Only for a public `https` address where the node cannot be recognised by its access key, the page asks "Enter the access key for this address." (not in the reference). A refusal adds "Nothing was changed."
26. When connected, an amber line names the providers for which this node has its own key in use but gets none from the other node: "{node} gives no key for Kimi. Runs that need one fail."
27. The node's own keys are kept and listed: "Not used while connected." They can be removed and, with "Use and manage", selected and copied. A label that already exists there asks for another one, in the same row. Without own keys the list is missing.
27a. **Disconnect** asks first, in the place of the connection: "Disconnect from {node}? This node uses its own keys again. To connect again, you need the access key." The node forgets the access key; the key stays valid on the other node until it is removed there. While the question is open, the warning of rule 26 is hidden.
28. The gray line takes the place of the control that does not apply. There is no disabled switch and no disabled button.
29. Sharing is off by default. Turning it off asks first if there are access keys, and at once if there are none. The access keys stay and work again later.
30. An address is listed only if a connection to it would be accepted. The order is: Docker on the same computer, the same computer, local network, private network, any computer. The line above each says who can use it. If other computers cannot connect, the page says what to do.
30a. With sharing on, all addresses are there at once, each with **Copy**. **Enable sharing** is the only permission. Without a local network, and for a node in Docker, there is no local network row.
31. An access key is made while sharing is on. Its value shows once, in a blue box until **Done**. Leaving the tab or turning sharing off also ends it.
32. Access keys are listed and removed while sharing is on (DEC-026). Off, none of them works; they come back with the switch.

### Agent Runtimes

33. **Sign-in** is the default. Choosing **API key** saves at once and applies to runs started or continued from now on. Nothing switches by itself.
34. With a key: "Anthropic key: Work" and "Usage is billed to this key." Codex uses OpenAI, Claude Anthropic, Grok Grok, Antigravity always Gemini's AI Studio keys, whatever Gemini's mode is.
35. Without one: the reason in amber (no key in use, not in the access key's range, or the connection's state) and **Open Key Vault**. The Sign in button and its messages are hidden while API key is chosen.
35a. The choice also works in another node's window, so the note there says only what is still true: "Update these runtimes on that node's computer."
35b. On a node whose sign-ins come from a relay, the relay decides: no choice and no key line, only "Signed in" or "Not signed in", as today. This includes DeepSeek Harness.

### A run that fails because of a key

36. The card's title says what happened, the second line the key and the key vault, the third what to do. The node's own key vault reads "Key Vault: this node".
37. **Open Key Vault** opens Sharing when the connection is the problem, otherwise the provider. It is on the last card only, with Continue and Switch model. On the phone it is missing, because the phone has no Key Vault page.
38. "Show the runtime's message" stays only for "{provider} refused the key", where the provider's own words help.

## Journeys

| ID | Journey | Steps and result | Visual |
| --- | --- | --- | --- |
| UXJ-001 | First key | Settings → Key Vault → provider → type the key → **Save** → "In use" | VIS-002, VIS-001 |
| UXJ-002 | Work and private account | **Add key** → label "Work", key → **Save** → later **Use** on the other one → "Anthropic now uses “Work”." | VIS-003 to VIS-006 |
| UXJ-003 | Rename or remove a key | click the label → type → Enter; or **Remove** → confirm | VIS-007 to VIS-011 |
| UXJ-012 | Update a key | click into its field → paste the new key → **Save** or Enter; the name and "In use" stay | VIS-003, VIS-095, VIS-090 |
| UXJ-004 | Share this node's keys | Sharing → switch on → **Create access key** → name, access, keys → **Create access key** → copy address and access key → **Done** | VIS-029 to VIS-034 |
| UXJ-005 | Connect a node | in its window: Sharing → **Connect** → address, access key → **Connect** → API keys shows the other node's keys | VIS-037 to VIS-043 |
| UXJ-006 | Another key on one node | **Use here** → later **Use the same key as {node}** | VIS-046, VIS-048 |
| UXJ-007 | Move keys to the shared key vault | connected with "Use and manage": Sharing → select own keys → **Copy 2 keys to {node}** | VIS-049, VIS-051 |
| UXJ-008 | The other node is gone | amber line with the time until which keys work → it comes back by itself, or **Check again** | VIS-052, VIS-053 |
| UXJ-009 | End a node's access | **Remove** its access key → confirm; or turn sharing off | VIS-035, VIS-036 |
| UXJ-013 | Stop using another node's keys | Sharing → **Disconnect** → confirm → the two rows of "Neither"; the own keys are in use again | VIS-078, VIS-029 |
| UXJ-010 | Runtime on an API key | Agent Runtimes → **API key** | VIS-057, VIS-058 |
| UXJ-011 | A run failed | card → **Open Key Vault** → fix → back → **Continue** | VIS-060 to VIS-062 |

## States

| State | What shows | Visual |
| --- | --- | --- |
| After the update (UC-016) | each saved key, labelled "Default", in use, without a date; nothing to do | VIS-001 |
| No key yet | one open row | VIS-002 |
| Several keys | list, one "In use" | VIS-003 |
| Something missing | "Enter a label." and so on, under the fields | VIS-004 |
| Label taken | "“work” already exists. Enter another label." | VIS-005 |
| No key in use | amber box; amber dot | VIS-011 |
| Key Vault not readable | red box instead of the tabs, **Retry** | VIS-026 |
| Saving failed | red message "Couldn't save. Try again."; the row keeps what was typed | VIS-027 |
| Test keys | a group "Test keys" (GitHub, Tavily), only with the server setting `AUTOBYTEUS_VAULT_TEST_KEYS` = `true` or when such a key exists | VIS-025 |
| Others, a secret without a value | "Not set" in the empty field | VIS-028, VIS-105 |
| Others, GitHub or the custom provider is asked | "Testing…" below the locked field, spinner on **Save** | |
| Others, a new value is refused | the reason in red below the field; the typed value stays; the saved one is still in use | VIS-106, VIS-107 |
| Others, nothing there | "No other secrets." | |
| Connected | green dot, node name, address | VIS-043 |
| Not reachable | amber; "Keys already used here work until {last answer + 24 hours} or a restart. It reconnects by itself."; the last known list stays | VIS-052 |
| Not reachable, after a restart | amber; "It reconnects by itself. No keys until then." | VIS-053 |
| Access key refused | amber; "Check the access key." | VIS-054 |
| Sharing turned off there | amber; reconnects by itself when it is on again | VIS-055 |
| Connect refused | red box with the reason: not a full address, not https, does not answer, access key not whole, not from this node, not accepted, sharing off | VIS-039 to VIS-041, VIS-102, VIS-103 |
| Only this computer can connect | "For other computers, connect this computer to a network." | VIS-031 |
| A node in Docker shares | its two addresses, and how other computers reach it | VIS-032 |

While the other node does not answer, the list cannot be changed, and **Use here** stays possible.

## Visual Language

Everything uses the product's own styles; nothing new is introduced but the option control, which is today's segmented control.

- **Page:** no visible title; tabs 14 px semibold, blue underline `#2563eb`, 24 px from the top (narrow 16 px). Content starts 20 px below. Padding 32 px, narrow 16 px.
- **API keys:** provider list 256 px wide (its own gray panel, `#f9fafb`), details beside it in a white card with a 64 px header. Key rows: four columns that all rows share, so that all values start and end at the same place, also while a row has **Save**: name (at most 192 px), value field, "In use" / **Use** / **Save** (at least 88 px; buttons fill it, the mark is centered), **Remove**; 12 px between them. When the list is narrower than 544 px: name, value, then "In use" / **Use** / **Save** at the left and **Remove** at the right. The second field is 8 px below the first. Row padding 12 px × 16 px, label 14 px medium, date 12 px gray, dividers `#f3f4f6`, box border `#e5e7eb`, radius 8 px.
- **Sharing and Others:** one column, at most 768 px wide, 24 px between the parts. "Enable sharing" and "Connect to another node" are two rows of one bordered box. The gray line is 14 px `#6b7280`.
- **Others:** at most 768 px wide; group headings like PROVIDERS on the first tab (12 px semibold, capitals, `#6b7280`), 24 px between groups, 12 px between boxes. Box: border 1 px, radius 8 px, 16 px left and right, 12 px above and below. Owner: 14 px semibold, arrow 20 px gray, both blue on hover. Secret: name 14 px `#374151` in a column of 208 px, field, then the place of **Save** (88 px), which stays free, so no field changes its width; 12 px between columns and rows. Below 544 px of width: name, field and Save one under the other; Save only takes a place while it is there.
- **Marks:** "In use" green pill (`#f0fdf4`, text `#15803d`, dot `#22c55e`); other marks gray pill.
- **Buttons:** primary blue, secondary white with a border, danger red; at least 36 px high, 14 px medium, radius 8 px. Text actions are blue; **Remove** in a row is red text, for keys and access keys alike.
- **Boxes:** amber for "needs you" (`#fffbeb`, border `#fde68a`), red for a refusal (`#fef2f2`, border `#fecaca`), blue for the access key shown once (`#eff6ff`, border `#bfdbfe`).
- **Agent Runtimes:** the option control is 32 px high in the Account column; the state is below it.

Exact classes: `components/settings/vault/vaultStyles.ts` and the components beside it.

## Responsive Behavior

| Width | Behavior | Visual |
| --- | --- | --- |
| key list narrower than 544 px (its own width, not the window's) | a key's name, field and buttons are below each other; the field has the full width | VIS-063, VIS-094 |
| 1024 px and wider | provider list beside the details | VIS-003 |
| narrower | provider list above the details, at most 288 px high, scrolls; everything else one column | VIS-063 to VIS-068 |
| 390 px |  actions wrap; addresses and long labels break; Agent Runtimes keeps its stacked rows | VIS-064, VIS-069 |

## Accessibility And Keyboard

- The page has the heading "Key Vault" for screen readers, before the tabs.
- Tabs: arrow keys move, the panel is labelled by its tab. The option controls (modes, services) work the same way, and the active option is announced. Sign-in / API key are two pressed or unpressed buttons, because choosing saves.
- The Use menu: arrow keys, Esc closes and returns the focus, a click outside closes. Buttons of a row include the label in their names ("Use Work", "Save: Work", "Remove: Work", "Click to rename: Work").
- In Others the group is a level 3 heading, the owner a level 4 heading with the link; a field is read as "Desk API key, Signal Desk", with "Saved" when there is a value; Save as "Save: Desk API key, Signal Desk".
- After Save, Enter or Esc in a value field, Tab goes on from the same row.
- A value field is "API key for Work", described as "Saved" (the dots are not read out); the second field is "Base URL for Work". Tab goes name, value, **Use** or **Save**, Remove. While **Save** is there, the "In use" or **Use** it covers is hidden from screen readers too.
- Add, Connect, Change and Create put the focus in the first field. Renaming selects the label; after Enter or Esc the focus is on the label again. After an access key is made, the focus is on its value.
- Errors are announced as alerts, the connection line and the messages as status. Enter saves a form.
- Color is never the only sign: every dot has words beside it or for screen readers.

## Motion

Only what today has: 150 ms colors and switch, the spinner of Checking. Messages at the bottom right close after 6 seconds.

## Data And Boundaries

| Record | Used for | Note |
| --- | --- | --- |
| C1 keys, C2/C4 connection, C3 access keys | API keys, Sharing | as in SR-008 |
| `node`, `range` in the list answer; `nodeName` saved | names in texts; "not included" and "no key" | Q1, Q2 |
| C10 addresses with reach and reason | Sharing | Q3 |
| C11 key problem | failed-turn card | Q4 |
| C12 other secrets | Others | Q1, Q2 of the review |
| C9 sign-in or API key | Agent Runtimes; the row also reads the label of the key in use | |

Simulated in the reference (`mock-boundaries.md`, "Key Vault"): the vaults of three nodes, the connection between two browser tabs, and the failed runs. Invented: every node name, address, label, model, path and key. The order of things, the texts and the rules are the design.

## Findings For Engineering

1. **Others** uses contract C12 of SR-018. Its `claude-sign-in` has no owner name; the page words it itself. The state `unavailable` needs nothing in the rows: when the vault cannot be read, the whole page says so (VIS-026).
1a. **Links of Others:** the MCP Servers page must scroll to one server and focus its card (`#mcp-server-<id>`), as Integrations already does with `#integration-<id>`.
1b. **An application's own page** shows "Saved. Type to change it." for a saved secret, Others shows dots. Both have the same name and the same "Not set". That page is not part of this design; dots there too would make the two look the same.
2. **Agent Runtimes must tell the page whether the node is relayed,** so that the choice does not show there. Today the page only gets the finished sign-in state.
3. **Agent Runtimes needs key vault data:** for each runtime, the choice and the label of its key in use or the reason there is none.
4. **"Settings → API Keys" is also in code outside this reference** and must change with it: server `claude-agent-runtime-strategy.ts:87` and `credential-proxy/provider-relays/provider-relays.ts:177` (texts), `deepseek-harness-agent-runtime-strategy.ts:24` and `agent-runtime-types.ts:18` (comments); web `localization/messages/*/applications.ts` `linkApiKeys` and `utils/application/applicationLaunchReadinessNotice` (text and link).
5. **`AUTOBYTEUS_VAULT_TEST_KEYS`** needs its line in the description of the server's settings. The reference does not show it in Server Settings → Advanced.
6. **"Added {date}"** is `addedAt` of the contract (SR-011). `null` shows no line.
7. **Outside this design,** Chinese: Token Statistics also says "law master" (法学硕士模式) for LLM model, and Basics calls a Host 主持人.

## Checked In The Browser

- Two windows, one journey: add a second key, Use, share, create an access key (its value is gone after Done), connect the Docker node, choose a key for that node, remove it on the Mac, follow again, sharing off and on, remove the access key, disconnect, remove the last key.
- Copying with two labels that already exist; Use on all connected nodes and then on one; each refusal of Connect; a key vault that comes back by itself; a new custom provider; the old `api-keys` link; Open Key Vault, Open Extensions and Open provider.
- Revision 2: going back with Cancel and with yes; connecting with several modes and with exactly one; both Qwen refusals and a save with an `http://` address; Open Key Vault after a refused network.
- Revision 4: renaming with Enter, with a click elsewhere, with a click on **Use** (both happen), and Esc; an existing label, an empty one, and a save that fails; on the other node's vault with "Use and manage", and not possible with "Use"; the two-window journey again.
- Revision 5: every state of Sharing in English, Chinese and at 390 px; Connect with nothing typed, each refusal, Cancel, Change; Disconnect with Cancel and with yes; the two-window journey with **Connect**, **Disconnect** and **Remove** of an access key; connecting with copied values.
- Revision 7: leaving a field without typing; paste and Save; Enter; Esc; emptying; a save that fails; typing in one row and clicking into another; Qwen with only a new address, an empty and a wrong one, and both refusals; a new path for Vertex AI Search; adding; the tab order and the names for screen readers; the other node's vault with "Use and manage", and no field with "Use"; 1440, 1280, 1100 and 390 px.
- Revision 8: every state of the rows again, with the fields keeping their place while typing and adding; Add key in the header with each kind of provider; "In use here" as a menu; all screens, the two-window journey and renaming again; 1440, 1280, 1100 and 390 px.
- Revision 9: every link of Others, clicked at the edge of its row; hover; names for screen readers; all tabs at 390 and 412 px. Save, Enter and Esc, each twice, then leaving the window and coming back; Qwen; a save that fails; a first key.
- Revision 10: connecting over the local network address; every refusal of Connect in the form; creating and copying the longer access key at 1440 and 390 px; no network; a node in Docker; all screens, the two-window journey and every link of the review page again.
- Revision 11: Change with a new address of the same node, of another node and of none, each with an empty access key; the new texts in English and Chinese; all screens and the two-window journey again.
- Revision 12: turning sharing on shows all addresses; connecting over the local network address; all screens, the failed runs, the two-window journey and the review links again.
- Revision 14: in Others, saving with Save and with Enter, Esc, a value that is not set yet, both refusals and no answer, a save that fails, saving twice in a window in the background; each owner's link; the same state on the application's own page, changed on either side; very long names at 1440, 900 and 390 px; a node without other secrets; all screens, the two-window journey and the review links again.
- All states in the list below at 1440 px, the main ones at 390 px and in Chinese: no page error, nothing wider than the window.

## Visual References

Interim captures for review: `/tmp/vault779/rev5vis/`. The final ones are made after approval, in `visual-references/` with the same names.

| ID | State | Width, language | File |
| --- | --- | --- | --- |
| VIS-001 | after update | 1440, en | `visual-references/VIS-001-after-update.png` |
| VIS-002 | first key | 1440, en | `visual-references/VIS-002-first-key.png` |
| VIS-003 | several keys | 1440, en | `visual-references/VIS-003-several-keys.png` |
| VIS-004 | add missing | 1440, en | `visual-references/VIS-004-add-missing.png` |
| VIS-005 | label taken | 1440, en | `visual-references/VIS-005-label-taken.png` |
| VIS-006 | now used | 1440, en | `visual-references/VIS-006-now-used.png` |
| VIS-007 | rename hover | 1440, en | `visual-references/VIS-007-rename-hover.png` |
| VIS-008 | rename | 1440, en | `visual-references/VIS-008-rename.png` |
| VIS-009 | rename label taken | 1440, en | `visual-references/VIS-009-rename-label-taken.png` |
| VIS-010 | remove in use | 1440, en | `visual-references/VIS-010-remove-in-use.png` |
| VIS-011 | no key in use | 1440, en | `visual-references/VIS-011-no-key-in-use.png` |
| VIS-012 | gemini ai studio | 1440, en | `visual-references/VIS-012-gemini-ai-studio.png` |
| VIS-013 | gemini express not active | 1440, en | `visual-references/VIS-013-gemini-express-not-active.png` |
| VIS-014 | gemini project | 1440, en | `visual-references/VIS-014-gemini-project.png` |
| VIS-015 | gemini none | 1440, en | `visual-references/VIS-015-gemini-none.png` |
| VIS-016 | qwen | 1440, en | `visual-references/VIS-016-qwen.png` |
| VIS-018 | web search | 1440, en | `visual-references/VIS-018-web-search.png` |
| VIS-019 | web search vertex | 1440, en | `visual-references/VIS-019-web-search-vertex.png` |
| VIS-020 | web search none | 1440, en | `visual-references/VIS-020-web-search-none.png` |
| VIS-021 | custom provider | 1440, en | `visual-references/VIS-021-custom-provider.png` |
| VIS-022 | new provider | 1440, en | `visual-references/VIS-022-new-provider.png` |
| VIS-023 | ollama | 1440, en | `visual-references/VIS-023-ollama.png` |
| VIS-024 | lm studio | 1440, en | `visual-references/VIS-024-lm-studio.png` |
| VIS-025 | test keys | 1440, en | `visual-references/VIS-025-test-keys.png` |
| VIS-026 | key vault unreadable | 1440, en | `visual-references/VIS-026-vault-unreadable.png` |
| VIS-027 | save fails | 1440, en | `visual-references/VIS-027-save-fails.png` |
| VIS-028 | other secrets | 1440, en | `visual-references/VIS-028-other-secrets.png` |
| VIS-029 | sharing off | 1440, en | `visual-references/VIS-029-sharing-off.png` |
| VIS-030 | sharing on | 1440, en | `visual-references/VIS-030-sharing-on.png` |
| VIS-031 | only this computer | 1440, en | `visual-references/VIS-031-only-this-computer.png` |
| VIS-032 | docker node shares | 1440, en | `visual-references/VIS-032-docker-node-shares.png` |
| VIS-033 | create access key | 1440, en | `visual-references/VIS-033-create-access-key.png` |
| VIS-034 | access key created | 1440, en | `visual-references/VIS-034-access-key-created.png` |
| VIS-035 | remove access key | 1440, en | `visual-references/VIS-035-remove-access-key.png` |
| VIS-036 | turn off sharing | 1440, en | `visual-references/VIS-036-turn-off-sharing.png` |
| VIS-037 | connect | 1440, en | `visual-references/VIS-037-connect.png` |
| VIS-038 | connect missing | 1440, en | `visual-references/VIS-038-connect-missing.png` |
| VIS-039 | connect unencrypted | 1440, en | `visual-references/VIS-039-connect-unencrypted.png` |
| VIS-040 | connect no answer | 1440, en | `visual-references/VIS-040-connect-no-answer.png` |
| VIS-041 | connect refused | 1440, en | `visual-references/VIS-041-connect-refused.png` |
| VIS-043 | connected use | 1440, en | `visual-references/VIS-043-connected-use.png` |
| VIS-044 | connected use no key | 1440, en | `visual-references/VIS-044-connected-use-no-key.png` |
| VIS-045 | connected not included | 1440, en | `visual-references/VIS-045-connected-not-included.png` |
| VIS-046 | own choice | 1440, en | `visual-references/VIS-046-own-choice.png` |
| VIS-047 | own choice removed | 1440, en | `visual-references/VIS-047-own-choice-removed.png` |
| VIS-048 | connected manage use menu | 1440, en | `visual-references/VIS-048-connected-manage-use-menu.png` |
| VIS-049 | connected sharing tab | 1440, en | `visual-references/VIS-049-connected-sharing-tab.png` |
| VIS-050 | change connection | 1440, en | `visual-references/VIS-050-change-connection.png` |
| VIS-051 | own keys copy | 1440, en | `visual-references/VIS-051-own-keys-copy.png` |
| VIS-052 | not reachable | 1440, en | `visual-references/VIS-052-not-reachable.png` |
| VIS-053 | not reachable after restart | 1440, en | `visual-references/VIS-053-not-reachable-after-restart.png` |
| VIS-054 | access key refused | 1440, en | `visual-references/VIS-054-access-key-refused.png` |
| VIS-055 | sharing turned off | 1440, en | `visual-references/VIS-055-sharing-turned-off.png` |
| VIS-057 | agent runtimes | 1440, en | `visual-references/VIS-057-agent-runtimes.png` |
| VIS-058 | agent runtimes no key | 1440, en | `visual-references/VIS-058-agent-runtimes-no-key.png` |
| VIS-059 | basics without web search | 1440, en | `visual-references/VIS-059-basics-without-web-search.png` |
| VIS-060 | failures all | 1440, en | `visual-references/VIS-060-failures-all.png` |
| VIS-061 | failure no key | 1440, en | `visual-references/VIS-061-failure-no-key.png` |
| VIS-062 | failure not reachable | 1440, en | `visual-references/VIS-062-failure-not-reachable.png` |
| VIS-063 | keys | 390, en | `visual-references/VIS-063-narrow-keys.png` |
| VIS-064 | sharing | 390, en | `visual-references/VIS-064-narrow-sharing.png` |
| VIS-065 | not reachable | 390, en | `visual-references/VIS-065-narrow-not-reachable.png` |
| VIS-066 | own keys | 390, en | `visual-references/VIS-066-narrow-own-keys.png` |
| VIS-067 | gemini | 390, en | `visual-references/VIS-067-narrow-gemini.png` |
| VIS-068 | create | 390, en | `visual-references/VIS-068-narrow-create.png` |
| VIS-069 | agent runtimes | 390, en | `visual-references/VIS-069-narrow-agent-runtimes.png` |
| VIS-070 | keys | 1440, zh-CN | `visual-references/VIS-070-zh-keys.png` |
| VIS-071 | access key created | 1440, zh-CN | `visual-references/VIS-071-zh-access-key-created.png` |
| VIS-072 | not reachable | 1440, zh-CN | `visual-references/VIS-072-zh-not-reachable.png` |
| VIS-073 | own keys | 1440, zh-CN | `visual-references/VIS-073-zh-own-keys.png` |
| VIS-074 | agent runtimes | 1440, zh-CN | `visual-references/VIS-074-zh-agent-runtimes.png` |
| VIS-075 | other secrets | 1440, zh-CN | `visual-references/VIS-075-zh-other-secrets.png` |
| VIS-076 | failures all | 1440, zh-CN | `visual-references/VIS-076-zh-failures-all.png` |
| VIS-077 | phone failure | 390, en | `visual-references/VIS-077-phone-failure.png` |
| VIS-078 | disconnect question | 1440, en | `visual-references/VIS-078-disconnect-question.png` |
| VIS-079 | gemini choose mode | 1440, en | `visual-references/VIS-079-gemini-choose-mode.png` |
| VIS-080 | web search choose service | 1440, en | `visual-references/VIS-080-web-search-choose-service.png` |
| VIS-081 | qwen testing | 1440, en | `visual-references/VIS-081-qwen-testing.png` |
| VIS-082 | qwen no answer | 1440, en | `visual-references/VIS-082-qwen-no-answer.png` |
| VIS-083 | qwen key refused | 1440, en | `visual-references/VIS-083-qwen-key-refused.png` |
| VIS-084 | agent runtimes relayed | 1440, en | `visual-references/VIS-084-agent-runtimes-relayed.png` |
| VIS-085 | other secrets claude | 1440, en | `visual-references/VIS-085-other-secrets-claude.png` |
| VIS-086 | disconnect question | 1440, zh-CN | `visual-references/VIS-086-zh-disconnect-question.png` |
| VIS-087 | gemini choose mode | 1440, zh-CN | `visual-references/VIS-087-zh-gemini-choose-mode.png` |
| VIS-088 | qwen key refused | 1440, zh-CN | `visual-references/VIS-088-zh-qwen-key-refused.png` |
| VIS-089 | disconnect question | 390, en | `visual-references/VIS-089-narrow-disconnect-question.png` |
| VIS-090 | new value typed | 1440, en | `visual-references/VIS-090-value-typed.png` |
| VIS-091 | qwen refuses the new value | 1440, en | `visual-references/VIS-091-qwen-value-refused.png` |
| VIS-092 | vertex ai search path changed | 1440, en | `visual-references/VIS-092-vertex-search-path.png` |
| VIS-093 | new value typed, other node | 1440, zh-CN | `visual-references/VIS-093-zh-value-typed-connected.png` |
| VIS-094 | new value typed | 390, en | `visual-references/VIS-094-narrow-value-typed.png` |
| VIS-095 | value field in focus | 1440, en | `visual-references/VIS-095-value-focus.png` |
| VIS-096 | add a key | 1440, en | `visual-references/VIS-096-add-key.png` |
| VIS-097 | own choice, menu of "In use here" | 1440, en | `visual-references/VIS-097-own-choice-menu.png` |
| VIS-098 | other secrets on a phone | 390, en | `visual-references/VIS-098-narrow-other-secrets.png` |
| VIS-102 | connect: not from this node | 1440, en | `visual-references/VIS-102-connect-wrong-node.png` |
| VIS-103 | connect: access key not whole | 1440, en | `visual-references/VIS-103-connect-key-incomplete.png` |
| VIS-105 | other secret typed, Save | 1440, en | `visual-references/VIS-105-other-secret-typed.png` |
| VIS-106 | GitHub refuses the token | 1440, en | `visual-references/VIS-106-other-token-refused.png` |
| VIS-107 | custom provider refuses the key | 1440, zh-CN | `visual-references/VIS-107-zh-other-key-refused.png` |
| VIS-108 | other secret typed on a phone | 390, en | `visual-references/VIS-108-narrow-other-secret-typed.png` |
| VIS-109 | MCP Servers, opened from Others | 1440, en | `visual-references/VIS-109-mcp-server-linked.png` |
