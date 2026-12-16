import type { TranslationCatalog } from '../../runtime/types';

/**
 * extensions-ui-516 (design): what is left of the design's own catalog after extensions-nodes-baseline-refresh-736, which took
 * the source's catalogs for Settings → Extensions and Manage Nodes (extensions.ts, privateNetworkNodes.ts, nodesPage.ts). These
 * keys serve surfaces outside that refresh: the Docker Guide's design-only "what the command prints", and the voice status line.
 */
const extensionsDesignMessages: TranslationCatalog = {
  "nodes.dockerGuide.simulate": "Design reference only: show what access-code prints",
  "nodes.dockerGuide.printedHead": "Access code for {{name}} (works once, expires in 30 minutes; treat it like a password):",
  "nodes.dockerGuide.printedTail": "Paste it in AutoByteus: Manage Nodes → Add node → Access code.",
  "voiceInput.status.slow": "Still transcribing. The first recording after a pause can take up to 30 seconds.",
};

export default extensionsDesignMessages;
