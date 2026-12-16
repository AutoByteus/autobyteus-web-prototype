import type { DecisionLaunchSource, ModelRoutingStatus } from '~/types/modelRouting'
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts'

type T = (key: any, params?: Record<string, string | number>) => string
/** A model's label in its runtime's catalog (the model menu's; the model ID until the catalog has loaded). */
type ModelLabelOf = (runtimeKind: string, llmModelIdentifier: string) => string

/** One fixed colour per runtime (UI/UX specification § Visual Language), in Decisions and Overview alike. */
export const RUNTIME_COLORS: Readonly<Record<string, string>> = {
  codex_app_server: '#2a78d6', claude_agent_sdk: '#eb6834', antigravity_cli: '#1baf7a', grok_build: '#e87ba4', deepseek_harness: '#4d6bfe', autobyteus: '#eda100',
}
export const runtimeColor = (runtimeKind: string): string => RUNTIME_COLORS[runtimeKind] ?? '#64748b'

/** The source bar's colours: the router is the emphasis, defaults quiet, an inherited launch the warm exception. */
export const SOURCE_COLORS: Readonly<Record<DecisionLaunchSource, string>> = {
  model_router: '#1e293b', agent_default: '#94a3b8', team_default: '#cbd5e1', agent_history: '#64748b', node_fallback: '#475569', inherited: '#f59e0b',
}

export const SOURCE_KEY: Readonly<Record<DecisionLaunchSource, string>> = {
  model_router: 'settings.modelRouting.source.router',
  agent_default: 'settings.modelRouting.source.agent_default',
  team_default: 'settings.modelRouting.source.team_default',
  agent_history: 'settings.modelRouting.source.agent_history',
  node_fallback: 'settings.modelRouting.source.node_fallback',
  inherited: 'settings.modelRouting.source.inherited',
}

export const shortDate = (ms: number, locale: string): string =>
  new Intl.DateTimeFormat(locale || 'en', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(ms))

const clock = (ms: number, locale: string): string =>
  new Intl.DateTimeFormat(locale || 'en', { hour: '2-digit', minute: '2-digit' }).format(new Date(ms))

/** "Today, 09:12", "Yesterday, 18:30", "Oct 24, 18:30". */
export const decisionTime = (iso: string, locale: string, t: T, now: number = Date.now()): string => {
  const ms = Date.parse(iso)
  const dayOf = (value: number) => new Date(value).toDateString()
  if (dayOf(ms) === dayOf(now)) return t('settings.modelRouting.time.today', { time: clock(ms, locale) })
  if (dayOf(ms) === dayOf(now - 86_400_000)) return t('settings.modelRouting.time.yesterday', { time: clock(ms, locale) })
  return shortDate(ms, locale)
}

/**
 * The problem line while Model Routing is on but the router cannot answer, from the server's reason code (D6); ''
 * otherwise. A runtime on its own has its full name; a blocked model is named as the model menu names it
 * (autobyteus-313 REQ-004).
 */
export const routerProblem = (
  status: ModelRoutingStatus | null, t: T, locale: string, modelLabel: ModelLabelOf = (_runtimeKind, id) => id,
): string => {
  if (!status || !status.enabled || status.active || !status.reasonCode) return ''
  const params = status.reasonParams
  const runtimeKind = params.runtime ?? status.routerLaunch?.runtimeKind ?? ''
  const runtime = agentRuntimeName(runtimeKind)
  const model = modelLabel(runtimeKind, params.model ?? status.routerLaunch?.llmModelIdentifier ?? '')
  switch (status.reasonCode) {
    case 'MODEL_BLOCKED': return params.until
      ? t('settings.modelRouting.problem.blockedUntil', { runtime, model, time: shortDate(Date.parse(params.until), locale), by: params.limit ?? '' })
      : t('settings.modelRouting.problem.blocked', { runtime, model, by: params.limit ?? '' })
    case 'MODEL_NOT_OFFERED': return t('settings.modelRouting.problem.modelMissing', { runtime, model })
    case 'RUNTIME_UNAVAILABLE': return t('settings.modelRouting.problem.runtimeMissing', { runtime })
    case 'SIGNED_OUT': return t('settings.modelRouting.problem.signedOut', { runtime })
    case 'REPORT_UNREADABLE': return t('settings.modelRouting.problem.unknown', { runtime, reason: status.reasonText ?? '' })
    default: return ''
  }
}

/** The router's own label for the kind of Task ("implementation" → "Implementation"); there is no list to manage. */
export const kindLabel = (kind: string | null, t: T): string => kind ? kind.charAt(0).toUpperCase() + kind.slice(1) : t('settings.modelRouting.kind.none')

/** An address's last segment ("/set/code_reviewer" → "code_reviewer"), as the delegation result names agents. */
export const agentName = (address: string): string => address.split('/').filter(Boolean).at(-1) ?? address

