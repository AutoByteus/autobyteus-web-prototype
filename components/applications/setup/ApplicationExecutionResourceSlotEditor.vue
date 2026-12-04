<template>
  <!-- application-full-mode-exit-732 (DEC-012): only the choices a user makes. The baseline / override / effective grid,
       the issue scope and code, and "Use manifest default ·" are gone; the fields share one two-column grid. -->
  <div class="grid gap-x-6 gap-y-4 md:grid-cols-2">
    <div
      v-if="view.issues.length"
      data-testid="application-launch-slot-issues"
      class="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 md:col-span-2"
    >
      <p v-for="(issue, issueIndex) in view.issues" :key="`${issue.scope}:${issue.code}:${issueIndex}`">{{ issue.message }}</p>
    </div>

    <label class="block">
      <span class="mb-1 block text-sm font-medium text-slate-700">
        {{ $t(resourceLabelKey) }}
      </span>
      <div class="relative">
        <select
          :value="displayedSelection"
          class="block w-full appearance-none rounded-md border border-slate-300 bg-white py-2 pl-3 pr-9 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
          :disabled="disabled"
          @change="updateSelection(($event.target as HTMLSelectElement).value)"
        >
          <option
            v-if="unavailableSavedSelection"
            :value="draft.selection"
            disabled
          >
            {{ describeResourceRefForView(unavailableSavedSelection) }} · {{ view.issues[0]?.message }}
          </option>
          <option
            v-if="view.slot.defaultExecutionResourceRef"
            :value="MANIFEST_DEFAULT_SELECTION"
          >
            {{ $t('applications.components.applications.ApplicationLaunchSetupPanel.useManifestDefault', {
              resource: resourceNameForRef(view.slot.defaultExecutionResourceRef),
            }) }}
          </option>
          <option
            v-if="!view.slot.required"
            value=""
          >
            {{ $t('applications.components.applications.ApplicationLaunchSetupPanel.noResourceSelected') }}
          </option>
          <option
            v-for="resource in choosableResources"
            :key="buildResourceRefKey(summaryToResourceRef(resource))"
            :value="buildResourceRefKey(summaryToResourceRef(resource))"
          >
            {{ resource.name }}
          </option>
        </select>
        <Icon icon="heroicons:chevron-down-20-solid" class="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
      </div>
    </label>

    <p
      v-if="selectionProjectionPending"
      data-testid="application-selection-preview-pending"
      class="self-end pb-2 text-sm text-slate-500"
    >
      {{ $t('applications.components.applications.ApplicationLaunchSetupPanel.loading') }}
    </p>
    <p
      v-else-if="selectionProjectionError"
      data-testid="application-selection-preview-error"
      class="self-end pb-2 text-sm text-red-700"
    >
      {{ selectionProjectionError }}
    </p>

    <ApplicationAgentLaunchProfileEditor
      v-if="selectedResourceRef?.kind === 'AGENT' && agentDraft"
      :key="buildResourceRefKey(selectedResourceRef)"
      :slot="view.slot"
      :draft="agentDraft"
      :inherited-profile="agentInheritedProfile"
      :server-origin-draft="serverOriginAgentDraft"
      :disabled="editorDisabled"
      @update:draft="emit('update:launchProfile', $event)"
      @readiness-change="profileReadiness = $event"
    />

    <ApplicationTeamLaunchProfileEditor
      v-else-if="selectedResourceRef?.kind === 'AGENT_TEAM' && teamDraft"
      :key="buildResourceRefKey(selectedResourceRef)"
      :slot="view.slot"
      :draft="teamDraft"
      :inherited-profiles="selectedBaseline?.leaves ?? []"
      :server-origin-draft="serverOriginTeamDraft"
      :preserve-invalid-saved-override="preserveInvalidSavedTeamOverride"
      :disabled="editorDisabled"
      @update:draft="emit('update:launchProfile', $event)"
      @readiness-change="profileReadiness = $event"
    />

    <p
      v-else-if="selectedResourceRef"
      class="hidden"
    >
      {{ $t('applications.components.applications.ApplicationExecutionResourceSlotEditor.noEditorForSelection') }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed, ref, watch } from 'vue'
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts'
import type {
  ApplicationExecutionResourceRef,
  ApplicationExecutionResourceSummary,
  ApplicationLaunchSlotView,
  ApplicationLaunchValueSource,
  ApplicationResolvedResourceLaunchBaseline,
} from '@autobyteus/application-sdk-contracts'
import ApplicationAgentLaunchProfileEditor from '~/components/applications/setup/ApplicationAgentLaunchProfileEditor.vue'
import ApplicationTeamLaunchProfileEditor from '~/components/applications/setup/ApplicationTeamLaunchProfileEditor.vue'
import { useLocalization } from '~/composables/useLocalization'
import {
  MANIFEST_DEFAULT_SELECTION,
  buildEmptyLaunchProfileDraft,
  buildDraftFromView,
  buildResourceRefKey,
  describeResourceRef,
  describeResourceSummary,
  isSameResourceRef,
  resourcesForSlot,
  resolveEffectiveResourceRef,
  resolveSelectedResourceRef,
  summaryToResourceRef,
  type ApplicationAgentLaunchProfileDraft,
  type ApplicationSlotDraft,
  type ApplicationSlotEditorReadiness,
  type ApplicationTeamLaunchProfileDraft,
} from '~/utils/application/applicationLaunchProfile'
import type { ApplicationSelectionPreviewState } from '~/composables/useApplicationLaunchSelectionPreviews'

