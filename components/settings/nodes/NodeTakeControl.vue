<template>
  <!-- controlled-paired-nodes-950: Control on a paired node this app does not control: its access code, below its row (the same
       field as Control in the Found lists). The row then moves to Controlled nodes and stays paired. -->
  <NodeCodeForm
    ref="form"
    v-model="code"
    :name="row.name"
    :submit-label="t('nodes.sections.control')"
    :cancel-label="t('nodes.privateNetwork.cancel')"
    :busy="busy"
    :step="step"
    :error="error"
    :field-test-id="`node-take-control-code-${row.key}`"
    :submit-test-id="`node-take-control-submit-${row.key}`"
    :help-test-id="`node-take-control-help-${row.key}`"
    :data-testid="`node-take-control-${row.key}`"
    @submit="submit"
    @cancel="close"
  />
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import NodeCodeForm from '~/components/settings/nodes/NodeCodeForm.vue'
import { useAddWithAccessCode } from '~/composables/useAddWithAccessCode'
import { useLocalization } from '~/composables/useLocalization'
import type { NodeRow } from '~/stores/nodeRowStatus'

const props = defineProps<{ row: NodeRow }>()
const emit = defineEmits<{ close: [] }>()
const { t } = useLocalization()
const adder = useAddWithAccessCode()
const form = ref<InstanceType<typeof NodeCodeForm> | null>(null)
const code = ref('')
const error = ref('')
const step = ref('')
const busy = ref(false)
onMounted(() => form.value?.focus())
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
