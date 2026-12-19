# UI copy: vault-settings-779

Every text this design adds or changes, generated from the reference's own message files (`localization/messages/en` and `zh-CN`). `{{…}}` is filled in by the page. `ui-ux-spec.md` says when each one shows.

## Settings navigation

`settings.ts`, 1 texts.

| Key | English | 简体中文 |
| --- | --- | --- |
| `settings.page.sections.vault` | Key Vault | 密钥库 |

## Settings → Key Vault

`vaultSettings.ts`, 242 texts.

| Key | English | 简体中文 |
| --- | --- | --- |
| `settings.vault.title` | Key Vault | 密钥库 |
| `settings.vault.tab.keys` | Keys | 密钥 |
| `settings.vault.tab.sharing` | Sharing | 共享 |
| `settings.vault.tab.other` | Other secrets | 其他机密 |
| `settings.vault.loading` | Loading keys… | 正在加载密钥… |
| `settings.vault.unreadable` | This node's key vault can't be read | 无法读取此节点的密钥库 |
| `settings.vault.unreadableReason` | Its file or the key that opens it is missing or damaged. Nothing was changed. | 它的文件或用来打开它的密钥缺失或损坏。未做任何更改。 |
| `settings.vault.retry` | Retry | 重试 |
| `settings.vault.checking` | Checking… | 正在检查… |
| `settings.vault.checkAgain` | Check again | 重新检查 |
| `settings.vault.save` | Save | 保存 |
| `settings.vault.saving` | Saving… | 正在保存… |
| `settings.vault.cancel` | Cancel | 取消 |
| `settings.vault.done` | Done | 完成 |
| `settings.vault.copy` | Copy | 复制 |
| `settings.vault.copied` | Copied | 已复制 |
| `settings.vault.copyAria` | Copy {{what}} | 复制 {{what}} |
| `settings.vault.testing` | Testing and saving… | 正在测试并保存… |
| `settings.vault.qwenTest.address` | {{address}} does not answer. Check the base URL. Nothing was changed. | {{address}} 没有应答。请检查基础 URL。未做任何更改。 |
| `settings.vault.qwenTest.key` | Qwen did not accept the key at {{address}}. Check the key and the base URL. Nothing was changed. | Qwen 在 {{address}} 未接受该密钥。请检查密钥和基础 URL。未做任何更改。 |
| `settings.vault.saveFailed` | Couldn't save. Nothing was changed. | 无法保存。未做任何更改。 |
| `settings.vault.label` | Label | 标签 |
| `settings.vault.labelPlaceholder` | Work, Personal, … | 工作、个人…… |
| `settings.vault.apiKey` | API key | API 密钥 |
| `settings.vault.newKey` | New API key for “{{label}}” | “{{label}}”的新 API 密钥 |
| `settings.vault.token` | Token | 令牌 |
| `settings.vault.enterKey` | Enter API key | 输入 API 密钥 |
| `settings.vault.enterToken` | Enter token | 输入令牌 |
| `settings.vault.keepSavedKey` | Leave empty to keep the saved key | 留空则保留已保存的密钥 |
| `settings.vault.baseUrl` | Base URL | 基础 URL |
| `settings.vault.servingConfig` | Serving config path | 服务配置路径 |
| `settings.vault.missing.label` | Enter a label. | 请输入标签。 |
| `settings.vault.missing.value` | Enter the API key. | 请输入 API 密钥。 |
| `settings.vault.missing.token` | Enter the token. | 请输入令牌。 |
| `settings.vault.missing.baseUrl` | Enter the base URL that came with the key. | 请输入随密钥一起提供的基础 URL。 |
| `settings.vault.missing.servingConfig` | Enter the serving config path. | 请输入服务配置路径。 |
| `settings.vault.missing.change` | Enter a new API key or another path. | 请输入新的 API 密钥或其他路径。 |
| `settings.vault.baseUrlInvalid` | Enter a full URL that starts with http:// or https://. | 请输入以 http:// 或 https:// 开头的完整 URL。 |
| `settings.vault.labelTaken` | {{provider}} already has a key with the label “{{label}}”. Enter another label. | {{provider}} 已有标签为“{{label}}”的密钥。请输入其他标签。 |
| `settings.vault.showTyped` | Show the typed key | 显示输入的密钥 |
| `settings.vault.hideTyped` | Hide the typed key | 隐藏输入的密钥 |
| `settings.vault.defaultLabel` | Default | 默认 |
| `settings.vault.keysOf` | {{provider}} keys | {{provider}} 的密钥 |
| `settings.vault.usedWith` | Used with {{option}} | 用于 {{option}} |
| `settings.vault.inUse` | In use | 使用中 |
| `settings.vault.inUseHere` | In use on this node | 此节点使用中 |
| `settings.vault.inUseThere` | In use on {{node}} | {{node}} 使用中 |
| `settings.vault.changed` | Changed {{date}} | 更改于 {{date}} |
| `settings.vault.use` | Use | 使用 |
| `settings.vault.useAria` | Use {{label}} | 使用 {{label}} |
| `settings.vault.useHere` | Use on this node | 在此节点使用 |
| `settings.vault.useEveryNode` | Use on every node of this key vault | 在使用此密钥库的所有节点上使用 |
| `settings.vault.useEveryNodeNote` | Except nodes that chose their own key | 自行选择了密钥的节点除外 |
| `settings.vault.actionsOf` | More for {{label}} | {{label}} 的更多操作 |
| `settings.vault.add` | Add key | 添加密钥 |
| `settings.vault.rename` | Rename | 重命名 |
| `settings.vault.replace` | Replace key | 更换密钥 |
| `settings.vault.replaceQwen` | Replace key and base URL | 更换密钥和基础 URL |
| `settings.vault.replaceVertex` | Replace key or path | 更换密钥或路径 |
| `settings.vault.remove` | Remove | 移除 |
| `settings.vault.useNote` | Use applies to runs you start or continue from now on. A run that is running keeps its key until it stops. | “使用”对之后启动或继续的运行生效。正在进行的运行会继续用原来的密钥，直到停止。 |
| `settings.vault.useNoteShared` | Nodes that use this key vault follow within a minute. | 使用此密钥库的节点会在一分钟内跟随。 |
| `settings.vault.removeQuestion` | Remove “{{label}}”? | 移除“{{label}}”？ |
| `settings.vault.removeNote` | It is not in use. | 它未在使用中。 |
| `settings.vault.removeNoteShared` | It is not the key in use. A node that chose it for itself loses it. | 它不是使用中的密钥。自行选择了它的节点将失去它。 |
| `settings.vault.removeInUse` | It is in use. {{provider}} then has no key in use until you choose another one. | 它正在使用中。移除后，在你选择其他密钥之前，{{provider}} 没有使用中的密钥。 |
| `settings.vault.removeInUseShared` | It is in use, also on the nodes that use this key vault. {{provider}} then has no key in use until another one is chosen. | 它正在使用中，使用此密钥库的节点也在用它。移除后，在选择其他密钥之前，{{provider}} 没有使用中的密钥。 |
| `settings.vault.noneInUse` | No key is in use. Choose one with Use. | 没有使用中的密钥。请用“使用”选择一个。 |
| `settings.vault.noneInUseThere` | No key is in use on {{node}}. You can use one on this node. | {{node}} 上没有使用中的密钥。你可以在此节点使用其中一个。 |
| `settings.vault.choiceRemoved` | The key this node used, “{{label}}”, was removed from {{node}}. This node has no key in use until you choose one or follow {{node}}. | 此节点使用的密钥“{{label}}”已从 {{node}} 移除。在你选择密钥或跟随 {{node}} 之前，此节点没有使用中的密钥。 |
| `settings.vault.choiceRemovedUnknown` | The key this node used was removed from {{node}}. This node has no key in use until you choose one or follow {{node}}. | 此节点使用的密钥已从 {{node}} 移除。在你选择密钥或跟随 {{node}} 之前，此节点没有使用中的密钥。 |
| `settings.vault.follow` | Follow {{node}} | 跟随 {{node}} |
| `settings.vault.ownChoice` | This node uses its own choice, not the key in use on {{node}}. | 此节点使用自己的选择，而不是 {{node}} 上使用中的密钥。 |
| `settings.vault.useOnlyNote` | This node's access key can use these keys, not change them. Add or change keys on {{node}}. | 此节点的访问密钥只能使用这些密钥，不能更改。请在 {{node}} 上添加或更改密钥。 |
| `settings.vault.manageNote` | Keys you add or change here are stored on {{node}}. | 你在此添加或更改的密钥保存在 {{node}} 上。 |
| `settings.vault.noKeyUseOnly` | {{node}} has no {{provider}} key. Add one there: this node's access key can use keys, not change them. | {{node}} 没有 {{provider}} 密钥。请在那里添加：此节点的访问密钥只能使用密钥，不能更改。 |
| `settings.vault.noKeyOffline` | {{node}} had no {{provider}} key when it last answered. | {{node}} 上次应答时没有 {{provider}} 密钥。 |
| `settings.vault.notIncluded` | This node's access key does not include {{provider}}. | 此节点的访问密钥不包含 {{provider}}。 |
| `settings.vault.notIncludedHelp` | To use its keys here, create an access key that includes it on {{node}}, then enter it in Sharing. | 要在此使用它的密钥，请在 {{node}} 上创建包含它的访问密钥，然后在“共享”中输入。 |
| `settings.vault.unknown.UNREACHABLE` | The keys appear when {{node}} can be reached. | {{node}} 可以连接后，密钥会显示在这里。 |
| `settings.vault.unknown.REFUSED` | The keys appear when {{node}} accepts this node's access key. | {{node}} 接受此节点的访问密钥后，密钥会显示在这里。 |
| `settings.vault.unknown.SHARING_OFF` | The keys appear when sharing is on again on {{node}}. | {{node}} 重新打开共享后，密钥会显示在这里。 |
| `settings.vault.unknown.NETWORK_REFUSED` | The keys appear when {{node}} accepts this node's network. | {{node}} 接受此节点的网络后，密钥会显示在这里。 |
| `settings.vault.saved` | {{provider}} key saved. | {{provider}} 密钥已保存。 |
| `settings.vault.changedToast` | “{{label}}” changed. | “{{label}}”已更改。 |
| `settings.vault.removed` | “{{label}}” removed. | “{{label}}”已移除。 |
| `settings.vault.nowUses` | {{provider}} now uses “{{label}}”. | {{provider}} 现在使用“{{label}}”。 |
| `settings.vault.nowUsesHere` | {{provider}} now uses “{{label}}” on this node. | {{provider}} 现在在此节点使用“{{label}}”。 |
| `settings.vault.followsNow` | {{provider}} follows {{node}} again. | {{provider}} 重新跟随 {{node}}。 |
| `settings.vault.providers` | Providers | 提供商 |
| `settings.vault.services` | Services | 服务 |
| `settings.vault.testKeys` | Test keys | 测试密钥 |
| `settings.vault.webSearch` | Web search | 网页搜索 |
| `settings.vault.dot.ready` | key in use | 有使用中的密钥 |
| `settings.vault.dot.attention` | no key in use | 没有使用中的密钥 |
| `settings.vault.dot.unknown` | keys not known now | 目前不知道有哪些密钥 |
| `settings.vault.dot.notIncluded` | not included in the access key | 不在访问密钥的范围内 |
| `settings.vault.dot.none` | no key | 没有密钥 |
| `settings.vault.customStays` | This key stays on this node. It is not shared. | 此密钥只留在此节点，不会共享。 |
| `settings.vault.ollama` | Ollama needs no key. Its address is in Server Settings → Basics. | Ollama 不需要密钥。它的地址在“服务器设置 → 基本”中。 |
| `settings.vault.lmStudio` | LM Studio needs a key only when its server asks for one. | 只有当 LM Studio 的服务器要求时才需要密钥。 |
| `settings.vault.testKeyNote` | Only for AutoByteus's own tests. | 仅用于 AutoByteus 自身的测试。 |
| `settings.vault.geminiModes` | Gemini mode | Gemini 模式 |
| `settings.vault.searchServices` | Web search service | 网页搜索服务 |
| `settings.vault.active` | (active) | （使用中） |
| `settings.vault.useOption` | Use {{option}} | 使用 {{option}} |
| `settings.vault.optionActive` | {{name}} now uses {{option}}. | {{name}} 现在使用 {{option}}。 |
| `settings.vault.geminiChoose` | Choose the mode this node uses. Until then Gemini does not work here. | 请选择此节点使用的模式。在此之前，Gemini 在此节点无法使用。 |
| `settings.vault.searchChoose` | Choose the service this node uses. Until then web search does not work here. | 请选择此节点使用的服务。在此之前，网页搜索在此节点无法使用。 |
| `settings.vault.geminiNone` | No mode is active yet. The first one you save is used. | 尚无使用中的模式。将使用你最先保存的那个。 |
| `settings.vault.searchNone` | No service is active yet. The first one you save is used. | 尚无使用中的服务。将使用你最先保存的那个。 |
| `settings.vault.geminiOwnSetting` | The mode is a setting of this node only. | 模式只是此节点的设置。 |
| `settings.vault.searchOwnSetting` | The service is a setting of this node only. | 服务只是此节点的设置。 |
| `settings.vault.projectSaved` | Vertex project saved. | Vertex 项目已保存。 |
| `settings.vault.option.GEMINI_AI_STUDIO` | AI Studio | AI Studio |
| `settings.vault.option.GEMINI_VERTEX_EXPRESS` | Vertex Express | Vertex Express |
| `settings.vault.option.SERPER` | Serper | Serper |
| `settings.vault.option.SERPAPI` | SerpApi | SerpApi |
| `settings.vault.option.VERTEX_AI_SEARCH` | Vertex AI Search | Vertex AI Search |
| `settings.vault.option.VERTEX_PROJECT` | Vertex project | Vertex 项目 |
| `settings.vault.keyring.ANTHROPIC` | Anthropic | Anthropic |
| `settings.vault.keyring.DEEPSEEK` | DeepSeek | DeepSeek |
| `settings.vault.keyring.GEMINI_AI_STUDIO` | Gemini (AI Studio) | Gemini (AI Studio) |
| `settings.vault.keyring.GEMINI_VERTEX_EXPRESS` | Gemini (Vertex Express) | Gemini (Vertex Express) |
| `settings.vault.keyring.GLM` | GLM | GLM |
| `settings.vault.keyring.GROK` | Grok | Grok |
| `settings.vault.keyring.KIMI` | Kimi | Kimi |
| `settings.vault.keyring.LMSTUDIO` | LM Studio | LM Studio |
| `settings.vault.keyring.MINIMAX` | MiniMax | MiniMax |
| `settings.vault.keyring.MISTRAL` | Mistral | Mistral |
| `settings.vault.keyring.OPENAI` | OpenAI | OpenAI |
| `settings.vault.keyring.QWEN` | Qwen | Qwen |
| `settings.vault.keyring.SERPER` | Serper | Serper |
| `settings.vault.keyring.SERPAPI` | SerpApi | SerpApi |
| `settings.vault.keyring.VERTEX_AI_SEARCH` | Vertex AI Search | Vertex AI Search |
| `settings.vault.keyring.TEST_GITHUB` | GitHub | GitHub |
| `settings.vault.keyring.TEST_TAVILY` | Tavily | Tavily |
| `settings.vault.state.CONNECTED` | Keys from {{node}} | 密钥来自 {{node}} |
| `settings.vault.state.UNREACHABLE` | {{node}} can't be reached | 无法连接 {{node}} |
| `settings.vault.state.REFUSED` | {{node}} refused this node's access key | {{node}} 拒绝了此节点的访问密钥 |
| `settings.vault.state.SHARING_OFF` | Sharing is off on {{node}} | {{node}} 的共享已关闭 |
| `settings.vault.state.NETWORK_REFUSED` | {{node}} refused this node's network | {{node}} 拒绝了此节点的网络 |
| `settings.vault.help.UNREACHABLE` | Keys this node has already read work until {{until}} or until it restarts. Other keys fail. It reconnects by itself. | 此节点已读取的密钥可用到 {{until}}，或到此节点重启为止。其他密钥会失败。它会自动重新连接。 |
| `settings.vault.help.UNREACHABLE_AFTER_RESTART` | This node has no keys until {{node}} answers. It reconnects by itself. | 在 {{node}} 应答之前，此节点没有密钥。它会自动重新连接。 |
| `settings.vault.help.REFUSED` | Check the access key, and that AutoByteus is up to date on {{node}}. Until then this node has no keys. | 请检查访问密钥，并确认 {{node}} 上的 AutoByteus 是最新的。在此之前，此节点没有密钥。 |
| `settings.vault.help.SHARING_OFF` | Turn it on there, and this node reconnects by itself. Until then it has no keys. | 在那里打开后，此节点会自动重新连接。在此之前，它没有密钥。 |
| `settings.vault.help.NETWORK_REFUSED` | Use an address of {{node}} in your private network, such as Tailscale. Until then this node has no keys. | 请使用 {{node}} 在你的私有网络（如 Tailscale）中的地址。在此之前，此节点没有密钥。 |
| `settings.vault.openSharing` | Open Sharing | 打开“共享” |
| `settings.vault.sharing.source` | Use keys from | 使用密钥来自 |
| `settings.vault.sharing.own` | This node | 此节点 |
| `settings.vault.sharing.another` | Another node | 其他节点 |
| `settings.vault.own.notUsed` | This node uses the keys of {{node}}. Its own key vault is kept. | 此节点使用 {{node}} 的密钥。它自己的密钥库会保留。 |
| `settings.vault.own.useThis` | Use this node's key vault | 使用此节点的密钥库 |
| `settings.vault.own.useThisQuestion` | Use this node's key vault? | 使用此节点的密钥库？ |
| `settings.vault.own.useThisNote` | Runs you start or continue from now on no longer use the keys of {{node}}. To connect again you need the access key: this node forgets it. It stays valid on {{node}} until you revoke it there. | 之后启动或继续的运行不再使用 {{node}} 的密钥。再次连接需要访问密钥：此节点会忘记它。在你于 {{node}} 上撤销之前，它在那里仍然有效。 |
| `settings.vault.own.usedNow` | This node uses its own key vault. | 此节点使用自己的密钥库。 |
| `settings.vault.own.title` | This node's own keys | 此节点自己的密钥 |
| `settings.vault.own.none` | This node's own key vault has no provider keys. | 此节点自己的密钥库中没有提供商密钥。 |
| `settings.vault.own.note` | They are not used while this node uses another key vault. | 此节点使用其他密钥库时，不会用到它们。 |
| `settings.vault.own.noteManage` | Choose keys to copy to {{node}}. They also stay here until you remove them. | 选择要复制到 {{node}} 的密钥。它们也会留在这里，直到你移除。 |
| `settings.vault.own.notIncluded` | The access key does not include this provider. | 访问密钥不包含此提供商。 |
| `settings.vault.own.labelTaken` | {{node}} already has “{{label}}”. | {{node}} 已有“{{label}}”。 |
| `settings.vault.own.otherLabel` | Enter another label | 输入其他标签 |
| `settings.vault.own.missingLabel` | Enter another label for each key that {{node}} already has. | 请为 {{node}} 已有的每个密钥输入其他标签。 |
| `settings.vault.own.copyOne` | Copy 1 key to {{node}} | 将 1 个密钥复制到 {{node}} |
| `settings.vault.own.copy` | Copy {{count}} keys to {{node}} | 将 {{count}} 个密钥复制到 {{node}} |
| `settings.vault.own.copiedOne` | 1 key copied to {{node}}. | 已将 1 个密钥复制到 {{node}}。 |
| `settings.vault.own.copied` | {{count}} keys copied to {{node}}. | 已将 {{count}} 个密钥复制到 {{node}}。 |
| `settings.vault.own.removeNote` | This removes it from this node's own key vault only. | 仅从此节点自己的密钥库中移除。 |
| `settings.vault.share.title` | Share keys with other nodes | 与其他节点共享密钥 |
| `settings.vault.share.note` | Another node uses these keys with an address and an access key. | 其他节点通过地址和访问密钥使用这些密钥。 |
| `settings.vault.share.notWhileConnected` | Not available while this node uses the keys of {{node}}. | 此节点使用 {{node}} 的密钥时不可用。 |
| `settings.vault.share.offQuestion` | Turn off sharing? | 关闭共享？ |
| `settings.vault.share.offNote` | Nodes that use these keys lose them within a minute. Nothing is deleted: the access keys work again when sharing is on. | 使用这些密钥的节点会在一分钟内失去它们。不会删除任何内容：重新打开共享后，访问密钥可再次使用。 |
| `settings.vault.share.turnOff` | Turn off sharing | 关闭共享 |
| `settings.vault.address.openExtensions` | Open Extensions | 打开“扩展” |
| `settings.vault.address.title` | Address for other nodes | 供其他节点使用的地址 |
| `settings.vault.address.reach.docker-same-computer` | For a node in Docker on the same computer | 用于同一台电脑上 Docker 中的节点 |
| `settings.vault.address.reach.same-computer` | For a node on the same computer | 用于同一台电脑上的节点 |
| `settings.vault.address.reach.private-network` | For other computers in your private network | 用于你的私有网络中的其他电脑 |
| `settings.vault.address.reach.https` | For any computer | 用于任何电脑 |
| `settings.vault.address.only.NO_PRIVATE_NETWORK_OR_HTTPS` | Only nodes on the same computer can connect. For other computers, set up a private network such as Tailscale. | 只有同一台电脑上的节点可以连接。要让其他电脑连接，请设置私有网络，如 Tailscale。 |
| `settings.vault.address.only.CONTAINER_CANNOT_TELL` | For other computers, use the private network address of the computer this node runs on, with port {{port}}. This node runs in Docker and can't show that address. Port {{port}} must be published. | 对于其他电脑，请使用此节点所在电脑的私有网络地址，加端口 {{port}}。此节点在 Docker 中运行，无法显示该地址。端口 {{port}} 必须已发布。 |
| `settings.vault.access.title` | Access keys | 访问密钥 |
| `settings.vault.access.none` | Create one for each node that uses these keys. | 为每个使用这些密钥的节点创建一个。 |
| `settings.vault.access.whileOff` | They work again when sharing is on. | 重新打开共享后可再次使用。 |
| `settings.vault.access.create` | Create access key | 创建访问密钥 |
| `settings.vault.access.name` | Name | 名称 |
| `settings.vault.access.namePlaceholder` | For example the name of the node | 例如节点的名称 |
| `settings.vault.access.rightLabel` | Access | 权限 |
| `settings.vault.access.right.use` | Use | 使用 |
| `settings.vault.access.right.manage` | Use and manage | 使用和管理 |
| `settings.vault.access.manageNote` | Also add, change and remove keys, and choose the key in use for every node. | 还可以添加、更改和移除密钥，并为所有节点选择使用中的密钥。 |
| `settings.vault.access.rangeLabel` | Keys | 密钥 |
| `settings.vault.access.rangeAll` | All providers | 所有提供商 |
| `settings.vault.access.rangeSome` | Chosen providers | 选定的提供商 |
| `settings.vault.access.nameMissing` | Enter a name. | 请输入名称。 |
| `settings.vault.access.nameTaken` | “{{name}}” already exists. Enter another name. | “{{name}}”已存在。请输入其他名称。 |
| `settings.vault.access.rangeMissing` | Choose at least one provider. | 请至少选择一个提供商。 |
| `settings.vault.access.createdTitle` | Access key for “{{name}}” | “{{name}}”的访问密钥 |
| `settings.vault.access.createdNote` | Copy it now. It is shown only this once. Enter it on the other node with the address above, in Settings → Key Vault → Sharing. | 请立即复制。它只显示这一次。在另一个节点的“设置 → 密钥库 → 共享”中，将它与上面的地址一起输入。 |
| `settings.vault.access.copyKey` | Copy access key | 复制访问密钥 |
| `settings.vault.access.createdOn` | Created {{date}} | 创建于 {{date}} |
| `settings.vault.access.revoke` | Revoke | 撤销 |
| `settings.vault.access.revokeQuestion` | Revoke “{{name}}”? | 撤销“{{name}}”？ |
| `settings.vault.access.revokeNote` | The node that uses it loses these keys within a minute. | 使用它的节点会在一分钟内失去这些密钥。 |
| `settings.vault.access.revoked` | “{{name}}” revoked. | “{{name}}”已撤销。 |
| `settings.vault.connect.sharingFirst` | This node shares its own keys. Turn off sharing first. | 此节点正在共享自己的密钥。请先关闭共享。 |
| `settings.vault.connect.showSharing` | Show sharing | 查看共享 |
| `settings.vault.connect.lead` | On the other node, turn on sharing and create an access key. Enter both here. | 在另一个节点上打开共享并创建访问密钥，然后将地址和访问密钥填在这里。 |
| `settings.vault.connect.address` | Address | 地址 |
| `settings.vault.connect.accessKey` | Access key | 访问密钥 |
| `settings.vault.connect.keepKey` | Leave empty to keep the saved access key | 留空则保留已保存的访问密钥 |
| `settings.vault.connect.connect` | Connect | 连接 |
| `settings.vault.connect.change` | Change | 更改 |
| `settings.vault.connect.done` | This node uses the keys of {{node}}. | 此节点使用 {{node}} 的密钥。 |
| `settings.vault.connect.missingBoth` | Enter the address and the access key. | 请输入地址和访问密钥。 |
| `settings.vault.connect.missingAddress` | Enter the address. | 请输入地址。 |
| `settings.vault.connect.missingKey` | Enter the access key. | 请输入访问密钥。 |
| `settings.vault.connect.newAddressKey` | Enter the access key for this address. The saved one belongs to {{node}}. | 请输入此地址的访问密钥。已保存的属于 {{node}}。 |
| `settings.vault.connect.unchanged` | This node still uses its own key vault. | 此节点仍使用自己的密钥库。 |
| `settings.vault.connect.unchangedConnected` | The connection to {{node}} was not changed. | 与 {{node}} 的连接未更改。 |
| `settings.vault.connect.missing` | {{node}} gives this node no key for {{providers}}. Runs that need one fail. | {{node}} 没有向此节点提供 {{providers}} 的密钥。需要它的运行会失败。 |
| `settings.vault.connect.copyKeys` | Copy keys from this node to {{node}} | 将此节点的密钥复制到 {{node}} |
| `settings.vault.connect.error.INVALID` | This is not a full address. Enter it as the other node shows it. | 这不是完整的地址。请按另一个节点显示的内容输入。 |
| `settings.vault.connect.error.UNENCRYPTED` | Keys would travel to {{address}} unencrypted. Use an https address, or an address on this computer or in your private network. | 密钥会以未加密方式传到 {{address}}。请使用 https 地址，或这台电脑上、你的私有网络中的地址。 |
| `settings.vault.connect.error.UNREACHABLE` | {{address}} does not answer. Check the address, and that AutoByteus is running there. | {{address}} 没有应答。请检查地址，并确认那里的 AutoByteus 正在运行。 |
| `settings.vault.connect.error.REFUSED` | {{address}} did not accept the access key. Check the access key, and that AutoByteus is up to date there. | {{address}} 未接受访问密钥。请检查访问密钥，并确认那里的 AutoByteus 是最新的。 |
| `settings.vault.connect.error.SHARING_OFF` | Sharing is off on {{address}}. Turn it on there first. | {{address}} 的共享已关闭。请先在那里打开。 |
| `settings.vault.connect.error.NETWORK_REFUSED` | {{address}} does not accept this node's network. Use its address in your private network, such as Tailscale. | {{address}} 不接受此节点的网络。请使用它在你的私有网络（如 Tailscale）中的地址。 |
| `settings.vault.other.lead` | What else this node keeps. These are never shared. | 此节点保存的其他内容。它们从不共享。 |
| `settings.vault.other.none` | Nothing else is kept on this node. | 此节点没有保存其他内容。 |
| `settings.vault.other.kind.mcp` | MCP server | MCP 服务器 |
| `settings.vault.other.kind.application` | Application | 应用 |
| `settings.vault.other.kind.github` | Connection for integrations | 用于集成的连接 |
| `settings.vault.other.kind.claude` | Claude sign-in | Claude 登录 |
| `settings.vault.other.claudeToken` | Login token | 登录令牌 |
| `settings.vault.other.kind.custom` | Custom provider | 自定义提供商 |
| `settings.vault.other.open.mcp` | Open MCP Servers | 打开“MCP 服务器” |
| `settings.vault.other.open.application` | Open Applications | 打开“应用” |
| `settings.vault.other.open.github` | Open Integrations | 打开“集成” |
| `settings.vault.other.open.custom` | Open provider | 打开提供商 |

