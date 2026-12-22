# Comparison results — agent-runtimes-baseline-refresh-498 (source 37759a4616)

Each case opens the design copy (port 4498) and the pinned source (port 4590, disposable harness outside the repository) in headless Chrome, UTC, reduced motion, with the same invented data, and compares every element of the Agent Runtimes panel: tag, classes, box, own text, value, colours, font, aria state, test id (random row ids normalized). The last column is the pixel difference of the two screenshots: changed pixels and the largest channel difference out of 255.

**94 comparisons, 94 identical element by element. Screenshots: 92 pixel-identical, 2 within noise (at most 100 pixels and 16/255), 0 above it.**

| Case | Scenario / seed | Language, width | Elements | Elements differ | Pixels |
| --- | --- | --- | --- | --- | --- |
| `au-api-key` | populated; Key Vault start `api_key` | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-api-key-390` | populated; Key Vault start `api_key` | en, 390 | 132 | 0 | 0 px, 0/255 |
| `au-api-key-mixed` | runtimes_mixed; Key Vault start `api_key` | en, 1440 | 135 | 0 | 0 px, 0/255 |
| `au-api-key-zh` | populated; Key Vault start `api_key` | zh-CN, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-click` | populated | en, 1440 | 129 | 0 | 0 px, 0/255 |
| `au-click-api` | populated | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-click-back` | populated | en, 1440 | 129 | 0 | 0 px, 0/255 |
| `au-click-no-key` | populated; Key Vault start `no_key_in_use` | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-click-no-key-390` | populated; Key Vault start `no_key_in_use` | en, 390 | 132 | 0 | 0 px, 0/255 |
| `au-click-no-key-390-api` | populated; Key Vault start `no_key_in_use` | en, 390 | 132 | 0 | 0 px, 0/255 |
| `au-click-no-key-api` | populated; Key Vault start `no_key_in_use` | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-click-no-key-zh` | populated; Key Vault start `no_key_in_use` | zh-CN, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-click-no-key-zh-api` | populated; Key Vault start `no_key_in_use` | zh-CN, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-click-zh` | populated | zh-CN, 1440 | 129 | 0 | 0 px, 0/255 |
| `au-click-zh-api` | populated | zh-CN, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-click-zh-back` | populated | zh-CN, 1440 | 129 | 0 | 0 px, 0/255 |
| `au-default` | populated | en, 1440 | 129 | 0 | 0 px, 0/255 |
| `au-default-390` | populated | en, 390 | 129 | 0 | 0 px, 0/255 |
| `au-none` | populated; Key Vault start `none` | en, 1440 | 133 | 0 | 0 px, 0/255 |
| `au-none-api` | populated; Key Vault start `none` | en, 1440 | 133 | 0 | 0 px, 0/255 |
| `au-refused` | populated; Key Vault start `refused`; electron_external | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-refused-api` | populated; Key Vault start `refused`; electron_external | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-relayed` | populated; Key Vault start `relayed`; electron_external | en, 1440 | 117 | 0 | 0 px, 0/255 |
| `au-remote-none` | populated; Key Vault start `none`; electron_external | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-remote-none-390` | populated; Key Vault start `none`; electron_external | en, 390 | 132 | 0 | 0 px, 0/255 |
| `au-remote-none-390-api` | populated; Key Vault start `none`; electron_external | en, 390 | 132 | 0 | 0 px, 0/255 |
| `au-remote-none-api` | populated; Key Vault start `none`; electron_external | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-save-fails` | populated; Key Vault start `save_fails` | en, 1440 | 130 | 0 | 3 px, 12/255 |
| `au-save-fails-390` | populated; Key Vault start `save_fails` | en, 390 | 130 | 0 | 0 px, 0/255 |
| `au-save-fails-390-failed` | populated; Key Vault start `save_fails` | en, 390 | 130 | 0 | 0 px, 0/255 |
| `au-save-fails-failed` | populated; Key Vault start `save_fails` | en, 1440 | 130 | 0 | 3 px, 12/255 |
| `au-save-fails-zh` | populated; Key Vault start `save_fails` | zh-CN, 1440 | 130 | 0 | 0 px, 0/255 |
| `au-save-fails-zh-failed` | populated; Key Vault start `save_fails` | zh-CN, 1440 | 130 | 0 | 0 px, 0/255 |
| `au-sharing-off` | populated; Key Vault start `sharing_off`; electron_external | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-sharing-off-api` | populated; Key Vault start `sharing_off`; electron_external | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-sign-in` | runtimes_sign_in_fails | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-sign-in-390` | runtimes_sign_in_fails | en, 390 | 132 | 0 | 0 px, 0/255 |
| `au-sign-in-390-before` | runtimes_sign_in_fails | en, 390 | 130 | 0 | 0 px, 0/255 |
| `au-sign-in-390-failed` | runtimes_sign_in_fails | en, 390 | 132 | 0 | 0 px, 0/255 |
| `au-sign-in-390-waiting` | runtimes_sign_in_fails | en, 390 | 135 | 0 | 0 px, 0/255 |
| `au-sign-in-before` | runtimes_sign_in_fails | en, 1440 | 130 | 0 | 0 px, 0/255 |
| `au-sign-in-failed` | runtimes_sign_in_fails | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-sign-in-waiting` | runtimes_sign_in_fails | en, 1440 | 135 | 0 | 0 px, 0/255 |
| `au-unreachable` | populated; Key Vault start `unreachable`; electron_external | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `au-unreachable-api` | populated; Key Vault start `unreachable`; electron_external | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `ch-blocked` | runtimes_channel_blocked | en, 1440 | 133 | 0 | 0 px, 0/255 |
| `ch-blocked-390` | runtimes_channel_blocked | en, 390 | 133 | 0 | 0 px, 0/255 |
| `ch-blocked-zh` | runtimes_channel_blocked | zh-CN, 1440 | 133 | 0 | 0 px, 0/255 |
| `ch-check` | runtimes_channel | en, 1440 | 130 | 0 | 0 px, 0/255 |
| `ch-check-390` | runtimes_channel | en, 390 | 130 | 0 | 0 px, 0/255 |
| `ch-check-390-after` | runtimes_channel | en, 390 | 130 | 0 | 0 px, 0/255 |
| `ch-check-390-checking` | runtimes_channel | en, 390 | 125 | 0 | 0 px, 0/255 |
| `ch-check-after` | runtimes_channel | en, 1440 | 130 | 0 | 0 px, 0/255 |
| `ch-check-checking` | runtimes_channel | en, 1440 | 125 | 0 | 0 px, 0/255 |
| `ch-remote` | runtimes_channel; Key Vault start `none`; electron_external | en, 1440 | 130 | 0 | 0 px, 0/255 |
| `ch-remote-390` | runtimes_channel; Key Vault start `none`; electron_external | en, 390 | 130 | 0 | 0 px, 0/255 |
| `ch-remote-update` | runtimes_channel_update; Key Vault start `none`; electron_external | en, 1440 | 130 | 0 | 0 px, 0/255 |
| `ch-remote-zh` | runtimes_channel; Key Vault start `none`; electron_external | zh-CN, 1440 | 130 | 0 | 0 px, 0/255 |
| `ch-switch` | runtimes_channel | en, 1440 | 129 | 0 | 0 px, 0/255 |
| `ch-switch-390` | runtimes_channel | en, 390 | 129 | 0 | 0 px, 0/255 |
| `ch-switch-390-done` | runtimes_channel | en, 390 | 129 | 0 | 0 px, 0/255 |
| `ch-switch-390-running` | runtimes_channel | en, 390 | 136 | 0 | 0 px, 0/255 |
| `ch-switch-done` | runtimes_channel | en, 1440 | 129 | 0 | 0 px, 0/255 |
| `ch-switch-fails` | runtimes_channel_fails | en, 1440 | 134 | 0 | 0 px, 0/255 |
| `ch-switch-fails-390` | runtimes_channel_fails | en, 390 | 134 | 0 | 0 px, 0/255 |
| `ch-switch-fails-390-failed` | runtimes_channel_fails | en, 390 | 134 | 0 | 0 px, 0/255 |
| `ch-switch-fails-390-running` | runtimes_channel_fails | en, 390 | 136 | 0 | 0 px, 0/255 |
| `ch-switch-fails-failed` | runtimes_channel_fails | en, 1440 | 134 | 0 | 0 px, 0/255 |
| `ch-switch-fails-running` | runtimes_channel_fails | en, 1440 | 136 | 0 | 0 px, 0/255 |
| `ch-switch-running` | runtimes_channel | en, 1440 | 136 | 0 | 0 px, 0/255 |
| `ch-switch-update` | runtimes_channel_update | en, 1440 | 129 | 0 | 0 px, 0/255 |
| `ch-switch-update-done` | runtimes_channel_update | en, 1440 | 129 | 0 | 0 px, 0/255 |
| `ch-switch-zh` | runtimes_channel | zh-CN, 1440 | 129 | 0 | 0 px, 0/255 |
| `ch-switch-zh-done` | runtimes_channel | zh-CN, 1440 | 129 | 0 | 0 px, 0/255 |
| `ch-switch-zh-running` | runtimes_channel | zh-CN, 1440 | 136 | 0 | 0 px, 0/255 |
| `ch-unified` | runtimes_channel_unified | en, 1440 | 127 | 0 | 0 px, 0/255 |
| `ch-up` | runtimes_channel | en, 1440 | 130 | 0 | 0 px, 0/255 |
| `ch-up-390` | runtimes_channel | en, 390 | 130 | 0 | 0 px, 0/255 |
| `ch-update` | runtimes_channel_update | en, 1440 | 131 | 0 | 0 px, 0/255 |
| `ch-update-390` | runtimes_channel_update | en, 390 | 131 | 0 | 0 px, 0/255 |
| `ch-update-zh` | runtimes_channel_update | zh-CN, 1440 | 131 | 0 | 0 px, 0/255 |
| `rest-blocked` | runtimes_blocked | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `rest-load-failed` | runtimes_load_failed | en, 1440 | 10 | 0 | 0 px, 0/255 |
| `rest-mixed` | runtimes_mixed | en, 1440 | 130 | 0 | 0 px, 0/255 |
| `rest-node` | runtimes_node | en, 1440 | 130 | 0 | 0 px, 0/255 |
| `rest-node-fails` | runtimes_node_fails | en, 1440 | 136 | 0 | 0 px, 0/255 |
| `rest-node-fails-failed` | runtimes_node_fails | en, 1440 | 136 | 0 | 0 px, 0/255 |
| `rest-node-mixed` | runtimes_node_mixed | en, 1440 | 133 | 0 | 0 px, 0/255 |
| `rest-node-mixed-390` | runtimes_node_mixed | en, 390 | 133 | 0 | 0 px, 0/255 |
| `rest-node-mixed-zh` | runtimes_node_mixed | zh-CN, 1440 | 133 | 0 | 0 px, 0/255 |
| `rest-remote-desktop` | runtimes_remote_desktop; Key Vault start `none`; electron_external | en, 1440 | 131 | 0 | 0 px, 0/255 |
| `rest-remote-node` | runtimes_node; Key Vault start `none`; electron_external | en, 1440 | 132 | 0 | 0 px, 0/255 |
| `rest-update-fails` | runtimes_update_fails | en, 1440 | 133 | 0 | 0 px, 0/255 |
| `rest-update-fails-failed` | runtimes_update_fails | en, 1440 | 133 | 0 | 0 px, 0/255 |
