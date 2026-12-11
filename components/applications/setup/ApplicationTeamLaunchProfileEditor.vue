<template>
  <!-- application-full-mode-exit-732: the fields join the slot editor's two-column grid; no help sentences; the
       per-member choices are folded under "Different model for each member". -->
  <div class="contents">
    <!-- applications-page-774 (UC-014/REQ-010/AC-013, founder: "functionality wise, it should be the same"): the team is
         configured with the run settings card of a normal team run. One Model menu chooses runtime and model together,
         so the team's model is never locked, even when the app's members use different runtimes. Then the app's Folder
         row and the members as the run settings member rows (follow the team, or set their own with Reset). -->
    <div class="min-w-0 space-y-0.5 md:col-span-2" data-testid="application-team-run-settings">
      <RunSettingsCard
        :values="teamNode.values"
        :fields="fields"
        :member="teamNode"
        :locked="disabled || preserveInvalidSavedOverride ? lockedAll : undefined"
        :empty-model-label="hasMixedInheritedModels ? $t('applications.components.applications.ApplicationTeamLaunchProfileEditor.membersOwnModels') : ''"
        :test-suffix="slot.slotKey"
        @change="onTeamChange"
        @reset="onTeamReset"
      />
      <ApplicationFolderRow
        :model-value="draft.defaults.workspaceRootPath"
        :default-path="inheritedTeamFolder"
        :disabled="disabled || preserveInvalidSavedOverride"
        @update:model-value="updateDefaults({ workspaceRootPath: $event })"
      />
    </div>

    <div
      v-if="preserveInvalidSavedOverride"
      data-testid="application-stale-team-override-lock"
      class="md:col-span-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
    >
      <p>{{ $t('applications.components.applications.ApplicationTeamLaunchProfileEditor.staleOverrideLocked') }}</p>
      <button
        type="button"
        data-testid="application-replace-stale-team-topology"
        class="mt-3 inline-flex items-center rounded-md border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50"
        :disabled="disabled || !resolvedMembers.length"
        @click="replaceWithCurrentTopology"
      >
        {{ $t('applications.components.applications.ApplicationTeamLaunchProfileEditor.replaceStaleTopology') }}
      </button>
    </div>

    <div v-else-if="!resolvedMembers.length" class="text-sm text-slate-500 md:col-span-2">
      {{ $t('applications.components.applications.ApplicationTeamLaunchProfileEditor.loadingMembers') }}
    </div>

    <RunMembersSection
      v-else
      class="min-w-0 md:col-span-2"
      test-id="application-members"
      :title="$t('runSettings.members.title')"
      :nodes="memberNodes"
      :read-only="disabled"
      @change="onMemberChange"
      @reset="onMemberReset"
      @reset-all="resetAllMembers"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import RunSettingsCard from '~/components/run-settings/RunSettingsCard.vue'
import RunMembersSection from '~/components/run-settings/RunMembersSection.vue'
import { useRunSettingsPresentation } from '~/components/run-settings/useRunSettingsPresentation'
import ApplicationFolderRow from '~/components/applications/setup/ApplicationFolderRow.vue'
import type { RunMemberSettingChange, RunMemberSettingReset, RunSettingFlags, RunSettingsValues } from '~/types/runSettings/RunSettings'
import { memberNode, type RunMemberNode } from '~/utils/runSettings/runMemberTree'
import { APPLICATION_RUN_FIELDS, applyRunChange, applyRunReset, leafValues, profileValues, runValues } from '~/utils/application/applicationRunSettings'
import { useLocalization } from '~/composables/useLocalization'
import { formatRuntimeCurrentModelDisplay, loadRuntimeCurrentModelDescriptors, type RuntimeCurrentModelDescriptor } from '~/composables/useRuntimeCurrentModelDescriptor'
import {
  loadRuntimeProviderGroupsForSelection,
  useRuntimeScopedModelSelection,
} from '~/composables/useRuntimeScopedModelSelection'
import type {
  ApplicationResolvedLaunchBaselineLeaf,
} from '@autobyteus/application-sdk-contracts'
import type {
  ApplicationSlotEditorReadiness,
  ApplicationTeamLaunchProfileDraft,
  ApplicationTeamMemberProfileDraft,
} from '~/utils/application/applicationLaunchProfile'
import {
  evaluateTeamLaunchProfileReadiness,
  type TeamLaunchProfileRuntimeModelCatalogs,
} from '~/utils/teamLaunchReadinessCore'