## Agent Runtimes: Sign-in or API key

`agentRuntimesSettings.ts`, 7 texts.

| Key | English | 简体中文 |
| --- | --- | --- |
| `settings.agentRuntimes.account.sign-in` | Sign-in | 登录 |
| `settings.agentRuntimes.account.api-key` | API key | API 密钥 |
| `settings.agentRuntimes.account.choice` | How {{name}} signs in | {{name}} 的登录方式 |
| `settings.agentRuntimes.account.keyInUse` | {{provider}} key: {{label}} | {{provider}} 密钥：{{label}} |
| `settings.agentRuntimes.account.billed` | Usage is billed to this key. | 用量计入此密钥。 |
| `settings.agentRuntimes.account.noKey` | No {{provider}} key in use | 没有使用中的 {{provider}} 密钥 |
| `settings.agentRuntimes.account.openVault` | Open Key Vault | 打开密钥库 |

## Model Routing: no runtime available

`modelRoutingSettings.ts`, 1 texts.

| Key | English | 简体中文 |
| --- | --- | --- |
| `settings.modelRouting.runtimesNow.empty` | No agent runtime is available on this node. Install and sign in to one under Agent Runtimes, or add an API key in the Key Vault. | 此节点上没有可用的智能体运行时。请在“智能体运行时”中安装并登录一个运行时，或在密钥库中添加 API 密钥。 |

