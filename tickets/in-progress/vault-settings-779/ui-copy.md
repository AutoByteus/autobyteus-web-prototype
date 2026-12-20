# UI copy: vault-settings-779

Every text this design adds or changes, generated from the reference's own message files (`localization/messages/en` and `zh-CN`). `{{…}}` is filled in by the page. `ui-ux-spec.md` says when each one shows.

## Settings navigation

`settings.ts`, 1 texts.

| Key | English | 简体中文 |
| --- | --- | --- |
| `settings.page.sections.vault` | Key Vault | 密钥库 |

## Settings → Key Vault

`vaultSettings.ts`, 224 texts.

| Key | English | 简体中文 |
| --- | --- | --- |
| `settings.vault.title` | Key Vault | 密钥库 |
| `settings.vault.tab.keys` | API keys | API 密钥 |
| `settings.vault.tab.sharing` | Sharing | 共享 |
| `settings.vault.tab.other` | Other secrets | 其他机密 |
| `settings.vault.loading` | Loading keys… | 正在加载密钥… |
| `settings.vault.unreadable` | Can't read the key vault | 无法读取密钥库 |
| `settings.vault.unreadableReason` | A file it needs is missing or damaged. Nothing was changed. | 所需的文件缺失或损坏。未做任何更改。 |
| `settings.vault.retry` | Retry | 重试 |
| `settings.vault.checking` | Checking… | 正在检查… |
| `settings.vault.checkAgain` | Check again | 重新检查 |
| `settings.vault.save` | Save | 保存 |
| `settings.vault.cancel` | Cancel | 取消 |
| `settings.vault.done` | Done | 完成 |
| `settings.vault.copy` | Copy | 复制 |
| `settings.vault.copied` | Copied | 已复制 |
| `settings.vault.copyAria` | Copy {{what}} | 复制 {{what}} |
| `settings.vault.testing` | Testing… | 正在测试… |
| `settings.vault.qwenTest.address` | {{address}} does not answer. Check the base URL. | {{address}} 没有应答。请检查基础 URL。 |
| `settings.vault.qwenTest.key` | Qwen refused the key. Check the key and the base URL. | Qwen 拒绝了该密钥。请检查密钥和基础 URL。 |
| `settings.vault.saveFailed` | Couldn't save. Try again. | 无法保存。请重试。 |
| `settings.vault.label` | Label | 标签 |
| `settings.vault.labelPlaceholder` | Work, Personal, … | 工作、个人…… |
| `settings.vault.apiKey` | API key | API 密钥 |
| `settings.vault.token` | Token | 令牌 |
| `settings.vault.enterKey` | Enter API key | 输入 API 密钥 |
| `settings.vault.enterToken` | Enter token | 输入令牌 |
| `settings.vault.enterNewKey` | Enter new API key | 输入新的 API 密钥 |
| `settings.vault.enterNewToken` | Enter new token | 输入新的令牌 |
| `settings.vault.fieldOf` | {{field}} for {{label}} | {{label}}：{{field}} |
| `settings.vault.savedHidden` | Saved | 已保存 |
| `settings.vault.baseUrl` | Base URL | 基础 URL |
| `settings.vault.servingConfig` | Serving config path | 服务配置路径 |
| `settings.vault.missing.label` | Enter a label. | 请输入标签。 |
| `settings.vault.missing.value` | Enter the API key. | 请输入 API 密钥。 |
| `settings.vault.missing.token` | Enter the token. | 请输入令牌。 |
| `settings.vault.missing.baseUrl` | Enter the base URL. | 请输入基础 URL。 |
| `settings.vault.missing.servingConfig` | Enter the serving config path. | 请输入服务配置路径。 |
| `settings.vault.baseUrlInvalid` | Enter a URL that starts with http:// or https://. | 请输入以 http:// 或 https:// 开头的 URL。 |
| `settings.vault.labelTaken` | “{{label}}” already exists. Enter another label. | “{{label}}”已存在。请输入其他标签。 |
| `settings.vault.showTyped` | Show key | 显示密钥 |
| `settings.vault.hideTyped` | Hide key | 隐藏密钥 |
| `settings.vault.defaultLabel` | Default | 默认 |
| `settings.vault.keysOf` | {{provider}} keys | {{provider}} 的密钥 |
| `settings.vault.usedWith` | Used with {{option}} | 用于 {{option}} |
| `settings.vault.inUse` | In use | 使用中 |
| `settings.vault.inUseHere` | In use here | 在此使用中 |
| `settings.vault.inUseThere` | In use on {{node}} | {{node}} 使用中 |
| `settings.vault.added` | Added {{date}} | 添加于 {{date}} |
| `settings.vault.use` | Use | 使用 |
| `settings.vault.useAria` | Use {{label}} | 使用 {{label}} |
| `settings.vault.useHere` | Use here | 在此使用 |
| `settings.vault.useEveryNode` | Use on all connected nodes | 在所有已连接的节点上使用 |
| `settings.vault.useEveryNodeNote` | Except nodes that chose their own key | 自行选择了密钥的节点除外 |
| `settings.vault.add` | Add key | 添加密钥 |
| `settings.vault.clickToRename` | Click to rename | 点击重命名 |
| `settings.vault.labelOf` | Label of {{label}} | “{{label}}”的标签 |
| `settings.vault.remove` | Remove | 移除 |
| `settings.vault.useNote` | A run that is running keeps its key until it stops. | 正在进行的运行会继续用原来的密钥，直到停止。 |
| `settings.vault.useNoteShared` | Connected nodes switch within a minute. | 已连接的节点会在一分钟内切换。 |
| `settings.vault.removeQuestion` | Remove “{{label}}”? | 移除“{{label}}”？ |
| `settings.vault.removeNoteShared` | Nodes that chose it must choose another one. | 选择了它的节点需要选择其他密钥。 |
| `settings.vault.removeInUse` | It is in use. {{provider}} has no key until you choose another one. | 它正在使用中。在你选择其他密钥之前，{{provider}} 没有密钥可用。 |
| `settings.vault.removeInUseShared` | It is in use, also on connected nodes. {{provider}} has no key until you choose another one. | 它正在使用中，已连接的节点也在用。在你选择其他密钥之前，{{provider}} 没有密钥可用。 |
| `settings.vault.noneInUse` | No key in use. Choose one. | 没有使用中的密钥。请选择一个。 |
| `settings.vault.choiceRemoved` | “{{label}}” was removed from {{node}}. Choose another key. | “{{label}}”已从 {{node}} 移除。请选择其他密钥。 |
| `settings.vault.choiceRemovedUnknown` | The key used here was removed from {{node}}. Choose another key. | 此处使用的密钥已从 {{node}} 移除。请选择其他密钥。 |
| `settings.vault.follow` | Use the same key as {{node}} | 使用与 {{node}} 相同的密钥 |
| `settings.vault.useOnlyNote` | Add or change keys on {{node}}. | 请在 {{node}} 上添加或更改密钥。 |
| `settings.vault.manageNote` | Changes are saved on {{node}}. | 更改保存在 {{node}} 上。 |
| `settings.vault.noKeyUseOnly` | No {{provider}} key. Add one on {{node}}. | 没有 {{provider}} 密钥。请在 {{node}} 上添加。 |
| `settings.vault.noKeyOffline` | {{node}} had no {{provider}} key. | {{node}} 上没有 {{provider}} 密钥。 |
| `settings.vault.notIncluded` | This node's access key does not include {{provider}}. | 此节点的访问密钥不包含 {{provider}}。 |
| `settings.vault.notIncludedHelp` | On {{node}}, create an access key that includes it. Then enter it in Sharing. | 请在 {{node}} 上创建包含它的访问密钥，然后在“共享”中输入。 |
| `settings.vault.unknown` | Can't show the keys now. | 现在无法显示密钥。 |
| `settings.vault.saved` | {{provider}} key saved. | {{provider}} 密钥已保存。 |
| `settings.vault.removed` | “{{label}}” removed. | “{{label}}”已移除。 |
| `settings.vault.nowUses` | {{provider}} now uses “{{label}}”. | {{provider}} 现在使用“{{label}}”。 |
| `settings.vault.nowUsesHere` | {{provider}} now uses “{{label}}” here. | {{provider}} 现在在此使用“{{label}}”。 |
| `settings.vault.followsNow` | {{provider}} now uses the same key as {{node}}. | {{provider}} 现在使用与 {{node}} 相同的密钥。 |
| `settings.vault.providers` | Providers | 提供商 |
| `settings.vault.services` | Services | 服务 |
| `settings.vault.testKeys` | Test keys | 测试密钥 |
| `settings.vault.webSearch` | Web search | 网页搜索 |
| `settings.vault.dot.ready` | key in use | 有使用中的密钥 |
| `settings.vault.dot.attention` | no key in use | 没有使用中的密钥 |
| `settings.vault.dot.unknown` | keys not known | 密钥未知 |
| `settings.vault.dot.notIncluded` | not in the access key | 不在访问密钥中 |
| `settings.vault.dot.none` | no key | 没有密钥 |
| `settings.vault.customStays` | Not shared with other nodes. | 不与其他节点共享。 |
| `settings.vault.ollama` | No key needed. Its address is in Server Settings → Basics. | 不需要密钥。它的地址在“服务器设置 → 基本”中。 |
| `settings.vault.lmStudio` | Only needed if your LM Studio server asks for a key. | 仅当你的 LM Studio 服务器要求密钥时才需要。 |
| `settings.vault.geminiModes` | Gemini mode | Gemini 模式 |
| `settings.vault.searchServices` | Web search service | 网页搜索服务 |
| `settings.vault.active` | (active) | （使用中） |
| `settings.vault.useOption` | Use {{option}} | 使用 {{option}} |
| `settings.vault.useOptionHere` | Use {{option}} here | 在此使用 {{option}} |
| `settings.vault.optionActive` | {{name}} now uses {{option}}. | {{name}} 现在使用 {{option}}。 |
| `settings.vault.geminiChoose` | Choose a mode. Until then, Gemini does not work. | 请选择模式。在此之前，Gemini 无法使用。 |
| `settings.vault.searchChoose` | Choose a service. Until then, web search does not work. | 请选择服务。在此之前，网页搜索无法使用。 |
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
| `settings.vault.state.CONNECTED` | Connected to {{node}} | 已连接到 {{node}} |
| `settings.vault.state.UNREACHABLE` | Can't reach {{node}} | 无法连接 {{node}} |
| `settings.vault.state.REFUSED` | {{node}} refused the access key | {{node}} 拒绝了访问密钥 |
| `settings.vault.state.SHARING_OFF` | Sharing is off on {{node}} | {{node}} 的共享已关闭 |
| `settings.vault.state.NETWORK_REFUSED` | {{node}} refused this node's network | {{node}} 拒绝了此节点的网络 |
| `settings.vault.help.UNREACHABLE` | Keys already used here work until {{until}} or a restart. It reconnects by itself. | 在此用过的密钥可用到 {{until}} 或重启为止。会自动重新连接。 |
| `settings.vault.help.UNREACHABLE_AFTER_RESTART` | It reconnects by itself. No keys until then. | 会自动重新连接。在此之前没有密钥。 |
| `settings.vault.help.REFUSED` | Check the access key, and that AutoByteus is up to date on {{node}}. No keys until then. | 请检查访问密钥，并确认 {{node}} 上的 AutoByteus 是最新的。在此之前没有密钥。 |
| `settings.vault.help.SHARING_OFF` | Turn it on there. No keys until then. | 请在那里打开。在此之前没有密钥。 |
| `settings.vault.help.NETWORK_REFUSED` | On {{node}}, open Key Vault → Sharing and click Allow. Or use its private network address. No keys until then. | 请在 {{node}} 上打开“密钥库 → 共享”，点击“允许”，或使用它的私有网络地址。在此之前没有密钥。 |
| `settings.vault.openSharing` | Open Sharing | 打开“共享” |
| `settings.vault.disconnect` | Disconnect | 断开连接 |
| `settings.vault.disconnect.question` | Disconnect from {{node}}? | 断开与 {{node}} 的连接？ |
| `settings.vault.disconnect.note` | This node uses its own keys again. To connect again, you need the access key. | 此节点会重新使用自己的密钥。再次连接需要访问密钥。 |
| `settings.vault.disconnect.done` | Disconnected from {{node}}. | 已断开与 {{node}} 的连接。 |
| `settings.vault.own.title` | This node's own keys | 此节点自己的密钥 |
| `settings.vault.own.note` | Not used while connected. | 连接时不使用。 |
| `settings.vault.own.noteManage` | Not used while connected. Select the ones to copy to {{node}}. | 连接时不使用。选择要复制到 {{node}} 的密钥。 |
| `settings.vault.own.notIncluded` | Not in the access key | 不在访问密钥中 |
| `settings.vault.own.labelTaken` | {{node}} already has “{{label}}”. | {{node}} 已有“{{label}}”。 |
| `settings.vault.own.otherLabel` | Another label | 其他标签 |
| `settings.vault.own.missingLabel` | Enter another label. | 请输入其他标签。 |
| `settings.vault.own.copyOne` | Copy 1 key to {{node}} | 将 1 个密钥复制到 {{node}} |
| `settings.vault.own.copy` | Copy {{count}} keys to {{node}} | 将 {{count}} 个密钥复制到 {{node}} |
| `settings.vault.own.copiedOne` | 1 key copied to {{node}}. | 已将 1 个密钥复制到 {{node}}。 |
| `settings.vault.own.copied` | {{count}} keys copied to {{node}}. | 已将 {{count}} 个密钥复制到 {{node}}。 |
| `settings.vault.own.removeNote` | Only from this node. | 仅从此节点移除。 |
| `settings.vault.share.title` | Enable sharing | 启用共享 |
| `settings.vault.share.notWhileConnected` | Disconnect to enable sharing. | 断开连接后才能启用共享。 |
| `settings.vault.share.offQuestion` | Turn off sharing? | 关闭共享？ |
| `settings.vault.share.offNote` | Connected nodes lose these keys within a minute. The access keys work again when you turn sharing on. | 已连接的节点会在一分钟内失去这些密钥。重新启用共享后，访问密钥可再次使用。 |
| `settings.vault.share.turnOff` | Turn off sharing | 关闭共享 |
| `settings.vault.address.title` | Address | 地址 |
| `settings.vault.address.reach.docker-same-computer` | For Docker on the same computer | 用于同一台电脑上的 Docker |
| `settings.vault.address.reach.same-computer` | For the same computer | 用于同一台电脑 |
| `settings.vault.address.reach.local-network` | For your local network | 用于你的局域网 |
| `settings.vault.address.reach.private-network` | For your private network | 用于你的私有网络 |
| `settings.vault.address.reach.https` | For any computer | 用于任何电脑 |
| `settings.vault.address.allowQuestion` | Allow connections from this network? | 允许来自此网络的连接？ |
| `settings.vault.address.allowNote` | Fine for home and office networks, not for public Wi-Fi. | 适合家庭和办公室网络，不适合公共 Wi-Fi。 |
| `settings.vault.address.allow` | Allow | 允许 |
| `settings.vault.address.only.NO_NETWORK` | For other computers, connect this computer to a network. | 如需供其他电脑使用，请将这台电脑连接到网络。 |
| `settings.vault.address.only.CONTAINER_CANNOT_TELL` | For other computers, use https:// with this computer's local or private network address and port {{port}}. Docker must publish the port. | 如需供其他电脑使用，请用 https:// 加这台电脑的局域网或私有网络地址和端口 {{port}}。Docker 必须发布该端口。 |
| `settings.vault.access.title` | Access keys | 访问密钥 |
| `settings.vault.access.none` | Create one for each node. | 为每个节点创建一个。 |
| `settings.vault.access.create` | Create access key | 创建访问密钥 |
| `settings.vault.access.name` | Name | 名称 |
| `settings.vault.access.namePlaceholder` | Node name | 节点名称 |
| `settings.vault.access.rightLabel` | Access | 权限 |
| `settings.vault.access.right.use` | Use | 使用 |
| `settings.vault.access.right.manage` | Use and manage | 使用和管理 |
| `settings.vault.access.manageNote` | Can add, change and remove keys for all nodes | 可为所有节点添加、更改和移除密钥 |
| `settings.vault.access.rangeLabel` | Keys | 密钥 |
| `settings.vault.access.rangeAll` | All providers | 所有提供商 |
| `settings.vault.access.rangeSome` | Some providers | 部分提供商 |
| `settings.vault.access.nameMissing` | Enter a name. | 请输入名称。 |
| `settings.vault.access.nameTaken` | “{{name}}” already exists. Enter another name. | “{{name}}”已存在。请输入其他名称。 |
| `settings.vault.access.rangeMissing` | Choose a provider. | 请选择提供商。 |
| `settings.vault.access.createdTitle` | Access key for “{{name}}” | “{{name}}”的访问密钥 |
| `settings.vault.access.createdNote` | Copy it now. It is shown only once. Enter it on the other node in Settings → Key Vault → Sharing. | 请立即复制。它只显示一次。在另一个节点的“设置 → 密钥库 → 共享”中输入。 |
| `settings.vault.access.copyKey` | Copy access key | 复制访问密钥 |
| `settings.vault.access.createdOn` | Created {{date}} | 创建于 {{date}} |
| `settings.vault.access.revoke` | Remove | 移除 |
| `settings.vault.access.revokeQuestion` | Remove “{{name}}”? | 移除“{{name}}”？ |
| `settings.vault.access.revokeNote` | Its node loses these keys within a minute. | 它的节点会在一分钟内失去这些密钥。 |
| `settings.vault.access.revoked` | “{{name}}” removed. | “{{name}}”已移除。 |
| `settings.vault.connect.lead` | Copy these from Sharing on the other node. | 请从另一个节点的“共享”中复制。 |
| `settings.vault.connect.address` | Address | 地址 |
| `settings.vault.connect.accessKey` | Access key | 访问密钥 |
| `settings.vault.connect.title` | Connect to another node | 连接到其他节点 |
| `settings.vault.connect.notWhileSharing` | Turn off sharing to connect to another node. | 关闭共享后才能连接到其他节点。 |
| `settings.vault.connect.keepKey` | Leave empty to keep the saved one | 留空则保留已保存的 |
| `settings.vault.connect.connect` | Connect | 连接 |
| `settings.vault.connect.change` | Change | 更改 |
| `settings.vault.connect.done` | Connected to {{node}}. | 已连接到 {{node}}。 |
| `settings.vault.connect.missingBoth` | Enter the address and the access key. | 请输入地址和访问密钥。 |
| `settings.vault.connect.missingAddress` | Enter the address. | 请输入地址。 |
| `settings.vault.connect.missingKey` | Enter the access key. | 请输入访问密钥。 |
| `settings.vault.connect.newAddressKey` | Enter the access key for this address. | 请输入此地址的访问密钥。 |
| `settings.vault.connect.unchangedConnected` | Nothing was changed. | 未做任何更改。 |
| `settings.vault.connect.missing` | {{node}} gives no key for {{providers}}. Runs that need one fail. | {{node}} 没有提供 {{providers}} 的密钥。需要它的运行会失败。 |
| `settings.vault.connect.error.INVALID` | Enter the full address, as the other node shows it. | 请输入另一个节点显示的完整地址。 |
| `settings.vault.connect.error.UNENCRYPTED` | Use the address that starts with https://, as the other node shows it. | 请使用另一个节点显示的、以 https:// 开头的地址。 |
| `settings.vault.connect.error.KEY_INCOMPLETE` | The access key is not complete. Paste all of it. | 访问密钥不完整。请粘贴完整内容。 |
| `settings.vault.connect.error.UNREACHABLE` | {{address}} does not answer. Check the address, and that AutoByteus is running there. | {{address}} 没有应答。请检查地址，并确认那里的 AutoByteus 正在运行。 |
| `settings.vault.connect.error.WRONG_NODE` | This access key is not from the node at {{address}}. Nothing was sent to it. Check the address and the access key. | 此访问密钥不属于 {{address}} 上的节点。没有向它发送任何内容。请检查地址和访问密钥。 |
| `settings.vault.connect.error.REFUSED` | {{address}} refused the access key. Check it, and that AutoByteus is up to date there. | {{address}} 拒绝了访问密钥。请检查访问密钥，并确认那里的 AutoByteus 是最新的。 |
| `settings.vault.connect.error.SHARING_OFF` | Sharing is off on {{address}}. Turn it on there. | {{address}} 的共享已关闭。请在那里打开。 |
| `settings.vault.connect.error.NETWORK_REFUSED` | {{address}} refused this node's network. On the other node, open Key Vault → Sharing and click Allow. Or use its private network address. | {{address}} 拒绝了此节点的网络。请在另一个节点上打开“密钥库 → 共享”，点击“允许”，或使用它的私有网络地址。 |
| `settings.vault.other.lead` | These are never shared. | 这些从不共享。 |
| `settings.vault.other.none` | No other secrets. | 没有其他机密。 |
| `settings.vault.other.kind.mcp` | MCP servers | MCP 服务器 |
| `settings.vault.other.kind.application` | Applications | 应用 |
| `settings.vault.other.kind.github` | Integrations | 集成 |
| `settings.vault.other.kind.claude` | Claude sign-in | Claude 登录 |
| `settings.vault.other.claudeToken` | Login token | 登录令牌 |
| `settings.vault.other.kind.custom` | Custom providers | 自定义提供商 |
| `settings.vault.other.open.mcp` | open MCP Servers | 打开“MCP 服务器” |
| `settings.vault.other.open.application` | open Applications | 打开“应用” |
| `settings.vault.other.open.github` | open Integrations | 打开“集成” |
| `settings.vault.other.open.custom` | open provider | 打开提供商 |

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
| `turnFailure.key.title.VAULT_NOT_REACHABLE` | Can’t reach {{node}} | 无法连接 {{node}} |
| `turnFailure.key.title.ACCESS_KEY_REFUSED` | {{node}} refused the access key | {{node}} 拒绝了访问密钥 |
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
| `turnFailure.key.guidance.NO_KEY_IN_USE` | Choose a key in the Key Vault, then continue. | 请在密钥库中选择一个密钥，然后继续。 |
| `turnFailure.key.guidance.VAULT_NOT_REACHABLE` | Check that AutoByteus is running on {{node}}, then continue. | 请确认 {{node}} 上的 AutoByteus 正在运行，然后继续。 |
| `turnFailure.key.guidance.ACCESS_KEY_REFUSED` | Check the access key, and that AutoByteus is up to date on {{node}}, then continue. | 请检查访问密钥，并确认 {{node}} 上的 AutoByteus 是最新的，然后继续。 |
| `turnFailure.key.guidance.NETWORK_REFUSED` | On {{node}}, open Key Vault → Sharing and click Allow. Or use its private network address in this node’s Key Vault → Sharing. Then continue. | 请在 {{node}} 上打开“密钥库 → 共享”，点击“允许”，或在此节点的“密钥库 → 共享”中使用它的私有网络地址，然后继续。 |
| `turnFailure.key.guidance.SHARING_OFF` | Turn it on there, then continue. | 请在那里打开，然后继续。 |
| `turnFailure.key.guidance.NOT_IN_RANGE` | On {{node}}, create an access key that includes {{provider}}. Enter it in Key Vault → Sharing, then continue. | 请在 {{node}} 上创建包含 {{provider}} 的访问密钥，并在“密钥库 → 共享”中输入，然后继续。 |
| `turnFailure.key.guidance.KEY_REMOVED` | Choose another key in the Key Vault, then continue. | 请在密钥库中选择其他密钥，然后继续。 |
| `turnFailure.key.guidance.KEY_REJECTED_BY_PROVIDER` | Update the key or choose another one in the Key Vault, then continue. | 请在密钥库中更新该密钥或选择其他密钥，然后继续。 |