const props = withDefaults(defineProps<{
  slot: import('@autobyteus/application-sdk-contracts').ApplicationExecutionResourceSlotDeclaration
  draft: ApplicationTeamLaunchProfileDraft
  inheritedProfiles?: ApplicationResolvedLaunchBaselineLeaf[]
  serverOriginDraft?: ApplicationTeamLaunchProfileDraft | null
  preserveInvalidSavedOverride?: boolean
  disabled?: boolean
}>(), {
  inheritedProfiles: () => [],
  preserveInvalidSavedOverride: false,
  disabled: false,
})

const emit = defineEmits<{
  (e: 'update:draft', value: ApplicationTeamLaunchProfileDraft): void
  (e: 'readiness-change', value: ApplicationSlotEditorReadiness): void
}>()

const { t: $t } = useLocalization()
const runtimeModelCatalogs = ref<TeamLaunchProfileRuntimeModelCatalogs>({})
const exactCurrentByRuntime = ref<Record<string, Record<string, RuntimeCurrentModelDescriptor | null>>>({})
const catalogReadError = ref<string | null>(null)

// Addition 2: the runtime the app sets for the team, by its name (no "App's default"); one runtime shared by every member.
const inheritedRuntimeKind = computed(() => {
  const kinds = new Set(props.inheritedProfiles.map((profile) => profile.runtimeKind?.trim() ?? '').filter(Boolean))
  return kinds.size === 1 ? [...kinds][0] : ''
})
/** The application's own folder: the folder the team's members use when nothing else is chosen. */
const inheritedTeamFolder = computed(() => props.inheritedProfiles.map((profile) => profile.workspaceRootPath?.trim() ?? '').find(Boolean) || null)
const resolvedMembers = computed(() => props.inheritedProfiles.map((profile) => ({
  displayName: profile.displayName,
  address: profile.memberAddress ?? '/',
  agentDefinitionId: profile.agentDefinitionId,
})))
const inheritedRuntimeKinds = computed(() => new Set(
  props.inheritedProfiles.map((profile) => profile.runtimeKind?.trim() ?? ''),
))
const inheritedTeamRuntimeKind = computed(() => {
  return inheritedRuntimeKinds.value.size === 1
    ? [...inheritedRuntimeKinds.value][0] ?? ''
    : ''
})

const {
  availableProviderGroups,
  groupedModelOptions,
  modelListRefreshFailed,
  modelListRefreshing,
  normalizedStoredRuntimeKind,
  refreshModels,
  refreshModelsOnOpen,
  runtimeOptions,
} = useRuntimeScopedModelSelection({
  runtimeKind: computed(() => props.draft.defaults.runtimeKind),
  inheritedRuntimeKind: inheritedTeamRuntimeKind,
  allowBlankRuntime: true,
  useDefaultRuntimeFallback: false,
})

const inheritedProfileForMember = (
  member: ApplicationTeamMemberProfileDraft,
): ApplicationResolvedLaunchBaselineLeaf | null => (
  props.inheritedProfiles.find((profile) => (
    profile.memberAddress === member.memberAddress
    && profile.agentDefinitionId === member.agentDefinitionId
  )) ?? null
)

const repairMemberProfiles = (
  currentMembers: Array<{ displayName: string; address: string; agentDefinitionId: string }>,
  memberProfiles: ApplicationTeamMemberProfileDraft[],
): ApplicationTeamMemberProfileDraft[] => currentMembers.map((currentMember) => {
  const exactMatch = memberProfiles.find((memberProfile) => (
    memberProfile.memberAddress === currentMember.address
    && memberProfile.agentDefinitionId === currentMember.agentDefinitionId
  ))
  return {
    memberAddress: currentMember.address,
    displayName: currentMember.displayName,
    agentDefinitionId: currentMember.agentDefinitionId,
    runtimeKind: exactMatch?.runtimeKind ?? '',
    llmModelIdentifier: exactMatch?.llmModelIdentifier ?? '',
    ...(exactMatch && Object.prototype.hasOwnProperty.call(exactMatch, 'llmConfig')
      ? { llmConfig: exactMatch.llmConfig ? structuredClone(exactMatch.llmConfig) : null }
      : {}),
  }
})

