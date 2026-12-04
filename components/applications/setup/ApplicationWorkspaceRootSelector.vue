<template>
  <!-- application-full-mode-exit-732: no help sentences under the folder choice. With a default folder (REQ-012/013),
       "App's folder" comes first and shows the application's short folder; choosing it clears the override. -->
  <div class="space-y-2">
    <div class="flex rounded-lg bg-slate-100 p-0.5" role="tablist">
      <button
        v-if="defaultPath"
        type="button"
        data-testid="application-folder-default-tab"
        class="flex-1 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium transition-colors"
        :class="mode === 'app' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'"
        :disabled="disabled"
        @click="chooseApplicationFolder"
      >
        {{ $t('applications.components.applications.ApplicationWorkspaceRootSelector.applicationFolder') }}
      </button>
      <button
        type="button"
        class="flex-1 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium transition-colors"
        :class="mode === 'existing' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'"
        :disabled="disabled || existingOptions.length === 0"
        @click="mode = 'existing'"
      >
        {{ $t('applications.components.applications.ApplicationWorkspaceRootSelector.loadedWorkspaces') }}
      </button>
      <button
        type="button"
        class="flex-1 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium transition-colors"
        :class="mode === 'custom' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'"
        :disabled="disabled"
        @click="mode = 'custom'"
      >
        {{ $t('applications.components.applications.ApplicationWorkspaceRootSelector.customPath') }}
      </button>
    </div>

    <p
      v-if="mode === 'app' && defaultPath"
      data-testid="application-folder-default-path"
      class="flex min-w-0 items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
      :title="defaultPath"
    >
      <Icon icon="heroicons:folder" class="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
      <!-- Cut from the start, so the application's own name stays visible. -->
      <span class="min-w-0 flex-1 truncate text-left [direction:rtl]"><span dir="ltr">{{ defaultPath }}</span></span>
    </p>

    <div v-else-if="mode === 'existing'" class="space-y-2">
      <SearchableSelect
        :model-value="selectedExistingPath"
        :options="existingOptions"
        :disabled="disabled || existingOptions.length === 0"
        :placeholder="$t('applications.components.applications.ApplicationWorkspaceRootSelector.selectWorkspacePlaceholder')"
        :search-placeholder="$t('applications.components.applications.ApplicationWorkspaceRootSelector.searchWorkspacePlaceholder')"
        :empty-message="$t('applications.components.applications.ApplicationWorkspaceRootSelector.noLoadedWorkspaces')"
        @update:model-value="selectExistingPath"
      />
    </div>

    <div v-else class="space-y-2">
      <div class="flex gap-2">
        <input
          v-model="customPath"
          type="text"
          class="block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
          :disabled="disabled"
          :placeholder="$t('applications.components.applications.ApplicationWorkspaceRootSelector.customPathPlaceholder')"
          @input="emitCustomPath"
        >
        <button
          v-if="canBrowseForFolder"
          type="button"
          class="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
          :disabled="disabled"
          @click="browseForFolder"
        >
          <Icon icon="heroicons:folder-open-20-solid" class="h-5 w-5" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import SearchableSelect from '~/components/common/SearchableSelect.vue'
import { pickFolderPath } from '~/composables/useNativeFolderDialog'
import { useLocalization } from '~/composables/useLocalization'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'
import { useWorkspaceStore } from '~/stores/workspace'
import { canUseLocalFolderPicker } from '~/utils/mobileFeatureGates'

const props = withDefaults(defineProps<{
  modelValue: string
  disabled?: boolean
  /** The application's own folder, used when nothing else is chosen (empty value). */
  defaultPath?: string | null
}>(), {
  disabled: false,
  defaultPath: null,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const { t: $t } = useLocalization()
const workspaceStore = useWorkspaceStore()
const windowNodeContextStore = useWindowNodeContextStore()
const { isEmbeddedWindow } = storeToRefs(windowNodeContextStore)
const canBrowseForFolder = computed(() => canUseLocalFolderPicker({
  isEmbeddedWindow: isEmbeddedWindow.value,
  hasElectronFolderDialog: typeof window !== 'undefined' && Boolean(window.electronAPI?.showFolderDialog),
}))

const mode = ref<'app' | 'existing' | 'custom'>('custom')
const customPath = ref(props.modelValue)

void workspaceStore.fetchAllWorkspaces().catch(() => undefined)

const existingOptions = computed(() => workspaceStore.allWorkspaces
  .filter((workspace) => Boolean(workspace.absolutePath))
  .map((workspace) => ({
    id: workspace.absolutePath as string,
    name: workspace.name,
    description: workspace.absolutePath as string,
  })))

const selectedExistingPath = computed(() => {
  const normalizedValue = props.modelValue.trim()
  return existingOptions.value.some((option) => option.id === normalizedValue)
    ? normalizedValue
    : null
})

watch(
  () => [props.modelValue, props.defaultPath] as const,
  ([value]) => {
    customPath.value = value
    if (props.defaultPath && !value.trim()) mode.value = 'app'
    else mode.value = existingOptions.value.some((option) => option.id === value.trim()) ? 'existing' : 'custom'
  },
  { immediate: true },
)

watch(existingOptions, (options) => {
  if (mode.value === 'app') return
  if (options.length === 0) {
    mode.value = 'custom'
    return
  }
  if (selectedExistingPath.value) {
    mode.value = 'existing'
  }
})

const chooseApplicationFolder = () => {
  mode.value = 'app'
  emit('update:modelValue', '')
}

const selectExistingPath = (value: string) => {
  emit('update:modelValue', value)
}

const emitCustomPath = () => {
  emit('update:modelValue', customPath.value)
}

const browseForFolder = async () => {
  if (!canBrowseForFolder.value) {
    return
  }
  const selectedPath = await pickFolderPath()
  if (!selectedPath) {
    return
  }
  customPath.value = selectedPath
  emit('update:modelValue', selectedPath)
}
</script>
