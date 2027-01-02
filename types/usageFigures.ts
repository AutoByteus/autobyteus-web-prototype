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
  /** Who paid. null: no organization this node knows. `unreadable`: it is in another node's Key Vault, which can't be reached now, so its name isn't known. */
  organization: { id: string; label: string | null; state: 'named' | 'removed' | 'unreadable' } | null;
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

// spend-budgets-937 (design): a month is a calendar month in UTC, `2027-01`. The names are the data contract's.

/** An amount the owner set. Agents stop when `stopWhenLeftUsd` is left (0: when the budget is used up). */
export interface OrganizationBudget { budgetUsd: number; stopWhenLeftUsd: number }
/** `near`: 80 % of what may be spent. `reached`: agents stop. */
export type BudgetState = 'below' | 'near' | 'reached';
/** One organization in one month: the Spending tab, the stop, the notice and Runtimes all have this shape. */
export interface OrganizationSpend {
  month: string;
  spentUsd: number;
  /** The month's own budget, else the monthly one; null: no limit. `leftUsd` is below 0 when running calls went over it. */
  budget: (OrganizationBudget & { leftUsd: number; state: BudgetState }) | null;
}
/** What the Spending tab shows and its form edits. */
export interface OrganizationSpending {
  id: string;
  /** As everywhere, such as `provider.anthropic.api-key`. */
  keyring: string;
  label: string;
  /** Every month takes it over. */
  monthlyBudget: OrganizationBudget | null;
  /** This month's own, which replaces the monthly one in this month only. */
  singleMonthBudget: OrganizationBudget | null;
  /** In the order of `VaultSpending.months`. */
  months: OrganizationSpend[];
}
/** The Key Vault's Spending tab, all months in one answer, newest first; the first is this month. */
export interface VaultSpending {
  months: { month: string; /** The day counting began, when it began inside this month. */ countsFrom: string | null; /** Tokens of these organizations without a price: in no amount. */ unpricedTokens: number }[];
  organizations: OrganizationSpending[];
}

/** The largest budget the node takes. */
export const BUDGET_MAX = 1_000_000;