const catalogRuntimeKinds = computed(() => Array.from(new Set([
  ...props.draft.memberProfiles
    .map((memberProfile) => (
      memberProfile.runtimeKind
        || props.draft.defaults.runtimeKind
        || inheritedProfileForMember(memberProfile)?.runtimeKind
        || ''
    ).trim())
    .filter(Boolean),
])))

const currentDescriptorForMember = (member: ApplicationTeamMemberProfileDraft): RuntimeCurrentModelDescriptor | null => {
  const runtime = (member.runtimeKind || props.draft.defaults.runtimeKind
    || inheritedProfileForMember(member)?.runtimeKind || '').trim()
  const identifier = (member.llmModelIdentifier || props.draft.defaults.llmModelIdentifier
    || inheritedProfileForMember(member)?.llmModelIdentifier || '').trim()
  return exactCurrentByRuntime.value[runtime]?.[identifier] ?? null
}
const currentDefaultDisplay = computed(() => {
  const runtime = (props.draft.defaults.runtimeKind || inheritedTeamRuntimeKind.value).trim()
  const current = exactCurrentByRuntime.value[runtime]?.[props.draft.defaults.llmModelIdentifier]
  return current ? formatRuntimeCurrentModelDisplay(runtime, current) : null
})
const serverOriginPairs = computed(() => {
  const values = new Set<string>()
  const add = (runtime: string | null | undefined, identifier: string | null | undefined) => {
    if (runtime?.trim() && identifier?.trim()) values.add(`${runtime.trim()}\u0000${identifier.trim()}`)
  }
  props.inheritedProfiles.forEach((profile) => add(profile.runtimeKind, profile.llmModelIdentifier))
  const saved = props.serverOriginDraft
  if (saved) {
    add(saved.defaults.runtimeKind || inheritedTeamRuntimeKind.value, saved.defaults.llmModelIdentifier)
    saved.memberProfiles.forEach((member) => {
      const inherited = inheritedProfileForMember(member)
      add(member.runtimeKind || saved.defaults.runtimeKind || inherited?.runtimeKind,
        member.llmModelIdentifier || saved.defaults.llmModelIdentifier || inherited?.llmModelIdentifier)
    })
  }
  return values
})
const currentIdentifiersByRuntime = computed(() => {
  const entries: Record<string, string[]> = {}
  const defaultRuntime = (props.draft.defaults.runtimeKind || inheritedTeamRuntimeKind.value).trim()
  const defaultIdentifier = props.draft.defaults.llmModelIdentifier.trim()
  if (serverOriginPairs.value.has(`${defaultRuntime}\u0000${defaultIdentifier}`))
    (entries[defaultRuntime] ??= []).push(defaultIdentifier)
  for (const member of props.draft.memberProfiles) {
    const runtime = (member.runtimeKind || props.draft.defaults.runtimeKind
      || inheritedProfileForMember(member)?.runtimeKind || '').trim()
    const identifier = (member.llmModelIdentifier || props.draft.defaults.llmModelIdentifier
      || inheritedProfileForMember(member)?.llmModelIdentifier || '').trim()
    if (runtime && identifier && serverOriginPairs.value.has(`${runtime}\u0000${identifier}`))
      (entries[runtime] ??= []).push(identifier)
  }
  return Object.fromEntries(Object.entries(entries).map(([runtime, identifiers]) =>
    [runtime, [...new Set(identifiers)]]))
})

const memberProfilesAlignedToCurrentMembers = computed(() => (
  resolvedMembers.value.length > 0
  && resolvedMembers.value.length === props.draft.memberProfiles.length
  && resolvedMembers.value.every((member, index) => (
    props.draft.memberProfiles[index]?.memberAddress === member.address
    && props.draft.memberProfiles[index]?.agentDefinitionId === member.agentDefinitionId
  ))
))


watch(
  () => [resolvedMembers.value, props.draft.memberProfiles] as const,
  ([currentMembers]) => {
    if (props.preserveInvalidSavedOverride || !currentMembers.length) {
      return
    }
    const repairedProfiles = repairMemberProfiles(currentMembers, props.draft.memberProfiles)
    if (JSON.stringify(repairedProfiles) === JSON.stringify(props.draft.memberProfiles)) {
      return
    }
    emit('update:draft', {
      ...props.draft,
      memberProfiles: repairedProfiles,
    })
  },
  { deep: true, immediate: true },
)

