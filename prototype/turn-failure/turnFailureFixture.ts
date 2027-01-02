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
import type { TurnKeyProblem } from '~/types/segments'
import { SPEND_ROOT, SPEND_RUNS } from '~/prototype/spend/spendRuns'
import { spendReport } from '~/prototype/spend/spendReport'
import { runtimeShortLabel } from '~/utils/chat/chatDefaults'
import { runtimeKindToLabel } from '~/types/agent/AgentRunConfig'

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
/** vault-settings-779: turns that failed because of a key, one card per problem; the last one is open. */
export const KEY_RUN_ID = 'run-tf-key-0001'
/**
 * The phone lists the same four runs under its own ids (`mx-tf-…`, prototype/source-observation/mobile-world.mjs). They need ids of
 * their own: the phone world answers every read for an id it lists, so a shared id would take the desktop's reads over.
 */
export const PHONE_RUN_PREFIX = 'mx-tf-'
export const phoneRunIdOf = (desktopRunId: string): string => desktopRunId.replace('run-tf-', PHONE_RUN_PREFIX).replace('run-tk-', 'mx-tk-')
export const DESKTOP_RUN_IDS: readonly string[] = [LIMIT_RUN_ID, OTHER_RUN_ID, EMPTY_RUN_ID, AGAIN_RUN_ID, KEY_RUN_ID]
/** A Team member's own run, on the phone only (the phone world lists the "Release Team"). */
export const MEMBER_RUN_ID = 'mx-tf-member-0001'
export const FAILURE_RUN_IDS: readonly string[] = [...DESKTOP_RUN_IDS, ...DESKTOP_RUN_IDS.map(phoneRunIdOf), MEMBER_RUN_ID, ...SPEND_RUNS.flatMap((run) => [run.runId, phoneRunIdOf(run.runId)])]
export const isFailureRun = (runId: string | null | undefined): boolean => FAILURE_RUN_IDS.includes(String(runId ?? ''))

export type Entry =
  | { kind: 'message'; role: 'user' | 'assistant'; content: string; ts: number }
  | { kind: 'failure'; turnId: string; code: string; message: string; errorKind: 'usage_limit' | null; runtimeKind: string; model: string; ts: number; keyProblem?: TurnKeyProblem; /** token-area-687: the provider that refused, when no labelled key was used. */ limitProvider?: string; /** The identity of the account the turn failed on. */ accountIdentityId?: string | null }
  | { kind: 'notice'; content: string; senderId: string; ts: number; preface?: string; /** An automatic switch's facts, as the node sends them with its notice. */ details?: Record<string, unknown> }

/** switch-model-settings-820: a switch also carries the chosen model settings (null: the model's defaults). */
export type Launch = { runtimeKind: string; model: string; llmConfig?: Record<string, unknown> | null }
export type ExampleRun = {
  runId: string
  /** The folder it is listed under; absent: prototype-workspace. */
  root?: string
  /** The agent's name in the conversation and the header; absent: the Research Assistant. */
  agentName?: string
  summary: string
  launch: Launch
  /** Which reading of the node this run's picker sees. */
  /** switch-model-settings-820: `codex_open` = Codex has room (the run failed on Claude), so its models can run now. */
  node: 'normal' | 'only_codex' | 'codex_open' | 'spend'
  /** The picker's suggestion (REQ-010): this agent's most recent usable launch; null = the node knows none. */
  suggestion: Launch | null
  transcript: Entry[]
}

export const CODEX = 'codex_app_server'
export const CLAUDE = 'claude_agent_sdk'
export const AUTOBYTEUS = 'autobyteus'
/**
 * The same runtimes, model ids and model names as the baseline's own model catalog (prototype/source-observation/fixtures.mjs,
 * which Settings and the model menu read), so this example and Settings agree. Runtime names come from the product's own
 * label functions (`runtimeKindToLabel`, `runtimeShortLabel`), never from here.
 */
export const MODEL_NAME: Record<string, string> = {
  'gpt-5.6-sol': 'GPT-5.6 Sol',
  'gpt-5.6-mini': 'GPT-5.6 Mini',
  'gpt-5.6-instant': 'GPT-5.6 Instant',
  'claude-sonnet-4.5': 'Claude Sonnet 4.5',
  'mock/gpt-prototype': 'Prototype Model',
  'mock/reasoning-prototype': 'Reasoning Prototype Model',
}
export const runtimeName = (kind: string): string => runtimeShortLabel(kind)
export const modelName = (id: string): string => MODEL_NAME[id] ?? id

