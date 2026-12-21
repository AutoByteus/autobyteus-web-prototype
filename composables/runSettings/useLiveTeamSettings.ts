/**
 * team-member-stop-729 (design): the Settings of a Team member, on the desktop and the phone, for the "This agent" and
 * "Team settings" views of a Team the user started or a Team copy. One set of rules for both screens:
 * - "This agent": "Stop <member>" stops that member only; while the member is stopped its runtime, model and thinking
 *   change and are saved for it alone; while it runs its fields are locked and say so (REQ-002, REQ-006).
 * - "Team settings": the same rule for the Team (DEC-017): "Stop <Team>" whenever the Team runs (REQ-007), and its runtime,
 *   model and thinking are locked and say so until it is stopped (REQ-010); the members list shows each member's setting
 *   after Save while it is edited (REQ-014); Save asks first only when a member would lose its own setting (REQ-011).
 * - An edited member or Team that starts again before Save keeps its edit, locks, and Save waits until it is stopped.
 *   Saving never stops anyone.
 * The node's answers come from the design world (`prototype/team-member-stop/teamStopWorld.ts`).
 */
import { computed, reactive, ref, watch, type Ref } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { useRunSettingsPresentation } from '~/components/run-settings/useRunSettingsPresentation'
import { liveSettingText } from '~/utils/runSettings/liveSettingText'
import {
  memberOf, planTeamChange, raceLater, sameSelection, saveMember, saveTeam, stopFailureOf, stopMember, stopTeam, teamById,
  type TeamSelection, type WorldMember,
} from '~/prototype/team-member-stop/teamStopWorld'

export type LiveTeamView = 'agent' | 'team'

