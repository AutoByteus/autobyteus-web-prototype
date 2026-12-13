/**
 * switch-model-settings-820 (design): the Model Router's automatic switch at a usage limit (autobyteus-646/675), on a
 * running delegated copy, scripted beneath the UI as the node's timeline.
 *
 * Optional hidden starting state (no visible control): the copy is running on a runtime that is close to its limit.
 *   localStorage['autobyteus.prototype.runningCopies'] = 'worker-team-review-001'   (the product review team copy runs)
 *   localStorage['autobyteus.design.usageLimitSoon'] = 'worker-team-review-researcher-001'
 * About 20 seconds after the page loads, the copy's runtime reports its usage limit and the router moves it to another
 * runtime (time and the node cause the change; nothing on the page triggers it). The node then reports the changed row
 * (autobyteus-820 REQ-001), so every Settings view that shows the copy follows at once (REQ-002/003): the new runtime and
 * model, the router's reason, "Model Router · runtime switch", and no "View decision" (REQ-010).
 */
import { reactive } from 'vue'
import type { RunMemberNode } from '~/utils/runSettings/runMemberTree'
import { runningCopyIds } from '~/prototype/delegated-copy-tasks/delegatedCopyTasksFixture'

const SEED_KEY = 'autobyteus.design.usageLimitSoon'
const AFTER_MS = 20_000

/** Illustrative: what the router chose and its reason (the router writes the reason; this one is invented). */
const SWITCH_TO = {
  runtimeKind: 'codex_app_server',
  llmModelIdentifier: 'gpt-5.6-sol',
  reason: 'AutoByteus reached its usage limit; Codex has room and suits review work.',
}

const switched = reactive<Record<string, typeof SWITCH_TO>>({})

const seededRunIds = (): string[] => {
  try { return String(localStorage.getItem(SEED_KEY) ?? '').split(',').map((id) => id.trim()).filter(Boolean) } catch { return [] }
}

export const installUsageLimitSwitch = (): void => {
  const ids = seededRunIds()
  if (!ids.length) return
  window.setTimeout(() => {
    const running = new Set(runningCopyIds())
    for (const id of ids) {
      // Only a running copy works, so only a running copy reaches a limit (its Team copy's id or its own).
      const teamRunId = id.replace(/-[a-z]+-\d+$/, '-001')
      if (running.has(id) || running.has(teamRunId)) switched[id] = SWITCH_TO
    }
  }, AFTER_MS)
}

const agentRunIdOf = (node: RunMemberNode): string => node.agentRunId ?? node.key.slice(node.key.indexOf('@') + 1)

/** The rows as the node reports them after the switch: the copy's new launch and the router as its source. */
export const withUsageLimitSwitches = (rows: readonly RunMemberNode[]): readonly RunMemberNode[] => {
  if (!Object.keys(switched).length) return rows
  const visit = (node: RunMemberNode): RunMemberNode => {
    const children = node.children.map(visit)
    const to = node.kind === 'agent' ? switched[agentRunIdOf(node)] : undefined
    if (!to) return children.some((child, index) => child !== node.children[index]) ? Object.freeze({ ...node, children: Object.freeze(children) }) : node
    const values = { ...node.values, runtimeKind: to.runtimeKind, llmModelIdentifier: to.llmModelIdentifier, llmConfig: null }
    return Object.freeze({
      ...node, values, children: Object.freeze(children), launchNotes: Object.freeze([]),
      sourceKey: 'model_router' as const, chooser: undefined,
      // A switch's decision is not in the decision log, so there is no "View decision" (REQ-010).
      routing: { decision: null, taskKind: 'runtime switch', reason: to.reason },
    })
  }
  return rows.map(visit)
}