/** Stored times are relative to the page's load (minutes ago), so a new message always sorts after the stored ones. */
const BASE = Math.floor(Date.now() / 1000)
const ago = (minutes: number): number => BASE - Math.round(minutes * 60)
const LIMIT_MESSAGE = 'You\u2019ve hit your usage limit for this plan. The limit resets after the current window; upgrade your plan or try again later.'
const KEY_MESSAGE = 'Request failed with status 401: invalid x-api-key. Check the API key in Settings \u2192 Key Vault.'
const INVITE_REQUEST = 'Send the pilot invitation email to the pilot list once. The text is in /synthetic/prototype-workspace/pilot/invitation.md. Save the send result next to it.'

/** The server's sender of the continue notice (design-spec: FAILED_TURN_CONTINUE_SENDER_ID). */
export const FAILED_TURN_CONTINUE_SENDER_ID = 'system.failed_turn_continue'
export const RUNTIME_SWITCH_SENDER_ID = 'system.runtime_handover'

export const USAGE_LIMIT_SENDER_ID = 'system.usage_limit'

/**
 * The text the agent gets and the row shows (server side, continue-notice.ts). One plain sentence, the product's existing
 * continue text (Model Routing's `CONTINUE_TEXT`, here reworded by the user, RI-7): the new agent reads the hand-over (work journal) in front of it when the
 * run was switched, and the error is already on the card for the user. User decision of 2026-12-10 (RI-5).
 */
export const CONTINUE_TEXT = 'Continue the task where it was left off.'
export const continueNoticeText = (): string => CONTINUE_TEXT

const LINUX_VAULT = { name: 'linux-box', address: 'https://100.88.12.60:29695' }
/** Each failure, then its continue. While this node used linux-box's keys, and then its own vault again. */
const KEY_PROBLEMS: TurnKeyProblem[] = [
  { problem: 'ACCESS_KEY_REFUSED', keyring: 'provider.anthropic.api-key', label: 'Work', vault: LINUX_VAULT },
  { problem: 'SHARING_OFF', keyring: 'provider.anthropic.api-key', label: 'Work', vault: LINUX_VAULT }, { problem: 'VAULT_NOT_REACHABLE', keyring: 'provider.anthropic.api-key', label: 'Work', vault: LINUX_VAULT },
  { problem: 'KEY_REMOVED', keyring: 'provider.anthropic.api-key', label: 'Work', vault: LINUX_VAULT }, { problem: 'KEY_REJECTED_BY_PROVIDER', keyring: 'provider.anthropic.api-key', label: 'Work', vault: null },
  { problem: 'NO_KEY_IN_USE', keyring: 'provider.anthropic.api-key', label: null, vault: null },
]

/**
 * token-area-baseline-refresh-687: Model Routing's automatic switch at a usage limit, as its notice row. "Rename the export
 * helpers" shows the first one; `autobyteus.prototype.switchNotice` = `all` shows every wording (each way of choosing, the
 * reset time known and not, model settings, and a notice of an older node without facts). Everything is invented.
 */
