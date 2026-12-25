<template>
  <!-- controlled-paired-nodes-950: Control on a paired node this app does not control: its access code, below its row (the same
       field as Control in the Found lists). The row then moves to Controlled nodes and stays paired. -->
  <form class="max-w-2xl rounded-lg border border-slate-200 bg-slate-50 px-3 py-3" :data-testid="`node-take-control-${row.key}`" @submit.prevent="submit" @keydown.esc.prevent="close">
    <p class="text-sm leading-5 text-slate-700">{{ t('nodes.takeControl.text', { name: row.name }) }}</p>
    <p class="mt-0.5 text-xs leading-5 text-slate-500">{{ where[0] }}<code class="whitespace-nowrap font-mono text-slate-700">autobyteus-docker access-code</code>{{ where[1] }}</p>
    <div class="mt-2 flex flex-wrap items-center gap-2">
      <input
        ref="field"
        v-model="code"
        type="text"
        spellcheck="false"
        autocomplete="off"
        class="h-9 min-w-0 flex-1 basis-64 rounded-lg border bg-white px-3 font-mono text-xs text-slate-900 shadow-sm placeholder:font-sans placeholder:text-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        :class="error ? 'border-red-300' : 'border-slate-300'"
        :placeholder="t('nodes.nodeCode.fieldPlaceholder')"
        :aria-label="t('nodes.nodeCode.codeLabel', { name: row.name })"
        :aria-invalid="Boolean(error)"
        :disabled="busy"
        :data-testid="`node-take-control-code-${row.key}`"
      >
      <button type="submit" class="h-9 rounded-md bg-blue-600 px-3.5 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 disabled:opacity-50" :disabled="busy || !code.trim()" :data-testid="`node-take-control-submit-${row.key}`">{{ t('nodes.sections.control') }}</button>
      <button type="button" class="rounded px-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :disabled="busy" @click="close">{{ t('nodes.privateNetwork.cancel') }}</button>
    </div>
    <p v-if="error" class="mt-1.5 text-sm text-red-600" role="alert">{{ error }}</p>
    <p v-else-if="step" class="mt-1.5 flex items-center gap-2 text-sm text-slate-600" role="status"><span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 motion-reduce:animate-none" aria-hidden="true" />{{ step }}</p>
    <p v-else class="mt-1.5 text-xs leading-5 text-slate-500">{{ t('nodes.takeControl.after') }}</p>
  </form>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useAddWithAccessCode } from '~/composables/useAddWithAccessCode'
import { useLocalization } from '~/composables/useLocalization'
import type { NodeRow } from '~/stores/nodeRowStatus'

const props = defineProps<{ row: NodeRow }>()
const emit = defineEmits<{ close: [] }>()
const { t } = useLocalization()
/** The command in its own type, inside the sentence. */
const where = computed(() => t('nodes.takeControl.where', { command: '\u0000' }).split('\u0000'))
const adder = useAddWithAccessCode()
const field = ref<HTMLInputElement | null>(null)
const code = ref('')
const error = ref('')
const step = ref('')
const busy = ref(false)
onMounted(() => field.value?.focus())
const close = (): void => { if (!busy.value) emit('close') }
/** On success the row leaves Paired nodes, and this form goes with it. */
const submit = async (): Promise<void> => {
  if (busy.value || !code.value.trim()) return
  busy.value = true
  error.value = ''
  try {
    const result = await adder.add(code.value, { expectNodeId: props.row.nodeId ?? undefined, expectName: props.row.name, onStep: (text) => { step.value = text } })
    if (!result.ok) error.value = result.field === 'duplicate' ? t('settings.components.settings.NodesPage.add.duplicate', { name: result.existing }) : result.message
  } finally {
    step.value = ''
    busy.value = false
  }
}
</script>
