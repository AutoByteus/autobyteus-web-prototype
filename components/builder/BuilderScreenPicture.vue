<template>
  <!-- NOT product UI: a stand-in for the live screen of a computer (the app shows the real one over VNC). The sign-in page
       is the account provider's own; here an invented one, so that the way through it can be clicked. -->
  <div class="absolute inset-0 overflow-auto bg-gradient-to-br from-slate-300 to-slate-400" data-testid="builder-screen-picture">
    <div v-if="signIn" class="absolute inset-4 flex flex-col overflow-hidden rounded-lg bg-white shadow-lg sm:inset-8">
      <div class="flex items-center gap-2 bg-slate-200 px-3 py-2 text-xs text-slate-600"><span class="h-2.5 w-2.5 rounded-full bg-slate-400" /><span class="h-2.5 w-2.5 rounded-full bg-slate-400" /><span class="ml-2 flex-1 truncate rounded bg-white px-3 py-1">https://account.example.invalid/sign-in</span></div>
      <form class="flex flex-1 flex-col items-center justify-center gap-3 px-6" novalidate @submit.prevent="submit">
        <p class="text-xl font-semibold text-slate-900">{{ step === 'email' ? `Sign in to ${account}` : 'Allow AutoByteus to use this account?' }}</p>
        <template v-if="step === 'email'">
          <input ref="field" v-model="email" type="email" class="w-72 rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Email" aria-label="Email" data-testid="stand-in-email" />
          <p v-if="wrong" class="text-xs text-red-600" role="alert">Enter your email address.</p>
        </template>
        <p v-else class="text-sm text-slate-600">{{ email }}</p>
        <button type="submit" class="w-72 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white" data-testid="stand-in-continue">{{ step === 'email' ? 'Continue' : 'Allow' }}</button>
      </form>
    </div>
    <div v-else class="absolute inset-x-0 bottom-0 flex h-9 items-center gap-2 bg-slate-800/90 px-3"><span class="h-4 w-4 rounded bg-slate-500" /><span class="h-4 w-4 rounded bg-slate-500" /></div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'

defineProps<{ signIn?: boolean; account: string }>()
const emit = defineEmits<{ (event: 'signed-in', email: string): void }>()
const step = ref<'email' | 'allow'>('email')
const email = ref('')
const wrong = ref(false)
const field = ref<HTMLInputElement | null>(null)
const submit = () => {
  if (step.value === 'allow') { emit('signed-in', email.value.trim()); return }
  wrong.value = !/\S+@\S+/.test(email.value)
  if (!wrong.value) step.value = 'allow'
}
onMounted(() => { void nextTick(() => field.value?.focus()) })
</script>
