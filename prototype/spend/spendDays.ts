// token-area-687 (design): how the invented usage is spread over the days. Token Statistics and the keys' totals (spendWorld.ts) use the
// same days, so a key's total is what Token Statistics shows for the key since the day counting began.
export const DAY = 86_400_000
export const utcDay = (time: number) => Math.floor(time / DAY) * DAY
const weight = (day: number) => { const date = new Date(day); const quiet = [0, 6].includes(date.getUTCDay()) ? 0.25 : 1; return quiet * (0.35 + ((date.getUTCDate() * 7919 + date.getUTCMonth() * 104_729) % 97) / 97) }
/** Which part of its month's usage a day has. The running month's part is of what was used until today. */
export const partOf = (day: number): number => {
  const date = new Date(day), today = utcDay(Date.now())
  const first = Date.UTC(date.getUTCFullYear(), date.getUTCMonth()), last = Math.min(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1) - DAY, today)
  let sum = 0
  for (let at = first; at <= last; at += DAY) sum += weight(at)
  const month = [1, 0.84, 0.92, 0.61, 0.73, 0.55, 0.48][Math.max(0, (new Date(today).getUTCFullYear() - date.getUTCFullYear()) * 12 + new Date(today).getUTCMonth() - date.getUTCMonth())] ?? 0
  return day > today ? 0 : (weight(day) / sum) * month
}
/** What a key used in the days from one to before the other: parts of this month, and of a usual month before it. */
export const partsBetween = (from: string, to: string): { now: number; earlier: number } => {
  const today = new Date(), month = Date.UTC(today.getUTCFullYear(), today.getUTCMonth())
  const parts = { now: 0, earlier: 0 }
  for (let at = Date.parse(from); at < Date.parse(to); at += DAY) parts[at < month ? 'earlier' : 'now'] += partOf(at)
  return parts
}
/** What a key used from that day until this month began, as parts of a usual month. */
export const partsBeforeThisMonth = (from: string): number => {
  const now = new Date(), month = Date.UTC(now.getUTCFullYear(), now.getUTCMonth())
  let sum = 0
  for (let at = Date.parse(from); at < month; at += DAY) sum += partOf(at)
  return sum
}
