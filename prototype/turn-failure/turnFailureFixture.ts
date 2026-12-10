/**
 * turn-failure-error-and-continue (design): stopped runs whose latest turn failed, and the node's runtime reading the
 * card and the picker read.
 *
 * Hand-written and illustrative. Nothing runs and nothing is read from disk or from a node:
 * - four stopped standalone runs in prototype-workspace, each in a different failed state (below);
 * - the node's reading of "what can run now" (`availableAgentRuntimes`), with models blocked until a reset time that is
 *   computed from the page's load time (so the example always reads "in the future");
 * - Continue and Switch and continue are scripted beneath the UI (turnFailureSimulation.ts): the run's record changes,
 *   nothing else. State lives in browser memory: reloading the page starts the example again.
 */
import { reactive } from 'vue'
import { exposedFixtures } from '~/prototype/source-observation/fixtures.mjs'
import type { AvailableAgentRuntimesReport } from '~/types/availableAgentRuntimes'

const { workspace } = exposedFixtures as Record<string, any>

// --- The runs ---------------------------------------------------------------------------------

/** Codex used up its limit (the reset time is known); other runtimes can run: the main journey. */
export const LIMIT_RUN_ID = 'run-tf-limit-0001'
/** A provider failure (not a limit) on Claude. */
export const OTHER_RUN_ID = 'run-tf-other-0001'
/** Codex used up, its reset unknown, and no other runtime is signed in: the picker is empty. */
export const EMPTY_RUN_ID = 'run-tf-empty-0001'
/** Continued once and failed again: an older card without buttons, then the latest card with them. */
export const AGAIN_RUN_ID = 'run-tf-again-0001'
export const FAILURE_RUN_IDS: readonly string[] = [LIMIT_RUN_ID, OTHER_RUN_ID, EMPTY_RUN_ID, AGAIN_RUN_ID]
export const isFailureRun = (runId: string | null | undefined): boolean => FAILURE_RUN_IDS.includes(String(runId ?? ''))

export type Entry =
  | { kind: 'message'; role: 'user' | 'assistant'; content: string; ts: number }
  | { kind: 'failure'; turnId: string; code: string; message: string; errorKind: 'usage_limit' | null; runtimeKind: string; model: string; ts: number }
  | { kind: 'notice'; content: string; senderId: string; ts: number }

export type Launch = { runtimeKind: string; model: string }
export type ExampleRun = {
  runId: string
  summary: string
  launch: Launch
  /** Which reading of the node this run's picker sees. */
  node: 'normal' | 'only_codex'
  /** The picker's suggestion (REQ-010): this agent's most recent usable launch; null = the node knows none. */
  suggestion: Launch | null
  transcript: Entry[]
}

export const CODEX = 'codex_app_server'
export const CLAUDE = 'claude_agent_sdk'
export const AGY = 'antigravity_cli'
export const AUTOBYTEUS = 'autobyteus'
export const MODEL_NAME: Record<string, string> = {
  'gpt-prototype-codex': 'GPT Prototype Codex',
  'gpt-prototype-codex-mini': 'GPT Prototype Codex mini',
  'claude-prototype-sonnet': 'Claude Prototype Sonnet',
  'claude-prototype-opus': 'Claude Prototype Opus',
  'prototype-agy': 'Prototype AGY',
  'prototype/reasoning': 'Prototype reasoning',
  'prototype/mini': 'Prototype mini',
}
export const RUNTIME_NAME: Record<string, string> = { [CODEX]: 'Codex', [CLAUDE]: 'Claude', [AGY]: 'Antigravity', [AUTOBYTEUS]: 'AutoByteus' }
export const runtimeName = (kind: string): string => RUNTIME_NAME[kind] ?? kind
export const modelName = (id: string): string => MODEL_NAME[id] ?? id

/** Stored times are relative to the page's load (minutes ago), so a new message always sorts after the stored ones. */
const BASE = Math.floor(Date.now() / 1000)
const ago = (minutes: number): number => BASE - Math.round(minutes * 60)
const LIMIT_MESSAGE = 'You\u2019ve hit your usage limit for this plan. The limit resets after the current window; upgrade your plan or try again later.'
const KEY_MESSAGE = 'Request failed with status 401: invalid x-api-key. Check the API key in Settings \u2192 API Keys.'
const INVITE_REQUEST = 'Send the pilot invitation email to the pilot list once. The text is in /synthetic/prototype-workspace/pilot/invitation.md. Save the send result next to it.'

