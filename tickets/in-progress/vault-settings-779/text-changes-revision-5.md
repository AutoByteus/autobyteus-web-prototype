# Text changes of revisions 5 to 19 (SR-012 to SR-023)

Changed 78, deleted 100, new 46. Keys without a prefix belong to `settings.vault.` in `vaultSettings.ts`; `turnFailure.…` is in `turnFailure.ts`, `settings.components.settings.ProviderAPIKeyManager.…` in `api-key-settings.ts`, `settings.…` in `settings.ts`, `extensions.…` in `extensions.ts`, `tools.…` in `tools.generated.ts`. All texts as they are now: `ui-copy.md`.

## Changed

| Key | Before | Now | 之前 | 现在 |
| --- | --- | --- | --- | --- |
| `tab.other` | Other secrets | Others | 其他机密 | 其他 |
| `unreadable` | This node's key vault can't be read | Can't read the key vault | 无法读取此节点的密钥库 | 无法读取密钥库 |
| `unreadableReason` | Its file or the key that opens it is missing or damaged. Nothing was changed. | A file it needs is missing or damaged. Nothing was changed. | 它的文件或用来打开它的密钥缺失或损坏。未做任何更改。 | 所需的文件缺失或损坏。未做任何更改。 |
| `testing` | Testing and saving… | Testing… | 正在测试并保存… | 正在测试… |
| `qwenTest.address` | {{address}} does not answer. Check the base URL. Nothing was changed. | {{address}} does not answer. Check the base URL. | {{address}} 没有应答。请检查基础 URL。未做任何更改。 | {{address}} 没有应答。请检查基础 URL。 |
| `qwenTest.key` | Qwen did not accept the key at {{address}}. Check the key and the base URL. Nothing was changed. | Qwen refused the key. Check the key and the base URL. | Qwen 在 {{address}} 未接受该密钥。请检查密钥和基础 URL。未做任何更改。 | Qwen 拒绝了该密钥。请检查密钥和基础 URL。 |
| `saveFailed` | Couldn't save. Nothing was changed. | Couldn't save. Try again. | 无法保存。未做任何更改。 | 无法保存。请重试。 |
| `missing.baseUrl` | Enter the base URL that came with the key. | Enter the base URL. | 请输入随密钥一起提供的基础 URL。 | 请输入基础 URL。 |
| `baseUrlInvalid` | Enter a full URL that starts with http:// or https://. | Enter a URL that starts with http:// or https://. | 请输入以 http:// 或 https:// 开头的完整 URL。 | 请输入以 http:// 或 https:// 开头的 URL。 |
| `labelTaken` | {{provider}} already has a key with the label “{{label}}”. Enter another label. | “{{label}}” already exists. Enter another label. | {{provider}} 已有标签为“{{label}}”的密钥。请输入其他标签。 | “{{label}}”已存在。请输入其他标签。 |
| `showTyped` | Show the typed key | Show key | 显示输入的密钥 | 显示密钥 |
| `hideTyped` | Hide the typed key | Hide key | 隐藏输入的密钥 | 隐藏密钥 |
| `useNote` | Use applies to runs you start or continue from now on. A run that is running keeps its key until it stops. | A run that is running keeps its key until it stops. | “使用”对之后启动或继续的运行生效。正在进行的运行会继续用原来的密钥，直到停止。 | 正在进行的运行会继续用原来的密钥，直到停止。 |
| `useNoteShared` | Nodes that use this key vault follow within a minute. | Other nodes switch within a minute. | 使用此密钥库的节点会在一分钟内跟随。 | 其他节点会在一分钟内切换。 |
| `removeNoteShared` | It is not the key in use. A node that chose it for itself loses it. | Nodes that chose it must choose another one. | 它不是使用中的密钥。自行选择了它的节点将失去它。 | 选择了它的节点需要选择其他密钥。 |
| `removeInUse` | It is in use. {{provider}} then has no key in use until you choose another one. | It is in use. {{provider}} has no key until you choose another one. | 它正在使用中。移除后，在你选择其他密钥之前，{{provider}} 没有使用中的密钥。 | 它正在使用中。在你选择其他密钥之前，{{provider}} 没有密钥可用。 |
| `removeInUseShared` | It is in use, also on the nodes that use this key vault. {{provider}} then has no key in use until another one is chosen. | It is in use, also on other nodes. {{provider}} has no key until you choose another one. | 它正在使用中，使用此密钥库的节点也在用它。移除后，在选择其他密钥之前，{{provider}} 没有使用中的密钥。 | 它正在使用中，其他节点也在用。在你选择其他密钥之前，{{provider}} 没有密钥可用。 |
| `noneInUse` | No key is in use. Choose one with Use. | No key in use. Choose one. | 没有使用中的密钥。请用“使用”选择一个。 | 没有使用中的密钥。请选择一个。 |
| `choiceRemoved` | The key this node used, “{{label}}”, was removed from {{node}}. This node has no key in use until you choose one or follow {{node}}. | “{{label}}” was removed from {{node}}. Choose another key. | 此节点使用的密钥“{{label}}”已从 {{node}} 移除。在你选择密钥或跟随 {{node}} 之前，此节点没有使用中的密钥。 | “{{label}}”已从 {{node}} 移除。请选择其他密钥。 |
| `choiceRemovedUnknown` | The key this node used was removed from {{node}}. This node has no key in use until you choose one or follow {{node}}. | The key used here was removed from {{node}}. Choose another key. | 此节点使用的密钥已从 {{node}} 移除。在你选择密钥或跟随 {{node}} 之前，此节点没有使用中的密钥。 | 此处使用的密钥已从 {{node}} 移除。请选择其他密钥。 |
| `noKeyUseOnly` | {{node}} has no {{provider}} key. Add one there: this node's access key can use keys, not change them. | No {{provider}} key. Add one on {{node}}. | {{node}} 没有 {{provider}} 密钥。请在那里添加：此节点的访问密钥只能使用密钥，不能更改。 | 没有 {{provider}} 密钥。请在 {{node}} 上添加。 |
| `noKeyOffline` | {{node}} had no {{provider}} key when it last answered. | {{node}} had no {{provider}} key. | {{node}} 上次应答时没有 {{provider}} 密钥。 | {{node}} 上没有 {{provider}} 密钥。 |
| `dot.unknown` | keys not known now | keys not known | 目前不知道有哪些密钥 | 密钥未知 |
| `customStays` | This key stays on this node. It is not shared. | Not shared with other nodes. | 此密钥只留在此节点，不会共享。 | 不与其他节点共享。 |
| `ollama` | Ollama needs no key. Its address is in Server Settings → Basics. | No key needed. Its address is in Server Settings → Basics. | Ollama 不需要密钥。它的地址在“服务器设置 → 基本”中。 | 不需要密钥。它的地址在“服务器设置 → 基本”中。 |
| `lmStudio` | LM Studio needs a key only when its server asks for one. | Only needed if your LM Studio server asks for a key. | 只有当 LM Studio 的服务器要求时才需要密钥。 | 仅当你的 LM Studio 服务器要求密钥时才需要。 |
| `geminiChoose` | Choose the mode this node uses. Until then Gemini does not work here. | Choose a mode. Until then, Gemini does not work. | 请选择此节点使用的模式。在此之前，Gemini 在此节点无法使用。 | 请选择模式。在此之前，Gemini 无法使用。 |
| `searchChoose` | Choose the service this node uses. Until then web search does not work here. | Choose a service. Until then, web search does not work. | 请选择此节点使用的服务。在此之前，网页搜索在此节点无法使用。 | 请选择服务。在此之前，网页搜索无法使用。 |
| `state.CONNECTED` | Keys from {{node}} | Connected to {{node}}'s key vault | 密钥来自 {{node}} | 已连接到 {{node}} 的密钥库 |
| `state.UNREACHABLE` | {{node}} can't be reached | Can't reach {{node}} | 无法连接 {{node}} | 无法连接 {{node}} |
| `state.REFUSED` | {{node}} refused this node's access key | {{node}} refused the access key | {{node}} 拒绝了此节点的访问密钥 | {{node}} 拒绝了访问密钥 |
| `help.UNREACHABLE` | Keys this node has already read work until {{until}} or until it restarts. Other keys fail. It reconnects by itself. | Keys already used here work until {{until}} or a restart. It reconnects by itself. If its address changed, change it in Sharing. | 此节点已读取的密钥可用到 {{until}}，或到此节点重启为止。其他密钥会失败。它会自动重新连接。 | 在此用过的密钥可用到 {{until}} 或重启为止。会自动重新连接。如果它的地址变了，请在“共享”中更改。 |
| `help.UNREACHABLE_AFTER_RESTART` | This node has no keys until {{node}} answers. It reconnects by itself. | It reconnects by itself. No keys until then. If its address changed, change it in Sharing. | 在 {{node}} 应答之前，此节点没有密钥。它会自动重新连接。 | 会自动重新连接。在此之前没有密钥。如果它的地址变了，请在“共享”中更改。 |
| `help.REFUSED` | Check the access key, and that AutoByteus is up to date on {{node}}. Until then this node has no keys. | Check the access key. No keys until then. | 请检查访问密钥，并确认 {{node}} 上的 AutoByteus 是最新的。在此之前，此节点没有密钥。 | 请检查访问密钥。在此之前没有密钥。 |
| `help.SHARING_OFF` | Turn it on there, and this node reconnects by itself. Until then it has no keys. | Turn it on there. No keys until then. | 在那里打开后，此节点会自动重新连接。在此之前，它没有密钥。 | 请在那里打开。在此之前没有密钥。 |
| `share.title` | Share keys with other nodes | Enable sharing | 与其他节点共享密钥 | 启用共享 |
| `share.notWhileConnected` | Not available while this node uses the keys of {{node}}. | Disconnect to enable sharing. | 此节点使用 {{node}} 的密钥时不可用。 | 断开连接后才能启用共享。 |
| `share.offNote` | Nodes that use these keys lose them within a minute. Nothing is deleted: the access keys work again when sharing is on. | Other nodes lose these keys within a minute. The access keys work again when you turn sharing on. | 使用这些密钥的节点会在一分钟内失去它们。不会删除任何内容：重新打开共享后，访问密钥可再次使用。 | 其他节点会在一分钟内失去这些密钥。重新启用共享后，访问密钥可再次使用。 |
| `address.title` | Address for other nodes | Address | 供其他节点使用的地址 | 地址 |
| `address.reach.docker-same-computer` | For a node in Docker on the same computer | For Docker on the same computer | 用于同一台电脑上 Docker 中的节点 | 用于同一台电脑上的 Docker |
| `address.reach.same-computer` | For a node on the same computer | For the same computer | 用于同一台电脑上的节点 | 用于同一台电脑 |
| `address.reach.private-network` | For other computers in your private network | For your private network | 用于你的私有网络中的其他电脑 | 用于你的私有网络 |
| `address.only.CONTAINER_CANNOT_TELL` | For other computers, use the private network address of the computer this node runs on, with port {{port}}. This node runs in Docker and can't show that address. Port {{port}} must be published. | For other computers, use https:// with this computer's local or private network address and port {{port}}. Docker must publish the port. | 对于其他电脑，请使用此节点所在电脑的私有网络地址，加端口 {{port}}。此节点在 Docker 中运行，无法显示该地址。端口 {{port}} 必须已发布。 | 如需供其他电脑使用，请用 https:// 加这台电脑的局域网或私有网络地址和端口 {{port}}。Docker 必须发布该端口。 |
| `access.none` | Create one for each node that uses these keys. | Create one for each node. | 为每个使用这些密钥的节点创建一个。 | 为每个节点创建一个。 |
| `access.createdNote` | Copy it now. It is shown only this once. Enter it on the other node with the address above, in Settings → Key Vault → Sharing. | Copy it now. It is shown only once. | 请立即复制。它只显示这一次。在另一个节点的“设置 → 密钥库 → 共享”中，将它与上面的地址一起输入。 | 请立即复制，它只显示一次。 |
| `access.revoke` | Revoke | Remove | 撤销 | 移除 |
| `access.revokeQuestion` | Revoke “{{name}}”? | Remove “{{name}}”? | 撤销“{{name}}”？ | 移除“{{name}}”？ |
| `access.revokeNote` | The node that uses it loses these keys within a minute. | {{node}} used it last and loses these keys within a minute. | 使用它的节点会在一分钟内失去这些密钥。 | {{node}} 上次使用了它，会在一分钟内失去这些密钥。 |
| `access.revoked` | “{{name}}” revoked. | “{{name}}” removed. | “{{name}}”已撤销。 | “{{name}}”已移除。 |
| `connect.lead` | On the other node, turn on sharing and create an access key. Enter both here. | Copy these from Sharing on the other node. | 在另一个节点上打开共享并创建访问密钥，然后将地址和访问密钥填在这里。 | 请从另一个节点的“共享”中复制。 |
| `connect.keepKey` | Leave empty to keep the saved access key | Leave empty to keep the saved one | 留空则保留已保存的访问密钥 | 留空则保留已保存的 |
| `connect.done` | This node uses the keys of {{node}}. | Connected to {{node}}'s key vault. | 此节点使用 {{node}} 的密钥。 | 已连接到 {{node}} 的密钥库。 |
| `connect.newAddressKey` | Enter the access key for this address. The saved one belongs to {{node}}. | Enter the access key for this address. | 请输入此地址的访问密钥。已保存的属于 {{node}}。 | 请输入此地址的访问密钥。 |
| `connect.unchangedConnected` | The connection to {{node}} was not changed. | Nothing was changed. | 与 {{node}} 的连接未更改。 | 未做任何更改。 |
| `connect.missing` | {{node}} gives this node no key for {{providers}}. Runs that need one fail. | {{node}} gives no key for {{providers}}. Runs that need one fail. | {{node}} 没有向此节点提供 {{providers}} 的密钥。需要它的运行会失败。 | {{node}} 没有提供 {{providers}} 的密钥。需要它的运行会失败。 |
| `connect.error.INVALID` | This is not a full address. Enter it as the other node shows it. | Enter the full address, as the other node shows it. | 这不是完整的地址。请按另一个节点显示的内容输入。 | 请输入另一个节点显示的完整地址。 |
| `connect.error.UNENCRYPTED` | Keys would travel to {{address}} unencrypted. Use an https address, or an address on this computer or in your private network. | Use the address that starts with https://, as the other node shows it. | 密钥会以未加密方式传到 {{address}}。请使用 https 地址，或这台电脑上、你的私有网络中的地址。 | 请使用另一个节点显示的、以 https:// 开头的地址。 |
| `connect.error.UNREACHABLE` | {{address}} does not answer. Check the address, and that AutoByteus is running there. | {{address}} does not answer. Check the address, and that AutoByteus is running and up to date there. | {{address}} 没有应答。请检查地址，并确认那里的 AutoByteus 正在运行。 | {{address}} 没有应答。请检查地址，并确认那里的 AutoByteus 正在运行且是最新的。 |
| `connect.error.REFUSED` | {{address}} did not accept the access key. Check the access key, and that AutoByteus is up to date there. | {{address}} refused the access key. Check the access key. | {{address}} 未接受访问密钥。请检查访问密钥，并确认那里的 AutoByteus 是最新的。 | {{address}} 拒绝了访问密钥。请检查访问密钥。 |
| `connect.error.SHARING_OFF` | Sharing is off on {{address}}. Turn it on there first. | Sharing is off on {{address}}. Turn it on there. | {{address}} 的共享已关闭。请先在那里打开。 | {{address}} 的共享已关闭。请在那里打开。 |
| `other.lead` | What else this node keeps. These are never shared. | These are never shared. | 此节点保存的其他内容。它们从不共享。 | 这些从不共享。 |
| `other.none` | Nothing else is kept on this node. | No other secrets. | 此节点没有保存其他内容。 | 没有其他机密。 |
| `other.kind.mcp` | MCP server | MCP servers | MCP 服务器 | MCP 服务器 |
| `other.kind.application` | Application | Applications | 应用 | 应用 |
| `other.open.mcp` | Open MCP Servers | Open MCP server | 打开“MCP 服务器” | 打开 MCP 服务器 |
| `other.open.application` | Open Applications | Open application | 打开“应用” | 打开应用 |
| `turnFailure.key.title.VAULT_NOT_REACHABLE` | {{node}} can’t be reached | Can’t reach {{node}} | 无法连接 {{node}} | 无法连接 {{node}} |
| `turnFailure.key.title.ACCESS_KEY_REFUSED` | {{node}} refused this node’s access key | {{node}} refused the access key | {{node}} 拒绝了此节点的访问密钥 | {{node}} 拒绝了访问密钥 |
| `turnFailure.key.guidance.NO_KEY_IN_USE` | Use a key in Settings → Key Vault, then continue. | Choose a key in the Key Vault, then continue. | 请在“设置 → 密钥库”中使用一个密钥，然后继续。 | 请在密钥库中选择一个密钥，然后继续。 |
| `turnFailure.key.guidance.VAULT_NOT_REACHABLE` | Check that AutoByteus is running on {{node}}, then continue. | Check that AutoByteus is running on {{node}} and that its address has not changed, then continue. | 请确认 {{node}} 上的 AutoByteus 正在运行，然后继续。 | 请确认 {{node}} 上的 AutoByteus 正在运行，且它的地址没有变，然后继续。 |
| `turnFailure.key.guidance.ACCESS_KEY_REFUSED` | Check the access key, and that AutoByteus is up to date on {{node}}, then continue. | Check the access key, then continue. | 请检查访问密钥，并确认 {{node}} 上的 AutoByteus 是最新的，然后继续。 | 请检查访问密钥，然后继续。 |
| `turnFailure.key.guidance.SHARING_OFF` | Turn on sharing there, then continue. | Turn it on there, then continue. | 请在那里打开共享，然后继续。 | 请在那里打开，然后继续。 |
| `turnFailure.key.guidance.KEY_REMOVED` | Use another key in Settings → Key Vault, then continue. | Choose another key in the Key Vault, then continue. | 请在“设置 → 密钥库”中使用其他密钥，然后继续。 | 请在密钥库中选择其他密钥，然后继续。 |
| `turnFailure.key.guidance.KEY_REJECTED_BY_PROVIDER` | Use another key or add a new one in Settings → Key Vault, then continue. | Update the key or choose another one in the Key Vault, then continue. | 请在“设置 → 密钥库”中使用其他密钥或添加新密钥，然后继续。 | 请在密钥库中更新该密钥或选择其他密钥，然后继续。 |
| `settings.components.settings.ProviderAPIKeyManager.custom_provider_saved_successfully` | Custom provider saved successfully | Provider saved | 自定义提供商保存成功 | 提供商已保存 |
| `settings.components.settings.ProviderAPIKeyManager.failed_to_save_custom_provider` | Failed to save custom provider | Couldn't save the provider | 保存自定义提供商失败 | 无法保存提供商 |
| `settings.components.settings.ProviderAPIKeyManager.custom_provider_deleted_successfully` | Custom provider {{provider}} removed successfully | {{provider}} removed | 已成功移除自定义提供商 {{provider}} | 已移除 {{provider}} |
| `settings.components.settings.ProviderAPIKeyManager.failed_to_delete_custom_provider` | Failed to remove custom provider {{provider}} | Couldn't remove {{provider}} | 移除自定义提供商 {{provider}} 失败 | 无法移除 {{provider}} |

