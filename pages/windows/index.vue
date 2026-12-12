<template>
  <!-- windows-first-run-792 (design): NOT product UI. Picks which simulated Windows PC the review starts on
       (a starting context, like the electron_* contexts). Everything after this happens by clicking on the PC. -->
  <div class="min-h-screen bg-slate-50 px-6 py-10 font-sans text-gray-900" data-testid="windows-pc-chooser">
    <div class="mx-auto max-w-3xl">
      <NuxtLink to="/computers" class="text-sm font-medium text-blue-700 hover:underline" data-testid="windows-to-computers">← Mac, Linux and Windows</NuxtLink>
      <div class="mt-3 flex items-center gap-3">
        <img src="/autobyteus-icon.svg" alt="" class="h-9 w-9" aria-hidden="true" />
        <h1 class="text-2xl font-semibold">AutoByteus on a Windows PC</h1>
      </div>
      <p class="mt-2 text-sm leading-6 text-gray-600">Pick a PC. Each one opens as a Windows desktop; from there everything happens by clicking, as on a real PC. On a new PC, start by double-clicking <span class="font-medium text-gray-800">AutoByteus Setup</span> on the desktop.</p>
      <p class="mt-1 text-xs text-gray-500">This page and the Windows around the app are simulated for the review; they are not part of AutoByteus. Sizes, versions and times are examples.</p>

      <section v-for="group in groups" :key="group.id" class="mt-8">
        <h2 class="text-sm font-semibold uppercase tracking-wide text-gray-500">{{ group.title }}</h2>
        <div class="mt-3 grid gap-3 sm:grid-cols-2">
          <button
            v-for="profile in profilesOf(group.id)"
            :key="profile.id"
            type="button"
            class="rounded-xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-300 hover:bg-blue-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            :data-testid="`windows-pc-${profile.id}`"
            @click="choose(profile.id)"
          >
            <span class="block text-sm font-semibold text-gray-900">{{ profile.title }}</span>
            <span class="mt-1 block text-sm text-gray-500">{{ profile.detail }}</span>
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PC_PROFILES, initialPcState, writePcState, type PcProfileId } from '~/prototype/windows-pc/windowsPcWorld'

definePageMeta({ layout: false })

const groups = [
  { id: 'first', title: 'First time: installing and setting up' },
  { id: 'cannot', title: 'PCs that can’t run AutoByteus' },
  { id: 'later', title: 'Later openings' },
] as const

const profilesOf = (group: string) => PC_PROFILES.filter(profile => profile.group === group)

async function choose(id: PcProfileId) {
  writePcState(initialPcState(id))
  await navigateTo('/windows/pc')
}
</script>
