import { ref } from 'vue'
import type { StartToolsOf } from '~/composables/layout/useStartSurfaceTools'

/** evaluations-927 (design): the runs of the Agent Builder, and of the App Builder (autobyteus-1083), are listed in their own places, not in Workspaces (REQ-010). */
export const BUILDER_RUN_PREFIX = 'builder-'
export const APP_BUILDER_RUN_PREFIX = 'builder-app-'
export const isBuilderRun = (runId: string | null | undefined): boolean => Boolean(runId?.startsWith(BUILDER_RUN_PREFIX))
export const isAppBuilderRun = (runId: string | null | undefined): boolean => Boolean(runId?.startsWith(APP_BUILDER_RUN_PREFIX))
/** Which of the two stores holds a run. */
export const builderStoreIdOf = (runId: string | null | undefined): 'agentBuilder' | 'appBuilder' => (isAppBuilderRun(runId) ? 'appBuilder' : 'agentBuilder')
/** The page a conversation of theirs belongs to. */
export const builderPathOf = (runId: string | null | undefined): string => (isAppBuilderRun(runId) ? '/app-builder' : '/agent-builder')

/** Set while a builder's main page is open; `ready` when its own tab is there (a builder on this node; for the App Builder also an app of his). */
export const builderPage = ref<null | { of: 'builder' | 'apps'; ready: boolean }>(null)
/** That main page is open: what happens to the right side there says nothing about New chat's, nor about the other builder's. */
export const insideBuilder = ref<StartToolsOf | null>(null)