type SwitchFacts = { from: Launch; to: Launch; resetAt: string | null; chosenBy: 'model_router' | 'agent_history' | 'node_fallback'; reason: string | null; old?: boolean }
const NOTICE_RESET_AT = new Date(Math.ceil((Date.now() + 26 * 3_600_000) / 300_000) * 300_000).toISOString()
const SWITCHES: SwitchFacts[] = [
  { from: { runtimeKind: 'claude_agent_sdk', model: 'claude-sonnet-4.5' }, to: { runtimeKind: 'codex_app_server', model: 'gpt-5.6-sol', llmConfig: { reasoning_effort: 'high' } }, resetAt: NOTICE_RESET_AT, chosenBy: 'model_router', reason: 'Codex has most of its weekly limit left and suits refactoring.' },
  { from: { runtimeKind: 'codex_app_server', model: 'gpt-5.6-sol' }, to: { runtimeKind: 'claude_agent_sdk', model: 'claude-sonnet-4.5' }, resetAt: null, chosenBy: 'model_router', reason: null },
  { from: { runtimeKind: 'claude_agent_sdk', model: 'claude-sonnet-4.5' }, to: { runtimeKind: 'codex_app_server', model: 'gpt-5.6-mini', llmConfig: { thinking_enabled: true, reasoning_effort: 'low', service_tier: 'fast' } }, resetAt: NOTICE_RESET_AT, chosenBy: 'agent_history', reason: null },
  { from: { runtimeKind: 'codex_app_server', model: 'gpt-5.6-mini' }, to: { runtimeKind: 'autobyteus', model: 'mock/gpt-prototype', llmConfig: { thinking_enabled: false } }, resetAt: null, chosenBy: 'node_fallback', reason: null },
  { from: { runtimeKind: 'autobyteus', model: 'mock/gpt-prototype' }, to: { runtimeKind: 'codex_app_server', model: 'gpt-5.6-sol' }, resetAt: null, chosenBy: 'model_router', reason: 'Codex is usable again.', old: true },
]
const switchNotice = (facts: SwitchFacts, ts: number): Entry => {
  const side = ({ runtimeKind, model }: Launch) => ({ runtimeKind, llmModelIdentifier: model })
  const chosen = facts.chosenBy === 'model_router' ? `Chosen by the Model Router${facts.reason ? `: ${facts.reason.replace(/\.$/, '')}` : ''}.` : facts.chosenBy === 'node_fallback' ? 'Chosen by the node.' : 'Chosen from this agent\'s history.'
  return {
    kind: 'notice', senderId: USAGE_LIMIT_SENDER_ID, ts,
    content: `${runtimeKindToLabel(facts.from.runtimeKind)} usage limit reached \u2014 switched to ${runtimeKindToLabel(facts.to.runtimeKind)} (${facts.to.model}). ${chosen}\n\nContinue the task where it was left off.`,
    ...(facts.old ? {} : { details: { kind: 'runtime_switch', from: side(facts.from), to: { ...side(facts.to), llmConfig: facts.to.llmConfig ?? {} }, resetAt: facts.resetAt, chosenBy: facts.chosenBy, reason: facts.reason } }),
  }
}
const switchNotices = (minutesAgo: number): Entry[] => {
  const all = typeof localStorage !== 'undefined' && localStorage.getItem('autobyteus.prototype.switchNotice') === 'all'
  return SWITCHES.slice(0, all ? undefined : 1).map((facts, index) => switchNotice(facts, ago(minutesAgo - index * 0.1)))
}

