import { computed, reactive, watch } from 'vue';
import { useAgentOrgContextsStore } from '~/stores/agentOrgContextsStore';
import { useActiveContextStore } from '~/stores/activeContextStore';
import { useTokenUsageMeterStore } from '~/stores/tokenUsageMeterStore';
import type { TokenUsageTeamMemberIdentity } from '~/composables/tokenUsageTeamMemberRows';
import type { TokenUsageRunSummary, TokenUsageTps } from '~/types/tokenUsageMeter';
import type { ActiveAgentWorkspaceTarget } from '~/types/workspace/activeAgentWorkspaceTarget';

export interface TokenUsageTeamMemberRow {
  agentRunId: string;
  memberAddress: string;
  displayName: string;
  isFocused: boolean;
  summary: TokenUsageRunSummary | null;
  loading: boolean;
  error: string | null;
}

const fetchErrorMessage = (error: unknown): string => (
  error instanceof Error ? error.message : String(error || 'Unknown token usage loading error')
);
const memberKey = (scope: string, agentRunId: string): string => `${scope}\u0000${agentRunId}`;
const label = (address: string): string =>
  address.split('/').filter(Boolean).at(-1)?.replace(/[_-]+/g, ' ') || address;
const hasTeam = (target: ActiveAgentWorkspaceTarget | null): target is Extract<
  ActiveAgentWorkspaceTarget,
  { kind: 'standalone_team_member' | 'agent_org_team_member' }
> => target?.kind === 'standalone_team_member' || target?.kind === 'agent_org_team_member';
const isOrg = (target: ActiveAgentWorkspaceTarget | null): target is Extract<
  ActiveAgentWorkspaceTarget,
  { kind: 'agent_org_direct_agent' | 'agent_org_team_member' }
> => target?.kind === 'agent_org_direct_agent' || target?.kind === 'agent_org_team_member';

