# Comparison results — vault-settings-baseline-refresh-779 (source 84956db129)

Each case opens the design copy (port 4779) and the pinned source (port 4780, disposable harness outside the repository) in headless Chrome, UTC, reduced motion, with the same invented data, and compares every element of the Settings panel: tag, classes, box, own text, value, colours, font, aria state, test id (random row ids normalized). The last column is the pixel difference of the two screenshots: changed pixels and the largest channel difference out of 255.

**106 comparisons, 106 identical element by element. Screenshots: 91 pixel-identical, 4 within noise (at most 100 pixels and 16/255), 11 above it.**

| Case | Scenario / seed | Language, width | Elements | Elements differ | Pixels |
| --- | --- | --- | --- | --- | --- |
| `bs-390` | populated; electron_internal | en, 390 | 300 | 0 | 0 px, 0/255 |
| `bs-auto-on` | updates_auto_on; electron_internal | en, 1440 | 300 | 0 | 0 px, 0/255 |
| `bs-endpoint` | populated; electron_internal | en, 1440 | 302 | 0 | 0 px, 0/255 |
| `bs-endpoint-invalid` | populated; electron_internal | en, 1440 | 302 | 0 | 0 px, 0/255 |
| `bs-endpoint-save` | populated; electron_internal | en, 1440 | 311 | 0 | 0 px, 0/255 |
| `bs-endpoint-save-added` | populated; electron_internal | en, 1440 | 311 | 0 | 0 px, 0/255 |
| `bs-endpoint-save-saved` | populated; electron_internal | en, 1440 | 301 | 0 | 2 px, 2/255 |
| `bs-endpoint-typed` | populated; electron_internal | en, 1440 | 302 | 0 | 0 px, 0/255 |
| `bs-interval` | populated; electron_internal | en, 1440 | 300 | 0 | 0 px, 0/255 |
| `bs-interval-invalid` | populated; electron_internal | en, 1440 | 300 | 0 | 0 px, 0/255 |
| `bs-interval-saved` | populated; electron_internal | en, 1440 | 300 | 0 | 1854 px, 1/255 |
| `bs-interval-typed` | populated; electron_internal | en, 1440 | 300 | 0 | 0 px, 0/255 |
| `bs-media` | populated; electron_internal | en, 1440 | 301 | 0 | 0 px, 0/255 |
| `bs-media-changed` | populated; electron_internal | en, 1440 | 301 | 0 | 0 px, 0/255 |
| `bs-media-open` | populated; electron_internal | en, 1440 | 300 | 0 | 16 px, 3/255 |
| `bs-node` | runtimes_node; electron_external | en, 1440 | 300 | 0 | 0 px, 0/255 |
| `bs-node-390` | runtimes_node; electron_external | en, 390 | 300 | 0 | 0 px, 0/255 |
| `bs-node-off` | runtimes_node_off; electron_internal | en, 1440 | 300 | 0 | 0 px, 0/255 |
| `bs-node-zh-390` | runtimes_node; electron_external | zh-CN, 390 | 300 | 0 | 0 px, 0/255 |
| `bs-own` | populated; electron_internal | en, 1440 | 300 | 0 | 0 px, 0/255 |
| `bs-remote` | populated; electron_external | en, 1440 | 282 | 0 | 0 px, 0/255 |
| `bs-runs-fail` | settings_save_fails; electron_internal | en, 1440 | 301 | 0 | 0 px, 0/255 |
| `bs-runs-on` | populated; electron_internal | en, 1440 | 300 | 0 | 0 px, 0/255 |
| `bs-save-fails` | settings_save_fails; electron_internal | en, 1440 | 302 | 0 | 0 px, 0/255 |
| `bs-search` | populated; electron_internal | en, 1440 | 306 | 0 | 0 px, 0/255 |
| `bs-search-saved` | populated; electron_internal | en, 1440 | 305 | 0 | 0 px, 0/255 |
| `bs-search-serper` | populated; electron_internal | en, 1440 | 303 | 0 | 0 px, 0/255 |
| `bs-search-vertex` | populated; electron_internal | en, 1440 | 306 | 0 | 0 px, 0/255 |
| `bs-search-zh` | populated; electron_internal | zh-CN, 1440 | 303 | 0 | 0 px, 0/255 |
| `bs-updates-off` | updates_off; electron_internal | en, 1440 | 306 | 0 | 0 px, 0/255 |
| `bs-zh` | populated; electron_internal | zh-CN, 1440 | 300 | 0 | 0 px, 0/255 |
| `keys-390` | populated; API Keys `populated` | en, 390 | 115 | 0 | 1 px, 1/255 |
| `keys-custom-390` | populated; API Keys `populated` | en, 390 | 121 | 0 | 0 px, 0/255 |
| `keys-custom-create` | populated; API Keys `populated` | en, 1440 | 122 | 0 | 0 px, 0/255 |
| `keys-custom-create-probed` | populated; API Keys `populated` | en, 1440 | 125 | 0 | 46931 px, 1/255 |
| `keys-custom-create-probing` | populated; API Keys `populated` | en, 1440 | 122 | 0 | 0 px, 0/255 |
| `keys-custom-create-stale` | populated; API Keys `populated` | en, 1440 | 127 | 0 | 0 px, 0/255 |
| `keys-custom-fails` | populated; API Keys `save_fails` | en, 1440 | 121 | 0 | 0 px, 0/255 |
| `keys-custom-new` | populated; API Keys `populated` | en, 1440 | 121 | 0 | 0 px, 0/255 |
| `keys-custom-new-empty` | populated; API Keys `populated` | en, 1440 | 121 | 0 | 0 px, 0/255 |
| `keys-custom-open` | populated; API Keys `populated` | en, 1440 | 116 | 0 | 0 px, 0/255 |
| `keys-custom-remove` | populated; API Keys `slow` | en, 1440 | 111 | 0 | 0 px, 0/255 |
| `keys-custom-remove-removing` | populated; API Keys `slow` | en, 1440 | 117 | 0 | 0 px, 0/255 |
| `keys-custom-zh-390` | populated; API Keys `partial` | zh-CN, 390 | 117 | 0 | 0 px, 0/255 |
| `keys-default` | populated; API Keys `populated` | en, 1440 | 115 | 0 | 0 px, 0/255 |
| `keys-delete-fails` | populated; API Keys `save_fails` | en, 1440 | 117 | 0 | 0 px, 0/255 |
| `keys-gemini` | populated; API Keys `populated` | en, 1440 | 185 | 0 | 0 px, 0/255 |
| `keys-gemini-closed` | populated; API Keys `populated` | en, 1440 | 175 | 0 | 0 px, 0/255 |
| `keys-gemini-express` | populated; API Keys `populated` | en, 1440 | 184 | 0 | 0 px, 0/255 |
| `keys-gemini-save` | populated; API Keys `populated` | en, 1440 | 189 | 0 | 176 px, 1/255 |
| `keys-gemini-save-typed` | populated; API Keys `populated` | en, 1440 | 186 | 0 | 175 px, 1/255 |
| `keys-gemini-studio` | populated; API Keys `populated` | en, 1440 | 184 | 0 | 0 px, 0/255 |
| `keys-gemini-use` | populated; API Keys `populated` | en, 1440 | 176 | 0 | 0 px, 0/255 |
| `keys-lmstudio` | populated; API Keys `populated` | en, 1440 | 114 | 0 | 0 px, 0/255 |
| `keys-load-fails` | populated; API Keys `load_fails` | en, 1440 | 116 | 0 | 0 px, 0/255 |
| `keys-load-fails-error` | populated; API Keys `load_fails` | en, 1440 | 13 | 0 | 0 px, 0/255 |
| `keys-loading` | populated; API Keys `slow` | en, 1440 | 11 | 0 | 0 px, 0/255 |
| `keys-none` | populated; API Keys `none` | en, 1440 | 110 | 0 | 2 px, 2/255 |
| `keys-ollama` | populated; API Keys `populated` | en, 1440 | 116 | 0 | 0 px, 0/255 |
| `keys-partial` | populated; API Keys `partial` | en, 1440 | 115 | 0 | 13726 px, 2/255 |
| `keys-partial-ollama` | populated; API Keys `partial` | en, 1440 | 117 | 0 | 0 px, 0/255 |
| `keys-qwen` | populated; API Keys `populated` | en, 1440 | 131 | 0 | 155 px, 1/255 |
| `keys-qwen-390` | populated; API Keys `populated` | en, 390 | 129 | 0 | 0 px, 0/255 |
| `keys-qwen-invalid` | populated; API Keys `populated` | en, 1440 | 130 | 0 | 42688 px, 1/255 |
| `keys-qwen-repair` | populated; API Keys `qwen_repair` | en, 1440 | 131 | 0 | 0 px, 0/255 |
| `keys-qwen-restored` | populated; API Keys `save_fails` | en, 1440 | 131 | 0 | 18832 px, 26/255 |
| `keys-qwen-saving` | populated; API Keys `populated` | en, 1440 | 130 | 0 | 42688 px, 1/255 |
| `keys-qwen-start` | populated; API Keys `populated` | en, 1440 | 129 | 0 | 0 px, 0/255 |
| `keys-qwen-zh` | populated; API Keys `populated` | zh-CN, 1440 | 129 | 0 | 0 px, 0/255 |
| `keys-reload` | populated; API Keys `populated` | en, 1440 | 117 | 0 | 0 px, 0/255 |
| `keys-reload-fails` | populated; API Keys `save_fails` | en, 1440 | 118 | 0 | 0 px, 0/255 |
| `keys-reload-running` | populated; API Keys `populated` | en, 1440 | 118 | 0 | 0 px, 0/255 |
| `keys-save` | populated; API Keys `populated` | en, 1440 | 112 | 0 | 15504 px, 2/255 |
| `keys-save-empty` | populated; API Keys `populated` | en, 1440 | 111 | 0 | 0 px, 0/255 |
| `keys-save-fails` | populated; API Keys `save_fails` | en, 1440 | 116 | 0 | 0 px, 0/255 |
| `keys-save-typed` | populated; API Keys `populated` | en, 1440 | 111 | 0 | 0 px, 0/255 |
| `keys-zh` | populated; API Keys `populated` | zh-CN, 1440 | 115 | 0 | 0 px, 0/255 |
| `rt-blocked` | runtimes_blocked; electron_internal | en, 1440 | 124 | 0 | 0 px, 0/255 |
| `rt-load-failed` | runtimes_load_failed; electron_internal | en, 1440 | 121 | 0 | 0 px, 0/255 |
| `rt-load-failed-error` | runtimes_load_failed; electron_internal | en, 1440 | 12 | 0 | 0 px, 0/255 |
| `rt-mixed` | runtimes_mixed; electron_internal | en, 1440 | 122 | 0 | 0 px, 0/255 |
| `rt-node-fails` | runtimes_node_fails; electron_external | en, 1440 | 126 | 0 | 0 px, 0/255 |
| `rt-node-installing` | runtimes_node; electron_internal | en, 1440 | 121 | 0 | 0 px, 0/255 |
| `rt-node-mixed` | runtimes_node_mixed; electron_internal | en, 1440 | 124 | 0 | 0 px, 0/255 |
| `rt-node-mixed-390` | runtimes_node_mixed; electron_internal | en, 390 | 124 | 0 | 0 px, 0/255 |
| `rt-node-mixed-zh` | runtimes_node_mixed; electron_external | zh-CN, 1440 | 125 | 0 | 0 px, 0/255 |
| `rt-node-off` | runtimes_node_off; electron_external | en, 1440 | 116 | 0 | 0 px, 0/255 |
| `rt-node-off-zh` | runtimes_node_off; electron_internal | zh-CN, 1440 | 116 | 0 | 0 px, 0/255 |
| `rt-node-own` | runtimes_node; electron_internal | en, 1440 | 122 | 0 | 48 px, 26/255 |
| `rt-node-own-going` | runtimes_node; electron_internal | en, 1440 | 126 | 0 | 0 px, 0/255 |
| `rt-node-own-settled` | runtimes_node; electron_internal | en, 1440 | 120 | 0 | 0 px, 0/255 |
| `rt-node-remote` | runtimes_node; electron_external | en, 1440 | 122 | 0 | 0 px, 0/255 |
| `rt-node-remote-mixed` | runtimes_node_mixed; electron_external | en, 1440 | 125 | 0 | 0 px, 0/255 |
| `rt-own` | populated; electron_internal | en, 1440 | 122 | 0 | 0 px, 0/255 |
| `rt-own-390` | populated; electron_internal | en, 390 | 121 | 0 | 0 px, 0/255 |
| `rt-own-start` | populated; electron_internal | en, 1440 | 121 | 0 | 0 px, 0/255 |
| `rt-own-updating` | populated; electron_internal | en, 1440 | 127 | 0 | 0 px, 0/255 |
| `rt-own-zh` | populated; electron_internal | zh-CN, 1440 | 121 | 0 | 0 px, 0/255 |
| `rt-remote` | populated; electron_external | en, 1440 | 120 | 0 | 0 px, 0/255 |
| `rt-remote-desktop` | runtimes_remote_desktop; electron_external | en, 1440 | 127 | 0 | 0 px, 0/255 |
| `rt-remote-desktop-start` | runtimes_remote_desktop; electron_external | en, 1440 | 122 | 0 | 0 px, 0/255 |
| `rt-remote-zh-390` | runtimes_remote_desktop; electron_external | zh-CN, 390 | 122 | 0 | 0 px, 0/255 |
| `rt-signin-fails` | runtimes_sign_in_fails; electron_internal | en, 1440 | 124 | 0 | 0 px, 0/255 |
| `rt-signin-fails-start` | runtimes_sign_in_fails; electron_internal | en, 1440 | 122 | 0 | 0 px, 0/255 |
| `rt-signin-fails-waiting` | runtimes_sign_in_fails; electron_internal | en, 1440 | 127 | 0 | 0 px, 0/255 |
| `rt-update-fails` | runtimes_update_fails; electron_internal | en, 1440 | 125 | 0 | 0 px, 0/255 |
