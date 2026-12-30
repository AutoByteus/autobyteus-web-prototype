/**
 * The computer's Activity with a call in every ended state and two memory compactions (phone-activity-details-baseline-
 * correction-1047): the same invented calls as the phone's Daily Assistant (`prototype/source-observation/mobile-world.mjs`),
 * in one stored chat (Research Assistant, "Compare current navigation states"), its cards and its Activity alike.
 *
 * Only while the starting state asks for it (no visible control), so that the chat every other design shows stays as it is:
 *   localStorage.setItem('autobyteus.prototype.runActivity', 'examples')
 */
import { DESKTOP_RUN } from '~/prototype/computers/computersWorld.mjs'
import { RICH_RUN_ID, activitiesFor } from '~/prototype/source-observation/mobile-world.mjs'

const wanted = (): boolean => typeof localStorage !== 'undefined' && localStorage.getItem('autobyteus.prototype.runActivity') === 'examples'

export const withDesktopRunActivity = (name: string, variables: Record<string, any>, data: any): any => {
  if (name !== 'GetRunProjection' || variables.runId !== DESKTOP_RUN.runId || !data?.getRunProjection || !wanted()) return data
  // The run is a stored one: no call of it still runs.
  const activities = (activitiesFor({ id: RICH_RUN_ID }, Date.now()) as any[]).filter((item) => item.status !== 'executing')
  const cards = activities.filter((item) => item.kind === 'tool').map((item) => (
    { kind: 'tool_call', invocationId: item.invocationId, toolName: item.toolName, toolArgs: item.arguments, toolResult: item.result, toolError: item.error, ts: item.ts }))
  return { ...data, getRunProjection: { ...data.getRunProjection,
    conversation: [...data.getRunProjection.conversation, ...cards], activities: [...data.getRunProjection.activities, ...activities] } }
}
