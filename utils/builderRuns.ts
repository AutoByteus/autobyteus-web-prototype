import { ref } from 'vue'

/** evaluations-927 (design): the runs of the Agent Builder are listed in its own place, not in Workspaces (REQ-010). */
export const BUILDER_RUN_PREFIX = 'builder-'
export const isBuilderRun = (runId: string | null | undefined): boolean => Boolean(runId?.startsWith(BUILDER_RUN_PREFIX))

/** Set while the Agent Builder's main page is open; `ready` when there is a builder on this node, else the tab Builder is absent there. */
export const builderPage = ref<null | { ready: boolean }>(null)
/** The Agent Builder's main page is open: what happens to the right side there says nothing about New chat's. */
export const insideBuilder = ref(false)
