// token-area-687 (design): usage in a period of UTC days (data contract C-6). The rows are split by runtime, model, billing and key.
import type { RuntimeModelUsage, UsageFigures, UsageMoney, UsagePart } from '~/types/usageFigures';

export type TokenUsageAnalyticsRangePreset = 'THIS_MONTH' | 'LAST_MONTH' | 'LAST_3_MONTHS' | 'LAST_12_MONTHS' | 'CUSTOM';
export type TokenUsageAnalyticsMetric = 'TOKENS' | 'SPEND';
export type TokenUsageAnalyticsGrouping = 'RUNTIME_MODEL' | 'RUNTIME' | 'PROVIDER' | 'ORGANIZATION' | 'MODEL';

export interface TokenUsageAnalyticsRow extends RuntimeModelUsage { provider: string; modelKey: string }
export interface TokenUsageAnalyticsBucket extends UsageMoney { bucketStart: string; bucketEndExclusive: string; tokens: number }
export interface TokenUsageAnalyticsResult {
  appliedRange: { preset: TokenUsageAnalyticsRangePreset; startTime: string; endTimeExclusive: string };
  coverage: { status: 'FULL' | 'PARTIAL' | 'UNAVAILABLE'; coverageStart: string };
  appliedFilters: { runtimeKind: string | null; providerKey: string | null; modelKey: string | null };
  figures: Omit<UsageFigures, 'runtimeModels'> & { runtimeModels: TokenUsageAnalyticsRow[]; partTokens: Partial<Record<UsagePart, number>> };
  /** Set when the period starts before it was recorded how usage was paid: the day that is recorded from. */
  countsFrom: string | null;
  trendBuckets: TokenUsageAnalyticsBucket[];
  filterOptions: { runtimeKinds: string[]; providers: { key: string; displayName: string }[]; models: { key: string; displayName: string }[] };
}

export interface TokenUsageAnalyticsSelection {
  rangePreset: TokenUsageAnalyticsRangePreset;
  startDate: string;
  endDate: string;
  runtimeKind: string | null;
  providerKey: string | null;
  modelKey: string | null;
}
