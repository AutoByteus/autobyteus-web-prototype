/**
 * token-area-baseline-refresh-687: the node's answers to what Settings → Agent Runtimes and the failed-turn card ask about a runtime's
 * accounts, in the shapes the app reads. The accounts are accountsWorld.ts, the sign-ins signIns.ts; the rows' versions and updates come
 * from prototype/source-observation/node-settings-fixtures.mjs. Nothing is signed in, contacted or stored outside this browser.
 */
import { accountRows, activeIdentityOf, change, identitiesOf, keepsAccounts, modeOf, recheckAccounts, runningOn, seedOf } from './accountsWorld'
import { clearFinishedSignIn, endSignIn, operationOf, startSignIn } from './signIns'

const FAILED = 'ACCOUNT_ACTION_FAILED'

/** The page checks when it opens; only a later check (Check again) finds what the starting state says a new reading would find. */
let checks = 0

/** An `AgentRuntimes` answer with each runtime's accounts, its running or finished sign-in, and its running agents. */
export const withRuntimeAccounts = (data: any): any => !Array.isArray(data?.agentRuntimes) ? data : {
  ...data,
  agentRuntimes: data.agentRuntimes.map((row: any) => {
    const kind = row.runtimeKind
    // First: a sign-in that has just ended changes the accounts.
    const signIn = operationOf(kind)
    return {
      ...row, accountsMode: modeOf(kind), accounts: accountRows(kind, row.accounts[0].state), operation: row.operation ?? signIn,
      runningAgentCount: Math.max(row.runningAgentCount, runningOn(kind)),
    }
  }),
}
/** An `AvailableAgentRuntimes` report also says whose limits it read. */
export const withAccountIdentity = (report: any): any => !Array.isArray(report?.agentRuntimes) ? report : {
  ...report,
  agentRuntimes: report.agentRuntimes.map((entry: any) => {
    const identity = keepsAccounts(entry.runtime) ? activeIdentityOf(entry.runtime) : null
    return identity ? { ...entry, accountIdentityId: identity } : entry
  }),
}

/** What the node does with a switch, from the desktop's page or from the phone. */
export const useAccount = (kind: string, id: string): { code: string | null; workingAgentsStopped?: number; agentsNotStopped?: number } => change(kind, (entry) => {
  const item = entry.accounts.find((one) => one.id === id)
  const before = entry.accounts.find((one) => one.id === entry.active)
  if (!item || seedOf() === 'fails') return { code: FAILED }
  // The account's program is asked first: one that is not signed in, or could not be read, is not switched to.
  if (item.next) { item.state = item.next; delete item.next }
  if (item.state !== 'SIGNED_IN') return { code: item.state === 'SIGNED_OUT' ? 'ACCOUNT_NOT_SIGNED_IN' : 'ACCOUNT_SIGN_IN_UNREADABLE' }
  entry.active = id
  const working = before?.working ?? 0
  const notStopped = Math.min(working, seedOf() === 'not_stopped' ? 2 : seedOf() === 'not_stopped_one' ? 1 : 0)
  if (before) before.working = notStopped
  if (entry.running !== undefined) entry.running = notStopped
  return { code: null, workingAgentsStopped: working - notStopped, agentsNotStopped: notStopped }
})
const remove = (kind: string, id: string) => change(kind, (entry) => {
  if (id === 'default' || id === entry.active || seedOf() === 'fails') return { code: FAILED }
  if (entry.accounts.find((one) => one.id === id)?.working) return { code: 'ACCOUNT_AGENTS_NOT_STOPPED' }
  entry.accounts = entry.accounts.filter((one) => one.id !== id)
  return { code: null }
})

const RESULT = { __typename: 'AgentRuntimeAccountResult', code: null, accountId: null }
/** The answer to an account request, with the time it takes; null: the request is not one of these. */
export const runtimeAccountsAnswer = (name: string, variables: Record<string, any>, scenario: string): { data: any; delayMs: number } | null => {
  const { runtimeKind: kind, accountId: id } = variables
  switch (name) {
    case 'AgentRuntimeAccountIdentities': return { data: { agentRuntimeAccountIdentities: identitiesOf(kind) }, delayMs: 60 }
    case 'UseAgentRuntimeAccount': return { data: { useAgentRuntimeAccount: { ...RESULT, workingAgentsStopped: null, agentsNotStopped: null, ...useAccount(kind, id) } }, delayMs: 700 }
    case 'RemoveAgentRuntimeAccount': return { data: { removeAgentRuntimeAccount: { ...RESULT, ...remove(kind, id) } }, delayMs: 450 }
    case 'AddAgentRuntimeAccount':
    case 'StartAgentRuntimeSignIn': {
      const code = seedOf() === 'fails' ? FAILED : null
      if (!code) startSignIn(kind, name === 'AddAgentRuntimeAccount' ? null : id, scenario)
      return { data: { [name === 'AddAgentRuntimeAccount' ? 'addAgentRuntimeAccount' : 'startAgentRuntimeSignIn']: { ...RESULT, code } }, delayMs: 120 }
    }
    case 'EndAgentRuntimeSignIn': endSignIn(kind); return { data: { endAgentRuntimeSignIn: RESULT }, delayMs: 120 }
    // The rows' own check is the fixtures'; here it only reads the accounts anew and clears a finished sign-in.
    case 'CheckAgentRuntimes': clearFinishedSignIn(); checks += 1; if (checks > 1) setTimeout(recheckAccounts, 1500); return null
    default: return null
  }
}
