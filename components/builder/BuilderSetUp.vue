<template>
  <!-- What an evaluation needs, once: short steps, one button at a time, each ticked by itself. Later only what is missing again. -->
  <p v-if="need.settled" class="my-3 flex items-center gap-2 text-sm text-gray-600" data-testid="builder-set-up-done"><Icon icon="heroicons:check-circle-20-solid" class="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />{{ t(need.useKey ? 'agentBuilder.setUp.readyKey' : 'agentBuilder.setUp.ready', { account: ACCOUNT }) }}</p>
  <section v-else class="my-3 max-w-2xl overflow-hidden rounded-xl border border-gray-200 bg-white" :aria-label="t('agentBuilder.setUp.aria')" data-testid="builder-set-up">
    <p v-if="never" class="px-4 py-3 text-sm leading-6 text-gray-700">
      {{ t('agentBuilder.setUp.engineNever') }}
      <NuxtLink to="/settings?section=extensions&extension=computer-engine" class="font-medium text-blue-700 hover:underline">{{ t('agentBuilder.setUp.engineWhy') }}</NuxtLink>
    </p>
    <ol v-else class="divide-y divide-gray-100">
      <li v-for="step in steps" :key="step.id" class="flex gap-3 px-4 py-3" :data-testid="`builder-step-${step.id}`" :data-done="step.done">
        <Icon v-if="step.done" icon="heroicons:check-circle-20-solid" class="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" role="img" :aria-label="t('agentBuilder.setUp.done')" />
        <span v-else class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[0.6875rem] font-semibold" :class="step === current ? 'border-blue-600 text-blue-700' : 'border-gray-300 text-gray-400'" aria-hidden="true">{{ step.number }}</span>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium leading-6" :class="step === current || step.done ? 'text-gray-900' : 'text-gray-500'">{{ step.title }}</p>
          <p v-if="step === current && step.help" class="text-[0.8125rem] leading-5 text-gray-600" aria-live="polite">{{ step.help }}</p>
          <ul v-if="step.id === 'signIn' && (step === current || step.done) && !need.useKey" class="mt-1 space-y-0.5">
            <li v-for="computer in shownComputers" :key="computer.number" class="flex flex-wrap items-center gap-x-2 text-[0.8125rem] leading-6 text-gray-600" :data-testid="`builder-computer-${computer.number}`" :data-state="computer.state">
              <Icon v-if="computer.email" icon="heroicons:check-20-solid" class="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" /><span v-else class="flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden="true"><span class="h-1.5 w-1.5 rounded-full bg-gray-300" /></span>
              <span>{{ t(computer.number === 1 ? 'agentBuilder.setUp.computerOld' : 'agentBuilder.setUp.computerNew') }}</span>
              <span v-if="computer.email" class="min-w-0 truncate text-gray-500">{{ computer.email }}</span>
            </li>
          </ul>
          <div v-if="step === current && step.action" class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button type="button" class="rounded-md bg-blue-600 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1" :data-testid="`builder-step-${step.id}-button`" @click="step.run">{{ step.action }}</button>
            <template v-if="step.id === 'signIn'">
              <button v-if="need.hasKey" type="button" :class="link" data-testid="builder-take-key" @click="store.takeKey()">{{ t('agentBuilder.setUp.useKey') }}</button>
              <NuxtLink v-else to="/settings?section=vault" :class="link" data-testid="builder-add-key">{{ t('agentBuilder.setUp.addKey') }}</NuxtLink>
            </template>
          </div>
        </div>
      </li>
    </ol>
    <BuilderScreen v-if="signingIn" sign-in :computers="need.computers" :numbers="signingIn" @close="signingIn = null" />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderScreen from './BuilderScreen.vue'
import { useLocalization } from '~/composables/useLocalization'
import { ACCOUNT, type NeedCard } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { useExtensionsStore } from '~/stores/extensionsStore'

const props = defineProps<{ need: NeedCard }>()
const { t } = useLocalization()
const store = useAgentBuilderStore()
const extensions = useExtensionsStore()

const never = computed(() => props.need.engine === 'notHere')
/** The computers whose sign-in was missing when this was asked. */
const shownComputers = computed(() => props.need.computers.filter((computer) => props.need.shows.signIn.includes(computer.number)))
const signingIn = ref<number[] | null>(null)
const openSignIn = () => { signingIn.value = shownComputers.value.filter((computer) => !computer.email).map((computer) => computer.number) }
const engineAction = async () => { await (props.need.engine === 'off' ? extensions.setEnabled('computer-engine', true) : extensions.install('computer-engine')); await store.checkNode() }

interface Step { id: 'engine' | 'create' | 'signIn'; number: number; title: string; help: string; done: boolean; action: string; run: () => void }
const steps = computed<Step[]>(() => {
  const { shows, engine, computers, useKey } = props.need
  const creating = computers.some((computer) => computer.state === 'creating')
  const signedIn = computers.every((computer) => computer.email)
  const list: Omit<Step, 'number'>[] = []
  if (shows.engine) list.push({
    id: 'engine', title: t('agentBuilder.setUp.engine'), done: engine === 'ready', run: () => { void engineAction() },
    help: engine === 'busy' ? t('agentBuilder.setUp.engineBusy') : engine === 'off' ? t('agentBuilder.setUp.engineOff') : t('agentBuilder.setUp.engineMissing'),
    action: engine === 'busy' ? '' : t(engine === 'off' ? 'agentBuilder.setUp.engineTurnOn' : 'agentBuilder.setUp.engineInstall'),
  })
  if (shows.create) list.push({
    id: 'create', title: t('agentBuilder.setUp.create'), done: computers.every((computer) => computer.state !== 'none' && computer.state !== 'creating'), run: () => store.createComputers(),
    help: t(creating ? 'agentBuilder.setUp.creating' : 'agentBuilder.setUp.createHelp'), action: creating ? '' : t('agentBuilder.setUp.createButton'),
  })
  if (shows.signIn.length) list.push({
    id: 'signIn', title: useKey ? t('agentBuilder.setUp.keyUsed') : t(shows.signIn.length > 1 ? 'agentBuilder.setUp.signIn' : 'agentBuilder.setUp.signInAgain', { account: ACCOUNT }), help: '', done: useKey || signedIn,
    action: t('agentBuilder.setUp.signInButton'), run: openSignIn,
  })
  return list.map((step, index) => ({ ...step, number: index + 1 }))
})
const current = computed(() => steps.value.find((step) => !step.done) ?? null)
const link = 'rounded text-[0.8125rem] font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
</script>
