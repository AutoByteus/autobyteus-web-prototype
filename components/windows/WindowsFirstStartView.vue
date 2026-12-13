<template>
  <!-- shared-folders-808 (design, flow 5.11) and windows-first-run-792 (design): the AutoByteus window on Windows at its first
       start. One view for the standalone reference (`/windows-first-start`) and the app on the simulated PC, so the two never
       drift. No badge above the title (the founder, 2026-12-13). The space line names the drive AutoByteus is set up on: a
       drive other than C: first ("use Drive:D as much as possible"), changeable until step 2 starts; setup never fills C:. -->
  <div class="px-6 py-10 sm:px-12" data-testid="windows-first-start">
    <div class="mx-auto max-w-lg">
      <h1 class="text-2xl font-semibold text-slate-900">{{ t('windowsFirstStart.title') }}</h1>
      <p class="mt-2 text-sm leading-6 text-slate-600">{{ resumed ? t('windowsFirstStart.welcomeBack') : t('windowsFirstStart.lead') }}</p>

      <ol class="mt-7 space-y-5" data-testid="windows-first-start-steps">
        <li v-for="(step, index) in steps" :key="step.id" class="flex gap-3" :data-testid="`windows-step-${step.id}`">
          <span
            class="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold"
            :class="step.status === 'done' ? 'bg-green-600 text-white' : step.status === 'active' ? 'bg-blue-600 text-white' : step.status === 'problem' ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-500'"
          >
            <svg v-if="step.status === 'done'" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            <template v-else>{{ index + 1 }}</template>
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-medium" :class="step.status === 'waiting' ? 'text-slate-500' : 'text-slate-900'">{{ step.label }}</p>
            <p v-if="step.line" class="mt-0.5 text-sm leading-6" :class="step.status === 'problem' ? 'text-amber-800' : 'text-slate-600'">{{ step.line }}</p>
            <div v-if="step.percent !== null" class="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100" role="progressbar" :aria-label="step.label" :aria-valuenow="step.percent" aria-valuemin="0" aria-valuemax="100">
              <div class="h-full rounded-full bg-blue-600 transition-[width] duration-500" :style="{ width: `${step.percent}%` }" />
            </div>
            <slot name="actions" :step="step" />
          </div>
        </li>
      </ol>

      <p v-if="ready" class="mt-8 flex items-center gap-2 text-sm font-medium text-green-700" role="status" data-testid="windows-ready">
        <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-green-200 border-t-green-600 motion-reduce:animate-none" aria-hidden="true" />
        {{ t('windowsFirstStart.ready') }}
      </p>

      <!-- windows-sr014-792 (SR-017): the PC can't run it; the "Not enough free space" block, with its own title and line -->
      <div v-else-if="blocked" class="mt-8 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3" role="alert" data-testid="windows-pc-blocked">
        <p class="text-sm font-medium text-amber-900">{{ t(`windowsFirstStart.blocked.${blocked}.title`) }}</p>
        <p class="mt-1 text-sm leading-6 text-amber-900">{{ t(`windowsFirstStart.blocked.${blocked}.line`) }}</p>
        <button v-if="pcCheckHasAction(blocked)" type="button" class="mt-3 rounded-md border border-amber-300 bg-white px-3.5 py-1.5 text-sm font-medium text-amber-900 hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500" data-testid="windows-check-again" @click="emit('checkAgain')">{{ t('windowsFirstStart.checkAgain') }}</button>
      </div>

      <!-- No drive can take it: setup waits before step 2 -->
      <div v-else-if="!drive" class="mt-8 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3" role="alert" data-testid="windows-no-space">
        <p class="text-sm font-medium text-amber-900">{{ t('windowsFirstStart.noSpace.title') }}</p>
        <p class="mt-1 text-sm leading-6 text-amber-900">{{ t('windowsFirstStart.noSpace.line', { gb: NEED_GB, reserve: WINDOWS_RESERVE_GB }) }}</p>
        <ul class="mt-1 text-sm text-amber-900">
          <li v-for="d in drives" :key="d.letter">{{ driveName(d) }}: {{ t('windowsFirstStart.drive.free', { gb: d.freeGb }) }}</li>
        </ul>
        <button type="button" class="mt-3 rounded-md border border-amber-300 bg-white px-3.5 py-1.5 text-sm font-medium text-amber-900 hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500" data-testid="windows-check-space" @click="emit('checkAgain')">{{ t('windowsFirstStart.checkAgain') }}</button>
      </div>

      <!-- The drive: changeable until step 2 starts -->
      <template v-else>
        <p v-if="!choosing" class="mt-8 flex flex-wrap items-baseline gap-x-2 text-xs text-slate-500" data-testid="windows-drive-line">
          <span>{{ driveLocked ? t('windowsFirstStart.sizeLocked', { gb: NEED_GB, drive }) : t('windowsFirstStart.size', { gb: NEED_GB, drive }) }}</span>
          <button
            v-if="!driveLocked && drives.length > 1"
            type="button"
            class="rounded font-medium text-blue-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            data-testid="windows-drive-change"
            @click="choosing = true"
          >{{ t('windowsFirstStart.changeDrive') }}</button>
        </p>
        <fieldset v-else class="mt-8" data-testid="windows-drive-choice">
          <legend class="text-xs font-medium text-slate-600">{{ t('windowsFirstStart.drive.legend', { gb: NEED_GB }) }}</legend>
          <div class="mt-2 divide-y divide-slate-100 rounded-lg border border-slate-200">
            <label
              v-for="d in drives"
              :key="d.letter"
              class="flex items-center gap-3 px-3 py-2.5 text-sm"
              :class="driveFit(d) === 'ok' ? 'cursor-pointer hover:bg-slate-50' : 'cursor-not-allowed'"
              :data-testid="`windows-drive-${d.letter}`"
            >
              <input
                type="radio"
                name="windows-drive"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 disabled:opacity-40"
                :value="d.letter"
                :checked="d.letter === drive"
                :disabled="driveFit(d) !== 'ok'"
                @change="emit('chooseDrive', d.letter)"
              >
              <span class="min-w-0 flex-1" :class="driveFit(d) === 'ok' ? 'text-slate-900' : 'text-slate-400'">
                {{ driveName(d) }}
                <span v-if="driveFit(d) !== 'ok'" class="block text-xs text-slate-500">{{ t(driveFit(d) === 'small' ? 'windowsFirstStart.drive.small' : 'windowsFirstStart.drive.windows') }}</span>
              </span>
              <span class="flex-shrink-0 tabular-nums text-slate-500">{{ t('windowsFirstStart.drive.free', { gb: d.freeGb }) }}</span>
            </label>
          </div>
          <button type="button" class="mt-3 rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="windows-drive-done" @click="choosing = false">{{ t('windowsFirstStart.drive.done') }}</button>
        </fieldset>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { NEED_GB, WINDOWS_RESERVE_GB, driveFit, type PcDrive } from '~/prototype/windows-pc/windowsPcWorld'
import { pcCheckHasAction, type FirstStartStep, type PcCheck } from '~/prototype/windows-pc/firstStartSteps'

const props = defineProps<{
  resumed: boolean
  steps: FirstStartStep[]
  ready: boolean
  drives: PcDrive[]
  /** The drive AutoByteus is set up on; null when no drive can take it. */
  drive: string | null
  /** Step 2 has started: the drive can no longer change. */
  driveLocked: boolean
  /** windows-sr014-792 (SR-017): the PC can't run it. */
  blocked?: PcCheck | null
}>()
const emit = defineEmits<{ chooseDrive: [letter: string]; checkAgain: []; choosing: [open: boolean] }>()
const { t } = useLocalization()
const choosing = ref(false)
const driveName = (d: PcDrive) => `${d.label} (${d.letter}:)`
watch(() => props.driveLocked, (locked) => { if (locked) choosing.value = false })
// Setup waits before step 2 while the drives are open.
watch(choosing, (open) => emit('choosing', open))
</script>
