<template>
  <!-- application-full-mode-exit-732: the fields join the slot editor's two-column grid; no help sentences. -->
  <div class="contents">
    <!-- applications-page-774 (UC-014/REQ-010/AC-013, founder): no Runtime and Model pickers of its own. The app's agent
         uses the shared RuntimeModelConfigFields of agent and team run configuration: the same runtime and model choice
         and the chosen model's own settings (Thinking, effort and the rest), shown only where the app declares them. The
         runtime the app sets is the blank choice, by its name. -->
    <div v-if="supportsRuntimeKind || supportsModelIdentifier" class="min-w-0 md:col-span-2" data-testid="application-runtime-model-fields">
      <RuntimeModelConfigFields
        :runtime-kind="draft.runtimeKind"
        :llm-model-identifier="effectiveModelIdentifier"
        :seed-model-identifier="inheritedProfile?.llmModelIdentifier ?? null"
        :llm-config="effectiveLlmConfig"
        :allow-blank-runtime="true"
        :blank-runtime-label="inheritedRuntimeName || $t('applications.components.applications.ApplicationLaunchSetupPanel.useApplicationDefaultRuntime')"
        :runtime-label="$t('applications.components.applications.ApplicationLaunchSetupPanel.runtimeLabel')"
        :model-label="$t('applications.components.applications.ApplicationLaunchSetupPanel.modelLabel')"
        :model-placeholder="$t('applications.components.applications.ApplicationLaunchSetupPanel.modelPlaceholder')"
        :runtime-selection-locked="!supportsRuntimeKind"
        :model-selection-locked="!supportsModelIdentifier"
        :model-config-read-only="!supportsLlmConfig"
        :disabled="disabled"
        :id-prefix="`application-${slot.slotKey}`"
        @update:runtime-kind="patchDraft({ runtimeKind: normalizeScopedRuntimeKind($event, true), llmModelIdentifier: '', llmConfig: undefined })"
        @update:llm-model-identifier="patchDraft({ llmModelIdentifier: $event, llmConfig: undefined })"
        @update:llm-config="supportsLlmConfig && $event !== null ? patchDraft({ llmConfig: $event }) : undefined"
      />
    </div>

    <div v-if="supportsWorkspaceRootPath" class="min-w-0 md:col-span-2">
      <label class="mb-1 block text-sm font-medium text-slate-700">
        {{ $t('applications.components.applications.ApplicationLaunchSetupPanel.workspaceRootPathLabel') }}
      </label>
      <ApplicationWorkspaceRootSelector
        :model-value="draft.workspaceRootPath"
        :default-path="inheritedProfile?.workspaceRootPath ?? null"
        :disabled="disabled"
        @update:model-value="updateWorkspaceRootPath"
      />
    </div>

    <p
      v-if="!supportsRuntimeKind && !supportsModelIdentifier && !supportsWorkspaceRootPath"
      class="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600"
    >
      {{ $t('applications.components.applications.ApplicationLaunchSetupPanel.noAdditionalDefaults') }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, watch } from 'vue'
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts'
import RuntimeModelConfigFields from '~/components/launch-config/RuntimeModelConfigFields.vue'
import ApplicationWorkspaceRootSelector from '~/components/applications/setup/ApplicationWorkspaceRootSelector.vue'
import { useLocalization } from '~/composables/useLocalization'
import { useRuntimeCurrentModelDescriptor } from '~/composables/useRuntimeCurrentModelDescriptor'
import {
  normalizeScopedRuntimeKind,
  useRuntimeScopedModelSelection,
} from '~/composables/useRuntimeScopedModelSelection'
import type {
  ApplicationAgentLaunchProfileDraft,
  ApplicationSlotEditorReadiness,
} from '~/utils/application/applicationLaunchProfile'

const props = withDefaults(defineProps<{
  slot: import('@autobyteus/application-sdk-contracts').ApplicationExecutionResourceSlotDeclaration
  draft: ApplicationAgentLaunchProfileDraft
  inheritedProfile: import('@autobyteus/application-sdk-contracts').ApplicationResolvedLaunchBaselineLeaf | null
  serverOriginDraft?: ApplicationAgentLaunchProfileDraft | null
  disabled?: boolean
}>(), {
  disabled: false,
})

const emit = defineEmits<{
  (e: 'update:draft', value: ApplicationAgentLaunchProfileDraft): void
  (e: 'readiness-change', value: ApplicationSlotEditorReadiness): void
}>()

const { t: $t } = useLocalization()

const inheritedRuntimeName = computed(() => (props.inheritedProfile?.runtimeKind ? agentRuntimeName(props.inheritedProfile.runtimeKind) : ''))
const supportsRuntimeKind = computed(() => props.slot.supportedLaunchConfig?.AGENT?.runtimeKind === true)
const supportsModelIdentifier = computed(() => props.slot.supportedLaunchConfig?.AGENT?.llmModelIdentifier === true)
const supportsLlmConfig = computed(() => props.slot.supportedLaunchConfig?.AGENT?.llmConfig === true)
const supportsWorkspaceRootPath = computed(() => props.slot.supportedLaunchConfig?.AGENT?.workspaceRootPath === true)

