import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useMobileRunTreeStore } from '~/stores/mobileRunTreeStore'
import { useSourceRunList } from '~/prototype/run-section/sourceRunListStore'

export { RUN_LIST_SHOWN } from '~/prototype/run-section/sourceRunListStore'

const onPhone = (): boolean => typeof window !== 'undefined' && window.location.pathname.startsWith('/mobile')

/**
 * "Your runs" (the run list and its fold over the runs beyond the newest five).
 * run-section-baseline-refresh-775: on the desktop this is the source's own store (2102e534b9,
 * `prototype/run-section/sourceRunListStore.ts`), reading the history `runHistoryStore` loads from the synthetic run world.
 * The phone keeps its accepted stand-in over its own invented world (`stores/mobileRunTreeStore.ts`, its pin).
 */
export const useRunListStore = defineStore('runList', () => {
  if (!onPhone()) return useSourceRunList()
  const world = useMobileRunTreeStore()
  const entries = computed(() => world.runs.map((node) => ({ key: `${node.kind}:${node.id}`, runId: node.id, kind: node.kind })))
  const olderEntries = computed(() => world.older)
  const shownEntries = computed(() => world.shown)
  const olderShown = computed(() => world.olderShown)
  const setOlderShown = (shown: boolean): void => { world.olderShown = shown && world.older.length > 0 }
  const showRun = (runId: string): void => {
    if (!world.olderShown && world.older.some((node) => node.id === runId)) world.olderShown = true
  }
  const entryOf = (runId: string) => entries.value.find((entry) => entry.runId === runId) ?? null
  return { entries, olderEntries, shownEntries, olderShown, setOlderShown, showRun, entryOf }
})
