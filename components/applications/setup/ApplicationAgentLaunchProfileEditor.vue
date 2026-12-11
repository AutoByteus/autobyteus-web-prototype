<template>
  <!-- application-full-mode-exit-732: the fields join the slot editor's two-column grid; no help sentences. -->
  <div class="contents">
    <!-- applications-page-774 (UC-014/REQ-010/AC-013, founder: "functionality wise, it should be the same"): the app's
         agent is configured with the run settings card of a normal agent run: one Model menu (runtime and model
         together), Thinking and the model's other settings as rows. The app's own value is the inherited value; what the
         user changes carries Reset. Every row, for every app (REQ-013: an app no longer limits what the user may change); no Tool approval (an app
         profile has none). The
         app's Folder is one more row of the same shape. -->
    <div class="min-w-0 space-y-0.5 md:col-span-2" data-testid="application-run-settings">
      <RunSettingsCard
        :values="node.values"
        :fields="fields"
        :member="node"
        :locked="disabled ? lockedAll : undefined"
        :test-suffix="slot.slotKey"
        @change="onChange"
        @reset="onReset"
      />
      <ApplicationFolderRow
        :model-value="draft.workspaceRootPath"
        :default-path="inheritedProfile?.workspaceRootPath ?? null"
        :disabled="disabled"
        @update:model-value="updateWorkspaceRootPath"
      />
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import RunSettingsCard from '~/components/run-settings/RunSettingsCard.vue'
import { useRunSettingsPresentation } from '~/components/run-settings/useRunSettingsPresentation'
import ApplicationFolderRow from '~/components/applications/setup/ApplicationFolderRow.vue'
import type { RunMemberSettingChange, RunMemberSettingReset, RunSettingFlags } from '~/types/runSettings/RunSettings'
import { memberNode } from '~/utils/runSettings/runMemberTree'
import { APPLICATION_RUN_FIELDS, applyRunChange, applyRunReset, leafValues, profileValues } from '~/utils/application/applicationRunSettings'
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
  effectiveModelIdentifier.value.length > 0
  && !hasModelIdentifier(effectiveModelIdentifier.value)
  && !currentModel.loading.value
  && !currentModel.descriptor.value
))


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
    const hasRuntime = Boolean(effectiveRuntimeKind.value)
    const modelMissing = effectiveModelIdentifier.value.length === 0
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
            slot: props.inheritedProfile?.displayName ?? props.slot.name,
          })
          : null,
      hasEffectiveResource: true,
    })
  },
  { immediate: true },
)

// The card's rows: the app's own value is the parent; the draft's own fields are what the user changed.
const presentation = useRunSettingsPresentation()
const fields = APPLICATION_RUN_FIELDS
const parentValues = computed(() => leafValues(props.inheritedProfile))
const lockedAll: RunSettingFlags = { model: true, thinking: true }
const node = computed(() => memberNode({
  key: props.slot.slotKey,
  kind: 'agent',
  name: props.inheritedProfile?.displayName ?? props.slot.name,
  values: profileValues(props.draft, parentValues.value),
  parentValues: parentValues.value,
  fields,
  marks: props.draft.runtimeKind.trim() || props.draft.llmModelIdentifier.trim() ? { pinnedAddresses: [props.slot.slotKey] } : undefined,
}, {
  schemaFor: (runtimeKind, llmModelIdentifier) => presentation.schemaOf({ runtimeKind, llmModelIdentifier }),
  sameWorkspace: () => true,
}))
const onChange = (change: RunMemberSettingChange) => emit('update:draft', applyRunChange(props.draft, parentValues.value, change))
const onReset = (reset: RunMemberSettingReset) =>
  emit('update:draft', applyRunReset(props.draft, parentValues.value, reset, presentation.schemaOf(node.value.values)))

const updateWorkspaceRootPath = (value: string) => {
  emit('update:draft', {
    ...props.draft,
    workspaceRootPath: value,
  })
}
</script>
