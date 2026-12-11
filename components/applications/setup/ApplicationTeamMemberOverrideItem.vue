<template>
  <!-- application-full-mode-exit-732: one row per member: its name (address in a tooltip), then its choices.
       applications-page-774 (UC-014/REQ-010/AC-013, founder): the member's runtime, model and the model's own settings
       come from the shared RuntimeModelConfigFields of agent and team run configuration; blank means "the same as the
       team". -->
  <div class="grid items-start gap-x-4 gap-y-2 py-4 first:pt-1 last:pb-0 md:grid-cols-[minmax(8rem,12rem)_1fr]" data-testid="application-member-row">
    <p class="truncate text-sm font-medium md:pt-7 text-slate-800" :title="member.memberAddress">{{ member.displayName }}</p>
    <div class="min-w-0">
      <div v-if="isUnresolvedInheritedModel" class="mb-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700">
        {{ unresolvedInheritedModelMessage }}
      </div>
      <RuntimeModelConfigFields
        :runtime-kind="member.runtimeKind"
        :llm-model-identifier="member.llmModelIdentifier"
        :llm-config="member.llmConfig ?? null"
        :allow-blank-runtime="true"
        :blank-runtime-label="$t('applications.components.applications.ApplicationTeamMemberOverrideItem.inheritGlobalRuntime')"
        :runtime-label="$t('applications.components.applications.ApplicationLaunchSetupPanel.runtimeLabel')"
        :model-label="$t('applications.components.applications.ApplicationLaunchSetupPanel.modelLabel')"
        :model-placeholder="modelPlaceholder"
        :runtime-selection-locked="!allowRuntimeOverride"
        :model-selection-locked="!allowModelOverride"
        :model-config-read-only="!allowLlmConfig"
        :disabled="disabled"
        :id-prefix="`application-member-${member.memberAddress}`"
        @update:runtime-kind="patchMember({ runtimeKind: $event, llmModelIdentifier: '', llmConfig: undefined })"
        @update:llm-model-identifier="patchMember({ llmModelIdentifier: $event, llmConfig: undefined })"
        @update:llm-config="allowLlmConfig && $event !== null ? patchMember({ llmConfig: $event }) : undefined"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick } from 'vue'
import RuntimeModelConfigFields from '~/components/launch-config/RuntimeModelConfigFields.vue'
import { useLocalization } from '~/composables/useLocalization'
import { useRuntimeScopedModelSelection } from '~/composables/useRuntimeScopedModelSelection'
import { formatRuntimeCurrentModelDisplay, type RuntimeCurrentModelDescriptor } from '~/composables/useRuntimeCurrentModelDescriptor'
import type { ApplicationTeamMemberProfileDraft } from '~/utils/application/applicationLaunchProfile'
import { buildUnavailableInheritedModelMessage } from '~/utils/teamRunConfigUtils'

const props = withDefaults(defineProps<{
  member: ApplicationTeamMemberProfileDraft
  globalRuntimeKind: string
  globalLlmModelIdentifier: string
  inheritedRuntimeKind: string
  inheritedLlmModelIdentifier: string
  currentModelDescriptor?: RuntimeCurrentModelDescriptor | null
  allowRuntimeOverride?: boolean
  allowModelOverride?: boolean
  allowLlmConfig?: boolean
  disabled?: boolean
}>(), {
  allowLlmConfig: false,
  allowRuntimeOverride: false,
  allowModelOverride: false,
  disabled: false,
})

const emit = defineEmits<{
  (e: 'update:member', value: ApplicationTeamMemberProfileDraft): void
}>()

const { t: $t } = useLocalization()

const selectedRuntimeKind = computed(() => props.member.runtimeKind || props.globalRuntimeKind)
const {
  effectiveRuntimeKind,
  groupedModelOptions,
  hasModelIdentifier,
  modelListRefreshFailed,
  modelListRefreshing,
  refreshModels,
  refreshModelsOnOpen,
  runtimeOptions,
  selectedRuntimeUnavailableReason,
} = useRuntimeScopedModelSelection({
  runtimeKind: selectedRuntimeKind,
  inheritedRuntimeKind: computed(() => props.inheritedRuntimeKind),
  allowBlankRuntime: false,
  useDefaultRuntimeFallback: false,
})

const hasOverride = computed(() => Boolean(
  props.member.runtimeKind
  || props.member.llmModelIdentifier
  || Object.prototype.hasOwnProperty.call(props.member, 'llmConfig'),
))
const isUnresolvedInheritedModel = computed(() => (
  Boolean(props.member.runtimeKind)
  && !props.member.llmModelIdentifier
  && Boolean(props.globalLlmModelIdentifier || props.inheritedLlmModelIdentifier)
  && !hasModelIdentifier(props.globalLlmModelIdentifier || props.inheritedLlmModelIdentifier)
  && !props.currentModelDescriptor
))
const unresolvedInheritedModelMessage = computed(() => buildUnavailableInheritedModelMessage({
  globalLlmModelIdentifier:
    props.globalLlmModelIdentifier || props.inheritedLlmModelIdentifier,
  runtimeKind: effectiveRuntimeKind.value ?? '',
  memberName: props.member.displayName,
}))
const modelPlaceholder = computed(() => (
  isUnresolvedInheritedModel.value
    ? $t('applications.components.applications.ApplicationTeamMemberOverrideItem.chooseCompatibleModel')
    : $t('applications.components.applications.ApplicationTeamMemberOverrideItem.inheritGlobalModel')
))

let pendingMember: ApplicationTeamMemberProfileDraft | null = null
const patchMember = (patch: Partial<ApplicationTeamMemberProfileDraft>) => {
  const base = pendingMember ?? props.member
  const next: ApplicationTeamMemberProfileDraft = { ...base, ...patch }
  if (Object.prototype.hasOwnProperty.call(patch, 'llmConfig') && patch.llmConfig === undefined) delete next.llmConfig
  if (JSON.stringify(next) === JSON.stringify(base)) return
  if (!pendingMember) void nextTick(() => { pendingMember = null })
  pendingMember = next
  emit('update:member', next)
}
</script>
