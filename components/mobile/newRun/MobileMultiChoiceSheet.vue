<template>
  <!-- lead-radar-chat-phone-789 (DC-P03, REQ-014): a multi-choice setting on the phone. The same row as every other
       (MobileChoiceSheet): the label, a summary of what is chosen ("All 9", "Reddit, Hacker News", "6 of 9", "None") and a chevron.
       Its sheet lists every option with a check box; a tap turns one on or off and the sheet stays open; Done closes it.
       The desktop draws the same options as check boxes (ApplicationConfigurationFieldInput). -->
  <section class="border-b border-slate-100 bg-white" :data-testid="testId" :aria-label="label">
    <button
      type="button"
      class="flex min-h-[3.5rem] w-full items-center gap-3 py-2 text-left active:bg-slate-50 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
      :disabled="disabled"
      :data-testid="`${testId}-toggle`"
      aria-haspopup="dialog"
      :aria-expanded="isOpen"
      @click="isOpen = true"
    >
      <span class="min-w-0 flex-1 text-[0.9375rem] leading-5 text-slate-700">{{ label }}</span>
      <span class="min-w-0 max-w-[55%] flex-shrink-0 truncate text-right text-base" :class="modelValue.length ? 'font-medium text-slate-900' : 'text-slate-400'" :data-testid="`${testId}-value`">{{ summary }}</span>
      <Icon icon="heroicons:chevron-right-20-solid" class="h-5 w-5 flex-shrink-0 text-slate-300" aria-hidden="true" />
    </button>
    <p v-if="help" class="-mt-1 pb-3 pr-8 text-[0.8125rem] leading-5 text-slate-500" :data-testid="`${testId}-help`">{{ help }}</p>
    <p v-if="error" class="-mt-1 pb-3 text-[0.8125rem] font-medium leading-5 text-red-700" role="alert" :data-testid="`${testId}-error`">{{ error }}</p>

    <MobileBottomSheet v-if="isOpen" :title="label" :test-id="`${testId}-sheet`" @close="isOpen = false">
      <template #header="{ titleId }">
        <div class="min-w-0">
          <h2 :id="titleId" class="truncate text-lg font-semibold text-slate-900">{{ label }}</h2>
          <p class="text-[0.8125rem] text-slate-500" :data-testid="`${testId}-count`">{{ modelValue.length }} of {{ options.length }} chosen</p>
        </div>
      </template>
      <div role="group" :aria-label="label">
        <button
          v-for="option in options"
          :key="option.value"
          type="button"
          role="checkbox"
          :aria-checked="modelValue.includes(option.value)"
          class="flex min-h-[3.25rem] w-full items-center gap-3 px-4 text-left active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
          :data-testid="`${testId}-option`"
          @click="toggle(option.value)"
        >
          <span
            class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border-2"
            :class="modelValue.includes(option.value) ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white'"
            aria-hidden="true"
          >
            <Icon v-if="modelValue.includes(option.value)" icon="heroicons:check-16-solid" class="h-4 w-4" />
          </span>
          <span class="min-w-0 flex-1 truncate text-base text-slate-900">{{ option.label }}</span>
        </button>
      </div>
      <template #footer>
        <button type="button" class="h-12 w-full rounded-xl bg-blue-600 text-base font-semibold text-white active:bg-blue-700" :data-testid="`${testId}-done`" @click="isOpen = false">Done</button>
      </template>
    </MobileBottomSheet>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Icon } from '@iconify/vue';
import MobileBottomSheet from '~/components/mobile/MobileBottomSheet.vue';

const props = withDefaults(defineProps<{
  label: string;
  options: { value: string; label: string }[];
  modelValue: string[];
  testId: string;
  help?: string;
  error?: string;
  disabled?: boolean;
}>(), { help: '', error: '', disabled: false });
const emit = defineEmits<{ 'update:modelValue': [value: string[]] }>();

const isOpen = ref(false);
/** "All 9" when every option is on, "None" when none, one or two by name ("Reddit, Hacker News"), else "6 of 9". */
const summary = computed(() => {
  const chosen = props.options.filter((option) => props.modelValue.includes(option.value));
  if (!chosen.length) return 'None';
  if (chosen.length === props.options.length) return `All ${props.options.length}`;
  if (chosen.length <= 2) return chosen.map((option) => option.label).join(', ');
  return `${chosen.length} of ${props.options.length}`;
});
function toggle(value: string): void {
  const next = props.modelValue.includes(value)
    ? props.modelValue.filter((entry) => entry !== value)
    : props.options.map((option) => option.value).filter((entry) => entry === value || props.modelValue.includes(entry));
  emit('update:modelValue', next);
}
</script>