export const RUNS: readonly ExampleRun[] = [
  {
    runId: LIMIT_RUN_ID,
    summary: 'Send the pilot invitation email (one time)',
    launch: { runtimeKind: CODEX, model: 'gpt-5.6-sol' },
    node: 'normal',
    suggestion: { runtimeKind: CLAUDE, model: 'claude-sonnet-4.5' },
    transcript: [
      { kind: 'message', role: 'user', content: 'Check that the pilot list in /synthetic/prototype-workspace/pilot/list.csv has no duplicate addresses.', ts: ago(60) },
      { kind: 'message', role: 'assistant', content: 'The list has 214 rows and no duplicate addresses. Two rows have a trailing space; I left them as they are.', ts: ago(59) },
      { kind: 'message', role: 'user', content: INVITE_REQUEST, ts: ago(11) },
      { kind: 'message', role: 'assistant', content: 'I read the invitation text and the list. Before sending I will check the sender address.', ts: ago(10.5) },
      { kind: 'failure', turnId: 'turn-tf-limit-2', code: 'CODEX_TURN_FAILED', message: LIMIT_MESSAGE, errorKind: 'usage_limit', runtimeKind: CODEX, model: 'gpt-5.6-sol', ts: ago(10) },
    ],
  },
  {
    runId: OTHER_RUN_ID,
    summary: 'Draft the changelog for 1.6',
    launch: { runtimeKind: CLAUDE, model: 'claude-sonnet-4.5' },
    node: 'codex_open',
    suggestion: { runtimeKind: CODEX, model: 'gpt-5.6-sol' },
    transcript: [
      { kind: 'message', role: 'user', content: 'Draft the changelog for 1.6 from the merged pull requests in docs/prs-1.6.md.', ts: ago(15) },
      { kind: 'failure', turnId: 'turn-tf-other-1', code: 'API_KEY_INVALID', message: KEY_MESSAGE, errorKind: null, runtimeKind: CLAUDE, model: 'claude-sonnet-4.5', ts: ago(14) },
    ],
  },
  {
    runId: EMPTY_RUN_ID,
    summary: 'Reconcile the invoice export',
    launch: { runtimeKind: CODEX, model: 'gpt-5.6-sol' },
    node: 'only_codex',
    suggestion: null,
    transcript: [
      { kind: 'message', role: 'user', content: 'Reconcile the November invoice export against the ledger and list every mismatch.', ts: ago(40) },
      { kind: 'message', role: 'assistant', content: 'I matched 188 of 191 lines. Checking the three open ones now.', ts: ago(39) },
      { kind: 'failure', turnId: 'turn-tf-empty-1', code: 'CODEX_TURN_FAILED', message: LIMIT_MESSAGE, errorKind: 'usage_limit', runtimeKind: CODEX, model: 'gpt-5.6-sol', ts: ago(18) },
    ],
  },
  {
    runId: AGAIN_RUN_ID,
    summary: 'Rename the export helpers',
    launch: { runtimeKind: CODEX, model: 'gpt-5.6-sol' },
    node: 'normal',
    suggestion: { runtimeKind: CLAUDE, model: 'claude-sonnet-4.5' },
    transcript: [
      { kind: 'message', role: 'user', content: 'Rename the export helpers to the new naming scheme and update the imports.', ts: ago(70) },
      ...switchNotices(69.8),
      { kind: 'failure', turnId: 'turn-tf-again-1', code: 'CODEX_TURN_FAILED', message: LIMIT_MESSAGE, errorKind: 'usage_limit', runtimeKind: CODEX, model: 'gpt-5.6-sol', ts: ago(69) },
      { kind: 'notice', senderId: FAILED_TURN_CONTINUE_SENDER_ID, ts: ago(24), content: continueNoticeText() },
      { kind: 'failure', turnId: 'turn-tf-again-2', code: 'CODEX_TURN_FAILED', message: LIMIT_MESSAGE, errorKind: 'usage_limit', runtimeKind: CODEX, model: 'gpt-5.6-sol', ts: ago(19) },
    ],
  },
  {
    runId: KEY_RUN_ID,
    summary: 'Compare the two supplier offers',
    launch: { runtimeKind: AUTOBYTEUS, model: 'mock/gpt-prototype' },
    node: 'codex_open',
    suggestion: { runtimeKind: CODEX, model: 'gpt-5.6-sol' },
    get transcript() { return KEY_TRANSCRIPT() },
  },
]
/** The problem in `autobyteus.prototype.keyFailure` comes last, so its card is the open one, with its buttons. */
const lastKeyProblem = (problems: TurnKeyProblem[]): TurnKeyProblem[] => {
  const last = typeof localStorage === 'undefined' ? null : localStorage.getItem('autobyteus.prototype.keyFailure')
  return [...problems.filter(({ problem }) => problem !== last), ...problems.filter(({ problem }) => problem === last)]
}

/** vault-settings-779: the eight key failures in one conversation. */
const KEY_TRANSCRIPT = (): Entry[] => [
  { kind: 'message', role: 'user', content: 'Compare the two supplier offers in docs/offers and recommend one.', ts: ago(64) },
  ...lastKeyProblem(KEY_PROBLEMS).flatMap((keyProblem, index): Entry[] => [
    ...(index ? [{ kind: 'notice' as const, senderId: FAILED_TURN_CONTINUE_SENDER_ID, ts: ago(64 - index * 8 + 1), content: continueNoticeText() }] : []),
    { kind: 'failure', turnId: `turn-tf-key-${index + 1}`, code: 'PROVIDER_KEY_PROBLEM', message: keyProblem.problem === 'KEY_REJECTED_BY_PROVIDER' ? 'Request failed with status 401: invalid x-api-key.' : '', errorKind: null, runtimeKind: AUTOBYTEUS, model: 'mock/gpt-prototype', ts: ago(64 - index * 8), keyProblem },
  ]),
]
/** The desktop's runs and their phone twins (same launch, node and transcript; their own ids and their own state). */
const MEMBER_RUN: ExampleRun = {
  runId: MEMBER_RUN_ID,
  agentName: 'release_manager',
  summary: 'Ship the 1.6 release notes',
  launch: { runtimeKind: CODEX, model: 'gpt-5.6-sol' },
  node: 'normal',
  suggestion: { runtimeKind: CLAUDE, model: 'claude-sonnet-4.5' },
  transcript: [
    { kind: 'message', role: 'user', content: 'Write the release notes for 1.6 from the merged pull requests and send them to the release lead once.', ts: ago(30) },
    { kind: 'message', role: 'assistant', content: 'I grouped the merged pull requests into Added, Changed and Fixed and drafted the notes. Next I will send them to the release lead.', ts: ago(10) },
    { kind: 'failure', turnId: 'turn-tf-member-1', code: 'CODEX_TURN_FAILED', message: LIMIT_MESSAGE, errorKind: 'usage_limit', runtimeKind: CODEX, model: 'gpt-5.6-sol', ts: ago(9) },
  ],
}
const PHONE_SPEND_RUNS = SPEND_RUNS.map((run) => ({ ...run, runId: phoneRunIdOf(run.runId) }))
const ALL_RUNS: readonly ExampleRun[] = [...RUNS, ...RUNS.map((run) => ({ ...run, runId: phoneRunIdOf(run.runId) })), MEMBER_RUN, ...SPEND_RUNS, ...PHONE_SPEND_RUNS]
export const runOf = (runId: string | null | undefined): ExampleRun | null => ALL_RUNS.find((run) => run.runId === runId) ?? null


