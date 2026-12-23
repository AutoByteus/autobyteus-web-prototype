<template>
  <span class="h-2 w-2 shrink-0 rounded-full" :class="LOOK[state]" :data-state="state" aria-hidden="true"></span>
</template>

<script setup lang="ts">
import type { WorkState } from '~/prototype/builder/builderWorld.mjs'

defineProps<{ state: WorkState }>()
/** Amber asks for the user; blue pulses while it works; a ring waits for its turn; done and stopped are quiet. */
const LOOK: Record<WorkState, string> = {
  needsAnswer: 'bg-amber-500',
  working: 'bg-blue-500 animate-pulse motion-reduce:animate-none',
  waitsForComputer: 'border-[1.5px] border-blue-400',
  done: 'bg-gray-300',
  stopped: 'bg-gray-300',
}
</script>
