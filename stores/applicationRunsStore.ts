// application-full-mode-exit-732 (design): which applications run on this node, and which one is in front.
//
// UI reference simulation, not a production design. In the product the running state comes from the node (each
// application's backend status), so every window and a window reload agree (REQ-005, DEC-008). Here it is kept in
// localStorage (`autobyteus.prototype.runningApps`) so a reload keeps it, as the node would. The kept pages (DEC-002,
// REQ-004) live only in this window's memory: after a reload a running application opens a fresh page.
//
// Timings are scripted: starting takes 1.6 s, stopping 0.8 s. The design scenario `apps_start_fails` makes Signal Desk's
// backend fail while starting.
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useApplicationStore, type ApplicationCatalogEntry } from '~/stores/applicationStore'
import { APPLICATION_AGENT_RUNS } from '~/prototype/applications/applicationAgentRuns.mjs'

export type ApplicationRunStatus = 'starting' | 'running' | 'failed' | 'stopping'

/** One agent run an application started (DEC-013): listed under the application, not in the run list. */
export interface ApplicationAgentRunRow {
  runId: string
  agentName: string
  summary: string
  status: 'working' | 'done' | 'stopped' | 'failed'
  /** When it started (ms). */
  since: number
}

export interface ApplicationRun {
  status: ApplicationRunStatus
  /** When the backend started (ms); the synthetic page's job counts from it, so a reload of the page keeps counting. */
  startedAt: number | null
  failure: string | null
}

const STORAGE_KEY = 'autobyteus.prototype.runningApps'
const FULL_SCREEN_KEY = 'autobyteus.applications.fullScreen'
const START_MS = 1600
const STOP_MS = 800

const scenario = (): string => (typeof localStorage === 'undefined' ? '' : localStorage.getItem('autobyteus.prototype.scenario') ?? '')

type PersistedRun = { startedAt: number; app: ApplicationCatalogEntry }

const readPersisted = (): Record<string, PersistedRun> => {
  try {
    const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) as Record<string, PersistedRun> : {}
  } catch {
    return {}
  }
}