/**
 * The hand-over a switched run's new runtime reads in front of its first input (the server's runtime-handover-notice-builder.ts,
 * unchanged by this ticket). The wording is the builder's; the journal folder and files are invented and illustrative.
 */
export function handoverText(runId: string): string {
  const dir = `/synthetic/memory/agents/${runId}/work_journal`
  return [
    '[System: runtime hand-over]',
    'Another agent worked on this run before you and kept a work journal as it went. You are taking over.',
    '',
    `The journals are in ${dir}/. The previous agent's most recent work is in work_journal_000001.md.`,
    `Before you reply or continue the work, read ${dir}/work_journal_000001.md completely, from its first line to its last.`,
    'If it is long, read it in parts until you reach the end.',
    'work_journal_active.md starts with this hand-over; your own work is recorded there from now on.',
    '',
    'All journal files, oldest first (the earlier ones are there if you need to look further back):',
    '  work_journal_000001.md | 2026-12-10 | 12.4 KB, 96 lines',
    '  work_journal_active.md | 2026-12-10 | 493 B, 5 lines',
    '',
    'Each entry is one line, such as "[HH:MM:SS] User: …", "Agent: …" or "Command: … → ok", and ends with a',
    'link to the full record. Long output is shortened.',
  ].join('\n')
}

/** The runtime-switch marker a switch writes (runtime-switch.ts): the same row a Settings switch shows at the next input. */
export function switchMarkerText(from: Launch, to: Launch): string {
  return from.runtimeKind === to.runtimeKind
    ? `Model changed from ${from.model} to ${to.model}.`
    : `Agent runtime changed from ${runtimeKindToLabel(from.runtimeKind)} (${from.model}) to ${runtimeKindToLabel(to.runtimeKind)} (${to.model}).`
}

// --- What the agent says after a continue ----------------------------------------------------

export const continuedReply = (runId: string): string => {
  // The phone's twins answer like their desktop run.
  switch (runId.replace(PHONE_RUN_PREFIX, 'run-tf-')) {
    case LIMIT_RUN_ID: return 'I checked the record of the earlier turn: the invitation was **not** sent yet \u2014 the only calls so far were `read_file` on the text and the list. Sending it now, once, to the 214 addresses.\n\nSent. The result is saved in `pilot/send-result.md`.'
    case OTHER_RUN_ID: return 'Picking up the changelog. I grouped the merged pull requests into Added, Changed and Fixed and drafted 14 entries in `docs/changelog-1.6.md`.'
    case AGAIN_RUN_ID: return 'Continuing the rename. I updated 9 of 12 helpers and their imports; the last three are next.'
    case MEMBER_RUN_ID: return 'I checked the record of the earlier turn: the release notes were **not** sent yet. Sending them to the release lead now, once.\n\nSent.'
    case 'run-tk-prices': case 'mx-tk-prices': return 'I checked the remaining 180 prices: 2 more differences, 13 in all. The list is in `tables/differences.csv`.'
    case 'run-tk-contracts': case 'mx-tk-contracts': return 'Draft 3 is compared: 9 more changes. The full list is in `contracts/changes.md`.'
    case 'run-tk-tender': case 'mx-tk-tender': return 'The five long documents are summarised too. All 14 pages are in `summaries/`.'
    case 'run-tk-photos': case 'mx-tk-photos': return 'The other 122 photos have a description now. All 240 are in `photos/descriptions.csv`.'
    default: return 'Continuing.'
  }
}

