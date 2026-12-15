/**
 * team-member-stop-729 (design): the Settings of a Team member, on the desktop and the phone, for the "This agent" and
 * "Team settings" views of a Team the user started or a Team copy. One set of rules for both screens:
 * - "This agent": "Stop <member>" stops that member only; while the member is stopped its runtime, model and thinking
 *   change and are saved for it alone; while it runs its fields are locked and say so (REQ-002, REQ-006).
 * - "Team settings": "Stop <Team>" whenever the Team runs (REQ-007); the Team's runtime, model and thinking change while it
 *   runs or is stopped; the members list shows each member's setting after Save while it is edited (REQ-014); Save asks
 *   first only when a member's own setting is replaced or a working member is stopped (REQ-011), and on a live Team stops
 *   only the working members (REQ-010).
 * The node's answers come from the design world (`prototype/team-member-stop/teamStopWorld.ts`).
 */
import { computed, reactive, ref, watch, type Ref } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { useRunSettingsPresentation } from '~/components/run-settings/useRunSettingsPresentation'
import { setModelOptionLabels } from '~/utils/runSettings/modelOptions'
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
  const saved = ref<'member' | 'team' | null>(null)
  const confirm = reactive({ open: false, overridden: [] as { name: string; setting: string }[], working: [] as string[], acknowledged: [] as string[], refusedNames: [] as string[] })

  const team = computed(() => teamById(teamId.value))
  const member = computed(() => (team.value ? memberOf(team.value, focusedAgentRunId.value) : null))
  const clearDrafts = () => { teamDraft.value = null; for (const key of Object.keys(memberDrafts)) delete memberDrafts[key] }
  // Another member or run starts at its own settings, with nothing pending.
  watch([teamId, focusedAgentRunId], () => { view.value = 'agent'; clearDrafts(); saved.value = null; confirm.open = false })

  /** A member's line in the members list, as the desktop's member summary words it (model · runtime · set options). */
  const summaryText = (selection: TeamSelection): string => [presentation.modelLabel(selection as never) || selection.llmModelIdentifier,
    presentation.runtimeLabel(selection.runtimeKind), ...setModelOptionLabels(presentation.modelOptions(selection as never))].filter(Boolean).join(' · ')
  /** A setting in the confirmation: thinking too when on, so two settings that differ only there read differently. */
  const settingText = (selection: TeamSelection): string => [presentation.modelLabel(selection as never) || selection.llmModelIdentifier,
    presentation.runtimeLabel(selection.runtimeKind), thinkingText(selection),
    ...setModelOptionLabels(presentation.modelOptions(selection as never))].filter(Boolean).join(' · ')
  function thinkingText(selection: TeamSelection): string {
    const menu = presentation.thinkingMenu(selection as never)
    return menu.mode !== 'hidden' && menu.active ? t('runSettings.liveTeam.thinking', { level: menu.summary }) : ''
  }

  const teamChoice = computed<TeamSelection | null>(() => teamDraft.value ?? team.value?.choice ?? null)
  const plan = computed(() => (team.value && teamChoice.value ? planTeamChange(team.value, teamChoice.value, memberDrafts) : null))

  /** A member's settings change only while it is stopped (or its Team is), and nothing is in flight. */
  const memberEditable = (entry: WorldMember): boolean => entry.status === 'offline' && !entry.stopping && !saving.value
  const teamEditable = computed(() => Boolean(team.value && !team.value.stopping && !saving.value))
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
  const headerStatus = computed<'active' | 'stopped' | 'stopping'>(() => {
    if (view.value === 'team') return team.value?.stopping ? 'stopping' : team.value?.live ? 'active' : 'stopped'
    const entry = member.value
    return entry?.stopping ? 'stopping' : entry && entry.status !== 'offline' ? 'active' : 'stopped'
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
  /** The member started again under the user's unsaved edits (a teammate's message): Save waits until it is stopped. */
  const memberStartedUnderEdit = computed(() => Boolean(memberDirty.value && member.value && member.value.status !== 'offline'))
  const memberLockNote = computed(() => (member.value && memberLive(member.value) && !memberStartedUnderEdit.value
    ? t('runSettings.liveTeam.memberLocked', { name: member.value.name }) : ''))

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
    if (current.live) raceLater(current.id, agentRunId)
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
  }

  const teamDirty = computed(() => Boolean(teamDraft.value) || Object.keys(memberDrafts).length > 0)
  const dirty = computed(() => (view.value === 'team' ? teamDirty.value : memberDirty.value))
  const canSave = computed(() => (view.value === 'team' ? teamDirty.value && teamEditable.value
    : memberDirty.value && Boolean(member.value && memberEditable(member.value))))
  const saveText = computed(() => {
    if (saved.value && !dirty.value) return saved.value === 'team' ? t('runSettings.liveTeam.savedTeam') : t('runSettings.liveTeam.savedMember', { name: member.value?.name ?? '' })
    return view.value === 'team' ? t('runSettings.liveTeam.unsavedTeam') : t('runSettings.liveTeam.unsavedMember', { name: member.value?.name ?? '' })
  })
  const saveError = computed(() => (view.value === 'agent' && memberStartedUnderEdit.value
    ? t('runSettings.liveTeam.memberStarted', { name: member.value?.name ?? '' }) : null))

  /** "Every member will use …", naming the members changed in the same edit as exceptions. */
  const confirmLead = computed(() => {
    const choice = teamChoice.value
    if (!choice || !plan.value) return ''
    const except = plan.value.results.filter((row) => row.editedHere).map((row) => row.entry.name)
    return except.length ? t('runSettings.liveTeam.confirm.leadExcept', { setting: settingText(choice), names: except.join(', ') })
      : t('runSettings.liveTeam.confirm.lead', { setting: settingText(choice) })
  })
  const openConfirm = (refusedNames: string[] = []): void => {
    const current = plan.value
    if (!current) return
    confirm.overridden = current.overridden.map((entry) => ({ name: entry.name, setting: settingText(entry.saved) }))
    confirm.working = current.working.map((entry) => entry.name)
    confirm.acknowledged = current.working.map((entry) => entry.agentRunId)
    confirm.refusedNames = refusedNames
    confirm.open = true
    // The race seed: a teammate's message starts an idle member while the confirmation is open.
    const idle = team.value?.members.find((entry) => entry.status === 'idle' && !confirm.acknowledged.includes(entry.agentRunId))
    if (team.value?.live && idle) raceLater(team.value.id, idle.agentRunId)
  }
  const commitTeam = async (): Promise<void> => {
    const current = team.value, choice = teamChoice.value
    if (!current || !choice) return
    saving.value = true
    const answer = await saveTeam(current.id, choice, { ...memberDrafts }, confirm.acknowledged)
    saving.value = false
    if (!answer.ok) { openConfirm(answer.reason === 'working' ? answer.names : []); return }
    confirm.open = false
    clearDrafts()
    saved.value = 'team'
  }
  const save = async (): Promise<void> => {
    if (!canSave.value || !team.value) return
    if (view.value === 'team') {
      const current = plan.value
      if (current && (current.overridden.length || current.working.length)) { openConfirm(); return }
      confirm.acknowledged = []
      await commitTeam()
      return
    }
    const entry = member.value, draft = entry ? memberDrafts[entry.agentRunId] : null
    if (!entry || !draft) return
    saving.value = true
    const answer = await saveMember(team.value.id, entry.agentRunId, draft)
    saving.value = false
    if (answer.ok) { delete memberDrafts[entry.agentRunId]; saved.value = 'member' }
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
    status: (row.entry.stopping ? 'stopping' : row.entry.status) as 'running' | 'idle' | 'offline' | 'stopping',
  })))

  return {
    view, team, member, stop, headerStatus, stopFailure, memberValues, memberLockNote, memberEditable, teamEditable, teamChoice,
    memberRows, changeMember, patchMember, resetMember, changeTeam, patchTeam, dirty, canSave, saving, saved, saveText, saveError, save, cancel, confirm, confirmLead,
    commitTeam, cancelConfirm, settingText, summaryText,
  }
}
