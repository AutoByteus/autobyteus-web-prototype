import type { Evaluation, EvaluationMark, EvaluationVerdict } from '~/prototype/evaluations/evaluationsWorld.mjs'

/** evaluations-927 (design): how verdicts, marks and times look everywhere in Evaluations. */
type Tone = 'good' | 'middle' | 'bad' | 'quiet'
const VERDICT_TONE: Record<EvaluationVerdict, Tone> = { good: 'good', better: 'good', mixed: 'middle', poor: 'bad', worse: 'bad', same: 'quiet', unclear: 'quiet' }
const PILL: Record<Tone, string> = {
  good: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  middle: 'bg-amber-50 text-amber-800 ring-amber-200',
  bad: 'bg-red-50 text-red-700 ring-red-200',
  quiet: 'bg-slate-100 text-slate-700 ring-slate-200',
}
const TEXT: Record<Tone, string> = { good: 'text-emerald-700', middle: 'text-amber-700', bad: 'text-red-700', quiet: 'text-slate-800' }
export const verdictPillClass = (verdict: EvaluationVerdict) => PILL[VERDICT_TONE[verdict]]
export const verdictTextClass = (verdict: EvaluationVerdict) => TEXT[VERDICT_TONE[verdict]]

export const MARKS: Record<EvaluationMark, { icon: string; class: string }> = {
  met: { icon: 'heroicons:check-20-solid', class: 'text-emerald-600' },
  partly: { icon: 'heroicons:minus-20-solid', class: 'text-amber-600' },
  notMet: { icon: 'heroicons:x-mark-20-solid', class: 'text-red-600' },
}

type Translate = (key: any, params?: any) => string
const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString()
export const clockTime = (at: number, locale: string) => new Intl.DateTimeFormat(locale, { timeStyle: 'short' }).format(at)
export const dayOf = (at: number, locale: string) => {
  const date = new Date(at)
  return new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', ...(date.getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }) }).format(date)
}
/** In the list and on the page: today with its time, yesterday, else the day. */
export const whenOf = (at: number, locale: string, t: Translate) => {
  const now = new Date()
  if (sameDay(new Date(at), now)) return t('evaluations.when.today', { time: clockTime(at, locale) })
  if (sameDay(new Date(at), new Date(now.getTime() - 86_400_000))) return t('evaluations.when.yesterday')
  return dayOf(at, locale)
}
/** Running since: the time, and the day when it is not today (an evaluation can take many hours). */
export const sinceOf = (at: number, locale: string) => (sameDay(new Date(at), new Date()) ? clockTime(at, locale) : `${dayOf(at, locale)}, ${clockTime(at, locale)}`)
/** A version is named as the user named it, else by the day it was tested; two of one day also by the time. */
export const versionNames = (item: Evaluation, locale: string) => {
  if (item.versions) return item.versions
  const before = item.comparedWith?.at ?? 0
  const withTime = sameDay(new Date(before), new Date(item.startedAt))
  const name = (at: number) => (withTime ? `${dayOf(at, locale)}, ${clockTime(at, locale)}` : dayOf(at, locale))
  return { before: name(before), now: name(item.startedAt) }
}
