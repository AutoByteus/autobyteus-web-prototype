<template>
  <!-- The computers' fixed, quiet place on every page of the Agent Builder: to set them up before they are needed, and to
       see what they do. One small button; everything else opens from it. -->
  <div v-if="now" ref="root" class="relative" data-testid="builder-computers">
    <button
      ref="trigger"
      type="button"
      class="inline-flex min-h-8 items-center gap-2 rounded-md px-2.5 py-1 text-[0.8125rem] text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      aria-haspopup="dialog"
      :aria-expanded="open ? 'true' : 'false'"
      data-testid="builder-computers-button"
      :data-state="state"
      @click="open = !open"
    >
      <Icon icon="heroicons:computer-desktop" class="h-4 w-4 text-gray-500" aria-hidden="true" />{{ t(`agentBuilder.computers.${state}`) }}
      <span v-if="state === 'atWork' || state === 'signedOut' || state === 'signIn'" class="h-2 w-2 rounded-full" :class="state === 'atWork' ? 'bg-blue-500 animate-pulse motion-reduce:animate-none' : 'bg-amber-500'" aria-hidden="true" />
    </button>

    <div v-if="open" role="dialog" :aria-label="t('agentBuilder.computers.title')" class="absolute right-0 top-full z-30 mt-1.5 w-[25rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-lg" data-testid="builder-computers-panel">
      <div class="border-b border-gray-100 px-4 py-3">
        <h2 class="text-sm font-semibold text-gray-900">{{ t('agentBuilder.computers.title') }}</h2>
        <p class="mt-0.5 text-[0.8125rem] leading-5 text-gray-600">{{ t('agentBuilder.computers.why') }}</p>
      </div>
      <BuilderSetUp v-if="!now.ready" :need="now" />
      <ul v-if="there" class="divide-y divide-gray-100" :class="now.ready ? '' : 'border-t border-gray-100'">
        <li v-for="computer in now.computers" :key="computer.number" class="flex items-start gap-3 px-4 py-2.5" :data-testid="`builder-computers-row-${computer.number}`">
          <div class="min-w-0 flex-1">
            <p class="text-sm text-gray-900">{{ t(computer.number === 1 ? 'agentBuilder.setUp.computerOld' : 'agentBuilder.setUp.computerNew') }}</p>
            <p class="flex min-w-0 items-center gap-1.5 text-xs leading-5 text-gray-500">
              <span class="h-1.5 w-1.5 shrink-0 rounded-full" :class="signedOut(computer).length ? 'bg-amber-500' : computer.work ? 'bg-blue-500' : 'bg-emerald-500'" aria-hidden="true" />
              <template v-if="signedOut(computer).length">{{ t('agentBuilder.computers.expired', { account: signedOut(computer).map((account) => account.name).join(t('agentBuilder.setUp.and')) }) }}</template>
              <NuxtLink v-else-if="computer.work" :to="`/agent-builder/${computer.work.id}`" class="truncate hover:text-gray-900 hover:underline" @click="open = false">{{ t('agentBuilder.computers.evaluates', { name: computer.work.name }) }}</NuxtLink>
              <template v-else>{{ t('agentBuilder.computers.free') }}</template>
            </p>
            <ul class="mt-0.5 text-xs leading-5 text-gray-500"><li v-for="account in computer.accounts.filter((entry) => entry.email || entry.byKey)" :key="account.name" class="truncate pl-3" data-testid="builder-computers-account">{{ account.byKey ? t('agentBuilder.computers.byKey', { account: account.name }) : `${account.name}: ${account.email}` }}</li></ul>
          </div>
          <button type="button" class="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-gray-200 bg-white px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :data-testid="`builder-computers-screen-${computer.number}`" @click="watching = computer.number"><Icon icon="heroicons:computer-desktop" class="h-4 w-4 text-gray-500" aria-hidden="true" />{{ t('agentBuilder.work.screen') }}</button>
        </li>
      </ul>
    </div>
    <BuilderScreen v-if="watching" :first="watching" :labels="[t('agentBuilder.test.old'), t('agentBuilder.test.new')]" @close="watching = null" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderScreen from './BuilderScreen.vue'
import BuilderSetUp from './BuilderSetUp.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { BuilderComputer } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'

const { t } = useLocalization()
const store = useAgentBuilderStore()
const signedOut = (computer: BuilderComputer) => computer.accounts.filter((account) => account.expired)
const now = computed(() => store.computers)
/** They were set up once: they are listed also while a sign-in is missing again. */
const there = computed(() => Boolean(now.value && !now.value.shows.create && now.value.engine === 'ready'))
const state = computed(() => {
  const at = now.value!
  if (at.engine === 'notHere') return 'never'
  if (at.computers.some((computer) => computer.state === 'creating')) return 'creating'
  if (!at.ready) return !there.value ? 'setUp' : at.shows.again ? 'signedOut' : 'signIn'
  return at.computers.some((computer) => computer.work) ? 'atWork' : 'ready'
})

const open = ref(false)
const watching = ref<number | null>(null)
const root = ref<HTMLElement | null>(null)
const trigger = ref<HTMLButtonElement | null>(null)
// The computer's screen opens above everything: a click in it does not close this.
const onDown = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  if (open.value && !root.value?.contains(target) && !document.querySelector('[data-testid="builder-screen"]')) open.value = false
}
const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape' && open.value && !document.querySelector('[data-testid="builder-screen"]')) { open.value = false; trigger.value?.focus() } }
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  document.addEventListener('mousedown', onDown); document.addEventListener('keydown', onKey)
  // While the steps are open, what was done elsewhere (the Computer Engine, a key) shows by itself.
  timer = setInterval(() => { if (open.value && !now.value?.ready) void store.checkNode() }, 1500)
})
onBeforeUnmount(() => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); clearInterval(timer) })
</script>
