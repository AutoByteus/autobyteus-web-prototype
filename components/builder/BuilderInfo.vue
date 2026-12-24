<template>
  <!-- What one can do here, in one drawing and one sentence each (DEC-027), at the top of the page, there from the start. The info button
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
  <div v-if="open" class="pointer-events-none absolute inset-x-0 top-0 h-80" :class="$style.ground" aria-hidden="true" />
  <div v-if="open" id="builder-info" class="relative -mx-3 grid w-[calc(100%+1.5rem)] max-w-2xl grid-cols-2 gap-x-4 pt-9 text-center" :class="$style.info" data-testid="builder-info">
    <section v-for="way in (['create', 'improve'] as const)" :key="way" class="flex flex-col items-center">
      <BuilderInfoDrawing class="w-full max-w-[13.5rem]" :scene="way" />
      <h2 class="mt-2 text-2xl font-bold leading-8 tracking-tight text-gray-900">{{ t(`agentBuilder.way.${way}`) }}</h2>
      <p class="mt-0.5 text-balance text-base font-medium leading-[1.375rem] text-gray-700">{{ t(`agentBuilder.way.${way}Text`) }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderInfoDrawing from './BuilderInfoDrawing.vue'
import { useLocalization } from '~/composables/useLocalization'

/** The panel's button stands in the same corner. */
defineProps<{ besideToggle: boolean }>()
const { t } = useLocalization()
const INFO_KEY = 'autobyteus.agentBuilder.info'
const open = ref((() => { try { return localStorage.getItem(INFO_KEY) !== 'closed' } catch { return true } })())
watch(open, (is) => { try { localStorage.setItem(INFO_KEY, is ? 'open' : 'closed') } catch { /* not kept */ } })
</script>

<style module>
@font-face {
  font-family: 'Bricolage Grotesque';
  src: url('~/assets/fonts/bricolage-grotesque-latin.woff2') format('woff2');
  font-weight: 200 800;
  font-display: swap;
}
.info { font-family: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif; }
/* A pale blue ground with a fine grid of dots that runs out into the page: no edge, so it does not read as a box. */
.ground {
  background: radial-gradient(circle, rgb(59 130 246 / 0.16) 1px, transparent 1.2px) 0 0 / 18px 18px, linear-gradient(#e3eeff, #fff);
  mask-image: linear-gradient(#000 35%, transparent);
}
</style>
