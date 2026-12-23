// token-area-687 (design): the words and numbers of usage and cost. The Token tab and Token Statistics use only these, so
// the same fact reads the same everywhere. Numbers follow the app's language.
import { computed } from 'vue';
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts';
import { useLocalization } from '~/composables/useLocalization';
import type { RuntimeModelUsage, UsageFigures, UsageMoney, UsagePart } from '~/types/usageFigures';

const PARTS: UsagePart[] = ['uncachedInput', 'cacheRead', 'cacheWrite5m', 'cacheWrite1h', 'cacheWrite', 'output', 'thinking'];

export type MoneyKind = 'billed' | 'subscription' | 'unknown';
export interface MoneyFigure { kind: MoneyKind; amount: number }
/** The kinds of money that are there, in their fixed order. They are never added. */
export const moneyFigures = (money: UsageMoney): MoneyFigure[] => ([
  ['billed', money.billedCost], ['subscription', money.unbilledApiPriceCost], ['unknown', money.otherCost],
] as const).flatMap(([kind, amount]) => (amount === null || amount === undefined ? [] : [{ kind, amount }]));

/** What the rows of a group are together; each kind of money by itself. */
export const groupFigures = (rows: readonly RuntimeModelUsage[]): Omit<UsageFigures, 'runtimeModels'> => {
  const sum = (list: readonly RuntimeModelUsage[], value: (row: RuntimeModelUsage) => number) => list.reduce((total, row) => total + value(row), 0);
  const cost = (billing: RuntimeModelUsage['billing']) => { const paid = rows.filter((row) => row.billing === billing && row.cost !== null); return paid.length ? sum(paid, (row) => row.cost!) : null; };
  const reported = rows.filter((row) => row.cacheReadRate !== null);
  return {
    latestRuntimeModelKey: null, billedCost: cost('per_token'), unbilledApiPriceCost: cost('subscription'), otherCost: cost('unknown'),
    unpricedTokens: sum(rows.filter((row) => row.priceStatus === 'no_price'), (row) => row.inputTokens + row.outputTokens),
    calls: sum(rows, (row) => row.calls), inputTokens: sum(rows, (row) => row.inputTokens), outputTokens: sum(rows, (row) => row.outputTokens), thinkingTokens: sum(rows, (row) => row.parts.thinking?.tokens ?? 0),
    cacheReadRate: reported.length ? sum(reported, (row) => row.parts.cacheRead?.tokens ?? 0) / (sum(reported, (row) => row.inputTokens) || 1) : null, cacheState: reported[0]?.cacheState ?? rows[0]?.cacheState ?? 'unknown',
    ownRunCount: 0, delegatedRunCount: 0,
  };
};

export const useUsageFormat = () => {
  const { t: translate, resolvedLocale } = useLocalization();
  /** Chinese writes no space between a shortened number and its measure word: 1990万个, but 9,100 个. */
  const t: typeof translate = (...text) => translate(...text).replace(/([万亿]) 个/g, '$1个');
  const locale = computed(() => String(resolvedLocale.value || 'en'));
  const number = (value: number) => new Intl.NumberFormat(locale.value).format(value);
  /** 12.4M, 233M: three digits; exact below ten thousand. */
  const short = (value: number) => (Math.abs(value) < 10_000 ? number(value) : new Intl.NumberFormat(locale.value, { notation: 'compact', maximumSignificantDigits: 3 }).format(value));
  const percent = (value: number) => new Intl.NumberFormat(locale.value, { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);
  /** US dollars, cents; a smaller amount says that it is below one cent. */
  const money = (value: number) => {
    const dollars = (amount: number) => new Intl.NumberFormat(locale.value, { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' }).format(amount);
    return value > 0 && value < 0.01 ? `<${dollars(0.01)}` : dollars(value);
  };
  /** A price per million tokens: $3.00, $0.028. */
  const price = (value: number) => new Intl.NumberFormat(locale.value, { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(value);

  /** A UTC day; one of another year has its year. */
  const day = (iso: string) => new Intl.DateTimeFormat(locale.value, { month: 'short', day: 'numeric', ...(new Date(iso).getUTCFullYear() === new Date().getUTCFullYear() ? {} : { year: 'numeric' }), timeZone: 'UTC' }).format(new Date(iso));

  const isEarlier = (row: RuntimeModelUsage) => !row.modelDisplayName;
  const modelName = (row: RuntimeModelUsage) => row.modelDisplayName || t('usage.earlier.name');
  /** "Billed to “Company”", "Subscription": how the calls were paid. */
  const paidBy = (row: RuntimeModelUsage) => [row.key ? row.key.label ? t('usage.billedTo', { label: row.key.label }) : t('usage.billedToRemoved') : t(`usage.billing.${row.billing}`)];
  const source = (row: RuntimeModelUsage) => (isEarlier(row) ? t('usage.earlier.line').split(' · ') : [agentRuntimeName(row.runtimeKind), ...paidBy(row)]);
  /** Hits without a rate: only some calls of a summed old row reported the cache. */
  const cacheHit = (row: Pick<RuntimeModelUsage, 'cacheReadRate' | 'cacheState'> & Partial<Pick<RuntimeModelUsage, 'parts'>>) => (row.cacheReadRate !== null
    ? percent(row.cacheReadRate) : row.cacheState === 'unsupported_or_local' ? '—' : t(row.parts?.cacheRead ? 'usage.partlyReported' : 'usage.notReported'));
  /** The row's cost, muted when it was not billed. The line below the model says how it was paid. */
  const cost = (row: RuntimeModelUsage): { text: string; note: string; muted: boolean } => {
    if (row.priceStatus === 'local') return { text: t('usage.noBill'), note: '', muted: true };
    if (row.cost === null) return { text: t('usage.noPrice'), note: '', muted: true };
    return { text: money(row.cost), muted: row.billing !== 'per_token', note: row.priceStatus === 'partly_priced' ? t('usage.partlyPriced') : '' };
  };
  /** Without a report of the cache nobody knows that input was not cached. Some calls of a summed old row reported it: then this is the rest. */
  const inputLabel = (row: RuntimeModelUsage) => t(row.cacheReadRate !== null ? 'usage.part.uncachedInput' : row.parts.cacheRead ? 'usage.part.otherInput' : 'usage.input');
  const parts = (row: RuntimeModelUsage) => PARTS.flatMap((part) => {
    const figures = row.parts[part];
    if (!figures) return [];
    const inOutput = part === 'thinking';
    const none = row.priceStatus === 'local' ? '—' : t('usage.noPrice');
    return [{
      part, label: part === 'uncachedInput' ? inputLabel(row) : t(`usage.part.${part}`), tokens: number(figures.tokens), inOutput,
      price: inOutput ? '' : figures.unitPrice === 'varies' ? t('usage.priceVaries') : figures.unitPrice === null ? none : price(figures.unitPrice),
      cost: inOutput ? t('usage.inOutput') : figures.cost === null ? none : money(figures.cost),
    }];
  });
  /** What the figures include beside the run or the members. */
  const included = (delegated: number) => (delegated ? t(delegated === 1 ? 'usage.includesOne' : 'usage.includes', { count: number(delegated) }) : '');
  return { t, locale, number, short, percent, money, price, day, isEarlier, modelName, paidBy, source, cacheHit, cost, parts, included };
};
