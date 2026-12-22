<template>
  <!-- team-member-stop-729: a Team member's Settings (a Team the user started, or a Team copy an agent delegated), as
       ExistingRunSettings shows them, with the stop and the Save of the open view: "This agent" stops and changes that
       member only; "Team settings" stops the Team and changes every member. Either is stopped to be changed. Same header, switch, card, rows and Save bar. -->
  <div v-if="live.team.value && live.member.value" class="flex min-h-0 flex-1 flex-col" data-test="existing-run-settings" :data-view="live.view.value">
    <div class="flex-1 overflow-y-auto px-4 py-5">
      <div class="mx-auto max-w-2xl">
        <RunSubjectHeader :kind="live.view.value === 'team' ? 'team' : 'agent'" :name="headerName" :status="live.headerStatus.value">
          <!-- The open view's stop, right after its status: the member's, or the Team's. One click, no confirmation. -->
          <button
            v-if="live.stop.value"
            type="button"
            class="-ml-1 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md text-red-500 transition-colors hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 disabled:cursor-default disabled:opacity-60"
            :disabled="live.stop.value.pending"
            :title="live.stop.value.label"
            :aria-label="live.stop.value.label"
            :data-test="live.stop.value.testId"
            @click="live.stop.value.run"
          >
            <Icon icon="heroicons:stop-20-solid" class="h-4 w-4" :class="live.stop.value.pending ? 'animate-pulse motion-reduce:animate-none' : ''" aria-hidden="true" />
          </button>
          <template v-if="live.view.value === 'agent'" #details>
            <span class="truncate" data-test="run-subject-group">{{ $t('runSettings.subject.inGroup', { name: live.team.value.name }) }}</span>
            <span v-if="live.member.value.coordinator" class="flex-shrink-0 rounded-full bg-gray-100 px-1.5 py-px text-[0.6875rem] font-medium text-gray-600">{{ $t('runSettings.members.coordinator') }}</span>
          </template>
        </RunSubjectHeader>

        <div class="mb-4 inline-flex rounded-lg bg-gray-100 p-0.5 text-xs font-medium" role="group" data-test="run-settings-switch">
          <button
            type="button"
            class="rounded-md px-2.5 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            :class="live.view.value === 'team' ? 'text-gray-600 hover:text-gray-900' : 'bg-white text-gray-900 shadow-sm'"
            :aria-pressed="live.view.value === 'team' ? 'false' : 'true'"
            data-test="run-settings-switch-agent"
            @click="live.view.value = 'agent'"
          >{{ $t('runSettings.subject.thisAgent') }}</button>
          <button
            type="button"
            class="rounded-md px-2.5 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            :class="live.view.value === 'team' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'"
            :aria-pressed="live.view.value === 'team' ? 'true' : 'false'"
            data-test="run-settings-switch-group"
            @click="live.view.value = 'team'"
          >{{ $t('runSettings.subject.teamSettings') }}</button>
        </div>

        <!-- A failed stop, or a member or Team that started again under unsaved edits. -->
        <p
          v-if="note"
          class="-mt-2 mb-4 flex items-center gap-1.5 text-xs"
          :class="note.tone === 'warning' ? 'text-amber-700' : 'text-red-600'"
          role="alert"
          data-test="existing-run-note"
        >
          <Icon icon="heroicons:exclamation-triangle" class="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
          <span>{{ note.text }}</span>
        </p>

        <!-- This agent: the member's card; locked while it runs, with the reason. -->
        <RunSubjectCard
          v-if="live.view.value === 'agent'"
          :key="live.member.value.agentRunId"
          :node="subjectNode!"
          :locked="subjectLocks"
          :lock-note="live.lockNote.value"
          drill-in
          @change="live.changeMember(live.member.value!.agentRunId, $event)"
          @reset="live.resetMember(live.member.value!.agentRunId)"
        />

        <!-- Team settings: the Team's card (locked while the Team runs, with the reason), the note that it reaches every member, and the members with their result. -->
        <template v-else>
          <div class="rounded-xl border border-gray-200 bg-white px-4 py-2 shadow-sm" data-test="existing-run-root-card">
            <RunSettingsCard
              :values="teamValues"
              :locked="{ workspace: true, approval: true, model: !live.teamEditable.value, thinking: !live.teamEditable.value }"
              :runtime-locked="!live.teamEditable.value"
              drill-in
              test-suffix="root"
              @change="live.changeTeam($event)"
            />
            <p v-if="live.lockNote.value" class="flex items-center gap-1.5 py-1 text-xs text-gray-500" role="status" data-test="live-team-lock-note">
              <Icon icon="heroicons:lock-closed" class="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
              <span>{{ live.lockNote.value }}</span>
            </p>
          </div>
          <p class="mt-2 flex items-center gap-1.5 text-xs text-gray-500" data-test="live-team-applies-note">
            <Icon icon="heroicons:user-group" class="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
            <span>{{ $t('runSettings.liveTeam.appliesToAll', { count: live.team.value.members.length }) }}</span>
          </p>
          <RunMembersSection
            :title="$t('runSettings.members.title')"
            :nodes="memberNodes"
            read-only
            @change="(key, change) => live.changeMember(agentRunIdOf(key), change)"
          />
        </template>
      </div>
    </div>

    <!-- The Save bar appears only after a change (REQ-015). -->
    <div v-if="live.dirty.value || live.saving.value || live.saved.value" class="flex items-center gap-3 border-t border-gray-200 bg-gray-50 px-4 py-3" data-test="existing-run-save-bar">
      <p class="min-w-0 flex-1 truncate text-xs" :class="live.saved.value && !live.dirty.value ? 'text-emerald-700' : 'text-gray-600'" :title="live.saveText.value" role="status" aria-live="polite" data-test="existing-run-save-text">
        {{ live.saveText.value }}
      </p>
      <template v-if="live.dirty.value || live.saving.value">
        <button
          type="button"
          class="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
          :disabled="live.saving.value"
          data-test="existing-run-cancel"
          @click="live.cancel()"
        >{{ $t('runSettings.save.cancel') }}</button>
        <button
          type="button"
          class="rounded-md bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
          :disabled="live.saving.value || !live.canSave.value"
          data-test="save-existing-model-config"
          @click="live.save()"
        >{{ live.saving.value ? $t('runSettings.save.saving') : $t('runSettings.save.save') }}</button>
      </template>
    </div>

    <TeamChangeConfirmDialog
      v-if="live.confirm.open"
      :lead="live.confirmLead.value"
      :overridden="live.confirm.overridden"
      :busy="live.saving.value"
      @cancel="live.cancelConfirm()"
      @confirm="live.commitTeam()"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, toRef, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { MEMBER_RUN_SETTING_FIELDS, type RunSettingFlags, type RunSettingsValues } from '~/types/runSettings/RunSettings'
