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

    <!-- applications-page-774 (REQ-011/REQ-014/AC-014, founder): every agent or team an app lists is its own and is
         always used. The line is its name only: no tag, no chooser, no on/off switch. -->
    <div class="min-w-0 md:col-span-2" data-testid="application-slot-resource">
      <span class="sr-only">{{ $t(resourceLabelKey) }}</span>
      <div class="flex min-w-0 items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2">
        <span
          class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[0.625rem] font-semibold text-slate-600 ring-1 ring-slate-200"
          aria-hidden="true"
        >{{ initialsOf(currentName) }}</span>
        <span class="min-w-0 truncate text-sm font-medium text-slate-900">{{ currentName }}</span>
      </div>
    </div>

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
  buildEmptyLaunchProfileDraft,
  buildDraftFromView,
  buildResourceRefKey,
  describeResourceRef,
  isSameResourceRef,
  resolveEffectiveResourceRef,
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
  (e: 'update:launchProfile', value: import('~/utils/application/applicationLaunchProfile').ApplicationLaunchProfileDraft): void
  (e: 'readiness-change', value: ApplicationSlotEditorReadiness): void
}>()

const { t: $t } = useLocalization()
const resourceNameForRef = (ref: ApplicationExecutionResourceRef): string => (
  props.availableResources.find((resource) => buildResourceRefKey(summaryToResourceRef(resource)) === buildResourceRefKey(ref))?.name
  ?? describeResourceRefForView(ref)
)
/** REQ-014: the app's own agent or team, always used; the line names it. */
const currentName = computed(() => (props.view.slot.defaultExecutionResourceRef ? resourceNameForRef(props.view.slot.defaultExecutionResourceRef) : ''))
const initialsOf = (name: string): string => name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]?.toUpperCase()).join('')

// REQ-014: one kind per entry (no entry that may be either an agent or a team).
const resourceLabelKey = computed(() => (props.view.slot.defaultExecutionResourceRef?.kind === 'AGENT_TEAM'
  ? 'applications.components.applications.ApplicationLaunchSetupPanel.teamLabel'
  : 'applications.components.applications.ApplicationLaunchSetupPanel.agentLabel'))
const selectedResourceRef = computed(() => resolveEffectiveResourceRef(props.view, props.draft, props.availableResources))
const agentDraft = computed(() => props.draft.launchProfile?.kind === 'AGENT' ? props.draft.launchProfile as ApplicationAgentLaunchProfileDraft : null)
const teamDraft = computed(() => props.draft.launchProfile?.kind === 'AGENT_TEAM' ? props.draft.launchProfile as ApplicationTeamLaunchProfileDraft : null)
const serverOriginProfile = computed(() => isPersistedSelection.value ? buildDraftFromView(props.view).launchProfile : null)
const serverOriginAgentDraft = computed(() => serverOriginProfile.value?.kind === 'AGENT' ? serverOriginProfile.value : null)
const serverOriginTeamDraft = computed(() => serverOriginProfile.value?.kind === 'AGENT_TEAM' ? serverOriginProfile.value : null)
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
const selectionProjectionReady = computed(() => Boolean(selectedResourceRef.value && selectedBaseline.value))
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
const hasKindSpecificEditor = computed(() => {
  if (!selectedResourceRef.value) {
    return false
  }
  // applications-page-774 (REQ-013 / DEC-012): an app no longer limits what the user may change; every agent and team
  // has its settings.
  return true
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
    selectionProjectionReady.value,
    selectionProjectionPending.value,
    selectionProjectionError.value,
    profileReadiness.value,
  ] as const,
  () => {
    if (!selectedResourceRef.value) {
      emit('readiness-change', {
        isReady: false,
        blockingReason: $t('applications.components.applications.ApplicationLaunchSetupPanel.requiredResourceBeforeEntry', {
          slot: props.view.slot.name,
        }),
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


const describeResourceRefForView = (executionResourceRef: ApplicationExecutionResourceRef): string => (
  describeResourceRef(executionResourceRef, props.availableResources, $t)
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
