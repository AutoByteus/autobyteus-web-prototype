/**
 * One delegation to another node that waits for the person's launch choice (the source's delegation card,
 * autobyteus-771): the Project Task Manager's chat on the phone delegates to the Documentation Writer on `docker`.
 * Invented data, held in memory; a reload puts the card back to waiting.
 *
 * Starting states (`localStorage` `autobyteus.design.delegationCard`, no visible control):
 * - nothing set: waiting; Start starts it, Cancel cancels it;
 * - `start_fails`: Start comes back waiting, with the other node's reason;
 * - `options_error`: the other node's models cannot be read;
 * - `gone`: the held delegation is no longer there.
 */
import { availableRuntimesReport } from '~/prototype/source-observation/node-settings-fixtures.mjs'

export const PENDING_START_ID = 'ps-docker-0001'
const AGENT_RUN_ID = 'mx-ptm-0001'
const ADDRESS = '/documentation_writer'

const seed = (): string => { try { return localStorage.getItem('autobyteus.design.delegationCard') || '' } catch { return '' } }

type Status = 'WAITING' | 'STARTING' | 'STARTED' | 'CANCELLED'
const state: { status: Status; lastError: string | null; at: number } = { status: 'WAITING', lastError: null, at: 0 }

const record = () => ({
  id: PENDING_START_ID,
  at: new Date(state.at || (state.at = Date.now() - 60_000)).toISOString(),
  node: 'docker',
  address: ADDRESS,
  target: 'Documentation Writer',
  status: state.status,
  needsLaunch: [{
    address: ADDRESS,
    name: 'Documentation Writer',
    why: 'no_usable_default',
    detail: '',
    suggestion: {
      runtimeKind: 'codex_app_server', llmModelIdentifier: 'gpt-prototype-codex', llmConfig: { reasoning_effort: 'medium' },
      proposedBy: 'agent_history', reason: null,
    },
  }],
  startedRunId: state.status === 'STARTED' ? 'documentation_writer_4c19a7' : null,
  lastError: state.lastError,
  noticeUndelivered: null,
})

/** The other node's report: this node's invented runtimes, with thinking settings on the Codex models. */
const report = () => {
  const base: any = availableRuntimesReport('')
  return {
    ...base,
    agentRuntimes: base.agentRuntimes.map((runtime: any) => (runtime.runtime !== 'codex_app_server' ? runtime : {
      ...runtime,
      models: runtime.models.map((model: any) => ({
        ...model,
        settings: [{ name: 'reasoning_effort', type: 'string', values: ['low', 'medium', 'high'], default: 'medium' }],
      })),
    })),
  }
}

const NAMES = new Set(['PendingRemoteStarts', 'RemoteLaunchOptions', 'StartPendingRemoteStart', 'CancelPendingRemoteStart'])
export const PENDING_START_MUTATIONS = ['StartPendingRemoteStart', 'CancelPendingRemoteStart']

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

/** The node's answers for the card, or null for any other operation. */
export const answerPendingStart = async (name: string, variables: Record<string, any>): Promise<{ data: any } | null> => {
  if (!NAMES.has(name)) return null
  if (name === 'PendingRemoteStarts') {
    await wait(120)
    return { data: { pendingRemoteStarts: variables.agentRunId === AGENT_RUN_ID && seed() !== 'gone' ? [record()] : [] } }
  }
  if (name === 'RemoteLaunchOptions') {
    await wait(700)
    return { data: { remoteLaunchOptions: seed() === 'options_error'
      ? { report: null, error: 'docker did not answer.' }
      : { report: report(), error: null } } }
  }
  await wait(900)
  if (name === 'CancelPendingRemoteStart') {
    state.status = 'CANCELLED'
    state.lastError = null
    return { data: { cancelPendingRemoteStart: { pendingStart: record(), refusal: null } } }
  }
  if (seed() === 'start_fails') {
    state.lastError = 'docker could not start the Documentation Writer: Codex is signed out there.'
    return { data: { startPendingRemoteStart: { pendingStart: record(), refusal: null } } }
  }
  state.status = 'STARTING'
  state.lastError = null
  window.setTimeout(() => { state.status = 'STARTED' }, 2500)
  return { data: { startPendingRemoteStart: { pendingStart: record(), refusal: null } } }
}
