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
