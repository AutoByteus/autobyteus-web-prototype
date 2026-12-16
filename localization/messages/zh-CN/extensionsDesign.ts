import type { TranslationCatalog } from '../../runtime/types';

/**
 * extensions-ui-516 (design): what is left of the design's own catalog after extensions-nodes-baseline-refresh-736, which took
 * the source's catalogs for Settings → Extensions and Manage Nodes (extensions.ts, privateNetworkNodes.ts, nodesPage.ts). These
 * keys serve surfaces outside that refresh: the Docker Guide's design-only "what the command prints", and the voice status line.
 */
const extensionsDesignMessages: TranslationCatalog = {
  "nodes.dockerGuide.simulate": "仅设计参考：显示 access-code 打印的内容",
  "nodes.dockerGuide.printedHead": "{{name}} 的访问码（只能使用一次，30 分钟后过期；请像密码一样保管）：",
  "nodes.dockerGuide.printedTail": "在 AutoByteus 中粘贴：管理节点 → 添加节点 → 访问码。",
  "voiceInput.status.slow": "仍在转写。停用一段时间后的第一段录音最多可能需要 30 秒。",
};

export default extensionsDesignMessages;
