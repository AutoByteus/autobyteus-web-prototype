<template>
  <div
    :class="tabList"
    role="tablist"
    :aria-label="t('tools.components.tools.McpManagementTabs.mcp_management_sections')"
    data-testid="mcp-management-tabs"
  >
    <button
      v-for="tab in tabs"
      :id="`mcp-management-tab-${tab.id}`"
      :key="tab.id"
      type="button"
      role="tab"
      :aria-selected="modelValue === tab.id"
      :aria-controls="`mcp-management-panel-${tab.id}`"
      :tabindex="modelValue === tab.id ? 0 : -1"
      :class="tabButton(modelValue === tab.id)"
      :data-testid="`mcp-management-tab-${tab.id}`"
      @click="emit('update:modelValue', tab.id)"
    >
      {{ t(tab.labelKey) }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { useLocalization } from '~/composables/useLocalization';
import { tabButton, tabList } from '~/components/settings/settingsStyles';

defineProps<{
  modelValue: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const { t } = useLocalization();

const tabs = [
  { id: 'servers', labelKey: 'tools.components.tools.McpManagementTabs.mcp_servers' },
  { id: 'gateway', labelKey: 'tools.components.tools.McpManagementTabs.mcp_gateway' },
];
</script>
