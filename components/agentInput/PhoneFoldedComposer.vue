<template>
  <!-- phone-fold-composer-836: the folded message box at the bottom right of the conversation. The keyboard button
       always sits in the corner; while the run works, the box's own Stop (red, "Stopping…" spinner) sits to its left.
       A blue dot on the keyboard button: a draft, files or skill tags are waiting in the box. Both buttons are 44 px
       and sit on the same line as the feed's centred "jump to latest" arrow. -->
  <div class="phone-folded-composer pointer-events-none absolute bottom-4 right-3 z-30 flex items-center gap-2" data-testid="phone-folded-composer">
    <MessagePrimaryActionButton
      v-if="stopKind"
      class="pointer-events-auto !h-11 !w-11 !p-0 shadow-md"
      kind="interrupt"
      :disabled="stopKind === 'stopping'"
      :busy="stopKind === 'stopping'"
      :title="stopKind === 'stopping' ? t('agents.interrupt.stopping') : null"
      data-testid="phone-folded-composer-stop"
      @activate="stop"
    />
    <button
      type="button"
      class="pointer-events-auto relative flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      :aria-label="waiting ? t('agents.composerFold.openWithDraft') : t('agents.composerFold.open')"
      aria-expanded="false"
      :aria-controls="controls"
      data-testid="phone-folded-composer-open"
      @click="$emit('unfold')"
    >
      <Icon :icon="icon" class="h-6 w-6" aria-hidden="true" />
      <span
        v-if="waiting"
        class="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-blue-600 ring-2 ring-white"
        aria-hidden="true"
        data-testid="phone-folded-composer-waiting"
      />
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Icon } from '@iconify/vue';
import MessagePrimaryActionButton from '~/components/agentInput/MessagePrimaryActionButton.vue';
import { useComposerTarget } from '~/composables/agentInput/useComposerTarget';
import { AgentStatus } from '~/types/agent/AgentStatus';
import { useLocalization } from '~/composables/useLocalization';

defineProps<{ controls?: string }>();
defineEmits<{ (event: 'unfold'): void }>();

const { t } = useLocalization();
/** The icon is the founder's to choose (round 3): the keyboard is the recommendation; the review's start page sets the
    other one for that phone only. Goes away with his choice. */
const ICONS: Record<string, string> = { keyboard: 'ph:keyboard', pencil: 'ph:pencil-simple' };
const icon = ICONS[localStorage.getItem('autobyteus.design.foldIcon') ?? 'keyboard'] ?? ICONS.keyboard!;
const target = useComposerTarget();

/** Something is waiting in the box: typed text, context files or skill tags (the run's context owns all three). */
const waiting = computed(() => {
  const context = target.value?.context;
  if (!context) return false;
  return Boolean(context.requirement?.trim())
    || (context.contextFilePaths?.length ?? 0) > 0
    || (context.requestedSkillNames?.length ?? 0) > 0;
});

/** The box's Stop while the run works, whatever the box holds: `interrupt`, then `stopping` until the run stops. */
const stopKind = computed<'interrupt' | 'stopping' | null>(() => {
  const context = target.value?.context;
  if (!context || target.value?.access === 'read_only') return null;
  if (context.state.currentStatus !== AgentStatus.Running) return null;
  return context.interruptPending ? 'stopping' : 'interrupt';
});

const stop = async () => {
  if (stopKind.value !== 'interrupt') return;
  try {
    await target.value?.interrupt?.();
  } catch (error) {
    console.error('Error interrupting generation:', error);
  }
};
</script>