export const RUNS: readonly ExampleRun[] = [
  {
    runId: LIMIT_RUN_ID,
    summary: 'Send the pilot invitation email (one time)',
    launch: { runtimeKind: CODEX, model: 'gpt-prototype-codex' },
    node: 'normal',
    suggestion: { runtimeKind: CLAUDE, model: 'claude-prototype-sonnet' },
    transcript: [
      { kind: 'message', role: 'user', content: 'Check that the pilot list in /synthetic/prototype-workspace/pilot/list.csv has no duplicate addresses.', ts: ago(100) },
      { kind: 'message', role: 'assistant', content: 'The list has 214 rows and no duplicate addresses. Two rows have a trailing space; I left them as they are.', ts: ago(99) },
      { kind: 'message', role: 'user', content: INVITE_REQUEST, ts: ago(48) },
      { kind: 'message', role: 'assistant', content: 'I read the invitation text and the list. Before sending I will check the sender address.', ts: ago(47) },
      { kind: 'failure', turnId: 'turn-tf-limit-2', code: 'CODEX_TURN_FAILED', message: LIMIT_MESSAGE, errorKind: 'usage_limit', runtimeKind: CODEX, model: 'gpt-prototype-codex', ts: ago(46.8) },
    ],
  },
  {
    runId: OTHER_RUN_ID,
    summary: 'Draft the changelog for 1.6',
    launch: { runtimeKind: CLAUDE, model: 'claude-prototype-sonnet' },
    node: 'normal',
    suggestion: { runtimeKind: AGY, model: 'prototype-agy' },
    transcript: [
      { kind: 'message', role: 'user', content: 'Draft the changelog for 1.6 from the merged pull requests in docs/prs-1.6.md.', ts: ago(75) },
      { kind: 'failure', turnId: 'turn-tf-other-1', code: 'API_KEY_INVALID', message: KEY_MESSAGE, errorKind: null, runtimeKind: CLAUDE, model: 'claude-prototype-sonnet', ts: ago(74.8) },
    ],
  },
  {
    runId: EMPTY_RUN_ID,
    summary: 'Reconcile the invoice export',
    launch: { runtimeKind: CODEX, model: 'gpt-prototype-codex' },
    node: 'only_codex',
    suggestion: null,
    transcript: [
      { kind: 'message', role: 'user', content: 'Reconcile the November invoice export against the ledger and list every mismatch.', ts: ago(130) },
      { kind: 'message', role: 'assistant', content: 'I matched 188 of 191 lines. Checking the three open ones now.', ts: ago(129) },
      { kind: 'failure', turnId: 'turn-tf-empty-1', code: 'CODEX_TURN_FAILED', message: LIMIT_MESSAGE, errorKind: 'usage_limit', runtimeKind: CODEX, model: 'gpt-prototype-codex', ts: ago(128.8) },
    ],
  },
  {
    runId: AGAIN_RUN_ID,
    summary: 'Rename the export helpers',
    launch: { runtimeKind: CODEX, model: 'gpt-prototype-codex' },
    node: 'normal',
    suggestion: { runtimeKind: CLAUDE, model: 'claude-prototype-sonnet' },
    transcript: [
      { kind: 'message', role: 'user', content: 'Rename the export helpers to the new naming scheme and update the imports.', ts: ago(200) },
      { kind: 'failure', turnId: 'turn-tf-again-1', code: 'CODEX_TURN_FAILED', message: LIMIT_MESSAGE, errorKind: 'usage_limit', runtimeKind: CODEX, model: 'gpt-prototype-codex', ts: ago(199) },
      { kind: 'notice', senderId: 'system.turn_failure', ts: ago(150), content: continueNoticeText('Rename the export helpers to the new naming scheme and update the imports.') },
      { kind: 'failure', turnId: 'turn-tf-again-2', code: 'CODEX_TURN_FAILED', message: LIMIT_MESSAGE, errorKind: 'usage_limit', runtimeKind: CODEX, model: 'gpt-prototype-codex', ts: ago(149.8) },
    ],
  },
]
export const runOf = (runId: string | null | undefined): ExampleRun | null => RUNS.find((run) => run.runId === runId) ?? null

/**
 * The text the agent gets (server side; REQ-006): the error, the task in progress, the check sentence. It is quoted
 * from the failed turn's request (DEC-013), framed as the task, not as a new instruction.
 */