watch(
  () => [catalogRuntimeKinds.value, currentIdentifiersByRuntime.value] as const,
  async ([runtimeKinds, identifiersByRuntime], _previous, onCleanup) => {
    let active = true
    onCleanup(() => { active = false })
    const nextCatalogs: TeamLaunchProfileRuntimeModelCatalogs = {}
    const nextCurrent: Record<string, Record<string, RuntimeCurrentModelDescriptor | null>> = {}
    try {
      await Promise.all(runtimeKinds.map(async (runtimeKind) => {
        const [rows, current] = await Promise.all([
          loadRuntimeProviderGroupsForSelection(runtimeKind as never),
          loadRuntimeCurrentModelDescriptors(runtimeKind, identifiersByRuntime[runtimeKind] ?? []),
        ])
        nextCurrent[runtimeKind] = current
        nextCatalogs[runtimeKind] = [...new Set([
          ...rows.flatMap((row) => row.models.map((model) => model.modelIdentifier)),
          ...Object.entries(current).filter(([, model]) => model).map(([id]) => id),
        ])]
      }))
      if (active) {
        runtimeModelCatalogs.value = nextCatalogs
        exactCurrentByRuntime.value = nextCurrent
        catalogReadError.value = null
      }
    } catch {
      if (active) {
        runtimeModelCatalogs.value = {}
        exactCurrentByRuntime.value = {}
        catalogReadError.value = 'Current model descriptors could not be verified.'
      }
    }
  },
  { deep: true, immediate: true },
)

watch(
  () => [
    props.draft.defaults.runtimeKind,
    props.draft.defaults.llmModelIdentifier,
    props.draft.memberProfiles,
    resolvedMembers.value,
    memberProfilesAlignedToCurrentMembers.value,
    runtimeModelCatalogs.value,
    catalogReadError.value,
    props.preserveInvalidSavedOverride,
    props.inheritedProfiles,
  ] as const,
  () => {
    if (catalogReadError.value) {
      emit('readiness-change', { isReady: false, blockingReason: catalogReadError.value, hasEffectiveResource: true })
      return
    }
    if (props.preserveInvalidSavedOverride) {
      emit('readiness-change', {
        isReady: false,
        blockingReason: $t('applications.components.applications.ApplicationTeamLaunchProfileEditor.staleOverrideLocked'),
        hasEffectiveResource: true,
      })
      return
    }

    if (!resolvedMembers.value.length || !memberProfilesAlignedToCurrentMembers.value) {
      emit('readiness-change', {
        isReady: false,
        blockingReason: $t('applications.components.applications.ApplicationTeamLaunchProfileEditor.loadingMembers'),
        hasEffectiveResource: true,
      })
      return
    }

    const readiness = evaluateTeamLaunchProfileReadiness({
      defaultRuntimeKind: props.draft.defaults.runtimeKind,
      defaultLlmModelIdentifier: props.draft.defaults.llmModelIdentifier,
      memberProfiles: props.draft.memberProfiles.map((memberProfile) => ({
        ...memberProfile,
        inheritedRuntimeKind: inheritedProfileForMember(memberProfile)?.runtimeKind,
        inheritedLlmModelIdentifier:
          inheritedProfileForMember(memberProfile)?.llmModelIdentifier,
      })),
      runtimeModelCatalogs: runtimeModelCatalogs.value,
      requireModel: true,
    })

    emit('readiness-change', {
      isReady: readiness.canSave,
      blockingReason: readiness.blockingIssues[0]?.message || null,
      hasEffectiveResource: true,
    })
  },
  { deep: true, immediate: true },
)

const updateDefaults = (
  patch: Partial<ApplicationTeamLaunchProfileDraft['defaults']>,
  invalidatesLlmConfig = false,
) => {
  const defaults = {
    ...props.draft.defaults,
    ...patch,
  }
  if (invalidatesLlmConfig) {
    delete defaults.llmConfig
  }
  emit('update:draft', {
    ...props.draft,
    defaults,
  })
}

