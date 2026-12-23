import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { GetExtensions } from '~/graphql/queries/extensionsQueries'
import { boundNode, loadWorld } from '~/prototype/vault/vaultWorld'
import {
  answerEvaluation, deleteEvaluation, listEvaluations, startEvaluation, stopEvaluation,
  type Evaluation, type EvaluationTarget,
} from '~/prototype/evaluations/evaluationsWorld.mjs'
import type { ExtensionList } from '~/types/extensions'
import { getApolloClient } from '~/utils/apolloClient'

/** The Computer Engine as test runs need it; `null` until it is known. */
export type EngineReadiness = 'ready' | 'missing' | 'off' | 'busy' | 'notHere'

/** Which providers' API keys the test runs of a subject need (an illustrative rule of the example agents). */
const PROVIDERS: Record<string, string[]> = { 'agent-writer': ['OPENAI'], 'team-product': ['ANTHROPIC', 'OPENAI'] }
const PROVIDER_NAMES: Record<string, string> = { ANTHROPIC: 'Anthropic', OPENAI: 'OpenAI' }

/** evaluations-927 (design): the evaluations of this window's node (prototype/evaluations/evaluationsWorld.mjs). */
export const useEvaluationsStore = defineStore('evaluations', () => {
  const evaluations = ref<Evaluation[]>([])
  const engine = ref<EngineReadiness | null>(null)
  let timer: ReturnType<typeof setInterval> | null = null

  const refresh = () => {
    evaluations.value = listEvaluations()
    const working = evaluations.value.some((item) => item.state === 'running')
    if (working && !timer) timer = setInterval(refresh, 1000)
    if (!working && timer) { clearInterval(timer); timer = null }
  }

  const byId = (id: string) => evaluations.value.find((item) => item.id === id) ?? null
  const waiting = computed(() => evaluations.value.filter((item) => item.state === 'waiting').length)

  const start = (input: { subject: EvaluationTarget; question: string; evaluator: EvaluationTarget; compareWithId: string | null }) => {
    const id = startEvaluation(input)
    refresh()
    return id
  }
  const stop = (id: string) => { stopEvaluation(id); refresh() }
  const remove = (id: string) => { deleteEvaluation(id); refresh() }
  const answer = (runId: string) => { const went = answerEvaluation(runId); refresh(); return went }

  /** Read before a start: the Computer Engine of this node, as Settings → Extensions shows it. */
  const checkEngine = async () => {
    let context = 'desktop'
    try { context = localStorage.getItem('autobyteus.prototype.context') || 'desktop' } catch { /* default */ }
    // The plain browser window of the reference has no Extensions page: its node counts as set up.
    if (context === 'desktop') { engine.value = 'ready'; return }
    try {
      const { data } = await getApolloClient().query({ query: GetExtensions, variables: { refreshCatalog: false } })
      const item = (data.extensions as ExtensionList).extensions.find((entry) => entry.id === 'computer-engine')
      engine.value = !item || item.state === 'notAvailableHere' ? 'notHere'
        : item.state === 'installing' || item.state === 'updating' ? 'busy'
          : item.state !== 'installed' ? 'missing' : item.enabled ? 'ready' : 'off'
    } catch { engine.value = 'notHere' }
  }

  /** The names of the providers whose API key the subject's test runs lack on this node. */
  const missingKeysOf = (subject: EvaluationTarget): string[] => {
    const keyrings = loadWorld().nodes[boundNode()].keyrings as Record<string, { inUse: string | null } | undefined>
    return (PROVIDERS[subject.id] ?? ['ANTHROPIC']).filter((id) => !keyrings[id]?.inUse).map((id) => PROVIDER_NAMES[id] ?? id)
  }

  return { evaluations, engine, waiting, refresh, byId, start, stop, remove, answer, checkEngine, missingKeysOf }
})
