/**
 * Invented earlier turns, for the conversations that have history before what is shown (phone-run-screen-baseline-refresh-836).
 * Every text, time and name is made up.
 *
 * Hidden seed (no visible control), used by the next read of earlier turns:
 *   localStorage.setItem('autobyteus.design.earlierHistory.next', 'error')   // that read fails: the retry button shows
 */
const SEED_KEY = 'autobyteus.design.earlierHistory.next'

/** The rich phone run (Daily Assistant). */
const RICH_RUN_ID = 'mx-da-0001'

type Turn = readonly [ask: string, answer: string]

const RICH_TURNS: readonly Turn[] = [
  ['Which changes are going into the 1.6 release?', 'Three customer-facing changes: saved export filters, invoices in the customer’s language, and clearer import errors. The connector update ships with them.'],
  ['Who are the pilot customers for it?', 'The pilot list in the workspace has the accounts that asked for early access. I have not changed it.'],
  ['Keep the summary short when you write it.', 'Understood. One short table and the new date, with the longer notes linked.'],
]

const OTHER_TURNS: readonly Turn[] = [
  ['Start with the current state of the workspace.', 'The workspace is in order. I listed the files that matter for this task and left them unchanged.'],
  ['Note what still has to be checked.', 'Two points are open: the date in the notes and the list of recipients.'],
]

const toMessages = (runId: string, turns: readonly Turn[]) => turns.flatMap(([ask, answer], index) => {
  const at = Date.UTC(2026, 10, 5, 7, index * 4)
  return [
    { type: 'user', text: ask, timestamp: new Date(at), contextFilePaths: [], messageId: `earlier-${runId}-${index}-ask` },
    { type: 'ai', text: answer, timestamp: new Date(at + 40_000), isComplete: true, segments: [{ type: 'text', content: answer }] },
  ]
})

/** The turns before what a view shows, or null when it shows its run from the beginning. */
export const earlierTurnsOf = (context: { state: { runId: string } }): unknown[] | null => {
  if (context.state.runId === RICH_RUN_ID) return toMessages(RICH_RUN_ID, RICH_TURNS)
  // A stored run the earlier refreshes marked as longer than its window (the desktop's observation runs).
  return (context.state as { hasEarlierActiveTraceEvents?: boolean }).hasEarlierActiveTraceEvents
    ? toMessages(context.state.runId, OTHER_TURNS) : null
}

export const takeEarlierHistorySeed = (): string | null => {
  try {
    const seed = localStorage.getItem(SEED_KEY)
    if (seed) localStorage.removeItem(SEED_KEY)
    return seed
  } catch { return null }
}
