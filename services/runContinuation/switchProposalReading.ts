import { onSwitchProposalUpdated, readSwitchProposal, type SwitchProposalState } from '~/prototype/turn-failure/switchProposalSimulation'

/**
 * UI reference stand-in for the source's `switchProposalReading.ts` and the `SWITCH_PROPOSAL_UPDATED` stream handler
 * (design-spec Contract F). The card reads once when it appears, then follows the run's events and keeps the highest
 * `revision`; a revision-0 read never replaces a state an event brought.
 */
export type { SwitchProposalState }
export const readSwitchProposalOf = async (agentRunId: string, turnId: string): Promise<SwitchProposalState> =>
  readSwitchProposal(agentRunId, turnId)
export const followSwitchProposals = (agentRunId: string, turnId: string, apply: (state: SwitchProposalState) => void): (() => void) =>
  onSwitchProposalUpdated((runId, state) => { if (runId === agentRunId && state.turnId === turnId) apply(state) })
