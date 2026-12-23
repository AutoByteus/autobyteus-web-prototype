/** evaluations-927 (design): the runs of the Agent Builder are listed in its own place, not in Workspaces (REQ-010). */
export const BUILDER_RUN_PREFIX = 'builder-'
export const isBuilderRun = (runId: string | null | undefined): boolean => Boolean(runId?.startsWith(BUILDER_RUN_PREFIX))
