// spend-budgets-937 (design), on token-area-687: the words of a key's spend and its budget. The Key Vault, Runtimes and the conversation say it with these.
import { useUsageFormat } from './usageFormatting';
import { BUDGET_MAX } from '~/types/usageFigures';

export const useSpendFormat = () => {
  const { t, locale, short, money, day } = useUsageFormat();
  /** $200, $163.20: whole dollars without cents. */
  const amount = (value: number) => (Number.isInteger(value)
    ? new Intl.NumberFormat(locale.value, { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(value) : money(value));
  /** `2027-01`: "January 2027", or "January" where the year is plain. */
  const month = (value: string, year = true) => new Intl.DateTimeFormat(locale.value, { month: 'long', ...(year ? { year: 'numeric' } : {}), timeZone: 'UTC' }).format(new Date(`${value}-01T00:00:00Z`));
  /** "$4.00 left"; "$0.42 over" when running calls went over the budget. */
  const leftText = (left: number) => (left <= -0.005 ? t('spend.over', { amount: money(-left) }) : t('spend.left', { amount: money(Math.max(0, left)) }));
  /** What was typed as dollars, or null: 0, 200, 200.50, 1,000, $50. Never guesses what a comma means. */
  const readAmount = (typed: string): number | null => {
    const text = typed.replace(/[\s$]/g, '');
    if (!/^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/.test(text)) return null;
    const value = Number(text.replace(/,/g, ''));
    return value <= BUDGET_MAX ? value : null;
  };
  return { t, short, money, amount, day, month, leftText, readAmount };
};