export function continueNoticeText(request: string): string {
  return `[Platform notice \u2014 turn continued]\n\nYour previous turn stopped with an error. Continue that task where you left off, and check what you already did before repeating an action that cannot be undone.\n\nThe request of that turn:\n\n> ${request.replace(/\n/g, '\n> ')}`
}

// --- What the agent says after a continue ----------------------------------------------------

export const continuedReply = (runId: string): string => {
  switch (runId) {
    case LIMIT_RUN_ID: return 'I checked the record of the earlier turn: the invitation was **not** sent yet \u2014 the only calls so far were `read_file` on the text and the list. Sending it now, once, to the 214 addresses.\n\nSent. The result is saved in `pilot/send-result.md`.'
    case OTHER_RUN_ID: return 'Picking up the changelog. I grouped the merged pull requests into Added, Changed and Fixed and drafted 14 entries in `docs/changelog-1.6.md`.'
    case AGAIN_RUN_ID: return 'Continuing the rename. I updated 9 of 12 helpers and their imports; the last three are next.'
    default: return 'Continuing.'
  }
}

// --- The node's reading (availableAgentRuntimes) -----------------------------------------------

const ROUND = 5 * 60 * 1000
/** The reset of the used-up Codex limit: about two and a half hours from the page's load, to the minute-of-five. */
export const RESET_AT = new Date(Math.ceil((Date.now() + 150 * 60 * 1000) / ROUND) * ROUND).toISOString()
/** A longer block of one Claude model (shows the date in "Blocked until"): about a day and a half from the load. */
const OPUS_RESET_AT = new Date(Math.ceil((Date.now() + 36 * 60 * 60 * 1000) / ROUND) * ROUND).toISOString()

const m = (id: string, extra: Record<string, unknown> = {}) => ({ id, name: modelName(id), ...extra })
const codexBlocked = (reset: string | null) => ({ until: reset, by: 'Weekly limit' })

/** What the node reports now. Signed-out runtimes are not listed (the product's rule). */
export const readingFor = (run: ExampleRun | null, resetKnown: boolean): AvailableAgentRuntimesReport => {
  const until = resetKnown ? RESET_AT : null
  const codex = {
    runtime: CODEX as const, name: 'Codex', limits: [{ name: 'Weekly', remainingPercent: 0, resetsAt: until }],
    models: [m('gpt-prototype-codex', { blocked: codexBlocked(until) }), m('gpt-prototype-codex-mini', { blocked: codexBlocked(until) })],
  }
  if (run?.node === 'only_codex') return { checkedAt: new Date().toISOString(), agentRuntimes: [codex as any] }
  return {
    checkedAt: new Date().toISOString(),
    agentRuntimes: [
      codex as any,
      { runtime: CLAUDE, name: 'Claude', limits: 'not reported', models: [m('claude-prototype-sonnet'), m('claude-prototype-opus', { blocked: { until: OPUS_RESET_AT, by: 'Opus weekly limit' } })] },
      { runtime: AGY, name: 'Antigravity', limits: 'not reported', models: [m('prototype-agy')] },
      { runtime: AUTOBYTEUS, name: 'AutoByteus', providers: [{ provider: 'Prototype provider', models: [m('prototype/reasoning'), m('prototype/mini')] }] },
    ] as any,
  }
}

/** The reading a run's card and picker see: Codex's reset is known, except on the run of a node where only Codex is signed in. */
export const readingOf = (runId: string | null | undefined): AvailableAgentRuntimesReport => {
  const run = runOf(runId)
  return readingFor(run, run?.node !== 'only_codex')
}

// --- State of the example (browser memory only) --------------------------------------------------

export type Refusal = { code: 'ALREADY_CONTINUED' | 'NOT_CONTINUABLE' | 'ALREADY_SWITCHED' | 'SWITCH_REFUSED' | 'CONTINUE_FAILED'; text: string }
export const failureState = reactive({
  revision: 0,
  /** runId -> the entries added in this example (messages, notices, new failures). */
  added: {} as Record<string, Entry[]>,
  /** runId -> the turn id of the open failure (the latest, not continued); absent = none. Starts from the transcript. */
  closed: {} as Record<string, string[]>,
  /** turnId -> what is in flight. */
  pending: {} as Record<string, 'continue' | 'switch'>,
  /** turnId -> why the last click changed nothing. */
  refusal: {} as Record<string, Refusal>,
  /** runId -> the launch the run uses now (after a switch). */
  launch: {} as Record<string, Launch>,
})
export const changed = () => { failureState.revision += 1 }