/** A leaf's runtime by its name; a baseline leaf without one (`runtimeKind: null`) shows nothing, like its model. */
const runtimeLabel = (runtimeKind: string | null): string => (runtimeKind ? agentRuntimeName(runtimeKind) : '')

const props = withDefaults(defineProps<{
  view: ApplicationLaunchSlotView
  draft: ApplicationSlotDraft
  availableResources: ApplicationExecutionResourceSummary[]
  selectionPreviewState?: ApplicationSelectionPreviewState | null
  disabled?: boolean
}>(), {
  selectionPreviewState: null,
  disabled: false,
})

const emit = defineEmits<{
  (e: 'update:selection', value: string): void
  (e: 'update:launchProfile', value: import('~/utils/application/applicationLaunchProfile').ApplicationLaunchProfileDraft): void
  (e: 'readiness-change', value: ApplicationSlotEditorReadiness): void
}>()

const { t: $t } = useLocalization()
const slotResources = computed(() => resourcesForSlot(props.view.slot, props.availableResources))
// application-full-mode-exit-732: each choice once. The app's default is the "(default)" entry; the same resource is not
// listed a second time, and a saved selection equal to the default shows as the default.
const defaultRefKey = computed(() => (props.view.slot.defaultExecutionResourceRef ? buildResourceRefKey(props.view.slot.defaultExecutionResourceRef) : null))
const choosableResources = computed(() => slotResources.value.filter((resource) => buildResourceRefKey(summaryToResourceRef(resource)) !== defaultRefKey.value))
const displayedSelection = computed(() => (defaultRefKey.value && props.draft.selection === defaultRefKey.value ? MANIFEST_DEFAULT_SELECTION : props.draft.selection))
const resourceNameForRef = (ref: ApplicationExecutionResourceRef): string => (
  props.availableResources.find((resource) => buildResourceRefKey(summaryToResourceRef(resource)) === buildResourceRefKey(ref))?.name
  ?? describeResourceRefForView(ref)
)
const resourceLabelKey = computed(() => {
  const kinds = new Set(slotResources.value.map((resource) => resource.kind))
  if (kinds.size === 1 && kinds.has('AGENT_TEAM')) return 'applications.components.applications.ApplicationLaunchSetupPanel.teamLabel'
  if (kinds.size === 1 && kinds.has('AGENT')) return 'applications.components.applications.ApplicationLaunchSetupPanel.agentLabel'
  return 'applications.components.applications.ApplicationLaunchSetupPanel.resourceLabel'
})
const selectedResourceRef = computed(() => resolveEffectiveResourceRef(props.view, props.draft, props.availableResources))
const agentDraft = computed(() => props.draft.launchProfile?.kind === 'AGENT' ? props.draft.launchProfile as ApplicationAgentLaunchProfileDraft : null)
const teamDraft = computed(() => props.draft.launchProfile?.kind === 'AGENT_TEAM' ? props.draft.launchProfile as ApplicationTeamLaunchProfileDraft : null)
const serverOriginProfile = computed(() => isPersistedSelection.value ? buildDraftFromView(props.view).launchProfile : null)
const serverOriginAgentDraft = computed(() => serverOriginProfile.value?.kind === 'AGENT' ? serverOriginProfile.value : null)
const serverOriginTeamDraft = computed(() => serverOriginProfile.value?.kind === 'AGENT_TEAM' ? serverOriginProfile.value : null)
const unavailableSavedSelection = computed(() => {
  const savedRef = props.view.savedOverride?.executionResourceRef ?? null
  if (!savedRef || props.draft.selection !== buildResourceRefKey(savedRef)) return null
  return props.availableResources.some((resource) => (
    isSameResourceRef(summaryToResourceRef(resource), savedRef)
  )) ? null : savedRef
})
const persistedSelectionRef = computed(() => (
  props.view.savedOverride?.executionResourceRef
    ?? props.view.slot.defaultExecutionResourceRef
    ?? null
))
const isPersistedSelection = computed(() => (
  isSameResourceRef(selectedResourceRef.value, persistedSelectionRef.value)
))
const selectedBaseline = computed<ApplicationResolvedResourceLaunchBaseline | null>(() => {
  const selectedRef = selectedResourceRef.value
  if (!selectedRef) return null
  if (isPersistedSelection.value) {
    return props.view.selectedResourceBaseline
      && isSameResourceRef(props.view.selectedResourceBaseline.executionResourceRef, selectedRef)
      ? props.view.selectedResourceBaseline
      : null
  }
  const preview = props.selectionPreviewState?.preview
  return preview?.status === 'RESOLVED'
    && isSameResourceRef(preview.executionResourceRef, selectedRef)
    ? preview.selectedResourceBaseline
    : null
})
const selectionProjectionPending = computed(() => (
  !isPersistedSelection.value && props.selectionPreviewState?.status === 'PENDING'
))
const selectionProjectionError = computed(() => (
  isPersistedSelection.value
    ? selectedResourceRef.value && !selectedBaseline.value
      ? props.view.issues[0]?.message ?? null
      : null
    : props.selectionPreviewState?.status === 'INVALID'
      ? props.selectionPreviewState.error
      : null
))
const selectionProjectionReady = computed(() => (
  !selectedResourceRef.value
    ? props.view.slot.required !== true
    : Boolean(selectedBaseline.value)
))
const editorDisabled = computed(() => props.disabled || !selectionProjectionReady.value)
const agentInheritedProfile = computed(() => selectedBaseline.value?.leaves[0] ?? null)
const profileReadiness = ref<ApplicationSlotEditorReadiness>({
  isReady: false,
  blockingReason: null,
  hasEffectiveResource: false,
})
const preserveInvalidSavedOverride = computed(() => {
  if (
    props.view.savedOverrideState !== 'INVALID'
    || !props.view.savedOverride
  ) {
    return false
  }
  const originalDraft = buildDraftFromView(props.view)
  return (
    props.draft.selection === originalDraft.selection
    && JSON.stringify(props.draft.launchProfile) === JSON.stringify(originalDraft.launchProfile)
  )
})
const preserveInvalidSavedTeamOverride = computed(() => (
  preserveInvalidSavedOverride.value
  && props.view.savedOverride?.launchOverride?.kind === 'AGENT_TEAM'
  && props.view.issues.some((issue) => issue.code === 'SAVED_MEMBER_TOPOLOGY_STALE')
))
const hasKindSpecificEditor = computed(() => {
  if (!selectedResourceRef.value) {
    return false
  }
  return selectedResourceRef.value.kind === 'AGENT'
    ? Boolean(props.view.slot.supportedLaunchConfig?.AGENT)
    : Boolean(props.view.slot.supportedLaunchConfig?.AGENT_TEAM)
})

