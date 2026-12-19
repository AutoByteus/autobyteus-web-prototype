<template>
  <div class="relative min-w-0">
    <input
      :id="id" :value="modelValue" :type="shown ? 'text' : 'password'" :disabled="disabled" autocomplete="new-password" spellcheck="false"
      :class="[field, 'pr-10']" :placeholder="placeholder" :aria-label="label" :data-testid="testid"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <button type="button" class="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :aria-label="shown ? t('settings.vault.hideTyped') : t('settings.vault.showTyped')" @click="shown = !shown">
      <Icon v-if="shown" icon="heroicons:eye-slash-20-solid" class="h-4 w-4" /><Icon v-else icon="heroicons:eye-20-solid" class="h-4 w-4" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useLocalization } from '~/composables/useLocalization'
import { field } from './vaultStyles'

defineProps<{ modelValue: string; placeholder?: string; label?: string; id?: string; testid?: string; disabled?: boolean }>()
const emit = defineEmits<{ (event: 'update:modelValue', value: string): void }>()
const { t } = useLocalization()
const shown = ref(false)
</script>