## A run that fails because of a key

`turnFailure.ts`, 23 texts.

| Key | English | 简体中文 |
| --- | --- | --- |
| `turnFailure.key.title.NO_KEY_IN_USE` | No {{provider}} key in use | 没有使用中的 {{provider}} 密钥 |
| `turnFailure.key.title.VAULT_NOT_REACHABLE` | {{node}} can’t be reached | 无法连接 {{node}} |
| `turnFailure.key.title.ACCESS_KEY_REFUSED` | {{node}} refused this node’s access key | {{node}} 拒绝了此节点的访问密钥 |
| `turnFailure.key.title.NETWORK_REFUSED` | {{node}} refused this node’s network | {{node}} 拒绝了此节点的网络 |
| `turnFailure.key.title.SHARING_OFF` | Sharing is off on {{node}} | {{node}} 的共享已关闭 |
| `turnFailure.key.title.NOT_IN_RANGE` | This node’s access key does not include {{provider}} | 此节点的访问密钥不包含 {{provider}} |
| `turnFailure.key.title.KEY_REMOVED` | The {{provider}} key “{{label}}” was removed | {{provider}} 密钥“{{label}}”已被移除 |
| `turnFailure.key.title.KEY_REMOVED_UNNAMED` | The {{provider}} key this node used was removed | 此节点使用的 {{provider}} 密钥已被移除 |
| `turnFailure.key.title.KEY_REJECTED_BY_PROVIDER` | {{provider}} refused the key “{{label}}” | {{provider}} 拒绝了密钥“{{label}}” |
| `turnFailure.key.title.KEY_REJECTED_BY_PROVIDER_UNNAMED` | {{provider}} refused the key | {{provider}} 拒绝了密钥 |
| `turnFailure.key.key` | {{provider}} key “{{label}}” | {{provider}} 密钥“{{label}}” |
| `turnFailure.key.provider` | {{provider}} key | {{provider}} 密钥 |
| `turnFailure.key.vault` | Key Vault: {{name}} ({{address}}) | 密钥库：{{name}}（{{address}}） |
| `turnFailure.key.ownVault` | Key Vault: this node | 密钥库：此节点 |
| `turnFailure.key.openVault` | Open Key Vault | 打开密钥库 |
| `turnFailure.key.guidance.NO_KEY_IN_USE` | Use a key in Settings → Key Vault, then continue. | 请在“设置 → 密钥库”中使用一个密钥，然后继续。 |
| `turnFailure.key.guidance.VAULT_NOT_REACHABLE` | Check that AutoByteus is running on {{node}}, then continue. | 请确认 {{node}} 上的 AutoByteus 正在运行，然后继续。 |
| `turnFailure.key.guidance.ACCESS_KEY_REFUSED` | Check the access key, and that AutoByteus is up to date on {{node}}, then continue. | 请检查访问密钥，并确认 {{node}} 上的 AutoByteus 是最新的，然后继续。 |
| `turnFailure.key.guidance.NETWORK_REFUSED` | Enter an address of {{node}} in your private network, such as Tailscale, in Settings → Key Vault → Sharing, then continue. | 请在“设置 → 密钥库 → 共享”中输入 {{node}} 在你的私有网络（如 Tailscale）中的地址，然后继续。 |
| `turnFailure.key.guidance.SHARING_OFF` | Turn on sharing there, then continue. | 请在那里打开共享，然后继续。 |
| `turnFailure.key.guidance.NOT_IN_RANGE` | Create an access key on {{node}} that includes {{provider}} and enter it in Settings → Key Vault → Sharing, then continue. | 请在 {{node}} 上创建包含 {{provider}} 的访问密钥，并在“设置 → 密钥库 → 共享”中输入，然后继续。 |
| `turnFailure.key.guidance.KEY_REMOVED` | Use another key in Settings → Key Vault, then continue. | 请在“设置 → 密钥库”中使用其他密钥，然后继续。 |
| `turnFailure.key.guidance.KEY_REJECTED_BY_PROVIDER` | Replace it or use another key in Settings → Key Vault, then continue. | 请在“设置 → 密钥库”中更换它或使用其他密钥，然后继续。 |

