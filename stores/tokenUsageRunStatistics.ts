import { defineStore } from 'pinia';
import { getApolloClient } from '~/utils/apolloClient';
import { GET_TOKEN_USAGE_TASK_STATISTICS } from '~/graphql/queries/token_usage_run_statistics_queries';
import type { TokenUsageTaskStatisticsRow } from '~/types/tokenUsageRunStatistics';

/** token-area-687 (design): the runs that had usage in the chosen UTC days, each with the figures of its whole life. */
export const useTokenUsageRunStatisticsStore = defineStore('tokenUsageRunStatistics', {
  state: () => ({ taskRows: [] as TokenUsageTaskStatisticsRow[], /** Set when the period starts before the days of a run's usage were recorded: the day they are recorded from. */ countsFrom: null as string | null, loading: false, error: null as string | null }),
  actions: {
    async fetchStatistics(startTime: string, endTime: string): Promise<void> {
      this.loading = true;
      this.error = null;
      try {
        const result = await getApolloClient().query<{ tokenUsageTaskStatisticsInPeriod?: { rows?: TokenUsageTaskStatisticsRow[]; countsFrom?: string | null } }>({
          query: GET_TOKEN_USAGE_TASK_STATISTICS, variables: { startTime, endTime }, fetchPolicy: 'network-only',
        });
        if (result.errors?.length) throw new Error(result.errors.map((error: { message: string }) => error.message).join(', '));
        this.taskRows = result.data?.tokenUsageTaskStatisticsInPeriod?.rows ?? [];
        this.countsFrom = result.data?.tokenUsageTaskStatisticsInPeriod?.countsFrom ?? null;
      } catch (error: unknown) {
        this.error = error instanceof Error ? error.message : 'unknown';
        throw error;
      } finally {
        this.loading = false;
      }
    },
  },
});
