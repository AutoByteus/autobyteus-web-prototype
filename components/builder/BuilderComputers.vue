<template>
  <!-- The two computers' fixed, quiet place on every page of the Agent Builder, once the builder created them: what each
       does, where he is signed in, and its screen. Nothing to set up here. -->
  <div v-if="now?.there" ref="root" class="relative" data-testid="builder-computers">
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
      <span v-if="state !== 'ready'" class="h-2 w-2 rounded-full" :class="state === 'atWork' ? 'bg-blue-500 animate-pulse motion-reduce:animate-none' : 'bg-amber-500'" aria-hidden="true" />
    </button>

    <div v-if="open" role="dialog" :aria-label="t('agentBuilder.computers.title')" class="absolute right-0 top-full z-30 mt-1.5 w-[25rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-lg" data-testid="builder-computers-panel">
      <div class="border-b border-gray-100 px-4 py-3">
        <h2 class="text-sm font-semibold text-gray-900">{{ t('agentBuilder.computers.title') }}</h2>
        <p class="mt-0.5 text-[0.8125rem] leading-5 text-gray-600">{{ t('agentBuilder.computers.why') }}</p>
      </div>
      <ul class="divide-y divide-gray-100">
        <li v-for="computer in now.computers" :key="computer.number" class="flex items-start gap-3 px-4 py-2.5" :data-testid="`builder-computers-row-${computer.number}`">
          <div class="min-w-0 flex-1">
            <p class="text-sm text-gray-900">{{ computer.name }}</p>
            <p class="flex min-w-0 items-center gap-1.5 text-xs leading-5 text-gray-500">
              <span class="h-1.5 w-1.5 shrink-0 rounded-full" :class="missing(computer).length ? 'bg-amber-500' : computer.work ? 'bg-blue-500' : 'bg-emerald-500'" aria-hidden="true" />
              <template v-if="signedOut(computer).length">{{ t('agentBuilder.computers.expired', { account: namesOf(signedOut(computer)) }) }}</template>
              <template v-else-if="missing(computer).length">{{ t('agentBuilder.computers.notSignedIn', { account: namesOf(missing(computer)) }) }}</template>
              <NuxtLink v-else-if="computer.work" :to="`/agent-builder/${computer.work.id}`" class="truncate hover:text-gray-900 hover:underline" @click="open = false">{{ t('agentBuilder.computers.evaluates', { name: computer.work.name }) }}</NuxtLink>
              <template v-else>{{ t('agentBuilder.computers.free') }}</template>
            </p>
            <ul class="mt-0.5 text-xs leading-5 text-gray-500"><li v-for="account in computer.accounts.filter((entry) => entry.email || entry.byKey)" :key="account.name" class="truncate pl-3" data-testid="builder-computers-account">{{ account.byKey ? t('agentBuilder.computers.byKey', { account: account.name }) : `${account.name}: ${account.email}` }}</li></ul>
          </div>
          <button type="button" class="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-gray-200 bg-white px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :data-testid="`builder-computers-screen-${computer.number}`" @click="showScreen(computer.number)"><Icon icon="heroicons:computer-desktop" class="h-4 w-4 text-gray-500" aria-hidden="true" />{{ t('agentBuilder.work.screen') }}</button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useLocalization } from '~/composables/useLocalization'
import type { BuilderComputer } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'

const { t } = useLocalization()
const store = useAgentBuilderStore()
const signedOut = (computer: BuilderComputer) => computer.accounts.filter((account) => account.expired)
const missing = (computer: BuilderComputer) => computer.accounts.filter((account) => !account.email && !account.byKey)
const namesOf = (accounts: { name: string }[]) => accounts.map((account) => account.name).join(t('agentBuilder.and'))
const now = computed(() => store.computers)
const state = computed(() => (now.value!.computers.some((computer) => computer.work) ? 'atWork' : now.value!.signedIn ? 'ready' : 'signIn'))

const open = ref(false)
const showScreen = (number: number) => { open.value = false; store.openScreen(number) }
const root = ref<HTMLElement | null>(null)
const trigger = ref<HTMLButtonElement | null>(null)
const onDown = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  if (open.value && !root.value?.contains(target)) open.value = false
}
const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape' && open.value) { open.value = false; trigger.value?.focus() } }
onMounted(() => { document.addEventListener('mousedown', onDown); document.addEventListener('keydown', onKey) })
onBeforeUnmount(() => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey) })
</script>
