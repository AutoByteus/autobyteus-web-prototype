/**
 * Settings → Model Routing → "Agent runtimes now": the node's answer to "what can run here now", exactly as
 * `list_available_agent_runtimes` returns it (GraphQL `availableAgentRuntimes`, one JSON value).
 */

/** A runtime or provider value that could not be read, with its short reason. */
export type UnknownText = `unknown: ${string}`

export interface UsageLimitView {
  /** What it covers and its window: "Weekly", "Claude and GPT models · weekly". */
  name: string
  remainingPercent: number | null
  /** ISO-8601. */
  resetsAt: string | null
}

/** One limit that blocks (token-area-687, data contract C-10): the owner's budget or the provider's own. */
export interface LimitBlock {
  source: 'your_budget' | 'provider'
  until: string | null
  /** The provider's limit by name, or its reason; absent for your budget. */
  by?: string
}

/** What this node spent this month on the key a runtime or provider uses, with the key's label; `unknown: <reason>` when it could not be read. */
export type OrganizationSpendView = (import('~/types/usageFigures').OrganizationSpend & { label: string }) | UnknownText

export interface AvailableModel {
  id: string
  name: string
  contextTokens?: number
  /** Present on focused runtime reports. */
  settings?: Array<{ name: string; type: string; values?: unknown[]; default?: unknown; minimum?: number; maximum?: number; description?: string }>
  /** Every limit that blocks it now; absent when none does. */
  blocked?: LimitBlock[]
}

export interface ExternalAgentRuntimeEntry {
  accountIdentityId?: string
  runtime: 'codex_app_server' | 'claude_agent_sdk' | 'antigravity_cli' | 'grok_build' | 'deepseek_harness'
  name: string
  signIn?: 'not checked'
  limits: UsageLimitView[] | 'not reported' | UnknownText
  limitsNote?: string
  /** DeepSeek Harness: the key it calls with. */
  spend?: OrganizationSpendView
  models: AvailableModel[] | UnknownText
}

export interface AutoByteusProviderEntry {
  provider: string
  balance?: string
  spend?: OrganizationSpendView
  blocked?: LimitBlock[]
  limits?: 'not reported' | UnknownText
  /** `unknown: <reason>`: a custom endpoint whose models could not be read now. */
  models: AvailableModel[] | UnknownText
}

export interface AutoByteusEntry {
  runtime: 'autobyteus'
  name: 'AutoByteus'
  providers: AutoByteusProviderEntry[]
}

export type AvailableAgentRuntimeEntry = ExternalAgentRuntimeEntry | AutoByteusEntry

export interface AvailableAgentRuntimesReport {
  checkedAt: string
  agentRuntimes: AvailableAgentRuntimeEntry[]
}