export const transcriptOf = (runId: string): Entry[] =>
  JSON.parse(JSON.stringify([...(runOf(runId)?.transcript ?? []), ...(failureState.added[runId] ?? [])]))

/** The open failure of a run: its latest failure, when nothing came after it and it was not continued. */
export const openFailureOf = (runId: string): string | null => {
  const entries = transcriptOf(runId)
  const last = entries[entries.length - 1]
  if (!last || last.kind !== 'failure') return null
  return failureState.closed[runId]?.includes(last.turnId) ? null : last.turnId
}

export const launchOf = (runId: string): Launch => failureState.launch[runId] ?? runOf(runId)?.launch ?? { runtimeKind: CODEX, model: 'gpt-prototype-codex' }
export const addEntries = (runId: string, entries: Entry[]) => { failureState.added[runId] = [...(failureState.added[runId] ?? []), ...entries]; changed() }

// --- GraphQL reads: the stopped runs in the run tree and what opening one asks for --------------------

const isoOf = (seconds: number): string => new Date(seconds * 1000).toISOString()
const firstAt = (run: ExampleRun): number => run.transcript[0]?.ts ?? ago(60)
const lastAt = (run: ExampleRun): number => run.transcript[run.transcript.length - 1]?.ts ?? ago(30)
const historyRun = (base: Record<string, any>, run: ExampleRun) => ({
  ...base,
  runId: run.runId, agentRunId: run.runId, summary: run.summary,
  createdAt: isoOf(firstAt(run)), lastUpdatedAt: isoOf(lastAt(run)),
  // Stopped, and the latest turn failed: the run reads Error until a new turn starts (REQ-004).
  status: openFailureOf(run.runId) ? 'ERROR' : 'IDLE', isActive: false, shouldConnectStream: false, statusSource: 'stored',
  hasCollaboration: false,
})
const projectionOf = (runId: string) => transcriptOf(runId).filter((entry) => entry.kind === 'message')

export const withTurnFailures = (name: string, variables: Record<string, any>, data: any, scenario: string): any => {
  if (scenario !== 'populated' || !data) return data
  switch (name) {
    case 'ListWorkspaceRunHistory': {
      const entry = data.listWorkspaceRunHistory?.find((item: any) => item.workspaceRootPath === workspace.workspaceRootPath)
      const group = entry?.agentDefinitions?.[0]
      if (!group) return data
      const template = group.runs?.[0] ?? {}
      group.runs = [...RUNS.map((run) => historyRun(template, run)), ...group.runs.filter((item: any) => !isFailureRun(item.runId))]
      return data
    }
    case 'GetWorkspaceRunHistory': {
      const entry = data.workspaceRunHistory
      const group = entry?.workspaceRootPath === workspace.workspaceRootPath ? entry?.agentDefinitions?.[0] : null
      if (!group) return data
      const template = group.runs?.[0] ?? {}
      group.runs = [...RUNS.map((run) => historyRun(template, run)), ...group.runs.filter((item: any) => !isFailureRun(item.runId))]
      return data
    }
    case 'GetRunProjection': {
      const run = runOf(variables.runId)
      return run
        ? { getRunProjection: { runId: run.runId, summary: run.summary, lastActivityAt: isoOf(lastAt(run)), conversation: projectionOf(run.runId), activities: [], hasEarlierActiveTraceEvents: false } }
        : data
    }
    case 'GetAgentRunResumeConfig': {
      const run = runOf(variables.runId)
      if (!run) return data
      const launch = launchOf(run.runId)
      return {
        getAgentRunResumeConfig: {
          ...data.getAgentRunResumeConfig, runId: run.runId, isActive: false,
          metadataConfig: { ...data.getAgentRunResumeConfig.metadataConfig, runtimeKind: launch.runtimeKind, llmModelIdentifier: launch.model, llmConfig: null, autoExecuteTools: true },
          modelConfigEditability: { editable: true, reason: null },
        },
      }
    }
    case 'GetAgentRunCollaboration':
      return isFailureRun(variables.runId) ? { agentRunCollaboration: null } : data
    default:
      return data
  }
}