## Corrected today's text

| Key | Before | Now |
| --- | --- | --- |
| `settings.components.settings.ProviderAPIKeyManager.llm_models` (zh-CN) | 法学硕士模型 | 大语言模型 |

## One name everywhere (DEC-021)

English texts of today outside this design that say vault: 22. Only the `applications.ts` text is in this reference, where no page shows it; it is changed there. Engineering changes the others. The marker `{"stored": "vault"}` stays: it is a stored value.

| File | Key | Today | New |
| --- | --- | --- | --- |
| `applications.ts` | `applications.components.applications.ApplicationConfigurationSection.description` | Settings this application declares. Values are saved on this node. A secret is stored in the platform vault: it is shown only as set or not set and is never displayed again. | Settings this application declares. Values are saved on this node. A secret is stored in this node's key vault: it is shown only as set or not set and is never displayed again. |
| `githubConnection.ts` | `github.connection.tokenHelp` | — choose only the repositories you need; Repository permissions → Contents: Read-only. Saved in this node's vault, never shown again. | — choose only the repositories you need; Repository permissions → Contents: Read-only. Saved in this node's key vault, never shown again. |
| `githubConnection.ts` | `github.connection.errorVaultUnavailable` | This node's secret vault is unavailable, so the token can't be saved. | This node's key vault is unavailable, so the token can't be saved. |
| `integrations.ts` | `integrations.connect.errorVaultUnavailable` | The secret vault is unavailable, so the token cannot be changed. | The key vault is unavailable, so the token cannot be changed. |
| `tools.generated.ts` | `tools.components.tools.McpBulkImportView.import_succeeded_with_secrets` | MCP server configurations imported: {{count}}. Stored in the vault: {{fields}}. | MCP server configurations imported: {{count}}. Stored in the key vault: {{fields}}. |
| `tools.generated.ts` | `tools.components.tools.McpBulkImportView.stored_as_secrets` | These values were stored in the vault: | These values were stored in the key vault: |
| `tools.generated.ts` | `tools.components.tools.McpServerFormModal.token_hint` | Sent as "Authorization: Bearer <token>" and stored in the vault. For other schemes (for example Basic), add an Authorization header below instead. | Sent as "Authorization: Bearer <token>" and stored in the key vault. For other schemes (for example Basic), add an Authorization header below instead. |
| `tools.generated.ts` | `tools.components.tools.McpServerFormModal.env_secret_hint` | Lock a value to store it in the vault. A stdio server still receives it in its environment, where its own process can read it. | Lock a value to store it in the key vault. A stdio server still receives it in its environment, where its own process can read it. |
| `tools.generated.ts` | `tools.components.tools.McpServerFormModal.move_done` | {{field}} was moved to the vault. Backup of the plain file: {{backupPath}}. It holds the plain values; delete it when you no longer need it. | {{field}} was moved to the key vault. Backup of the plain file: {{backupPath}}. It holds the plain values; delete it when you no longer need it. |
| `tools.generated.ts` | `tools.components.tools.McpServerFormModal.move_failed` | Could not move the value to the vault: | Could not move the value to the key vault: |
| `tools.generated.ts` | `tools.components.tools.McpServerFormModal.move_to_vault` | Move to vault | Move to key vault |
| `tools.generated.ts` | `tools.components.tools.McpServerFormModal.token_needs_secret_vault_unavailable` | Needs secret: the vault is unavailable, so the stored token cannot be read. | Needs secret: the key vault is unavailable, so the stored token cannot be read. |
| `tools.generated.ts` | `tools.components.tools.McpServerFormModal.token_stored_in_vault` | Stored in the vault. Leave empty to keep it, or type a new token to replace it. | Stored in the key vault. Leave empty to keep it, or type a new token to replace it. |
| `tools.generated.ts` | `tools.components.tools.McpConfigRows.move_to_vault` | Move to vault | Move to key vault |
| `tools.generated.ts` | `tools.components.tools.McpConfigRows.needs_secret_vault_unavailable` | Needs secret: the vault is unavailable, so the stored value cannot be read. | Needs secret: the key vault is unavailable, so the stored value cannot be read. |
| `tools.generated.ts` | `tools.components.tools.McpConfigRows.stored_in_vault` | Stored in the vault. Leave empty to keep it, or type a new value to replace it. | Stored in the key vault. Leave empty to keep it, or type a new value to replace it. |
| `tools.generated.ts` | `tools.components.tools.McpConfigRows.unlocking_replaces` | Unlocked: saving stores the typed value as plain text and removes the vault entry. | Unlocked: saving stores the typed value as plain text and removes the key vault entry. |
| `tools.generated.ts` | `tools.components.tools.McpSecretMoveBanner.dialog_description` | The selected values move from mcps.json into the vault, and mcps.json then holds a reference to each. Untick a value to leave it as plain text. | The selected values move from mcps.json into the key vault, and mcps.json then holds a reference to each. Untick a value to leave it as plain text. |
| `tools.generated.ts` | `tools.components.tools.McpSecretMoveBanner.dialog_title` | Move secrets to the vault | Move secrets to the key vault |
| `tools.generated.ts` | `tools.components.tools.McpSecretMoveBanner.move_selected` | Move {{count}} to vault | Move {{count}} to key vault |
| `tools.generated.ts` | `tools.components.tools.McpSecretMoveBanner.moved_count` | Moved to the vault: {{count}}. | Moved to the key vault: {{count}}. |
| `tools.generated.ts` | `tools.components.tools.McpSecretMoveBanner.review_and_move` | Review and move to vault | Review and move to key vault |