watch(
  () => selectedResourceRef.value?.kind ?? null,
  (resourceKind) => {
    if (!resourceKind) {
      if (props.draft.launchProfile && !preserveInvalidSavedOverride.value) {
        emit('update:launchProfile', null)
      }
      return
    }
    if (!hasKindSpecificEditor.value) {
      if (props.draft.launchProfile) {
        emit('update:launchProfile', null)
      }
      return
    }
    if (props.draft.launchProfile?.kind !== resourceKind) {
      emit('update:launchProfile', buildEmptyLaunchProfileDraft(resourceKind))
    }
  },
  { immediate: true },
)

watch(
  () => [
    selectedResourceRef.value,
    props.view.slot.required,
    selectionProjectionReady.value,
    selectionProjectionPending.value,
    selectionProjectionError.value,
    profileReadiness.value,
  ] as const,
  () => {
    if (!selectedResourceRef.value) {
      emit('readiness-change', {
        isReady: props.view.slot.required !== true,
        blockingReason: props.view.slot.required
          ? $t('applications.components.applications.ApplicationLaunchSetupPanel.requiredResourceBeforeEntry', {
            slot: props.view.slot.name,
          })
          : null,
        hasEffectiveResource: false,
      })
      return
    }

    if (!selectionProjectionReady.value) {
      emit('readiness-change', {
        isReady: false,
        blockingReason: selectionProjectionError.value
          ?? $t('applications.components.applications.ApplicationLaunchSetupPanel.loading'),
        hasEffectiveResource: true,
      })
      return
    }

    if (!hasKindSpecificEditor.value) {
      emit('readiness-change', {
        isReady: true,
        blockingReason: null,
        hasEffectiveResource: true,
      })
      return
    }

    emit('readiness-change', profileReadiness.value)
  },
  { deep: true, immediate: true },
)