// --- The node's reading (availableAgentRuntimes) -----------------------------------------------

const ROUND = 5 * 60 * 1000
/** The reset of the used-up Codex limit: about two and a half hours from the page's load, to the minute-of-five. */
export const RESET_AT = new Date(Math.ceil((Date.now() + 150 * 60 * 1000) / ROUND) * ROUND).toISOString()
/** A longer block of one model (shows the date in "Blocked until"): about a day and a half from the load. */
const NEXT_DAY_AT = new Date(Math.ceil((Date.now() + 36 * 60 * 60 * 1000) / ROUND) * ROUND).toISOString()

const m = (id: string, extra: Record<string, unknown> = {}) => ({ id, name: modelName(id), ...extra })
const codexBlocked = (reset: string | null) => [{ source: 'provider', until: reset, by: 'Weekly limit' }]

/** What the node reports now. Signed-out runtimes are not listed (the product's rule). */
export const readingFor = (run: ExampleRun | null, resetKnown: boolean): AvailableAgentRuntimesReport => {
  const until = resetKnown ? RESET_AT : null
  const open = run?.node === 'codex_open'
  const codex = {
    runtime: CODEX as const, name: 'Codex', limits: [{ name: 'Weekly', remainingPercent: open ? 62 : 0, resetsAt: until }],
    models: ['gpt-5.6-sol', 'gpt-5.6-mini', 'gpt-5.6-instant'].map((id) => m(id, open ? {} : { blocked: codexBlocked(until) })),
  }
  if (run?.node === 'only_codex') return { checkedAt: new Date().toISOString(), agentRuntimes: [codex as any] }
  return {
    checkedAt: new Date().toISOString(),
    agentRuntimes: [
      codex as any,
      { runtime: CLAUDE, name: 'Claude', limits: 'not reported', models: [m('claude-sonnet-4.5')] },
      // One provider model is blocked until the next day (shows the date in "Blocked until").
      { runtime: AUTOBYTEUS, name: 'AutoByteus', providers: [{ provider: 'Prototype Models', models: [m('mock/gpt-prototype'), m('mock/reasoning-prototype', { blocked: [{ source: 'provider', until: NEXT_DAY_AT, by: 'Provider quota' }] })] }] },
    ] as any,
  }
}

/** The reading a run's card and picker see: Codex's reset is known, except on the run of a node where only Codex is signed in. */
export const readingOf = (runId: string | null | undefined): AvailableAgentRuntimesReport => {
  const run = runOf(runId)
  if (run?.node === 'spend') return spendReport()
  return readingFor(run, run?.node !== 'only_codex')
}

// --- State of the example (browser memory only) --------------------------------------------------

export type Refusal = { outcome: import('~/types/segments').TurnFailureRefusalOutcome; reason: string | null }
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
  /** switch-model-settings-820: runs the node holds again after a continue (live: Settings locks their model). */
  live: {} as Record<string, boolean>,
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

export const launchOf = (runId: string): Launch => failureState.launch[runId] ?? runOf(runId)?.launch ?? { runtimeKind: CODEX, model: 'gpt-5.6-sol' }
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
      // token-area-687: the token area's example runs, in a folder of their own.
      data.listWorkspaceRunHistory.push({ ...entry, workspaceRootPath: SPEND_ROOT, workspaceName: SPEND_ROOT.split('/').pop(), agentDefinitions: [{ ...group, runs: SPEND_RUNS.map((run) => historyRun(template, run)) }], teamDefinitions: [] })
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
          ...data.getAgentRunResumeConfig, runId: run.runId, isActive: Boolean(failureState.live[run.runId]),
          metadataConfig: { ...data.getAgentRunResumeConfig.metadataConfig, runtimeKind: launch.runtimeKind, llmModelIdentifier: launch.model, llmConfig: launch.llmConfig ? JSON.parse(JSON.stringify(launch.llmConfig)) : null, autoExecuteTools: true },
          modelConfigEditability: failureState.live[run.runId] ? { editable: false, reason: 'RUN_ACTIVE' } : { editable: true, reason: null },
        },
      }
    }
    case 'GetAgentRunCollaboration':
      return isFailureRun(variables.runId) ? { agentRunCollaboration: null } : data
    default:
      return data
  }
}
