<template>
  <!-- applications-on-phone-781 (DEC-016, UC-012): an application's Configure on the phone. The shape of the phone's run
       Settings (MobileRunSettings): rows, the node's refusal, Save at the bottom. Each of the app's agents and teams once,
       by its own name with initials (as the desktop's Configure), with New run's Runtime and Model rows and the model's
       settings (MobileRuntimeModelRows) and New run's Folder row; then the app's settings. Keys show their state only,
       with a lock, and one line says where they change (DEC-017). Save keeps the application running; its new work uses the change. -->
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
      <!-- DEC-018: the desktop's readiness notice (ApplicationLaunchReadinessNotice) when the saved setup cannot run: its
           title, problems, effect, the "choose another" fix and Check again; not the sign-in fix, which runs on the
           computer. "on this computer" reads "on <node>" on the phone. -->
      <section v-if="problems.length" class="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900" role="alert" data-testid="mobile-application-readiness-notice">
        <h2 class="text-base font-semibold">{{ appName }} can’t run yet</h2>
        <ul class="mt-2 list-disc space-y-1 pl-5">
          <li v-for="problem in problems" :key="problem.runtimeName">{{ appName }} is set to use {{ problem.runtimeName }}, which isn’t signed in on {{ nodeName }}.</li>
        </ul>
        <p class="mt-2">Until this is fixed, {{ appName }} can’t start its agents, so you can’t enter it yet.</p>
        <p class="mt-2">Choose another runtime or model{{ draft.slots.length > 1 ? ` for ${problems.map((problem) => problem.slotName).join(', ')}` : '' }} below (for example Claude, a model with an API key, or a local model), then press Save.</p>
        <button type="button" class="mt-3 h-11 rounded-lg border border-amber-300 bg-white px-4 text-sm font-medium text-amber-900 active:bg-amber-100 disabled:opacity-60" :disabled="checking" data-testid="mobile-application-readiness-check" @click="checkAgain">{{ checking ? 'Checking…' : 'Check again' }}</button>
      </section>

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
        <!-- DEC-018: New run's Folder row (the node's folders and "Open a folder by path"). -->
        <MobileChoiceSheet
          :model-value="slot.folder"
          label="Folder"
          :items="folderItems(slot)"
          :disabled="saving"
          :selected-label="folderLabel(slot)"
          :test-id="`mobile-application-folder-${slot.key}`"
          item-noun="folders"
          @update:model-value="slot.folder = $event"
        >
          <template #footer>
            <div class="flex gap-2">
              <input
                v-model="pathDrafts[slot.key]"
                :data-testid="`mobile-application-folder-path-${slot.key}`"
                class="h-12 min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-base"
                placeholder="Open a folder by path"
                aria-label="Open a folder by path"
                autocomplete="off"
                :disabled="pathLoading[slot.key]"
                @keydown.enter.prevent="openPath(slot)"
              >
              <button type="button" class="h-12 rounded-xl bg-blue-600 px-5 text-base font-semibold text-white disabled:opacity-50" :data-testid="`mobile-application-folder-open-${slot.key}`" :disabled="!(pathDrafts[slot.key] ?? '').trim() || pathLoading[slot.key]" @click="openPath(slot)">
                {{ pathLoading[slot.key] ? 'Loading…' : 'Open' }}
              </button>
            </div>
            <p v-if="pathErrors[slot.key]" class="mt-2 text-sm text-red-700" :data-testid="`mobile-application-folder-error-${slot.key}`">{{ pathErrors[slot.key] }}</p>
          </template>
        </MobileChoiceSheet>
        <p v-if="refusals[slot.key]" class="mt-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">{{ refusals[slot.key] }}</p>
      </section>

      <section v-if="draft.settings.length" class="mt-3" data-testid="mobile-application-settings">
        <h2 class="flex min-h-[2.75rem] items-center pt-2 text-base font-semibold text-slate-900">Settings</h2>
        <p v-if="refusals.settings" class="mb-1 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert" data-testid="mobile-application-settings-error">{{ refusals.settings }}</p>
        <div v-for="setting in draft.settings" :key="setting.key" class="flex h-14 items-center gap-3 border-b border-slate-100" :data-testid="`mobile-application-setting-${setting.key}`">
          <label :for="`mobile-app-setting-${setting.key}`" class="w-24 flex-shrink-0 text-[0.9375rem] leading-5 text-slate-500">{{ setting.label }}</label>
          <template v-if="setting.kind === 'secret'">
            <span :id="`mobile-app-setting-${setting.key}`" class="min-w-0 flex-1 text-right text-[0.9375rem] leading-5" :class="keyState(setting) === 'Saved' ? 'text-slate-600' : 'font-medium text-amber-700'">{{ keyState(setting) }}</span>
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

      <p v-if="draft.settings.some((setting) => setting.kind === 'secret')" class="mt-4 flex items-start gap-2 text-sm leading-5 text-slate-500" data-testid="mobile-application-configure-computer-note">
        <Icon icon="heroicons:lock-closed-20-solid" class="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-300" aria-hidden="true" />
        Keys change in AutoByteus on your computer.
      </p>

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
import MobileChoiceSheet from '~/components/mobile/newRun/MobileChoiceSheet.vue';
import MobileRuntimeModelRows from '~/components/mobile/newRun/MobileRuntimeModelRows.vue';
import { useLocalization } from '~/composables/useLocalization';
import { workspacePathRefusalText } from '~/utils/workspace/workspacePathRefusal';
import {
  PHONE_NODE_FOLDERS, openPhoneNodeFolder, readinessProblems, savePhoneConfiguration, usePhoneApplications, vaultUnavailable,
  type PhoneConfiguration, type PhoneSetting, type PhoneSlot,
} from '~/prototype/phone-applications/phoneApplicationsWorld';