## Corrected today's text

| Key | Before | Now |
| --- | --- | --- |
| `settings.components.settings.ProviderAPIKeyManager.llm_models` (zh-CN) | 法学硕士模型 | 大语言模型 |

## One name everywhere (DEC-021)

English texts of today outside this design that say vault: 21. They are not in this reference; engineering changes them. The unused `ApplicationConfigurationSection.description` in `applications.ts` is removed in both languages. The marker `{"stored": "vault"}` stays: it is a stored value.

| File | Key | Today | New |
| --- | --- | --- | --- |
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

### Chinese: 密钥库 everywhere

Texts of today that do not say 密钥库:

| File | Key | Today | New |
| --- | --- | --- | --- |
| `githubConnection.ts` | `github.connection.tokenHelp` | — 只选择您需要的仓库；Repository permissions → Contents：Read-only。令牌保存在此节点的保险库中，不会再次显示。 | — 只选择您需要的仓库；Repository permissions → Contents：Read-only。令牌保存在此节点的密钥库中，不会再次显示。 |
| `githubConnection.ts` | `github.connection.errorVaultUnavailable` | 此节点的密钥保险库不可用，无法保存令牌。 | 此节点的密钥库不可用，无法保存令牌。 |
| `integrations.ts` | `integrations.connect.errorVaultUnavailable` | 密钥保险库不可用，无法更改令牌。 | 密钥库不可用，无法更改令牌。 |

### Server messages

These answers to the page say "key vault" too; log lines stay as they are. Today they say "secret vault" (`autobyteus-server-ts/src`): `github-repository-client.ts` line 25, `application-configuration-service.ts` line 245, `application-configuration-secrets.ts` lines 19, 20 and 73, `integration-connection-service.ts` line 30. "Failed to move MCP values to the vault" in `api/graphql/types/mcp-server.ts` line 177 becomes "Failed to move MCP values to the key vault".