// The card's rows. The team's parent is the app's own team value; a member's parent is the team's choice when the
// team sets one, otherwise the app's own value for that member.
const presentation = useRunSettingsPresentation()
const treeDeps = {
  schemaFor: (runtimeKind: string, llmModelIdentifier: string) => presentation.schemaOf({ runtimeKind, llmModelIdentifier }),
  sameWorkspace: () => true,
}
const fields = APPLICATION_RUN_FIELDS
const lockedAll: RunSettingFlags = { model: true, thinking: true }
const inheritedModels = computed(() => new Set(props.inheritedProfiles.map((profile) => `${profile.runtimeKind ?? ''}\u0000${profile.llmModelIdentifier ?? ''}`)))
const hasMixedInheritedModels = computed(() => inheritedModels.value.size > 1)
/** The app's own team value: the one runtime and model every member uses (none when they differ). */
const teamParent = computed<RunSettingsValues>(() => {
  const first = props.inheritedProfiles[0]
  return hasMixedInheritedModels.value || !first
    ? runValues(inheritedTeamRuntimeKind.value, '', null)
    : leafValues(first)
})
const teamNode = computed(() => memberNode({
  key: '/',
  kind: 'team',
  name: props.slot.name,
  values: profileValues(props.draft.defaults, teamParent.value),
  parentValues: teamParent.value,
  fields,
  marks: props.draft.defaults.runtimeKind.trim() || props.draft.defaults.llmModelIdentifier.trim() ? { pinnedAddresses: ['/'] } : undefined,
}, treeDeps))
const teamSetsModel = computed(() => Boolean(props.draft.defaults.runtimeKind.trim() || props.draft.defaults.llmModelIdentifier.trim()))
const memberParent = (member: ApplicationTeamMemberProfileDraft): RunSettingsValues => {
  const own = leafValues(inheritedProfileForMember(member))
  const defaults = props.draft.defaults
  if (!teamSetsModel.value && !Object.prototype.hasOwnProperty.call(defaults, 'llmConfig')) return own
  return profileValues(defaults, own)
}
const memberNodes = computed<RunMemberNode[]>(() => props.draft.memberProfiles.map((member) => {
  const parent = memberParent(member)
  return memberNode({
    key: member.memberAddress,
    kind: 'agent',
    name: member.displayName,
    values: profileValues(member, parent),
    parentValues: parent,
    fields,
    marks: member.runtimeKind.trim() || member.llmModelIdentifier.trim() ? { pinnedAddresses: [member.memberAddress] } : undefined,
  }, treeDeps)
}))
const findMember = (key: string) => props.draft.memberProfiles.find((member) => member.memberAddress === key)

const onTeamChange = (change: RunMemberSettingChange) => emitDefaults(applyRunChange(props.draft.defaults, teamParent.value, change))
const onTeamReset = (reset: RunMemberSettingReset) =>
  emitDefaults(applyRunReset(props.draft.defaults, teamParent.value, reset, presentation.schemaOf(teamNode.value.values)))
const emitDefaults = (defaults: ApplicationTeamLaunchProfileDraft['defaults']) => emit('update:draft', { ...props.draft, defaults })
const onMemberChange = (key: string, change: RunMemberSettingChange) => {
  const member = findMember(key)
  if (member) updateMember(applyRunChange(member, memberParent(member), change))
}
const onMemberReset = (key: string, reset: RunMemberSettingReset) => {
  const member = findMember(key)
  if (!member) return
  const parent = memberParent(member)
  updateMember(applyRunReset(member, parent, reset, presentation.schemaOf(profileValues(member, parent))))
}
const resetAllMembers = () => emit('update:draft', {
  ...props.draft,
  memberProfiles: props.draft.memberProfiles.map((member) => applyRunReset(member, memberParent(member), { field: 'all' }, null)),
})

const updateMember = (member: ApplicationTeamMemberProfileDraft) => {
  emit('update:draft', {
    ...props.draft,
    memberProfiles: props.draft.memberProfiles.map((memberProfile) => (
      memberProfile.memberAddress === member.memberAddress ? member : memberProfile
    )),
  })
}

const replaceWithCurrentTopology = () => {
  if (!resolvedMembers.value.length) {
    return
  }
  emit('update:draft', {
    ...props.draft,
    memberProfiles: repairMemberProfiles(resolvedMembers.value, props.draft.memberProfiles),
  })
}
</script>
