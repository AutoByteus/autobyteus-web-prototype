/**
 * The card of an agent's `create_computer` call, with its Open button (phone-computers-baseline-correction-1016): it stands
 * in one invented chat on the desktop and in one on the phone, only while a Computers starting state
 * (`autobyteus.prototype.computers`) says the chat's agent made a computer.
 */
import { DESKTOP_RUN, PHONE_RUN, createComputerCall } from '~/prototype/computers/computersWorld.mjs'

const call = () => (typeof localStorage === 'undefined' ? null : createComputerCall(localStorage))
const SAID = 'I opened a computer for the pages that need a browser. You can look at its screen from the card above.'

/** The desktop's stored chat: the call and a line after it, at its end. */
export const withComputerCard = (name: string, variables: Record<string, any>, data: any): any => {
  if (name !== 'GetRunProjection' || variables.runId !== DESKTOP_RUN.runId || !data?.getRunProjection) return data
  const made = call()
  if (!made) return data
  const ts = '2026-08-22T04:04:00.000Z'
  return { ...data, getRunProjection: { ...data.getRunProjection,
    conversation: [...data.getRunProjection.conversation,
      { kind: 'tool_call', invocationId: made.invocationId, toolName: made.toolName, toolArgs: made.arguments, toolResult: made.result, ts },
      { kind: 'message', role: 'assistant', content: SAID, ts }],
    activities: [...data.getRunProjection.activities,
      { kind: 'tool', invocationId: made.invocationId, toolName: made.toolName, type: 'tool_call', status: 'success', contextText: '', arguments: made.arguments, logs: [], result: made.result, error: null, ts: Date.parse(ts) / 1000 }] } }
}

/** The phone's Activity: the call's row, with the ID of its card. */
export const withPhoneComputerActivity = (runId: string, activities: any[], at: number): any[] => {
  const made = runId === PHONE_RUN.runId ? call() : null
  return made ? [...activities, { kind: 'tool', type: 'tool_call', status: 'success', contextText: '', logs: [], error: null, ts: Math.floor(at / 1000) + 85, ...made }] : activities
}

/** The phone's chat (the conversation the store holds): the card in the agent's last answer. */
export const withPhoneComputerCard = (conversation: any): any => {
  const made = conversation?.id === PHONE_RUN.runId ? call() : null
  if (!made) return conversation
  const messages = [...conversation.messages]
  const last = messages.pop()
  return { ...conversation, messages: [...messages, { ...last, segments: [...last.segments,
    { type: 'tool_call', logs: [], error: null, ...made, status: 'success' }, { type: 'text', content: SAID }] }] }
}