## Deleted

| Key | Was | 原文 |
| --- | --- | --- |
| `saving` | Saving… | 正在保存… |
| `done` | Done | 完成 |
| `inUseHere` | In use on this node | 此节点使用中 |
| `useHere` | Use on this node | 在此节点使用 |
| `useEveryNode` | Use on every node of this key vault | 在使用此密钥库的所有节点上使用 |
| `useEveryNodeNote` | Except nodes that chose their own key | 自行选择了密钥的节点除外 |
| `removeNote` | It is not in use. | 它未在使用中。 |
| `noneInUseThere` | No key is in use on {{node}}. You can use one on this node. | {{node}} 上没有使用中的密钥。你可以在此节点使用其中一个。 |
| `follow` | Follow {{node}} | 跟随 {{node}} |
| `ownChoice` | This node uses its own choice, not the key in use on {{node}}. | 此节点使用自己的选择，而不是 {{node}} 上使用中的密钥。 |
| `useOnlyNote` | This node's access key can use these keys, not change them. Add or change keys on {{node}}. | 此节点的访问密钥只能使用这些密钥，不能更改。请在 {{node}} 上添加或更改密钥。 |
| `manageNote` | Keys you add or change here are stored on {{node}}. | 你在此添加或更改的密钥保存在 {{node}} 上。 |
| `notIncluded` | This node's access key does not include {{provider}}. | 此节点的访问密钥不包含 {{provider}}。 |
| `notIncludedHelp` | To use its keys here, create an access key that includes it on {{node}}, then enter it in Sharing. | 要在此使用它的密钥，请在 {{node}} 上创建包含它的访问密钥，然后在“共享”中输入。 |
| `unknown.UNREACHABLE` | The keys appear when {{node}} can be reached. | {{node}} 可以连接后，密钥会显示在这里。 |
| `unknown.REFUSED` | The keys appear when {{node}} accepts this node's access key. | {{node}} 接受此节点的访问密钥后，密钥会显示在这里。 |
| `unknown.SHARING_OFF` | The keys appear when sharing is on again on {{node}}. | {{node}} 重新打开共享后，密钥会显示在这里。 |
| `unknown.NETWORK_REFUSED` | The keys appear when {{node}} accepts this node's network. | {{node}} 接受此节点的网络后，密钥会显示在这里。 |
| `nowUsesHere` | {{provider}} now uses “{{label}}” on this node. | {{provider}} 现在在此节点使用“{{label}}”。 |
| `followsNow` | {{provider}} follows {{node}} again. | {{provider}} 重新跟随 {{node}}。 |
| `dot.notIncluded` | not included in the access key | 不在访问密钥的范围内 |
| `testKeyNote` | Only for AutoByteus's own tests. | 仅用于 AutoByteus 自身的测试。 |
| `geminiNone` | No mode is active yet. The first one you save is used. | 尚无使用中的模式。将使用你最先保存的那个。 |
| `searchNone` | No service is active yet. The first one you save is used. | 尚无使用中的服务。将使用你最先保存的那个。 |
| `geminiOwnSetting` | The mode is a setting of this node only. | 模式只是此节点的设置。 |
| `searchOwnSetting` | The service is a setting of this node only. | 服务只是此节点的设置。 |
| `state.NETWORK_REFUSED` | {{node}} refused this node's network | {{node}} 拒绝了此节点的网络 |
| `help.NETWORK_REFUSED` | Use an address of {{node}} in your private network, such as Tailscale. Until then this node has no keys. | 请使用 {{node}} 在你的私有网络（如 Tailscale）中的地址。在此之前，此节点没有密钥。 |
| `sharing.source` | Use keys from | 使用密钥来自 |
| `sharing.own` | This node | 此节点 |
| `sharing.another` | Another node | 其他节点 |
| `own.notUsed` | This node uses the keys of {{node}}. Its own key vault is kept. | 此节点使用 {{node}} 的密钥。它自己的密钥库会保留。 |
| `own.useThis` | Use this node's key vault | 使用此节点的密钥库 |
| `own.useThisQuestion` | Use this node's key vault? | 使用此节点的密钥库？ |
| `own.useThisNote` | Runs you start or continue from now on no longer use the keys of {{node}}. To connect again you need the access key: this node forgets it. It stays valid on {{node}} until you revoke it there. | 之后启动或继续的运行不再使用 {{node}} 的密钥。再次连接需要访问密钥：此节点会忘记它。在你于 {{node}} 上撤销之前，它在那里仍然有效。 |
| `own.usedNow` | This node uses its own key vault. | 此节点使用自己的密钥库。 |
| `own.title` | This node's own keys | 此节点自己的密钥 |
| `own.none` | This node's own key vault has no provider keys. | 此节点自己的密钥库中没有提供商密钥。 |
| `own.note` | They are not used while this node uses another key vault. | 此节点使用其他密钥库时，不会用到它们。 |
| `own.noteManage` | Choose keys to copy to {{node}}. They also stay here until you remove them. | 选择要复制到 {{node}} 的密钥。它们也会留在这里，直到你移除。 |
| `own.notIncluded` | The access key does not include this provider. | 访问密钥不包含此提供商。 |
| `own.labelTaken` | {{node}} already has “{{label}}”. | {{node}} 已有“{{label}}”。 |
| `own.otherLabel` | Enter another label | 输入其他标签 |
| `own.missingLabel` | Enter another label for each key that {{node}} already has. | 请为 {{node}} 已有的每个密钥输入其他标签。 |
| `own.copyOne` | Copy 1 key to {{node}} | 将 1 个密钥复制到 {{node}} |
| `own.copy` | Copy {{count}} keys to {{node}} | 将 {{count}} 个密钥复制到 {{node}} |
| `own.copiedOne` | 1 key copied to {{node}}. | 已将 1 个密钥复制到 {{node}}。 |
| `own.copied` | {{count}} keys copied to {{node}}. | 已将 {{count}} 个密钥复制到 {{node}}。 |
| `own.removeNote` | This removes it from this node's own key vault only. | 仅从此节点自己的密钥库中移除。 |
| `share.note` | Another node uses these keys with an address and an access key. | 其他节点通过地址和访问密钥使用这些密钥。 |
| `address.openExtensions` | Open Extensions | 打开“扩展” |
| `address.only.NO_PRIVATE_NETWORK_OR_HTTPS` | Only nodes on the same computer can connect. For other computers, set up a private network such as Tailscale. | 只有同一台电脑上的节点可以连接。要让其他电脑连接，请设置私有网络，如 Tailscale。 |
| `access.whileOff` | They work again when sharing is on. | 重新打开共享后可再次使用。 |
| `access.name` | Name | 名称 |
| `access.namePlaceholder` | For example the name of the node | 例如节点的名称 |
| `access.rightLabel` | Access | 权限 |
| `access.right.use` | Use | 使用 |
| `access.right.manage` | Use and manage | 使用和管理 |
| `access.manageNote` | Also add, change and remove keys, and choose the key in use for every node. | 还可以添加、更改和移除密钥，并为所有节点选择使用中的密钥。 |
| `access.rangeLabel` | Keys | 密钥 |
| `access.rangeAll` | All providers | 所有提供商 |
| `access.rangeSome` | Chosen providers | 选定的提供商 |
| `access.rangeMissing` | Choose at least one provider. | 请至少选择一个提供商。 |
| `access.createdTitle` | Access key for “{{name}}” | “{{name}}”的访问密钥 |
| `access.createdOn` | Created {{date}} | 创建于 {{date}} |
| `connect.sharingFirst` | This node shares its own keys. Turn off sharing first. | 此节点正在共享自己的密钥。请先关闭共享。 |
| `connect.showSharing` | Show sharing | 查看共享 |
| `connect.unchanged` | This node still uses its own key vault. | 此节点仍使用自己的密钥库。 |
| `connect.copyKeys` | Copy keys from this node to {{node}} | 将此节点的密钥复制到 {{node}} |
| `connect.error.NETWORK_REFUSED` | {{address}} does not accept this node's network. Use its address in your private network, such as Tailscale. | {{address}} 不接受此节点的网络。请使用它在你的私有网络（如 Tailscale）中的地址。 |
| `other.kind.github` | Connection for integrations | 用于集成的连接 |
| `other.kind.custom` | Custom provider | 自定义提供商 |
| `other.open.github` | Open Integrations | 打开“集成” |
| `other.open.custom` | Open provider | 打开提供商 |
| `turnFailure.key.title.NETWORK_REFUSED` | {{node}} refused this node’s network | {{node}} 拒绝了此节点的网络 |
| `turnFailure.key.title.NOT_IN_RANGE` | This node’s access key does not include {{provider}} | 此节点的访问密钥不包含 {{provider}} |
| `turnFailure.key.guidance.NETWORK_REFUSED` | Enter an address of {{node}} in your private network, such as Tailscale, in Settings → Key Vault → Sharing, then continue. | 请在“设置 → 密钥库 → 共享”中输入 {{node}} 在你的私有网络（如 Tailscale）中的地址，然后继续。 |
| `turnFailure.key.guidance.NOT_IN_RANGE` | Create an access key on {{node}} that includes {{provider}} and enter it in Settings → Key Vault → Sharing, then continue. | 请在 {{node}} 上创建包含 {{provider}} 的访问密钥，并在“设置 → 密钥库 → 共享”中输入，然后继续。 |
| `settings.components.settings.ProviderAPIKeyManager.add_custom_provider` | Add custom provider | 添加自定义提供商 |
| `settings.components.settings.ProviderAPIKeyManager.add_custom_provider_description` | Create and validate a reusable OpenAI-compatible provider inside the provider browser. | 在提供商浏览器中创建并验证可复用的 OpenAI 兼容提供商。 |
| `settings.components.settings.ProviderAPIKeyManager.custom_provider_name` | Provider name | 提供商名称 |
| `settings.components.settings.ProviderAPIKeyManager.custom_provider_name_placeholder` | My Company Gateway | 我的公司网关 |
| `settings.components.settings.ProviderAPIKeyManager.base_url` | Base URL | 基础 URL |
| `settings.components.settings.ProviderAPIKeyManager.base_url_placeholder` | https://gateway.example.com/v1 | https://gateway.example.com/v1 |
| `settings.components.settings.ProviderAPIKeyManager.api_key` | API key | API 密钥 |
| `settings.components.settings.ProviderAPIKeyManager.api_key_placeholder` | sk-... | sk-... |
| `settings.components.settings.ProviderAPIKeyManager.load_models` | Load Models | 加载模型 |
| `settings.components.settings.ProviderAPIKeyManager.save_custom_provider` | Save Provider | 保存提供商 |
| `settings.components.settings.ProviderAPIKeyManager.custom_provider_save_requires_probe` | Load models successfully before saving this provider. | 请先成功加载模型，再保存此提供商。 |
| `settings.components.settings.ProviderAPIKeyManager.custom_provider_probe_stale` | Draft fields changed after the last probe. Load models again before saving. | 草稿字段已在上次探测后发生变化。请重新加载模型再保存。 |
| `settings.components.settings.ProviderAPIKeyManager.custom_provider_probe_preview` | Probe preview | 探测预览 |
| `settings.components.settings.ProviderAPIKeyManager.custom_provider_probe_preview_description` | Review the current draft connection result before saving. | 保存前先查看当前草稿连接的验证结果。 |
| `settings.components.settings.ProviderAPIKeyManager.models_count` | {{count}} models | {{count}} 个模型 |
| `settings.components.settings.ProviderAPIKeyManager.no_models_discovered` | The provider responded but did not return any models. | 提供商已响应，但没有返回任何模型。 |
| `settings.components.settings.ProviderAPIKeyManager.no_probe_result` | Load models to validate the draft provider and preview supported models. | 请先加载模型，以验证草稿提供商并预览支持的模型。 |
| `settings.profile.eyebrow` | Profile | 个人资料 |
| `settings.display.eyebrow` | Display | 显示 |
| `settings.language.eyebrow` | Language | 语言 |
| `extensions.page.eyebrow` | Extensions | 扩展 |
| `tools.components.tools.McpGatewayPanel.external_mcp_gateway` | External MCP Gateway | 外部 MCP 网关 |

