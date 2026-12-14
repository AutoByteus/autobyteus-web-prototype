/**
 * UI reference simulation of what lies beneath the phone's run screen (phone-run-screen-baseline-refresh-836): the node
 * taking a message, the run answering, a Stop, and the run's stream losing its node. Every text is invented.
 *
 * - Send: the message waits in the pending tray, then is a row; the run is Running (Stop shows), then answers and is Idle.
 * - Stop: the source's own Stop owner (services/runInterrupt) marks "Stopping…"; the run is Idle 1.5 s later.
 *
 * Hidden seeds (no visible control), starting facts of the node or its connection:
 *   localStorage.setItem('autobyteus.design.send.next', 'not_sent' | 'unknown')   // the next message does not arrive
 *   localStorage.setItem('autobyteus.design.stop.next', 'not_sent' | 'refused')   // the next Stop fails
 *   localStorage.setItem('autobyteus.design.stream', 'not_reachable' | 'recovery_exhausted')  // the opened run's stream
 */
import { watch } from 'vue'
import { useActiveContextStore } from '~/stores/activeContextStore'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { useAgentRunStore } from '~/stores/agentRunStore'
import { useAgentTeamRunStore } from '~/stores/agentTeamRunStore'
import { useAgentRunStreamReachabilityStore } from '~/stores/agentRunStreamReachabilityStore'
import { useTeamStreamRecoveryStore } from '~/stores/teamStreamRecoveryStore'
import { isFailureRun } from '~/prototype/turn-failure/turnFailureFixture'
import { answerExampleRun } from '~/prototype/turn-failure/turnFailureSimulation'
import { runInterrupt } from '~/services/runInterrupt/runInterrupt'
import { AgentStatus } from '~/types/agent/AgentStatus'
import { isMobileRemoteAccessRuntime } from '~/utils/remoteAccess/mobileRuntime'
import { targetDisplayName } from '~/utils/workspace/targetDisplayName'

const REPLY = 'Noted. I will take that into account and report back here when it is done.'
// phone-fold-composer-836: long enough to fold the box and reach Stop while the run works.
const RUN_MS = 20000

const read = (key: string): string | null => {
  try { return localStorage.getItem(key) } catch { return null }
}
const take = (key: string): string | null => {
  const value = read(key)
  if (value) localStorage.removeItem(key)
  return value
}
const pause = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))

/** The turn each run is on: a Stop or a newer message ends the one before. */
const turns = new Map<string, number>()
let sent = 0

/** One message into an open run, as the node takes it and the run answers it. */
const deliver = async (context: any, content: string, paths: readonly unknown[]) => {
  const text = content.trim()
  if (!text && !paths.length) return
  const runId = context.state.runId
  const files = [...paths]
  const message = { type: 'user' as const, text, timestamp: null as Date | null, contextFilePaths: files, messageId: `sent-${runId}-${++sent}` }
  const failure = take('autobyteus.design.send.next')
  context.messageNotDelivered = null
  context.requirement = ''
  context.contextFilePaths = []
  context.submissionPending = true
  context.state.pendingMessages = [...context.state.pendingMessages, message]
  context.state.markEventMonitorPresentationChanged()
  await pause(800)
  context.submissionPending = false
  context.state.pendingMessages = context.state.pendingMessages.filter((entry: any) => entry.messageId !== message.messageId)
  if (failure === 'not_sent' || failure === 'unknown') {
    context.requirement = content
    context.contextFilePaths = files
    context.messageNotDelivered = failure
    context.state.markEventMonitorPresentationChanged()
    return
  }
  context.state.conversation.messages.push({ ...message, timestamp: new Date() })
  context.state.markEventMonitorPresentationChanged()
  const turn = (turns.get(runId) ?? 0) + 1
  turns.set(runId, turn)
  context.state.currentStatus = AgentStatus.Running
  await pause(RUN_MS)
  if (turns.get(runId) !== turn) return
  context.state.conversation.messages.push({ type: 'ai', text: REPLY, timestamp: new Date(), isComplete: true, segments: [{ type: 'text', content: REPLY }] })
  context.state.currentStatus = AgentStatus.Idle
  context.state.markEventMonitorPresentationChanged()
}

/** The node's answer to a Stop: the turn ends and the run is Idle a moment later, or the Stop fails. */
const stopRun = async (context: any) => {
  const failure = take('autobyteus.design.stop.next')
  if (failure === 'not_sent') { await pause(600); return { kind: 'not_sent' as const } }
  if (failure === 'refused') { await pause(900); return { kind: 'refused' as const, detail: 'The runtime did not accept the stop (invented).' } }
  const runId = context.state.runId
  turns.set(runId, (turns.get(runId) ?? 0) + 1)
  window.setTimeout(() => { context.state.currentStatus = AgentStatus.Idle }, 1500)
  return { kind: 'accepted' as const }
}

export const installPhoneRunSimulation = (): void => {
  // The desktop keeps its own scripted paths.
  if (!isMobileRemoteAccessRuntime()) return
  const active: any = useActiveContextStore()
  const agentRun = useAgentRunStore()
  const teamRun: any = useAgentTeamRunStore()
  const contexts = useAgentContextsStore()

  const standaloneSend = agentRun.sendUserInputAndSubscribe.bind(agentRun)
  agentRun.sendUserInputAndSubscribe = async (...args: any[]) => {
    const context = contexts.activeRun as any
    // A failed-turn example run answers from its own stored transcript; a new run is launched by the source's path.
    if (!context || isFailureRun(context.state.runId) || context.state.runId.startsWith('temp-')) return (standaloneSend as any)(...args)
    void deliver(context, String(context.requirement || ''), context.contextFilePaths)
  }
  teamRun.sendMessageToFocusedMember = async (content: string, paths: readonly unknown[]) => {
    const context = active.activeWorkspaceTarget?.context
    if (!context) return
    // An example member with a failed turn answers from its stored transcript, which also holds its status.
    if (isFailureRun(context.state.runId)) {
      const text = content.trim()
      context.requirement = ''
      context.contextFilePaths = []
      if (text) void answerExampleRun(context.state.runId, context, text)
      return
    }
    void deliver(context, content, paths ?? [])
  }
  active.interruptGeneration = () => {
    const target = active.activeWorkspaceTarget
    const context = target?.context
    if (!context || context.state.currentStatus !== AgentStatus.Running) return
    return runInterrupt({ context, agentName: targetDisplayName(target), interrupt: () => stopRun(context) })
  }

  // The stream of the opened run, as the node's connection left it.
  watch(() => {
    const target = active.activeWorkspaceTarget
    return target ? [target.context.state.runId, target.kind] : null
  }, () => {
    const seed = read('autobyteus.design.stream')
    const target = active.activeWorkspaceTarget
    if (!seed || !target) return
    if (seed === 'not_reachable') useAgentRunStreamReachabilityStore().markNotReachable(target.context.state.runId)
    if (seed === 'recovery_exhausted' && target.kind === 'standalone_team_member') {
      useTeamStreamRecoveryStore().states = { [target.team.rootRunId]: 'exhausted' }
    }
  }, { immediate: true })
}
