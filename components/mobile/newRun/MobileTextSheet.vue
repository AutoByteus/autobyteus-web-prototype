<template>
  <!-- lead-radar-chat-phone-789 (DC-P02, REQ-015): a text or number setting on the phone. The same row as every other
       (MobileChoiceSheet): the label, the value (grey "Not set" when empty, never a link-blue hint) and a chevron. A tap
       opens a sheet with a real field to type in (bordered, the keyboard opens at once), the help text under it, and
       Done. Enter is Done. Number: the number keyboard and digits only; the range is the help when there is no other. -->
  <section class="border-b border-slate-100 bg-white" :data-testid="testId" :aria-label="label">
    <button
      type="button"
      class="flex min-h-[3.5rem] w-full items-center gap-3 py-2 text-left active:bg-slate-50 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
      :disabled="disabled"
      :data-testid="`${testId}-toggle`"
      aria-haspopup="dialog"
      :aria-expanded="isOpen"
      @click="open"
    >
      <span class="min-w-0 flex-1 text-[0.9375rem] leading-5 text-slate-700">{{ label }}</span>
      <span class="min-w-0 max-w-[55%] flex-shrink-0 truncate text-right text-base" :class="modelValue !== '' ? 'font-medium text-slate-900' : 'text-slate-400'" :data-testid="`${testId}-value`">{{ modelValue !== '' ? modelValue : 'Not set' }}</span>
      <Icon icon="heroicons:chevron-right-20-solid" class="h-5 w-5 flex-shrink-0 text-slate-300" aria-hidden="true" />
    </button>
    <p v-if="help" class="-mt-1 pb-3 pr-8 text-[0.8125rem] leading-5 text-slate-500" :data-testid="`${testId}-help`">{{ help }}</p>
    <p v-if="error" class="-mt-1 pb-3 text-[0.8125rem] font-medium leading-5 text-red-700" role="alert" :data-testid="`${testId}-error`">{{ error }}</p>

    <MobileBottomSheet v-if="isOpen" :title="label" :test-id="`${testId}-sheet`" @close="isOpen = false">
      <div class="px-4 pb-2">
        <input
          :id="`${testId}-input`"
          v-model="text"
          :type="'text'"
          :inputmode="kind === 'number' ? 'numeric' : 'text'"
          :maxlength="maxLength"
          class="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          :placeholder="kind === 'number' ? '' : 'Not set'"
          :aria-label="label"
          :aria-describedby="sheetHelp ? `${testId}-sheet-help` : undefined"
          autocomplete="off"
          data-autofocus
          :data-testid="`${testId}-input`"
          @input="onInput"
          @keydown.enter.prevent="done"
        >
        <p v-if="sheetHelp" :id="`${testId}-sheet-help`" class="mt-2 text-[0.8125rem] leading-5 text-slate-500">{{ sheetHelp }}</p>
      </div>
      <template #footer>
        <button type="button" class="h-12 w-full rounded-xl bg-blue-600 text-base font-semibold text-white active:bg-blue-700" :data-testid="`${testId}-done`" @click="done">Done</button>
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
  /** The value as text ('' = not set). */
  modelValue: string;
  testId: string;
  kind?: 'text' | 'number';
  help?: string;
  error?: string;
  min?: number | null;
  max?: number | null;
  maxLength?: number;
  disabled?: boolean;
}>(), { kind: 'text', help: '', error: '', min: null, max: null, maxLength: undefined, disabled: false });
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();

const isOpen = ref(false);
const text = ref('');
/** The help under the field: the setting's own, else a number's range ("From 1 to 20."). */
const sheetHelp = computed(() => props.help || (props.kind === 'number' && props.min !== null && props.max !== null ? `From ${props.min} to ${props.max}.` : ''));
function open(): void { text.value = props.modelValue; isOpen.value = true; }
function onInput(): void { if (props.kind === 'number') text.value = text.value.replace(/[^\d]/g, ''); }
function done(): void { emit('update:modelValue', props.kind === 'text' ? text.value.trim() : text.value); isOpen.value = false; }
</script>
