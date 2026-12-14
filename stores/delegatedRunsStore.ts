import { defineStore } from 'pinia'

/**
 * run-section-baseline-refresh-775: stand-in for the product's delegated runs store, as far as the run section reads it.
 * The run lists leave out a run only a delegator's view opened (`topLevelRunSources`); the design opens a delegated run
 * in its delegator's view through its own conversation simulation, so no run here is owned that way.
 */
export const useDelegatedRunsStore = defineStore('delegatedRuns', () => {
  const ownsAgentRun = (_runId: string): boolean => false
  const ownsTeamRun = (_teamRunId: string): boolean => false
  return { ownsAgentRun, ownsTeamRun }
})
