# Product Ticket: phone-setup-baseline-refresh-792 (baseline refresh for autobyteus-792)

## Identity And Scope

- Ticket / request ID: `phone-setup-baseline-refresh-792`. It is the baseline ticket for the design ticket `windows-sr014-792`, package `autobyteus-792-windows-computer-engine`, autobyteus-792.
- Title: Scoped baseline refresh of Phone Setup (Settings → Nodes) and the Nodes page's local-network visibility and Allow prompt.
- Status: `Completed` (accepted 2026-12-13)
- Mode: baseline refresh (Bootstrapper), scoped, requested by the Product UI/UX Designer.
- Why: git check of 2026-12-13, comparing design base `0af209a2` with source `631ac539d6`. The in-scope UI files differ in UI, not only in simulation. The source has the phone-setup follow-ups (`e869d08331`, PFU-003/004, D-6, REQ-011); the design does not.
  - `components/settings/phone/PhoneWayTab.vue` (22 differing lines):
    - D-6: a Same Wi-Fi/LAN tab whose node refused this network shows "Allow and show QR code" before the way is ready (`store.localNetworkAllowable`);
    - its own status line (`status.local_network.notAllowedYet`);
    - the Advanced port caution (`advanced.checkPortFree`, `tailscaleServePortUnconfirmed`).
  - `stores/phoneAccessStore.ts` (174 lines), `utils/phoneAccess/phoneConnectionWays.ts` (57, `wifiAllowOffer`), `utils/phoneAccess/tailscaleServeCommand.ts` (65): the logic behind those states, including `wifi.notConfirmed`.
  - `localization/messages/{en,zh-CN}/settings.ts`: 3 phone strings missing (`advanced.checkPortFree`, `status.local_network.notAllowedYet`, `wifi.notConfirmed`).
  - `stores/privateNetworkNodesStore.ts` (8 lines): found nodes' `provider`, and nodes without a machine filtered out (736).
  - Equal: `PhonesPanel.vue`, `PhoneCodeBlock.vue`, `ConnectedPhones.vue`, `types/remoteAccess.ts`, `LocalNetworkVisibility.vue`, `LocalAllowPrompt.vue`.
- In scope:
  - Phone Setup, every state: each way's tab; the Wi-Fi question and allowed switch; the D-6 refusal offer and `notConfirmed`; Advanced with the port caution; the code; Connected phones;
  - for the embedded node, a `local_container` node (Docker on this computer) and a remote node;
  - the Nodes page's local-network visibility and Allow prompt;
  - en and zh-CN.
- Non-goals: every other surface keeps its pin; no future-state work.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`).
- Ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-setup-baseline-refresh-792`.
- Branch: `design/phone-setup-baseline-refresh-792`.
- Accepted design base: `0af209a2` (`origin/personal`, fetched 2026-12-13).
- Selected source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@631ac539d6` (read only).
- Established report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`.
- Runtime isolation: the Bootstrapper chooses its own port and records it in its report (4792 suggested; the design ticket uses 3799).
- After acceptance: commit, integrate into `personal`, then merge `personal` into `design/windows-sr014-792`.

## Outcome And Handoff

- Handoff outcome of the request: `Baseline Needed` → `/ui_baseline_bootstrapper`.
- Bootstrapper result: `Completed` (run `ui_baseline_bootstrapper_f59a21839705440f8b67b21024309b75`). Report: the new top section of `ui-baseline-report.md`. Evidence: `evidence/phone-setup-baseline-refresh-792/`.

## Acceptance Review (Product UI/UX Designer, 2026-12-13)

- **Source and revision:** `autobyteus-web` at `origin/personal@631ac539d6`, explicit.
- **Copied UI code:** byte-identical to the source, checked with `cmp` against `git show 631ac539d6:autobyteus-web/<file>`. The files are `PhoneWayTab.vue`, `phoneAccessStore.ts`, `phoneConnectionWays.ts`, `tailscaleServeCommand.ts`, `phoneNodeName.ts` (new) and `privateNetworkNodesStore.ts`. The three new phone strings (en, zh-CN) are UI text from the source catalogs.
- **Data origin:** the fixture changes in `network-world.mjs`, `rest-fixtures.mjs` and `install-host-scenario.js` are invented. They are new phone states and a refusing node at made-up addresses (`192.168.7.20`, `100.88.20.20`, the existing invented "Office Mac"), plus a Serve configuration derived from the invented world. There is no captured response or real content. Nothing else changed.
- **Parity:** 88 captured steps in 36 cases, covering the own node, the Docker (`local_container`) node, a remote node, the Nodes page and zh-CN samples. Masked text and element signatures are identical. Pixels are identical outside the QR and the timer second. I looked at the D-6 refusal offer (E07) and the port caution (E03) side by side.
- **Known gaps:** none in scope.
- **Result:** accepted. Integrated into `personal` (below). Then `personal` is merged into `design/windows-sr014-792`.


## Integration

- Baseline commit `a67faa21` on `design/phone-setup-baseline-refresh-792`, pushed to `origin/personal` as a fast-forward from `0af209a2`. Canonical `personal` fast-forwarded to `a67faa21`.
- Default-entry check: from the canonical checkout (port 3801), `/nodes?nodeTab=phoneSetup` with phone state `wifi_refused` shows the D-6 refusal offer ("This node doesn’t accept devices on this Wi-Fi or LAN yet.", Allow and show QR code). No page errors.
- Integration: `Completed`. Cleanup: the Bootstrapper's server (4792) stopped, worktree removed, branch deleted.
