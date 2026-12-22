import { defineStore } from 'pinia';
import { useAgentSelectionStore } from '~/stores/agentSelectionStore';
import type { AgentTeamContext } from '~/types/agent/AgentTeamContext';
import type { AgentContext } from '~/types/agent/AgentContext';
import {
  primeRecentEventMonitorBaseline,
  resetRecentEventMonitorBaseline,
} from '~/services/eventMonitor/recentEventMonitorMutationCoordinator';
import { useRunHistoryStore } from '~/stores/runHistoryStore';
import { useRunTreeStore } from '~/stores/runTreeStore';

// run-section-baseline-refresh-775: a Team tree's selected delegated row, as the copied run section (2102e534b9) reads it.
type SelectedTreeRow = Readonly<{ key: string; target: Readonly<{ runKind: string; runId: string; agentRunId: string; nodeId?: string }>; address: string | null }>
interface AgentTeamContextsState { teams: Map<string, AgentTeamContext>; delegatedRows: Record<string, SelectedTreeRow | null> }

export const useAgentTeamContextsStore = defineStore('agentTeamContexts', {
  state: (): AgentTeamContextsState => ({ teams: new Map(), delegatedRows: {} }),
  getters: {
    activeTeamContext(): AgentTeamContext | null {
      const selection = useAgentSelectionStore();
      return selection.selectedType === 'team' && selection.selectedRunId
        ? this.teams.get(selection.selectedRunId) ?? null
        : null;
    },
    allTeamRuns(state): AgentTeamContext[] { return Array.from(state.teams.values()); },
    focusedMemberContext(): AgentContext | null {
      return (this.activeTeamContext as AgentTeamContext | null)?.view.getFocusedAgentContext() ?? null;
    },
    activeExecutionFocusedMemberAddress(): string {
      return (this.activeTeamContext as AgentTeamContext | null)?.view.getFocusedMemberAddress() ?? '';
    },
    activeExecutionFocusedMemberContext(): AgentContext | null { return this.focusedMemberContext as AgentContext | null; },
    teamMembers(): { agentRunId: string; memberAddress: string; context: AgentContext }[] {
      return (this.activeTeamContext as AgentTeamContext | null)?.view.listAgentContextEntries().map((entry) => ({
        agentRunId: entry.agentRunId,
        memberAddress: entry.memberAddress,
        context: entry.agentContext,
      })) ?? [];
    },
    getTeamContextById: (state) => (rootTeamRunId: string): AgentTeamContext | undefined => state.teams.get(rootTeamRunId),
    /** run-section-baseline-refresh-775: the selected delegated row while it is in the Team's tree. */
    selectedTreeRowOf: (state) => (teamRunId: string): SelectedTreeRow | null => {
      const picked = state.delegatedRows[teamRunId];
      return picked && useRunTreeStore().rowsOf({ kind: 'agent_team', runId: teamRunId }).some((row) => row.key === picked.key) ? picked : null;
    },
    /** run-section-baseline-refresh-775: the agent the selected delegated row opens (null: the Team's own focus). */
    delegatedFocusOf(): (teamRunId: string) => { address: string; agentRunId: string } | null {
      return (teamRunId: string) => {
        const picked = (this.selectedTreeRowOf as (id: string) => SelectedTreeRow | null)(teamRunId);
        return picked ? Object.freeze({ address: picked.address ?? '', agentRunId: picked.target.agentRunId }) : null;
      };
    },
  },
  actions: {
    addTeamContext(context: AgentTeamContext): void {
      const rootTeamRunId = context.view.getRootTeamRunId();
      context.view.listAgentContextEntries().forEach((entry) => primeRecentEventMonitorBaseline(entry.agentContext));
      this.teams = new Map(this.teams).set(rootTeamRunId, context);
      useRunHistoryStore().refreshRunNavigationTopology('team-context-add');
    },
    replaceTeamContext(
      rootTeamRunId: string,
      expectedCurrent: AgentTeamContext,
      replacement: AgentTeamContext,
    ): void {
      if (replacement.view.getRootTeamRunId() !== rootTeamRunId
        || this.teams.get(rootTeamRunId) !== expectedCurrent) {
        throw new Error(`Team context '${rootTeamRunId}' changed before recovery commit.`);
      }
      expectedCurrent.view.listAgentContextEntries().forEach((entry) => resetRecentEventMonitorBaseline(entry.agentContext));
      replacement.view.listAgentContextEntries().forEach((entry) => primeRecentEventMonitorBaseline(entry.agentContext));
      this.teams = new Map(this.teams).set(rootTeamRunId, replacement);
      useRunHistoryStore().refreshRunNavigationTopology('team-context-replace');
    },
    removeTeamContext(rootTeamRunId: string): void {
      const context = this.teams.get(rootTeamRunId);
      if (!context) return;
      context.view.listAgentContextEntries().forEach((entry) => resetRecentEventMonitorBaseline(entry.agentContext));
      const next = new Map(this.teams);
      next.delete(rootTeamRunId);
      this.teams = next;
      useRunHistoryStore().refreshRunNavigationTopology('team-context-remove');
      const selection = useAgentSelectionStore();
      // A removed team is never replaced by another loaded team; its view falls to the empty state.
      if (selection.selectedType === 'team' && selection.selectedRunId === rootTeamRunId) {
        selection.clearSelection();
      }
    },
    focusMember(rootTeamRunId: string, agentRunId: string): void {
      const team = this.teams.get(rootTeamRunId);
      if (!team) return;
      team.view.focusAgent(agentRunId);
    },
    /** run-section-baseline-refresh-775: a run the Team delegated is selected by its tree row (the Team's own rows are not). */
    selectTreeRow(teamRunId: string, row: { key: string; kind: string; address: string | null; openTarget: SelectedTreeRow['target'] | null }): boolean {
      const target = row.openTarget;
      if (!target || (target.runKind === 'agent_team' && target.runId === teamRunId && !target.nodeId)) return false;
      this.delegatedRows = { ...this.delegatedRows, [teamRunId]: Object.freeze({ key: row.key, target, address: row.address }) };
      return true;
    },
    clearTreeRow(teamRunId: string): void {
      if (this.delegatedRows[teamRunId]) this.delegatedRows = { ...this.delegatedRows, [teamRunId]: null };
    },
  },
});
