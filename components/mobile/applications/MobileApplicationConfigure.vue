<template>
  <!-- applications-on-phone-781 (DEC-016, UC-012): an application's Configure on the phone. The shape of the phone's run
       Settings (MobileRunSettings): rows, the node's refusal, Save at the bottom. Each of the app's agents and teams once,
       by its own name with initials (as the desktop's Configure), with New run's Runtime and Model rows and the model's
       settings (MobileRuntimeModelRows); then the app's settings. Keys and the folder are shown only, with a lock, and
       one line says where they change (DEC-017). Save keeps the application running; its new work uses the change. -->
  <section class="fixed inset-0 z-30 flex h-[100dvh] flex-col bg-white text-slate-900" data-testid="mobile-application-configure">
    <header class="flex h-12 flex-shrink-0 items-center border-b border-slate-200 bg-white pl-1 pr-1">
      <button
        type="button"
        class="flex h-12 min-w-0 items-center gap-2 rounded-full pl-3 pr-4 text-slate-600 active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        data-testid="mobile-application-configure-back"
        @click="$emit('back')"
      >
        <Icon icon="heroicons:arrow-left-20-solid" class="h-6 w-6 flex-shrink-0" aria-hidden="true" />
        <span class="truncate text-base font-medium text-slate-700">{{ appName }}</span>
      </button>
      <h1 class="sr-only">Configure {{ appName }}</h1>
    </header>

    <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-6" data-testid="mobile-application-configure-scroll">
      <section v-for="(slot, index) in draft.slots" :key="slot.key" :class="index > 0 ? 'mt-3' : ''" :data-testid="`mobile-application-slot-${slot.key}`">
        <h2 class="flex min-h-[2.75rem] items-center gap-2.5 pt-2">
          <span class="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-[0.6875rem] font-semibold text-slate-600" aria-hidden="true">
            <Icon v-if="slot.kind === 'team'" icon="heroicons:user-group-20-solid" class="h-4 w-4" />
            <template v-else>{{ initialsOf(slot.name) }}</template>
          </span>
          <span class="min-w-0 truncate text-base font-semibold text-slate-900">{{ slot.name }}</span>
        </h2>
        <MobileRuntimeModelRows
          :runtime-kind="slot.runtimeKind"
          :llm-model-identifier="slot.llmModelIdentifier"
          :seed-model-identifier="savedSlot(slot.key)?.llmModelIdentifier ?? null"
          :llm-config="slot.llmConfig"
          :disabled="saving"
          @update:runtime-kind="slot.runtimeKind = $event"
          @update:llm-model-identifier="slot.llmModelIdentifier = $event"
          @update:llm-config="slot.llmConfig = $event"
        />
        <div class="flex h-14 items-center gap-3 border-b border-slate-100" :data-testid="`mobile-application-folder-${slot.key}`">
          <span class="w-24 flex-shrink-0 text-[0.9375rem] text-slate-500">Folder</span>
          <span class="min-w-0 flex-1 truncate text-right text-[0.9375rem] text-slate-600" dir="rtl" :title="slot.folder"><bdi>{{ slot.folder }}</bdi></span>
          <Icon icon="heroicons:lock-closed-20-solid" class="h-4 w-4 flex-shrink-0 text-slate-300" aria-label="Changed on your computer" />
        </div>
      </section>

      <section v-if="draft.settings.length" class="mt-3" data-testid="mobile-application-settings">
        <h2 class="flex min-h-[2.75rem] items-center pt-2 text-base font-semibold text-slate-900">Settings</h2>
        <div v-for="setting in draft.settings" :key="setting.key" class="flex h-14 items-center gap-3 border-b border-slate-100" :data-testid="`mobile-application-setting-${setting.key}`">
          <label :for="`mobile-app-setting-${setting.key}`" class="w-24 flex-shrink-0 text-[0.9375rem] leading-5 text-slate-500">{{ setting.label }}</label>
          <template v-if="setting.kind === 'secret'">
            <span :id="`mobile-app-setting-${setting.key}`" class="min-w-0 flex-1 truncate text-right text-[0.9375rem]" :class="setting.set ? 'text-slate-600' : 'font-medium text-amber-700'">{{ setting.set ? 'Set' : 'Not set' }}</span>
            <Icon icon="heroicons:lock-closed-20-solid" class="h-4 w-4 flex-shrink-0 text-slate-300" aria-label="Changed on your computer" />
          </template>
          <input
            v-else-if="setting.kind === 'text'"
            :id="`mobile-app-setting-${setting.key}`"
            v-model="setting.value"
            type="text"
            class="h-11 min-w-0 flex-1 truncate rounded-lg border-0 bg-transparent px-2 text-right text-base font-medium text-slate-900 placeholder:font-normal placeholder:text-blue-700 focus:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter"
            :disabled="saving"
          >
          <input
            v-else
            :id="`mobile-app-setting-${setting.key}`"
            :value="setting.value ?? ''"
            type="text"
            inputmode="numeric"
            class="h-11 min-w-0 flex-1 truncate rounded-lg border-0 bg-transparent px-2 text-right text-base font-medium text-slate-900 placeholder:font-normal placeholder:text-blue-700 focus:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter"
            :disabled="saving"
            @input="setting.value = ($event.target as HTMLInputElement).value.trim() === '' ? null : Number(($event.target as HTMLInputElement).value.replace(/\D/g, ''))"
          >
        </div>
      </section>

      <p class="mt-4 flex items-start gap-2 text-sm leading-5 text-slate-500" data-testid="mobile-application-configure-computer-note">
        <Icon icon="heroicons:lock-closed-20-solid" class="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-300" aria-hidden="true" />
        Keys and folders change in AutoByteus on your computer.
      </p>

      <p v-if="refusal" class="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert" data-testid="mobile-application-configure-error">{{ refusal }}</p>
    </div>

    <div class="flex-shrink-0 border-t border-slate-100 bg-white px-4 pb-3 pt-2" style="padding-bottom: max(0.75rem, env(safe-area-inset-bottom))">
      <!-- The desktop's note, shown by Save only when there is a change and the application runs. -->
      <p v-if="dirty && running" class="pb-2 text-[0.8125rem] leading-5 text-slate-500" data-testid="mobile-application-configure-running-note">Changes apply to {{ appName }}’s new work. Agents working now keep their current settings.</p>
      <button
        type="button"
        class="h-14 w-full rounded-2xl bg-blue-600 px-4 text-base font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
        :disabled="!dirty || saving"
        data-testid="mobile-application-configure-save"
        @click="save"
      >{{ saving ? 'Saving…' : 'Save' }}</button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { computed, reactive, ref } from 'vue';
import MobileRuntimeModelRows from '~/components/mobile/newRun/MobileRuntimeModelRows.vue';
import { savePhoneConfiguration, usePhoneApplications, type PhoneConfiguration } from '~/prototype/phone-applications/phoneApplicationsWorld';

const props = defineProps<{ applicationId: string; appName: string }>();
const emit = defineEmits<{ (event: 'back'): void; (event: 'saved'): void }>();

const world = usePhoneApplications();
const saved = computed<PhoneConfiguration>(() => world.configurations[props.applicationId] ?? { slots: [], settings: [] });
const draft = reactive<PhoneConfiguration>(JSON.parse(JSON.stringify(saved.value)) as PhoneConfiguration);
const savedSlot = (key: string) => saved.value.slots.find((slot) => slot.key === key) ?? null;
const dirty = computed(() => JSON.stringify(draft) !== JSON.stringify(saved.value));
const running = computed(() => world.running[props.applicationId] === 'running');
const initialsOf = (name: string): string => name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('');

const saving = ref(false);
const refusal = ref<string | null>(null);
async function save(): Promise<void> {
  saving.value = true;
  refusal.value = null;
  const result = await savePhoneConfiguration(props.applicationId, draft);
  saving.value = false;
  if (result.ok) emit('saved');
  else refusal.value = result.reason;
}
</script>
