# Decisions with the Solution Designer (vault-settings-779)

Source: run `solution_designer_d2fc1b76505e43e0b75ed6187d108c97`, 2026-12-19, requirements and contract revision SR-008. The new fields are decided, not prototyped yet.

| Q | Decision |
| --- | --- |
| Q1 | The list answer carries the vault node's name; the connected node saves the last one. Refusals carry none. First failed connection: only the address. Always show the address beside the name (a Docker node's name can be a container ID). |
| Q2 | `range` is "all" or provider IDs: the page tells "no key there yet" from "not included in this access key". |
| Q3 | Addresses `{ address, reach }`, reach = `docker-same-computer` (host.docker.internal), `same-computer` (localhost, for a node in Docker), `private-network`, `https`. Never Wi-Fi/LAN http. State "only nodes on this computer can connect" with reason `NO_PRIVATE_NETWORK_OR_HTTPS` or `CONTAINER_CANNOT_TELL` (then: use this computer's private-network address with the same port, if that port is published there). Since SR-016 (DEC-027, DEC-028): every address is `https`, `local-network` is a reach of its own, and the reason is `NO_NETWORK` or `CONTAINER_CANNOT_TELL`. |
| Q4 | Failed turn data `{ problem, keyring, label or null, vault: { name, address } or null }`; null vault = own vault. Codes NO_KEY_IN_USE, VAULT_NOT_REACHABLE, ACCESS_KEY_REFUSED, SHARING_OFF, NOT_IN_RANGE, KEY_REMOVED, KEY_REJECTED_BY_PROVIDER (where a runtime can report it; otherwise the runtime's own message). |
| Q5 | Time of the last good answer, in memory. Keys already read work until then + 24 hours. After a restart: no time, no held key. |
| Q6 | This node's own choice removed from the vault: no key in use here, the run fails with KEY_REMOVED, no fallback. Page offers the other node's key and Use. Label may be unknown. |
| Q7 | Antigravity always uses the AI Studio key in use, whatever Gemini's mode. None: say that an AI Studio key is needed. |
| Q8 | One "Web search" entry on the Key Vault page; Server Settings → Basics loses its card. The Vertex serving config path belongs to the key (like Qwen's address). Only the service choice is this node's own. |
| Q9 | "Test keys" group only with server setting `AUTOBYTEUS_VAULT_TEST_KEYS` = true or when such a key exists; same rule in the access key's provider choice. "All" includes them. |
| Q10 | Access keys created only while sharing is on. Since DEC-026 also listed and removed only then (one screen per state). |

## Review of revision 1 (2026-12-19, SR-009)

Source: the same run, `product-design-review-1.md`. New decisions: DEC-018 (a connected node takes the only usable Gemini mode or web-search service, otherwise the owner chooses), DEC-019 (going back to the own vault asks first), DEC-020 (Qwen is tested before saving; `http://` allowed). Contract: `NETWORK_REFUSED` in C11, other secrets in C12. Answers: a stored Claude login token is listed read only as "Claude sign-in"; "Changed" covers label and value; a key added while others exist is never put in use by itself.

## SR-018 and SR-019 (2026-12-20)

Others shows named secrets with value fields (DEC-031). An access key is made with one click, can use all keys and change none; only the sharing node changes keys (DEC-032). With that, Q2 (`range`, "not included"), the "Use and manage" parts of Q9 and Q10, `NOT_IN_RANGE` of Q4 and copying own keys (UC-011) are withdrawn.

Others has the layout of API keys, and frames that add nothing are gone on all three tabs. The place of an owner opens with a button that has words, not with an arrow beside the name (both from the founder, through the Solution Designer).

SR-020 (2026-12-20): a custom provider's key is in API keys only; `required` is in C12; choosing the other node's key follows it again (C2). One text to copy instead of address and access key: proposed, not now. The founder then chose an arrow button without words for the places in Others.

SR-021 (2026-12-20): Settings on a phone gets one bar and a menu, Key Vault its list first and then one entry as a page (REQ-020, DEC-033); the words for connecting name the key vault (DEC-034). Decided here within that: the bar names two steps, so one always sees where Back leads; Server Settings' four pages are listed in the menu, because the bar has no room for a second menu; **Add key**, **Reload Models** and **Remove Provider** are in the page, because the bar keeps only what every page has and the ↗ of Others; pages and entries are history steps, tabs are not; from 768 to 1023 px, without the bar, "← Key Vault" is above the entry; "Connected nodes" became "Other nodes", as it meant nodes that use these keys.

DEC-035 (2026-12-20): Agent Runtimes becomes flat and Agent Packages gets the space of Key Vault. Whether all settings pages get one layout is open; the Solution Designer asks the founder.

DEC-036, SR-023 (2026-12-20): the founder wants one layout for all settings pages. Decided here within that:

- The content is at most 1152 px wide and stays at the left, so that every page also has the same right edge, and a line of text or a table is not stretched over a wide screen.
- Basics: its cards were one setting each, side by side in frames. They are parts of one page, so they have headings and a line instead.
- Switches are blue in all of Settings, as in Key Vault.
- The small capitals of the MCP Gateway went too; they said the same as its tab.
- New Provider has one button. "Load models" and "Save" are never both possible, and a gray Save would need a sentence to explain it.
- Beside a list that is higher than the window the details stay visible. Otherwise a link to the last entry showed the entry and cut off its page.
- In Others a field reaches the right edge and gets shorter while **Save** shows. Before, the place of Save was always kept free, which was the second right edge.