import type { RunWorkspaceChoice } from '~/types/runSettings/RunWorkspaceChoice'
import type { RunMemberNode } from '~/utils/runSettings/runMemberTree'
import type { TeamSelection } from '~/prototype/team-member-stop/teamStopWorld'
import { useLiveTeamSettings } from '~/composables/runSettings/useLiveTeamSettings'
import RunMembersSection from './RunMembersSection.vue'
import RunSettingsCard from './RunSettingsCard.vue'
import RunSubjectCard from './RunSubjectCard.vue'
import RunSubjectHeader from './RunSubjectHeader.vue'
import TeamChangeConfirmDialog from './TeamChangeConfirmDialog.vue'

const props = defineProps<{
  teamId: string
  focusedAgentRunId: string
  /** The run's workspace (fixed), shown in the Team's card. */
  workspace: RunWorkspaceChoice | null
}>()

const live = useLiveTeamSettings(toRef(props, 'teamId'), toRef(props, 'focusedAgentRunId'))

// The confirmation closes because the Team started again: Save is off, so focus goes to the stop, the next step.
watch(() => live.confirm.open, async (open) => {
  if (open || !live.startedAgain.value) return
  await nextTick()
  document.querySelector<HTMLElement>('[data-test="live-team-stop"]')?.focus()
})

const valuesOf = (selection: TeamSelection): RunSettingsValues => ({
  workspace: props.workspace, runtimeKind: selection.runtimeKind, llmModelIdentifier: selection.llmModelIdentifier,
  llmConfig: selection.llmConfig, autoExecuteTools: live.team.value?.autoExecuteTools ?? false,
})
const teamValues = computed(() => valuesOf(live.teamChoice.value!))
const headerName = computed(() => (live.view.value === 'team' ? live.team.value?.name : live.member.value?.name) ?? '')
const locksFor = (editable: boolean): RunSettingFlags => ({ model: !editable, thinking: !editable, approval: true })

/** A member as a settings row: its values (after Save while edited), its own state, and its locks. */
const nodeOf = (input: { key: string; name: string; agentRunId: string; coordinator: boolean; values: TeamSelection; ownSetting: boolean;
  editable: boolean; status?: RunMemberNode['liveStatus']; preview?: boolean; lockNote?: string }): RunMemberNode => ({
  key: input.key as RunMemberNode['key'], kind: 'agent', name: input.name, agentRunId: input.agentRunId, isCoordinator: input.coordinator,
  values: valuesOf(input.values), parentValues: teamValues.value, fields: MEMBER_RUN_SETTING_FIELDS,
  customized: { model: input.ownSetting }, customizedOptionKeys: [], modelRequired: false, launchNotes: [],
  // A Team copy's member says where its launch comes from, as today: the Team's ("Team default") or its own.
  // UIR-04: one presentation for both kinds of Team: no source label; only an own setting reads "Customized".
  sourceKey: undefined,
  locked: locksFor(input.editable), liveStatus: input.status, preview: input.preview, lockNote: input.lockNote, children: [],
})
const subjectNode = computed(() => {
  const entry = live.member.value, values = live.memberValues.value
  if (!entry || !values) return null
  return nodeOf({ key: entry.key, name: entry.name, agentRunId: entry.agentRunId, coordinator: entry.coordinator, values,
    ownSetting: !(live.team.value && JSON.stringify(values) === JSON.stringify(live.team.value.choice)), editable: live.memberEditable(entry) })
})
const subjectLocks = computed(() => locksFor(Boolean(live.member.value && live.memberEditable(live.member.value))))
const memberNodes = computed(() => live.memberRows.value.map((row) => nodeOf({ key: row.entry.key, name: row.entry.name, agentRunId: row.entry.agentRunId,
  coordinator: row.entry.coordinator, values: row.values, ownSetting: row.ownSetting, editable: row.editable, status: row.status, preview: row.preview, lockNote: row.lockNote })))
const agentRunIdOf = (key: string): string => live.team.value?.members.find((entry) => entry.key === key)?.agentRunId ?? ''

const note = computed(() => {
  if (live.stopFailure.value) return { tone: 'error', text: live.stopFailure.value }
  if (live.saveError.value) return { tone: 'warning', text: live.saveError.value }
  return null
})
</script>