export const useApplicationRunsStore = defineStore('applicationRuns', () => {
  const persisted = readPersisted()
  const runs = ref<Record<string, ApplicationRun>>(Object.fromEntries(Object.entries(persisted)
    .map(([id, entry]) => [id, { status: 'running' as const, startedAt: entry.startedAt, failure: null }])))
  /** The record of each application the user entered (name, icon, page): the node's running list carries it. */
  const known = ref<Record<string, ApplicationCatalogEntry>>(Object.fromEntries(Object.entries(persisted).map(([id, entry]) => [id, entry.app])))
  const applicationOf = (id: string): ApplicationCatalogEntry | null => useApplicationStore().getApplicationById(id) ?? known.value[id] ?? null
  /** Applications whose page is open in this window (kept alive while the user is elsewhere), oldest first. */
  const openPages = ref<string[]>([])
  /** A page's generation: Reload page starts a new one. */
  const pageGeneration = ref<Record<string, number>>({})
  /** The application shown in full mode, or null. */
  const frontId = ref<string | null>(null)
  /** The AutoByteus screen the user was on before entering (DEC-005). */
  const returnTo = ref<string>('/applications')
  /** The side panel open over the application in full mode: Configure (DEC-012) or Agent activity (DEC-013). */
  const sidePanel = ref<'configure' | 'activity' | null>(null)
  /**
   * Founder round 3: an entered application sits in the main area beside the AutoByteus navigation; Full screen hides the
   * navigation. The choice is remembered for the next application the user enters (a UI preference of this window).
   */
  const fullScreen = ref(typeof localStorage !== 'undefined' && localStorage.getItem(FULL_SCREEN_KEY) === '1')
  const setFullScreen = (on: boolean): void => {
    fullScreen.value = on
    localStorage.setItem(FULL_SCREEN_KEY, on ? '1' : '0')
  }
  /** When each application last started and stopped in this design session: its agent runs follow them. */
  const lastStartedAt = ref<Record<string, number>>(Object.fromEntries(Object.entries(persisted).map(([id, entry]) => [id, entry.startedAt])))
  const lastStoppedAt = ref<Record<string, number>>({})
  /** The application whose Stop confirmation is open, and whether its stop is under way. */
  const stopAskId = ref<string | null>(null)
  const stopPending = ref(false)

  const persist = (): void => {
    const running = Object.fromEntries(
      Object.entries(runs.value)
        .filter(([, run]) => run.status === 'running' || run.status === 'stopping')
        .map(([id, run]) => [id, { startedAt: run.startedAt ?? Date.now(), app: known.value[id] }]),
    )
    localStorage.setItem(STORAGE_KEY, JSON.stringify(running))
  }

  const isRunning = (id: string): boolean => runs.value[id]?.status === 'running' || runs.value[id]?.status === 'stopping'
  const runningIds = computed(() => Object.keys(runs.value).filter((id) => isRunning(id)))
  const statusOf = (id: string): ApplicationRunStatus | null => runs.value[id]?.status ?? null

  const startBackend = (id: string): void => {
    runs.value = { ...runs.value, [id]: { status: 'starting', startedAt: null, failure: null } }
    window.setTimeout(() => {
      if (runs.value[id]?.status !== 'starting') return
      if (scenario() === 'apps_start_fails' && id === 'signal-desk') {
        runs.value = { ...runs.value, [id]: { status: 'failed', startedAt: null, failure: 'The backend stopped while starting (exit code 1).' } }
        return
      }
      const startedAt = Date.now()
      runs.value = { ...runs.value, [id]: { status: 'running', startedAt, failure: null } }
      lastStartedAt.value = { ...lastStartedAt.value, [id]: startedAt }
      persist()
    }, START_MS)
  }

  /** Enter full mode: a running application with an open page shows it at once; otherwise its backend starts (if needed) and a page opens. */
  const enter = (id: string, from: string | null): void => {
    if (from) returnTo.value = from
    const record = useApplicationStore().getApplicationById(id)
    if (record) known.value = { ...known.value, [id]: JSON.parse(JSON.stringify(record)) }
    frontId.value = id
    sidePanel.value = null
    if (!isRunning(id) && runs.value[id]?.status !== 'starting') startBackend(id)
    if (!openPages.value.includes(id)) openPages.value = [...openPages.value, id]
  }

  /** Back to AutoByteus: the application keeps running and its page stays open (REQ-002, REQ-004). */
  const leave = (): void => {
    frontId.value = null
    sidePanel.value = null
  }

  const retry = (id: string): void => startBackend(id)

  const reloadPage = (id: string): void => {
    pageGeneration.value = { ...pageGeneration.value, [id]: (pageGeneration.value[id] ?? 0) + 1 }
  }

  /** Stop: the backend and the runs it started end, its page closes, the running marks go (REQ-007). */
  const stop = (id: string): Promise<void> => {
    const run = runs.value[id]
    if (!run) return Promise.resolve()
    runs.value = { ...runs.value, [id]: { ...run, status: 'stopping' } }
    return new Promise((resolve) => {
      window.setTimeout(() => {
        const next = { ...runs.value }
        delete next[id]
        runs.value = next
        openPages.value = openPages.value.filter((pageId) => pageId !== id)
        lastStoppedAt.value = { ...lastStoppedAt.value, [id]: Date.now() }
        if (frontId.value === id) frontId.value = null
        persist()
        resolve()
      }, STOP_MS)
    })
  }

  /**
   * The agent runs an application started, newest first (DEC-013). Its live runs exist once it has started: they work
   * while it runs and show Stopped after Stop. Earlier finished runs are always listed.
   */
  const agentRunsOf = (id: string): ApplicationAgentRunRow[] => {
    const list = (APPLICATION_AGENT_RUNS as Record<string, any[]>)[id] ?? []
    const started = lastStartedAt.value[id]
    const rows: ApplicationAgentRunRow[] = []
    for (const run of list) {
      if (run.live) {
        if (!started) continue
        const since = started + run.startOffsetMs
        if (isRunning(id) && runs.value[id]?.status === 'running' && Date.now() < since) continue
        rows.push({ runId: run.runId, agentName: run.agentName, summary: run.summary, status: isRunning(id) ? 'working' : 'stopped', since })
      } else {
        rows.push({ runId: run.runId, agentName: run.agentName, summary: run.summary, status: 'done', since: Date.now() - run.ageMs })
      }
    }
    return rows.sort((a, b) => b.since - a.since)
  }
  /** Ticks every second while any application runs, so its runs appear as it starts them. */
  const clock = ref(Date.now())
  if (typeof window !== 'undefined') window.setInterval(() => { if (runningIds.value.length) clock.value = Date.now() }, 1000)
  const workingCountOf = (id: string): number => {
    void clock.value
    return agentRunsOf(id).filter((row) => row.status === 'working').length
  }
  const agentRunsNow = (id: string): ApplicationAgentRunRow[] => {
    void clock.value
    return agentRunsOf(id)
  }

  const askStop = (id: string): void => { stopAskId.value = id }
  const cancelStop = (): void => { if (!stopPending.value) stopAskId.value = null }
  const confirmStop = async (): Promise<string | null> => {
    const id = stopAskId.value
    if (!id) return null
    stopPending.value = true
    await stop(id)
    stopPending.value = false
    stopAskId.value = null
    return id
  }

  return {
    known,
    applicationOf,
    stopAskId,
    stopPending,
    askStop,
    cancelStop,
    confirmStop,
    runs,
    openPages,
    pageGeneration,
    frontId,
    returnTo,
    sidePanel,
    fullScreen,
    setFullScreen,
    agentRunsNow,
    workingCountOf,
    runningIds,
    isRunning,
    statusOf,
    enter,
    leave,
    retry,
    reloadPage,
    stop,
  }
})
