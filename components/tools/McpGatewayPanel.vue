<template>
  <section data-testid="mcp-gateway-panel">
    <div>
      <header>
        <h2 :class="sectionTitle">{{ t('tools.components.tools.McpGatewayPanel.connect_external_mcp_clients') }}</h2>
        <p :class="pageText">
          {{ t('tools.components.tools.McpGatewayPanel.configure_external_clients') }}
        </p>
      </header>

      <div class="mt-6 space-y-6">
        <div class="min-w-0">
          <div class="mb-2 flex items-center justify-between gap-3">
            <label class="text-sm font-medium text-gray-700" for="mcp-gateway-endpoint">{{ t('tools.components.tools.McpGatewayPanel.endpoint') }}</label>
            <button
              type="button"
              class="gap-1.5"
              :class="[secondaryButton, endpointCopied ? 'text-green-700' : '']"
              data-testid="mcp-gateway-copy-endpoint"
              @click="copyEndpoint"
            >
              <Icon v-if="endpointCopied" icon="heroicons:check-20-solid" class="h-4 w-4" aria-hidden="true" />
              <Icon v-else icon="heroicons:document-duplicate-20-solid" class="h-4 w-4" aria-hidden="true" />
              <span>{{ endpointCopyLabel }}</span>
            </button>
          </div>
          <div
            id="mcp-gateway-endpoint"
            class="rounded-lg border border-gray-200 bg-white px-3 py-2 font-mono text-sm leading-6 text-gray-900"
            data-testid="mcp-gateway-endpoint"
          >
            <span class="break-all">{{ gatewayUrl }}</span>
          </div>
        </div>

        <div class="text-sm text-gray-600">
          <p class="font-medium text-gray-700">{{ t('tools.components.tools.McpGatewayPanel.access_mode') }}</p>
          <p class="mt-1 max-w-3xl leading-6">{{ t('tools.components.tools.McpGatewayPanel.bearer_token_guidance') }}</p>
        </div>
      </div>

      <div class="mt-6">
        <div class="mb-3 flex items-center justify-between gap-3">
          <h3 class="text-sm font-medium text-gray-700">{{ t('tools.components.tools.McpGatewayPanel.example_client_config') }}</h3>
          <button
            type="button"
            class="gap-1.5"
            :class="[secondaryButton, configCopied ? 'text-green-700' : '']"
            data-testid="mcp-gateway-copy-json"
            @click="copyConfigSnippet"
          >
            <Icon v-if="configCopied" icon="heroicons:check-20-solid" class="h-4 w-4" aria-hidden="true" />
            <Icon v-else icon="heroicons:document-duplicate-20-solid" class="h-4 w-4" aria-hidden="true" />
            <span>{{ configCopyLabel }}</span>
          </button>
        </div>
        <pre class="max-h-72 overflow-auto rounded-lg bg-gray-950 p-4 text-xs leading-5 text-gray-100"><code>{{ configSnippet }}</code></pre>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { computed, onBeforeUnmount, ref } from 'vue';
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore';
import { useLocalization } from '~/composables/useLocalization';
import { pageText, secondaryButton, sectionTitle } from '~/components/settings/settingsStyles';

type CopyTarget = 'endpoint' | 'config';

const { t } = useLocalization();
const windowNodeContextStore = useWindowNodeContextStore();

const copiedTarget = ref<CopyTarget | null>(null);
let copyResetTimer: ReturnType<typeof setTimeout> | null = null;

const gatewayUrl = computed(() => {
  if (!windowNodeContextStore.initialized) {
    throw new Error('MCP gateway endpoint requested before window node binding.');
  }
  return `${windowNodeContextStore.nodeBaseUrl.replace(/\/+$/, '')}/mcp/gateway`;
});

const configSnippet = computed(() => JSON.stringify({
  mcpServers: {
    autobyteus: {
      type: 'streamable-http',
      url: gatewayUrl.value,
      headers: {
        Authorization: t('tools.components.tools.McpGatewayPanel.bearer_token_placeholder'),
      },
    },
  },
}, null, 2));

const endpointCopied = computed(() => copiedTarget.value === 'endpoint');
const configCopied = computed(() => copiedTarget.value === 'config');
const endpointCopyLabel = computed(() => endpointCopied.value
  ? t('tools.components.tools.McpGatewayPanel.copied')
  : t('tools.components.tools.McpGatewayPanel.copy'));
const configCopyLabel = computed(() => configCopied.value
  ? t('tools.components.tools.McpGatewayPanel.copied')
  : t('tools.components.tools.McpGatewayPanel.copy_json'));

const markCopied = (target: CopyTarget) => {
  copiedTarget.value = target;

  if (copyResetTimer) {
    clearTimeout(copyResetTimer);
  }

  copyResetTimer = setTimeout(() => {
    if (copiedTarget.value === target) {
      copiedTarget.value = null;
    }
    copyResetTimer = null;
  }, 2000);
};

const copyText = async (value: string, target: CopyTarget) => {
  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error('Clipboard API is unavailable.');
    }
    await navigator.clipboard.writeText(value);
    markCopied(target);
  } catch (error) {
    console.warn('Failed to copy MCP gateway text:', error);
  }
};

const copyEndpoint = () => {
  void copyText(gatewayUrl.value, 'endpoint');
};

const copyConfigSnippet = () => {
  void copyText(configSnippet.value, 'config');
};

onBeforeUnmount(() => {
  if (copyResetTimer) {
    clearTimeout(copyResetTimer);
  }
});
</script>