### Proposed, not decided

Chinese texts of today that do not say 密钥库, or name it differently:

| File | Key | Today | Proposed |
| --- | --- | --- | --- |
| `githubConnection.ts` | `github.connection.tokenHelp` | — 只选择您需要的仓库；Repository permissions → Contents：Read-only。令牌保存在此节点的保险库中，不会再次显示。 | — 只选择您需要的仓库；Repository permissions → Contents：Read-only。令牌保存在此节点的密钥库中，不会再次显示。 |
| `githubConnection.ts` | `github.connection.errorVaultUnavailable` | 此节点的密钥保险库不可用，无法保存令牌。 | 此节点的密钥库不可用，无法保存令牌。 |
| `integrations.ts` | `integrations.connect.errorVaultUnavailable` | 密钥保险库不可用，无法更改令牌。 | 密钥库不可用，无法更改令牌。 |
| `applications.ts` | `applications.components.applications.ApplicationConfigurationSection.description` | 此应用声明的设置，值保存在本节点上。密钥存放在平台密钥库中：只显示“已设置”或“未设置”，不会再次显示。 | 此应用声明的设置，值保存在本节点上。密钥存放在此节点的密钥库中：只显示“已设置”或“未设置”，不会再次显示。 |

Messages of the server that may reach the screen (found in the source, not followed to a page) and say "secret vault" (`autobyteus-server-ts/src`): `github-repository-client.ts` line 25, `application-configuration-service.ts` line 245, `application-configuration-secrets.ts` lines 19, 20 and 73, `integration-connection-service.ts` line 30. "Failed to move MCP values to the vault" is in `api/graphql/types/mcp-server.ts` line 177. Proposed: "key vault" in each.
