// token-area-687 (design): usage and cost as the node reports them, one row per runtime and model (data-contract.md C-5, C-8 to C-10).
// The page adds nothing up: every total comes with the summary.

/** How the calls of a row were paid. */
export type UsageBilling = 'per_token' | 'subscription' | 'local' | 'unknown';
export type UsagePriceStatus = 'priced' | 'partly_priced' | 'no_price' | 'local';
export type UsageCacheState = 'positive' | 'zero_reported' | 'not_reported' | 'unsupported_or_local' | 'unknown';

/** The parts of a row. Cache writes the runtime does not split stay in `cacheWrite`; thinking is part of the output. */
export type UsagePart = 'uncachedInput' | 'cacheRead' | 'cacheWrite5m' | 'cacheWrite1h' | 'cacheWrite' | 'output' | 'thinking';
export interface UsagePartFigures {
  tokens: number;
  /** US dollars; null when the part has no price. */
  cost: number | null;
  /** Dollars per million tokens. `varies`: the price changed between calls. null: no price. */
  unitPrice: number | 'varies' | null;
}

export interface RuntimeModelUsage {
  runtimeModelKey: string;
  runtimeKind: string;
  /** Empty: usage from before it was recorded per runtime and model. */
  modelDisplayName: string;
  billing: UsageBilling;
  /** null: no key this node knows. `unreadable`: the key is in another node's Key Vault, which can't be reached now, so its name isn't known. */
  key: { id: string; label: string | null; state: 'named' | 'removed' | 'unreadable' } | null;
  calls: number;
  inputTokens: number;
  outputTokens: number;
  cacheReadRate: number | null;
  cacheState: UsageCacheState;
  parts: Partial<Record<UsagePart, UsagePartFigures>>;
  cost: number | null;
  priceStatus: UsagePriceStatus;
  missingPriceReasons: ('model_not_found' | 'no_public_price')[];
}

/** The three kinds of money. They are never added to each other. */
export interface UsageMoney {
  billedCost: number | null;
  unbilledApiPriceCost: number | null;
  otherCost: number | null;
  unpricedTokens: number;
}

export interface UsageFigures extends UsageMoney {
  runtimeModels: RuntimeModelUsage[];
  latestRuntimeModelKey: string | null;
  calls: number;
  inputTokens: number;
  outputTokens: number;
  thinkingTokens: number;
  cacheReadRate: number | null;
  cacheState: UsageCacheState;
  ownRunCount: number;
  delegatedRunCount: number;
}

// spend-budgets-937 (design): a key's budget is for one calendar month (UTC), `2027-01`.

/** The budget that counts this month. Agents stop using the key when `stopWhenLeftUsd` is left (0: when it is used up). */
export interface KeyBudget {
  amountUsd: number;
  stopWhenLeftUsd: number;
  /** An earlier month: nothing was set this month, so that month's budget still counts. */
  setInMonth: string;
}
/** `near`: 80 % of what may be spent. `reached`: agents stop using the key. */
export type BudgetState = 'no_budget' | 'below' | 'near' | 'reached';
/** What this node spent on one key this month. */
export interface KeySpend {
  spentUsd: number;
  budget: KeyBudget | null;
  /** The budget minus what was spent, below 0 when running calls went over it; null without a budget. */
  leftUsd: number | null;
  state: BudgetState;
}
/** The Key Vault's Spending tab, all months in one answer, newest first; the first is this month. */
export interface VaultSpending {
  months: { month: string; /** The day counting began, when it began inside this month. */ countsFrom: string | null; /** Tokens of these keys without a price: in no amount. */ unpricedTokens: number }[];
  keys: { keyId: string; current: KeySpend; previousMonths: { month: string; spentUsd: number; budgetUsd: number | null }[] }[];
}

/** The largest budget the node takes. */
export const BUDGET_MAX = 1_000_000;