// ------------------------------------------------------------------------- model-routing-telemetry-314 (design)
/** "4 s", "38 s", "1 min 12 s", "10 min" (seconds rounded; under a second reads "1 s"). */
export const durationText = (ms: number, t: T): string => {
  const total = Math.max(1, Math.round(ms / 1000))
  const m = Math.floor(total / 60)
  const s = total % 60
  if (!m) return t('settings.modelRouting.duration.seconds', { s })
  return s ? t('settings.modelRouting.duration.minutesSeconds', { m, s }) : t('settings.modelRouting.duration.minutes', { m })
}

const withoutStop = (text: string): string => text.trim().replace(/[.。!！]\s*$/, '')
/** A runtime's or the node's own text cut to its first sentence, for one-line places. */
const firstSentence = (text: string): string => withoutStop(text.trim().split(/(?<=[.!?])\s+|(?<=[。！？])/u)[0] ?? text)
/**
 * The few words after "Router failed:" (strip, closed row, opened row): the first sentence of a runtime's own text for
 * TURN_FAILED, the reason for NOT_ACTIVE and REQUEST_ERROR, else short words for the code ("timed out", "busy" …).
 */
export const failureShort = (reason: Readonly<{ code: string; detail?: string | null }>, t: T): string => {
  const detail = reason.detail?.trim() ?? ''
  // Mid-line after a colon: lower-case a runtime sentence's first letter ("The model …" → "the model …"; no effect on Chinese).
  if (reason.code === 'TURN_FAILED' && detail) return firstSentence(detail).replace(/^\p{Lu}(?!\p{Lu})/u, (letter) => letter.toLowerCase())
  if (reason.code === 'NOT_ACTIVE' && detail) return t('settings.modelRouting.short.notAvailableBecause', { reason: firstSentence(detail) })
  if (reason.code === 'REQUEST_ERROR' && detail) return t('settings.modelRouting.short.errorBecause', { reason: firstSentence(detail) })
  return t(`settings.modelRouting.short.${reason.code}`)
}
/** What the short words above leave out (under them in an opened row only): the rest of a runtime's text, a TIME_LIMIT step; '' otherwise. */
export const failureExtra = (reason: Readonly<{ code: string; detail?: string | null }>, t: T): string => {
  const detail = reason.detail?.trim() ?? ''
  if (!['TURN_FAILED', 'NOT_ACTIVE', 'REQUEST_ERROR'].includes(reason.code)) return failureDetail(reason, t)
  const rest = detail.slice(detail.indexOf(firstSentence(detail)) + firstSentence(detail).length).replace(/^[.!?。！？]\s*/u, '').trim()
  return rest ? failureDetail({ code: reason.code, detail: rest }, t) : ''
}

/** A compact time for scanning: "10:31" today, "Yesterday", "Dec 13" (the full time is the title). */
export const compactTime = (iso: string, locale: string, t: T, now: number = Date.now()): string => {
  const ms = Date.parse(iso)
  const dayOf = (value: number) => new Date(value).toDateString()
  if (dayOf(ms) === dayOf(now)) return clock(ms, locale)
  if (dayOf(ms) === dayOf(now - 86_400_000)) return t('settings.modelRouting.time.yesterdayShort')
  return new Intl.DateTimeFormat(locale || 'en', { month: 'short', day: 'numeric' }).format(new Date(ms))
}
const TIME_LIMIT_STEPS: Readonly<Record<string, string>> = { starting: 'starting', waiting: 'waiting', answering: 'answering', 'before asking': 'beforeAsking' }
/**
 * What this occurrence adds to its code (contract B `detail`), as a sentence: a TIME_LIMIT step in the page's words, any
 * other detail as given (a runtime's or the node's own text, ending with a full stop); '' when there is none.
 */
export const failureDetail = (reason: Readonly<{ code: string; detail?: string | null }>, t: T): string => {
  const detail = reason.detail?.trim()
  if (!detail) return ''
  if (reason.code === 'TIME_LIMIT' && TIME_LIMIT_STEPS[detail]) return t(`settings.modelRouting.timeLimitStep.${TIME_LIMIT_STEPS[detail]}`)
  return /[.!?。！？)]$/.test(detail) ? detail : `${detail}.`
}

/** "Thinking: High" from a launch's settings (Claude `thinking`, Codex `reasoning_effort`); '' without one. */
export const thinkingText = (config: Readonly<Record<string, unknown>> | null | undefined, t: T): string => {
  const level = config?.thinking ?? config?.reasoning_effort
  if (typeof level !== 'string' || !level) return ''
  const known = ['low', 'medium', 'high', 'xhigh', 'max'].includes(level)
  return t('settings.modelRouting.detail.thinking', { level: known ? t(`settings.modelRouting.detail.level.${level}`) : level })
}