## New

| Key | English | 简体中文 |
| --- | --- | --- |
| `enterNewKey` | Enter new API key | 输入新的 API 密钥 |
| `enterNewToken` | Enter new token | 输入新的令牌 |
| `fieldOf` | {{field}} for {{label}} | {{label}}：{{field}} |
| `savedHidden` | Saved | 已保存 |
| `useNoteConnected` | Your choice is for this node only. | 你的选择只对此节点生效。 |
| `changedThere` | Add and change keys on {{node}}. | 请在 {{node}} 上添加和更改密钥。 |
| `unknown` | Can't show the keys now. | 现在无法显示密钥。 |
| `help.UNREACHABLE.here` | Keys already used here work until {{until}} or a restart. It reconnects by itself. If its address changed, click Change. | 在此用过的密钥可用到 {{until}} 或重启为止。会自动重新连接。如果它的地址变了，请点“更改”。 |
| `help.UNREACHABLE_AFTER_RESTART.here` | It reconnects by itself. No keys until then. If its address changed, click Change. | 会自动重新连接。在此之前没有密钥。如果它的地址变了，请点“更改”。 |
| `newProvider.lead` | For any OpenAI-compatible API. | 适用于任何兼容 OpenAI 的 API。 |
| `newProvider.name` | Name | 名称 |
| `newProvider.load` | Load models | 加载模型 |
| `newProvider.noModels` | It has no models. | 它没有模型。 |
| `disconnect` | Disconnect | 断开连接 |
| `disconnect.question` | Disconnect from {{node}}'s key vault? | 断开与 {{node}} 的密钥库的连接？ |
| `disconnect.note` | This node uses its own keys again. To connect again, you need the access key. | 此节点会重新使用自己的密钥。再次连接需要访问密钥。 |
| `disconnect.done` | Disconnected from {{node}}'s key vault. | 已断开与 {{node}} 的密钥库的连接。 |
| `address.reach.local-network` | For your local network | 用于你的局域网 |
| `address.only.NO_NETWORK` | For other computers, connect this computer to a network. | 如需供其他电脑使用，请将这台电脑连接到网络。 |
| `access.newName` | Access key {{number}} | 访问密钥 {{number}} |
| `access.notUsed` | Not used yet | 尚未使用 |
| `access.lastUse` | Last used by {{node}}, {{date}} | 上次由 {{node}} 使用，{{date}} |
| `connect.title` | Use another node's key vault | 使用其他节点的密钥库 |
| `connect.notWhileSharing` | Turn off sharing to use another node's key vault. | 关闭共享后才能使用其他节点的密钥库。 |
| `connect.error.KEY_INCOMPLETE` | The access key is not complete. Paste all of it. | 访问密钥不完整。请粘贴完整内容。 |
| `connect.error.WRONG_NODE` | This access key is not from the node at {{address}}. Nothing was sent to it. Check the address and the access key. | 此访问密钥不属于 {{address}} 上的节点。没有向它发送任何内容。请检查地址和访问密钥。 |
| `other.kind.integration` | Integrations | 集成 |
| `other.claudeNote` | Used for Claude calls from nodes that run through this one. | 用于其他节点经由本节点发出的 Claude 调用。 |
| `other.dot.ready` | value saved | 已保存值 |
| `other.dot.attention` | a required value is missing | 缺少必填的值 |
| `other.dot.none` | not set | 未设置 |
| `other.required` | Required | 必填 |
| `other.open.integration` | Open integration | 打开集成 |
| `other.notSet` | Not set | 未设置 |
| `other.enterNew` | Enter new value | 输入新的值 |
| `other.secretOf` | {{secret}}, {{owner}} | {{owner}}：{{secret}} |
| `other.saved` | {{owner}}: {{secret}} saved. | {{owner}}：{{secret}}已保存。 |
| `other.refused.integration` | {{name}} rejected the token. | {{name}} 拒绝了该令牌。 |
| `other.noAnswer.integration` | The token could not be checked with {{name}}. Try again. | 无法向 {{name}} 校验该令牌。请重试。 |
| `other.refused.custom` | {{name}} refused the key. Check the key. | {{name}} 拒绝了该密钥。请检查密钥。 |
| `other.noAnswer.custom` | {{address}} does not answer. Try again. | {{address}} 没有响应。请重试。 |
| `settings.page.title` | Settings | 设置 |
| `settings.page.breadcrumb` | Breadcrumb | 导航路径 |
| `settings.page.allSections` | All settings | 全部设置 |
| `settings.page.closeSections` | Close settings list | 关闭设置列表 |
| `settings.page.backTo` | Back to {{name}} | 返回{{name}} |
