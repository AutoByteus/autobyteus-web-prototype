<template>
  <!-- What one can do here, in one sentence each (DEC-027): plain text at the top of the page, there from the start. The info button
       in the corner puts it away and brings it back; title and field stay where they are. -->
  <button
    type="button"
    class="absolute top-3.5 z-20 rounded-md p-1.5 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
    :class="[besideToggle ? 'right-12' : 'right-3', open ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700']"
    :title="t('agentBuilder.info')"
    :aria-label="t('agentBuilder.info')"
    :aria-expanded="open ? 'true' : 'false'"
    aria-controls="builder-info"
    data-testid="builder-info-toggle"
    @click="open = !open"
  >
    <Icon icon="heroicons:information-circle" class="h-5 w-5" aria-hidden="true" />
  </button>
  <dl v-if="open" id="builder-info" class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 pt-12 text-[0.9375rem] leading-6 text-gray-800" data-testid="builder-info">
    <template v-for="way in ['create', 'improve']" :key="way">
      <dt class="font-semibold text-gray-900">{{ t(`agentBuilder.way.${way}`) }}</dt>
      <dd class="text-pretty">{{ t(`agentBuilder.way.${way}Text`) }}</dd>
    </template>
  </dl>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { useLocalization } from '~/composables/useLocalization'

/** The panel's button stands in the same corner. */
defineProps<{ besideToggle: boolean }>()
const { t } = useLocalization()
const INFO_KEY = 'autobyteus.agentBuilder.info'
const open = ref((() => { try { return localStorage.getItem(INFO_KEY) !== 'closed' } catch { return true } })())
watch(open, (is) => { try { localStorage.setItem(INFO_KEY, is ? 'open' : 'closed') } catch { /* not kept */ } })
</script>