const updateSelection = (value: string) => {
  emit('update:selection', value)
  const nextResourceRef = value === MANIFEST_DEFAULT_SELECTION
    ? props.view.slot.defaultExecutionResourceRef ?? null
    : resolveSelectedResourceRef(value, props.availableResources)
  emit(
    'update:launchProfile',
    nextResourceRef && (
      nextResourceRef.kind === 'AGENT'
        ? Boolean(props.view.slot.supportedLaunchConfig?.AGENT)
        : Boolean(props.view.slot.supportedLaunchConfig?.AGENT_TEAM)
    )
      ? buildEmptyLaunchProfileDraft(nextResourceRef.kind)
      : null,
  )
}

const describeResourceRefForView = (executionResourceRef: ApplicationExecutionResourceRef): string => (
  describeResourceRef(executionResourceRef, props.availableResources, $t)
)

const describeResourceSummaryForView = (resource: ApplicationExecutionResourceSummary): string => (
  describeResourceSummary(resource, $t)
)

const formatProvenance = (source: ApplicationLaunchValueSource): string => (
  source.kind === 'HOST_MEMBER_OVERRIDE'
    ? `${source.kind}:${source.memberAddress}`
    : source.kind === 'PACKAGE_TEAM_DEFAULT' || source.kind === 'SELECTED_RESOURCE_TEAM_DEFAULT'
      ? `${source.kind}:${source.teamDefinitionId}`
      : source.kind === 'PACKAGE_AGENT_DEFAULT' || source.kind === 'SELECTED_RESOURCE_AGENT_DEFAULT'
        ? `${source.kind}:${source.agentDefinitionId}`
        : source.kind
)

const formatOptionalProvenance = (source: ApplicationLaunchValueSource | null): string => (
  source ? formatProvenance(source) : 'none'
)

const formatStaleMemberReason = (
  reason: 'MISSING_FROM_TEAM' | 'AGENT_CHANGED',
): string => (
  reason === 'AGENT_CHANGED'
    ? $t('applications.components.applications.ApplicationLaunchSetupPanel.staleMemberAgentChanged')
    : $t('applications.components.applications.ApplicationLaunchSetupPanel.staleMemberMissing')
)
</script>