const props = defineProps<{ applicationId: string; appName: string; nodeName: string }>();
const emit = defineEmits<{ (event: 'back'): void; (event: 'saved'): void }>();
const { t } = useLocalization();

const world = usePhoneApplications();
const saved = computed<PhoneConfiguration>(() => world.configurations[props.applicationId] ?? { slots: [], settings: [] });
const draft = reactive<PhoneConfiguration>(JSON.parse(JSON.stringify(saved.value)) as PhoneConfiguration);
const savedSlot = (key: string) => saved.value.slots.find((slot) => slot.key === key) ?? null;
const dirty = computed(() => JSON.stringify(draft) !== JSON.stringify(saved.value));
const running = computed(() => world.running[props.applicationId] === 'running');
const initialsOf = (name: string): string => name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('');

/** The notice follows the saved setup (the node's readiness); Check again reads it again. */
const problems = computed(() => { void world.configurations[props.applicationId]; void checkTick.value; return readinessProblems(props.applicationId); });
const checkTick = ref(0);
const checking = ref(false);
const checkAgain = (): void => { checking.value = true; setTimeout(() => { checkTick.value += 1; checking.value = false; }, 700); };

/** Keys: the desktop's words; shown only (DEC-017). */
const keyState = (setting: PhoneSetting): string => {
  if (setting.kind !== 'secret') return '';
  if (vaultUnavailable()) return 'Can’t be saved right now';
  return setting.set ? 'Saved' : 'Not set';
};

/** Folder: the app's default folder, the node's folders, and any path opened on this screen. */
const defaultFolder = (slot: PhoneSlot): string => savedSlot(slot.key)?.folder ?? slot.folder;
const extraFolders = reactive<string[]>([]);
const baseName = (path: string): string => path.split('/').filter(Boolean).at(-1) ?? path;
const folderItems = (slot: PhoneSlot) => {
  const app = `/Users/you/AutoByteus/applications/${props.applicationId}/workspace`;
  return [...new Set([app, defaultFolder(slot), ...PHONE_NODE_FOLDERS, ...extraFolders])]
    .map((path) => ({ id: path, label: path === app ? 'Default folder' : baseName(path), detail: path }));
};
const folderLabel = (slot: PhoneSlot): string => folderItems(slot).find((item) => item.id === slot.folder)?.label ?? baseName(slot.folder);
const pathDrafts = reactive<Record<string, string>>({});
const pathErrors = reactive<Record<string, string>>({});
const pathLoading = reactive<Record<string, boolean>>({});
/** As New run: the node opens the path or refuses it, and its reason shows under the field. */
const openPath = async (slot: PhoneSlot): Promise<void> => {
  const path = (pathDrafts[slot.key] ?? '').trim();
  if (!path || pathLoading[slot.key]) return;
  pathLoading[slot.key] = true;
  delete pathErrors[slot.key];
  const refusal = await openPhoneNodeFolder(path);
  pathLoading[slot.key] = false;
  if (refusal) { pathErrors[slot.key] = workspacePathRefusalText(refusal, path, t); return; }
  if (!extraFolders.includes(path)) extraFolders.push(path);
  slot.folder = path;
  pathDrafts[slot.key] = '';
};

const saving = ref(false);
/** A refusal per part (an agent or team by its key, or `settings`): shown at that part (DEC-018). */
const refusals = reactive<Record<string, string>>({});
async function save(): Promise<void> {
  saving.value = true;
  for (const key of Object.keys(refusals)) delete refusals[key];
  const refused = await savePhoneConfiguration(props.applicationId, draft);
  saving.value = false;
  if (Object.keys(refused).length === 0) { emit('saved'); return; }
  Object.assign(refusals, refused);
}
</script>