export function useTokenUsageWorkspaceScope() {
  const active = useActiveContextStore();
  const meter = useTokenUsageMeterStore();
  const loadingByKey = reactive<Record<string, boolean>>({});
  const errorByKey = reactive<Record<string, string | null>>({});
  const teamTotalLoadingById = reactive<Record<string, boolean>>({});
  const teamTotalErrorById = reactive<Record<string, string | null>>({});

  const target = computed(() => active.activeWorkspaceTarget);
  const isTeamContext = computed(() => hasTeam(target.value));
  /** token-area-687: an Org shows all its members and its total, as a Team does. */
  const orgContexts = useAgentOrgContextsStore();
  const orgRunId = computed(() => (isOrg(target.value) ? target.value.root.orgRunId : null));
  const groupKind = computed<'team' | 'org' | null>(() => (orgRunId.value ? 'org' : isTeamContext.value ? 'team' : null));
  const isStandaloneTeam = computed(() => target.value?.kind === 'standalone_team_member');
  const activeTeamRunId = computed(() => isStandaloneTeam.value && hasTeam(target.value)
    ? target.value.team.rootRunId
    : null);
  const focusedAgentRunId = computed(() => target.value?.context.state.runId ?? null);
  // All workspace target variants expose the exact context, including delegated copies.
  const tps = computed<TokenUsageTps | null>(() => meter.getRunTps(target.value?.context.state.runId));
  const scopeKey = computed(() => {
    const current = target.value;
    if (!current) return '';
    if (isOrg(current)) return `org:${current.root.orgRunId}`;
    if (current.kind === 'standalone_team_member') return `team:${current.team.rootRunId}`;
    return 'agent';
  });

  const teamMemberIdentities = computed<TokenUsageTeamMemberIdentity[]>(() => {
    const current = target.value;
    if (isOrg(current)) {
      return (orgContexts.contexts[current.root.orgRunId]?.listAgentContextEntries() ?? []).filter((entry) => !/~|copy/.test(entry.memberAddress)).map((entry) => ({
        agentRunId: entry.agentRunId, memberAddress: entry.memberAddress,
        displayName: entry.context.config.agentDefinitionName || label(entry.memberAddress), isFocused: entry.agentRunId === current.context.state.runId,
      }));
    }
    if (!hasTeam(current)) return [];
    return current.team.listMembers().map((member) => ({
      agentRunId: member.agentRunId,
      memberAddress: member.address,
      displayName: member.context.config.agentDefinitionName || label(member.address),
      isFocused: member.agentRunId === current.context.state.runId,
    }));
  });
  const teamIdentityKey = computed(() => teamMemberIdentities.value
    .map((identity) => `${scopeKey.value}:${identity.agentRunId}:${identity.isFocused ? 'focused' : ''}`)
    .join('|'));
  const summaryFor = (identity: TokenUsageTeamMemberIdentity): TokenUsageRunSummary | null => {
    const current = target.value;
    if (current?.kind === 'standalone_team_member') {
      return meter.getTeamMemberSummary({
        teamRunId: current.team.rootRunId,
        agentRunId: identity.agentRunId,
      });
    }
    // A standalone run's usage includes its delegated copies (REQ-006).
    if (current?.kind === 'standalone_agent') return meter.getStandaloneRunSummary(identity.agentRunId);
    return meter.getRunSummary(identity.agentRunId);
  };
  const teamRows = computed<TokenUsageTeamMemberRow[]>(() => teamMemberIdentities.value.map((identity) => {
    const key = memberKey(scopeKey.value, identity.agentRunId);
    return {
      ...identity,
      summary: summaryFor(identity),
      loading: Boolean(loadingByKey[key]),
      error: errorByKey[key] ?? null,
    };
  }));
  const focusedTeamRow = computed(() => teamRows.value.find((row) => row.isFocused) ?? null);
  const primarySummary = computed<TokenUsageRunSummary | null>(() => {
    const current = target.value;
    if (!current) return null;
    if (hasTeam(current)) return focusedTeamRow.value?.summary ?? null;
    return current.kind === 'standalone_agent'
      ? meter.getStandaloneRunSummary(current.context.state.runId)
      : meter.getRunSummary(current.context.state.runId);
  });
  const primaryKey = computed(() => focusedAgentRunId.value
    ? memberKey(scopeKey.value, focusedAgentRunId.value)
    : '');
  const primaryLoading = computed(() => Boolean(primaryKey.value
    && loadingByKey[primaryKey.value]
    && !primarySummary.value));
  const primaryError = computed(() => primaryKey.value ? errorByKey[primaryKey.value] ?? null : null);
  /** No agent, Team member or Org member is open: there is nothing to say about usage. */
  const nothingSelected = computed(() => !target.value);
  const primaryUnavailable = computed(() => Boolean(isTeamContext.value && !focusedTeamRow.value));

  const hydrateIdentity = async (identity: TokenUsageTeamMemberIdentity): Promise<void> => {
    const current = target.value;
    if (!current) return;
    const key = memberKey(scopeKey.value, identity.agentRunId);
    if (loadingByKey[key]) return;
    const summary = summaryFor(identity);
    if (summary) return;
    loadingByKey[key] = true;
    errorByKey[key] = null;
    try {
      if (current.kind === 'standalone_team_member') {
        await meter.fetchTeamMemberSummary({
          teamRunId: current.team.rootRunId,
          agentRunId: identity.agentRunId,
        });
      } else if (current.kind === 'standalone_agent') {
        await meter.fetchStandaloneRunSummary(identity.agentRunId);
      } else if (isOrg(current)) {
        await meter.fetchAgentOrgMemberSummary({
          orgRunId: current.root.orgRunId,
          memberAddress: identity.memberAddress,
          agentRunId: identity.agentRunId,
        });
      } else {
        await meter.fetchAgentRunSummary(identity.agentRunId);
      }
    } catch (error) {
      errorByKey[key] = fetchErrorMessage(error);
    } finally {
      loadingByKey[key] = false;
    }
  };

  const directIdentity = computed<TokenUsageTeamMemberIdentity | null>(() => {
    const current = target.value;
    if (!current || hasTeam(current)) return null;
    return {
      agentRunId: current.context.state.runId,
      memberAddress: current.kind === 'agent_org_direct_agent' ? current.address : '/',
      displayName: current.context.config.agentDefinitionName,
      isFocused: true,
    };
  });
  watch([directIdentity, scopeKey], ([identity]) => { if (identity) void hydrateIdentity(identity); }, { immediate: true });
  // Every save of the host's exact summary (a model call, a reading-only update or a turn-end
  // remainder) advances its revision (D-9); the roll-up follows by refetching.
  const standaloneRunRevision = computed(() => target.value?.kind === 'standalone_agent'
    ? meter.getRunSummary(target.value.context.state.runId)?.revision ?? null
    : null);
  watch(standaloneRunRevision, (revision, previous) => {
    const current = target.value;
    if (current?.kind !== 'standalone_agent' || revision === null || revision === previous) return;
    void meter.fetchStandaloneRunSummary(current.context.state.runId).catch((error: unknown) => {
      errorByKey[memberKey(scopeKey.value, current.context.state.runId)] = fetchErrorMessage(error);
    });
  });
  watch(teamIdentityKey, () => {
    for (const identity of teamMemberIdentities.value) void hydrateIdentity(identity);
  }, { immediate: true });

  const teamTotalSummary = computed<TokenUsageRunSummary | null>(() => (
    orgRunId.value ? meter.getOrgSummary(orgRunId.value) : activeTeamRunId.value ? meter.getTeamSummary(activeTeamRunId.value) : null
  ));
  const totalId = computed(() => orgRunId.value ?? activeTeamRunId.value);
  const teamTotalLoading = computed(() => Boolean(totalId.value && teamTotalLoadingById[totalId.value]));
  const teamTotalError = computed(() => totalId.value ? teamTotalErrorById[totalId.value] ?? null : null);
  watch(orgRunId, async (id) => {
    if (!id) return;
    teamTotalLoadingById[id] = true;
    teamTotalErrorById[id] = null;
    try { await meter.fetchOrgRunSummary(id); } catch (error) { teamTotalErrorById[id] = fetchErrorMessage(error); } finally { teamTotalLoadingById[id] = false; }
  }, { immediate: true });
  watch(() => {
    const teamRunId = activeTeamRunId.value;
    return [
      teamRunId,
      meter.needsTeamRunSummaryHydration(teamRunId),
      meter.getTeamRunSummaryHydrationGeneration(teamRunId),
    ] as const;
  }, async ([teamRunId, needsHydration]) => {
    if (!teamRunId || !needsHydration || teamTotalLoadingById[teamRunId]) return;
    teamTotalLoadingById[teamRunId] = true;
    teamTotalErrorById[teamRunId] = null;
    try {
      await meter.fetchTeamRunSummary(teamRunId);
    } catch (error) {
      teamTotalErrorById[teamRunId] = fetchErrorMessage(error);
    } finally {
      teamTotalLoadingById[teamRunId] = false;
    }
  }, { immediate: true });

  return {
    tps,
    groupKind,
    primaryError,
    primaryLoading,
    nothingSelected,
    primarySummary,
    primaryUnavailable,
    teamRows,
    teamTotalError,
    teamTotalLoading,
    teamTotalSummary,
  };
}