const {
  availableProviderGroups,
  effectiveRuntimeKind,
  hasModelIdentifier,
} = useRuntimeScopedModelSelection({
  runtimeKind: computed(() => props.draft.runtimeKind),
  inheritedRuntimeKind: computed(() => props.inheritedProfile?.runtimeKind),
  allowBlankRuntime: true,
  useDefaultRuntimeFallback: false,
})

const effectiveModelIdentifier = computed(() => (
  props.draft.llmModelIdentifier.trim()
  || props.inheritedProfile?.llmModelIdentifier?.trim()
  || ''
))
const exactCurrentIdentifier = computed(() => {
  const identifier = effectiveModelIdentifier.value
  const runtime = effectiveRuntimeKind.value
  if (!identifier || !runtime) return null
  const saved = props.serverOriginDraft
  const savedRuntime = saved?.runtimeKind || props.inheritedProfile?.runtimeKind
  const savedCurrent = saved?.llmModelIdentifier === identifier && savedRuntime === runtime
  const inheritedCurrent = props.inheritedProfile?.llmModelIdentifier === identifier
    && props.inheritedProfile.runtimeKind === runtime
  return savedCurrent || inheritedCurrent ? identifier : null
})
const currentModel = useRuntimeCurrentModelDescriptor(effectiveRuntimeKind, exactCurrentIdentifier)

const selectedModelUnavailable = computed(() => (
  supportsModelIdentifier.value
  && effectiveModelIdentifier.value.length > 0
  && !hasModelIdentifier(effectiveModelIdentifier.value)
  && !currentModel.loading.value
  && !currentModel.descriptor.value
))

watch(
  () => [
    supportsRuntimeKind.value,
    supportsModelIdentifier.value,
    supportsLlmConfig.value,
    supportsWorkspaceRootPath.value,
    props.draft,
  ] as const,
  () => {
    const sanitizedDraft: ApplicationAgentLaunchProfileDraft = {
      ...props.draft,
      runtimeKind: supportsRuntimeKind.value ? props.draft.runtimeKind : '',
      llmModelIdentifier: supportsModelIdentifier.value ? props.draft.llmModelIdentifier : '',
      workspaceRootPath: supportsWorkspaceRootPath.value ? props.draft.workspaceRootPath : '',
    }
    if (!supportsLlmConfig.value) {
      delete sanitizedDraft.llmConfig
    }
    if (JSON.stringify(sanitizedDraft) !== JSON.stringify(props.draft)) {
      emit('update:draft', sanitizedDraft)
    }
  },
  { immediate: true, deep: true },
)

watch(
  () => [
    props.draft.runtimeKind,
    props.draft.llmModelIdentifier,
    props.inheritedProfile?.runtimeKind,
    props.inheritedProfile?.llmModelIdentifier,
    availableProviderGroups.value,
    selectedModelUnavailable.value,
    currentModel.loading.value,
  ] as const,
  () => {
    const hasRuntime = !supportsRuntimeKind.value || Boolean(effectiveRuntimeKind.value)
    const modelMissing = supportsModelIdentifier.value
      && effectiveModelIdentifier.value.length === 0
    const isReady = hasRuntime
      && !modelMissing
      && !currentModel.loading.value
      && !selectedModelUnavailable.value
    emit('readiness-change', {
      isReady,
      blockingReason: selectedModelUnavailable.value
        ? $t('applications.components.applications.ApplicationLaunchSetupPanel.unavailableModelBeforeEntry', {
          model: effectiveModelIdentifier.value,
        })
        : !isReady
          ? $t('applications.components.applications.ApplicationLaunchSetupPanel.requiredModelBeforeEntry', {
            slot: props.slot.name,
          })
          : null,
      hasEffectiveResource: true,
    })
  },
  { immediate: true },
)

const effectiveLlmConfig = computed<Record<string, unknown> | null>(() => (
  Object.prototype.hasOwnProperty.call(props.draft, 'llmConfig')
    ? (props.draft.llmConfig as Record<string, unknown> | null)
    : !props.draft.llmModelIdentifier.trim() ? (props.inheritedProfile?.llmConfig ?? null) : null
))

// The shared fields emit runtime, model and settings one after another in the same tick; each change builds on the
// previous one so none is lost. `llmConfig: undefined` removes a saved setting (a new runtime or model starts clean).
let pendingDraft: ApplicationAgentLaunchProfileDraft | null = null
const patchDraft = (patch: Partial<ApplicationAgentLaunchProfileDraft>) => {
  const next: ApplicationAgentLaunchProfileDraft = { ...(pendingDraft ?? props.draft), ...patch }
  if (Object.prototype.hasOwnProperty.call(patch, 'llmConfig') && patch.llmConfig === undefined) delete next.llmConfig
  if (JSON.stringify(next) === JSON.stringify(pendingDraft ?? props.draft)) return
  if (!pendingDraft) void nextTick(() => { pendingDraft = null })
  pendingDraft = next
  emit('update:draft', next)
}

const updateWorkspaceRootPath = (value: string) => {
  emit('update:draft', {
    ...props.draft,
    workspaceRootPath: value,
  })
}
</script>
