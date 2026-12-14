/**
 * UI reference stand-in for the source's earlier history (autobyteus-688 C-4). The source reads the turns before the view's
 * first turn from the node; here they are invented turns (prototype/mobile-runs/earlierHistoryFixture.ts). The exports and
 * what the feed sees of them (state, can load, load, back to latest) are the source's.
 */
import { computed, ref, toValue, watch, type MaybeRefOrGetter } from 'vue';
import { earlierTurnsOf, takeEarlierHistorySeed } from '~/prototype/mobile-runs/earlierHistoryFixture';
import type { AgentContext } from '~/types/agent/AgentContext';
import type { AgentRunReadSubject } from '~/types/agent/agentRunReadSubject';

/** `renewing`: the cursor expired and the view's stream is taking a new snapshot (C-4). */
export type EarlierHistoryState = 'idle' | 'loading' | 'error' | 'renewing';

export const useEarlierHistory = (input: {
  context: MaybeRefOrGetter<AgentContext | null>;
  subject: MaybeRefOrGetter<AgentRunReadSubject>;
}) => {
  const state = ref<EarlierHistoryState>('idle');
  const errorMessage = ref('');
  let request = 0;

  /** The invented messages this view loaded, so that returning to the latest takes exactly them away. */
  const loadedOf = (context: AgentContext): unknown[] => ((context.state as any).prototypeEarlierMessages ?? []);

  const canLoadEarlier = computed(() => {
    const context = toValue(input.context);
    return Boolean(context && !context.state.historyBeginningShown && toValue(input.subject).kind !== 'peerRun'
      && earlierTurnsOf(context) && state.value !== 'loading');
  });

  const loadEarlier = async (): Promise<void> => {
    const context = toValue(input.context);
    if (!context || !canLoadEarlier.value) return;
    const mine = ++request;
    state.value = 'loading';
    errorMessage.value = '';
    await new Promise(resolve => window.setTimeout(resolve, 900));
    if (mine !== request || toValue(input.context) !== context) return;
    if (takeEarlierHistorySeed() === 'error') {
      state.value = 'error';
      return;
    }
    const earlier = earlierTurnsOf(context) ?? [];
    context.state.conversation.messages.unshift(...(earlier as any[]));
    (context.state as any).prototypeEarlierMessages = context.state.conversation.messages.slice(0, earlier.length);
    context.state.historyBeginningShown = true;
    context.state.earlierPagesLoaded = true;
    context.state.markEventMonitorPresentationChanged();
    state.value = 'idle';
  };

  const backToLatest = (): void => {
    request += 1;
    const context = toValue(input.context);
    if (context?.state.earlierPagesLoaded) {
      const loaded = new Set(loadedOf(context));
      const messages = context.state.conversation.messages;
      for (let index = messages.length - 1; index >= 0; index -= 1) if (loaded.has(messages[index])) messages.splice(index, 1);
      context.state.earlierPagesLoaded = false;
      context.state.historyBeginningShown = false;
      context.state.markEventMonitorPresentationChanged();
    }
    state.value = 'idle';
  };

  watch(() => toValue(input.context), () => { request += 1; state.value = 'idle'; errorMessage.value = ''; });

  return { state, errorMessage, canLoadEarlier, loadEarlier, retry: loadEarlier, backToLatest };
};