export const useLiveTeamSettings = (teamId: Ref<string | null>, focusedAgentRunId: Ref<string | null>) => {
  const { t } = useLocalization()
  const presentation = useRunSettingsPresentation()

  const view = ref<LiveTeamView>('agent')
  const teamDraft = ref<TeamSelection | null>(null)
  const memberDrafts = reactive<Record<string, TeamSelection>>({})
  const saving = ref(false)
  /** What the last Save changed: every member, or the named members only. */
  const saved = ref<'team' | readonly string[] | null>(null)
  const confirm = reactive({ open: false, overridden: [] as { name: string; setting: string }[] })

  const team = computed(() => teamById(teamId.value))
  const member = computed(() => (team.value ? memberOf(team.value, focusedAgentRunId.value) : null))
  const clearDrafts = () => { teamDraft.value = null; for (const key of Object.keys(memberDrafts)) delete memberDrafts[key] }
  // Another member or run starts at its own settings, with nothing pending.
  watch([teamId, focusedAgentRunId], () => { view.value = 'agent'; clearDrafts(); saved.value = null; confirm.open = false })

  /** One setting text everywhere (UIR-01): member lines, preview, lead and lists. */
  const settingText = (selection: TeamSelection): string => liveSettingText(presentation, t, selection)
  const summaryText = settingText

  const teamChoice = computed<TeamSelection | null>(() => teamDraft.value ?? team.value?.choice ?? null)
  const plan = computed(() => (team.value && teamChoice.value ? planTeamChange(team.value, teamChoice.value, memberDrafts) : null))

  /** A member's settings change only while it is stopped (or its Team is), and nothing is in flight. */
  const memberEditable = (entry: WorldMember): boolean => entry.status === 'offline' && !entry.stopping && !saving.value
  /** The Team's settings: the same rule, one level up (DEC-017). */
  const teamLive = computed(() => Boolean(team.value && (team.value.live || team.value.stopping)))
  const teamEditable = computed(() => Boolean(team.value && !teamLive.value && !saving.value))
  const memberLive = (entry: WorldMember): boolean => entry.status !== 'offline' || entry.stopping

  /** The open view's stop: the member's in "This agent", the Team's in "Team settings"; none when nothing runs. */
  const stop = computed(() => {
    const current = team.value
    if (!current) return null
    if (view.value === 'team') {
      if (!current.live && !current.stopping) return null
      return { label: t(current.stopping ? 'runSettings.liveTeam.stopping' : 'runSettings.liveTeam.stop', { name: current.name }), pending: current.stopping,
        run: () => { saved.value = null; void stopTeam(current.id) }, testId: 'live-team-stop' }
    }
    const entry = member.value
    if (!entry || !memberLive(entry)) return null
    return { label: t(entry.stopping ? 'runSettings.liveTeam.stopping' : 'runSettings.liveTeam.stop', { name: entry.name }), pending: entry.stopping,
      run: () => { saved.value = null; void stopMember(current.id, entry.agentRunId) }, testId: 'live-member-stop' }
  })
  /** The header's status: the member's own in "This agent", the Team's in "Team settings". */
  // UIR-03, UIR-06: one meaning for a member and a Team: Running (blue) while it works, Idle (green) while it is up and
  // nobody works. For display only: the lock, its line and the stop follow whether the Team is up (`teamLive`).
  const headerStatus = computed<'stopped' | 'stopping' | 'running' | 'idle'>(() => {
    if (view.value === 'team') {
      const current = team.value
      if (!current || (!current.live && !current.stopping)) return 'stopped'
      return current.stopping ? 'stopping' : current.members.some((entry) => entry.status === 'running') ? 'running' : 'idle'
    }
    const entry = member.value
    return entry?.stopping ? 'stopping' : entry?.status === 'running' ? 'running' : entry?.status === 'idle' ? 'idle' : 'stopped'
  })
  const stopFailure = computed(() => {
    const current = team.value
    if (!current) return null
    const failure = view.value === 'team' ? stopFailureOf(`team:${current.id}`) : member.value ? stopFailureOf(`member:${member.value.agentRunId}`) : null
    return failure ? t('runSettings.liveTeam.stopFailed', { name: failure.name, reason: failure.message }) : null
  })

  /** "This agent": the member's values (its draft or its saved settings). */
  const memberValues = computed<TeamSelection | null>(() => (member.value ? memberDrafts[member.value.agentRunId] ?? member.value.saved : null))
  const memberDirty = computed(() => Boolean(member.value && memberDrafts[member.value.agentRunId]
    && !sameSelection(memberDrafts[member.value.agentRunId]!, member.value.saved)))
  /** The edited member or Team that runs again before Save (a message started it), by name: Save waits until it is stopped. */
  const startedAgain = computed<string | null>(() => {
    const current = team.value
    if (!current) return null
    if (view.value === 'agent') return memberDirty.value && member.value && memberLive(member.value) ? member.value.name : null
    if (teamDraft.value) return teamLive.value ? current.name : null
    // Only members were changed: their own rule. Save waits only when a changed member itself started (UIR-08).
    return current.members.find((entry) => memberDrafts[entry.agentRunId] && memberLive(entry))?.name ?? null
  })
  /** Why the open card is locked: "Stop <name> to change its settings." (not twice, when the edit's own note says it). */
  const lockNoteOf = (name: string): string => (startedAgain.value === name ? '' : t('runSettings.liveTeam.locked', { name }))
  const lockNote = computed(() => {
    if (view.value === 'team') return team.value && teamLive.value ? lockNoteOf(team.value.name) : ''
    return member.value && memberLive(member.value) ? lockNoteOf(member.value.name) : ''
  })

  const changeSelection = (current: TeamSelection, change: { field: string; choice?: { runtimeKind: string; llmModelIdentifier: string }; llmConfig?: Record<string, unknown> | null }): TeamSelection =>
    change.field === 'model' && change.choice ? { runtimeKind: change.choice.runtimeKind, llmModelIdentifier: change.choice.llmModelIdentifier, llmConfig: null }
      : change.field === 'thinking' ? { ...current, llmConfig: change.llmConfig ?? null } : current

  const changeMember = (agentRunId: string, change: Parameters<typeof changeSelection>[1]): void => {
    const current = team.value, entry = current ? memberOf(current, agentRunId) : null
    if (!current || !entry) return
    patchMember(agentRunId, changeSelection(memberDrafts[agentRunId] ?? entry.saved, change))
  }
  /** A member's whole new selection (the phone's rows send runtime, model and settings one by one). */
  const patchMember = (agentRunId: string, next: TeamSelection): void => {
    const current = team.value, entry = current ? memberOf(current, agentRunId) : null
    if (!current || !entry || !memberEditable(entry)) return
    saved.value = null
    if (sameSelection(next, entry.saved)) delete memberDrafts[agentRunId]
    else memberDrafts[agentRunId] = next
    // The race seed: a teammate's message starts this stopped member while the user edits it (DEC-005).
    // In a stopped Team the message goes to its first member: the changed one, or another (UIR-08).
    raceLater(current.id, current.live ? agentRunId : current.members[0]?.agentRunId ?? null)
  }
  /** Reset: the member follows its Team's setting again (saved like any member change). */
  const resetMember = (agentRunId: string): void => {
    const current = team.value, entry = current ? memberOf(current, agentRunId) : null
    if (!current || !entry || !memberEditable(entry)) return
    saved.value = null
    if (sameSelection(current.choice, entry.saved)) delete memberDrafts[agentRunId]
    else memberDrafts[agentRunId] = { ...current.choice }
  }
  const changeTeam = (change: Parameters<typeof changeSelection>[1]): void => {
    const current = team.value
    if (current) patchTeam(changeSelection(teamChoice.value ?? current.choice, change))
  }
  const patchTeam = (next: TeamSelection): void => {
    const current = team.value
    if (!current || !teamEditable.value) return
    saved.value = null
    teamDraft.value = sameSelection(next, current.choice) ? null : next
    // The race seed: a message starts this stopped Team while the user edits it.
    raceLater(current.id, current.members[0]?.agentRunId ?? null)
  }

  const teamDirty = computed(() => Boolean(teamDraft.value) || Object.keys(memberDrafts).length > 0)
  const dirty = computed(() => (view.value === 'team' ? teamDirty.value : memberDirty.value))
  /** What is edited must be stopped: the Team for its own settings, a member for its own. */
  const canSave = computed(() => dirty.value && !startedAgain.value && !saving.value)
  /** The members this Save changes, when it does not change the Team's settings. */
  const editedNames = computed(() => (view.value === 'agent' ? [member.value?.name ?? '']
    : (team.value?.members ?? []).filter((entry) => memberDrafts[entry.agentRunId]).map((entry) => entry.name)))
  const namedText = (one: string, several: string, names: readonly string[]): string =>
    (names.length > 1 ? t(several, { names: names.join(', ') }) : t(one, { name: names[0] ?? '' }))
  const saveText = computed(() => {
    if (saved.value && !dirty.value) return saved.value === 'team' ? t('runSettings.liveTeam.savedTeam')
      : namedText('runSettings.liveTeam.savedMember', 'runSettings.liveTeam.savedMembers', saved.value)
    // UIR-05: while Save is off because the edited member or Team started again, the bar says only that the edit is unsaved.
    if (startedAgain.value) return t('runSettings.liveTeam.unsavedOnly')
    if (view.value === 'team' && teamDraft.value) return t('runSettings.liveTeam.unsavedTeam')
    return namedText('runSettings.liveTeam.unsavedMember', 'runSettings.liveTeam.unsavedMembers', editedNames.value)
  })
  const saveError = computed(() => (startedAgain.value ? t('runSettings.liveTeam.startedAgain', { name: startedAgain.value }) : null))

  /** "Every member will use …", naming the members changed in the same edit as exceptions. */
  const confirmLead = computed(() => {
    const choice = teamChoice.value
    if (!choice || !plan.value) return ''
    const except = plan.value.results.filter((row) => row.editedHere).map((row) => row.entry.name)
    return except.length ? t('runSettings.liveTeam.confirm.leadExcept', { setting: settingText(choice), names: except.join(', ') })
      : t('runSettings.liveTeam.confirm.lead', { setting: settingText(choice) })
  })
  const openConfirm = (): void => {
    confirm.overridden = (plan.value?.overridden ?? []).map((entry) => ({ name: entry.name, setting: settingText(entry.saved) }))
    confirm.open = true
  }
  // The Team started again: there is nothing to confirm until it is stopped; the note says so.
  watch(startedAgain, (name) => { if (name) confirm.open = false }, { flush: 'sync' })
  const commitTeam = async (): Promise<void> => {
    const current = team.value, choice = teamChoice.value
    if (!current || !choice) return
    const outcome = teamDraft.value ? 'team' as const : editedNames.value
    saving.value = true
    const answer = await saveTeam(current.id, choice, { ...memberDrafts })
    saving.value = false
    confirm.open = false
    if (!answer.ok) return
    clearDrafts()
    saved.value = outcome
  }
  const save = async (): Promise<void> => {
    if (!canSave.value || !team.value) return
    if (view.value === 'team') {
      if (plan.value?.overridden.length) openConfirm()
      else await commitTeam()
      return
    }
    const entry = member.value, draft = entry ? memberDrafts[entry.agentRunId] : null
    if (!entry || !draft) return
    saving.value = true
    const answer = await saveMember(team.value.id, entry.agentRunId, draft)
    saving.value = false
    if (answer.ok) { delete memberDrafts[entry.agentRunId]; saved.value = [entry.name] }
  }
  const cancel = (): void => { if (view.value === 'team') clearDrafts(); else if (member.value) delete memberDrafts[member.value.agentRunId]; saved.value = null }
  const cancelConfirm = (): void => { confirm.open = false }

  /** Each member as the Team view lists it: its setting after Save while the Team's setting is edited (REQ-014). */
  const memberRows = computed(() => (plan.value?.results ?? []).map((row) => ({
    entry: row.entry,
    values: row.result,
    preview: teamDirty.value && row.changes,
    ownSetting: !sameSelection(row.result, teamChoice.value ?? row.result),
    editable: memberEditable(row.entry),
    lockNote: memberLive(row.entry) ? lockNoteOf(row.entry.name) : '',
    status: (row.entry.stopping ? 'stopping' : row.entry.status) as 'running' | 'idle' | 'offline' | 'stopping',
  })))

  return {
    view, team, member, stop, headerStatus, stopFailure, memberValues, lockNote, startedAgain, memberEditable, teamEditable, teamChoice,
    memberRows, changeMember, patchMember, resetMember, changeTeam, patchTeam, dirty, canSave, saving, saved, saveText, saveError, save, cancel, confirm, confirmLead,
    commitTeam, cancelConfirm, settingText, summaryText,
  }
}
