<template>
  <!-- controlled-paired-nodes-950: what ends, what stays, and how to undo it: the same three lines for Unpair and Remove. -->
  <dl class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-sm leading-5" data-testid="node-ends-stays">
    <template v-for="line in lines" :key="line.label">
      <dt class="font-medium text-slate-500">{{ line.label }}</dt>
      <dd class="space-y-1 text-slate-800"><p v-for="text in line.texts" :key="text">{{ text }}</p></dd>
    </template>
  </dl>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLocalization } from '~/composables/useLocalization'

const props = defineProps<{ ends: string[]; stays: string[]; undo: string }>()
const { t } = useLocalization()
const lines = computed(() => [
  { label: t('nodes.change.ends'), texts: props.ends },
  { label: t('nodes.change.stays'), texts: props.stays },
  { label: t('nodes.change.undo'), texts: [props.undo] },
])
</script>
