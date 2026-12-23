<template>
  <!-- One of the two computers, large. To sign in it takes the user's input at once and leads through both; during an
       evaluation it is only looked at. No Connect, View only or Control to find first. -->
  <Teleport to="body">
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 sm:p-8" @mousedown.self="emit('close')">
      <div ref="panel" role="dialog" aria-modal="true" :aria-label="title" tabindex="-1" class="flex h-full max-h-[52rem] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl focus:outline-none" data-testid="builder-screen" @keydown.esc.stop="emit('close')">
        <header class="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-gray-200 px-5 py-3">
          <div class="min-w-0 flex-1">
            <h2 class="text-base font-semibold text-gray-900">{{ title }}</h2>
            <p class="text-[0.8125rem] leading-5 text-gray-600">{{ signIn ? t('agentBuilder.screen.signInHelp') : t('agentBuilder.screen.watchHelp') }}</p>
          </div>
          <div v-if="!signIn && numbers.length > 1" class="flex rounded-lg bg-gray-100 p-0.5" role="group" :aria-label="t('agentBuilder.screen.which')">
            <button v-for="number in numbers" :key="number" type="button" class="rounded-md px-3 py-1 text-[0.8125rem] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :class="number === shown ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'" :aria-pressed="number === shown" @click="shown = number">{{ labels?.[number - 1] }}</button>
          </div>
          <button type="button" class="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :aria-label="t('agentBuilder.screen.close')" :title="t('agentBuilder.screen.close')" data-testid="builder-screen-close" @click="emit('close')"><Icon icon="heroicons:x-mark" class="h-5 w-5" aria-hidden="true" /></button>
        </header>
        <div class="relative min-h-0 flex-1">
          <BuilderScreenPicture :key="`${shown}-${account}`" :sign-in="signIn" :account="account" @signed-in="onSignedIn" />
          <div v-if="justSignedIn" class="absolute inset-0 flex items-center justify-center bg-white" role="status" data-testid="builder-screen-signed-in">
            <p class="flex items-center gap-2 text-lg font-semibold text-gray-900"><Icon icon="heroicons:check-circle-20-solid" class="h-6 w-6 text-emerald-600" aria-hidden="true" />{{ !next ? t('agentBuilder.screen.signedIn') : next.number === shown ? t('agentBuilder.screen.nextAccount', { account: next.account }) : t('agentBuilder.screen.nextComputer') }}</p>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderScreenPicture from './BuilderScreenPicture.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { SignIn } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'

const props = defineProps<{
  /** To sign in, one after the other: all accounts of one computer, then the other. Without them it is watched. */
  signIns?: SignIn[]
  /** To watch: which can be looked at, and which first. */
  numbers?: number[]
  first?: number
  /** The versions' names, old and new. */
  labels?: string[]
}>()
const emit = defineEmits<{ (event: 'close'): void }>()
const { t } = useLocalization()
const store = useAgentBuilderStore()

// What was missing when it opened: the list gets shorter while the user signs in.
const numbers = computed(() => props.numbers ?? [1, 2])
const queue = [...(props.signIns ?? [])]
const signIn = queue.length > 0
const at = ref(0)
const shown = ref(props.first ?? queue[0]?.number ?? 1)
const account = computed(() => queue[at.value]?.account ?? '')
const next = computed(() => queue[at.value + 1] ?? null)
const title = computed(() => (signIn
  ? t(shown.value === 1 ? 'agentBuilder.screen.signInOld' : 'agentBuilder.screen.signInNew', { account: account.value, step: queue.length > 1 ? t('agentBuilder.screen.step', { number: at.value + 1, total: queue.length }) : '' }).trim()
  : t('agentBuilder.screen.watch', { name: props.labels?.[shown.value - 1] ?? '' })))

const justSignedIn = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
/** The builder sees the sign-in itself: on to the other computer, or back to the conversation, where the evaluation starts. */
const onSignedIn = (email: string) => {
  justSignedIn.value = true
  timer = setTimeout(() => {
    const following = next.value
    store.signIn(shown.value, account.value, email)
    justSignedIn.value = false
    if (following) { at.value += 1; shown.value = following.number }
    else emit('close')
  }, 1400)
}
const panel = ref<HTMLElement | null>(null)
onMounted(() => { void nextTick(() => { if (!signIn) panel.value?.focus() }) })
onBeforeUnmount(() => clearTimeout(timer))
</script>
