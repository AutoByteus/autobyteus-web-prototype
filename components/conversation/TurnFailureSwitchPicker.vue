<template>
  <!-- autobyteus-83 REQ-009/010: "Switch model" on the failed turn's card; only models that can run now, the suggestion first
       and preselected, one action: Switch and continue.
       switch-model-settings-820 (autobyteus-820 REQ-004/005): the form is Settings' own model area. On the desktop it is
       Settings' card with its Model row and the chosen model's settings rows (Thinking, then each other setting, e.g. Fast
       mode); on the phone it is the phone Settings' rows (Runtime, Model, then the model's settings). The model's defaults
       are preselected and a new model resets them, as in Settings. -->
  <div
    ref="rootEl"
    class="turn-failure-picker mt-3 scroll-mb-4 rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
    :class="phone ? 'px-4 pb-3 pt-1' : 'w-full max-w-lg px-4 pb-3 pt-2'"
    role="group"
    :aria-label="t('turnFailure.picker.title')"
    data-testid="turn-failure-picker"
  >
    <div v-if="loading" class="flex min-h-[2.25rem] items-center gap-2 text-sm text-gray-500" role="status" data-testid="turn-failure-picker-loading">
      <Icon icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
      {{ t('turnFailure.picker.loading') }}
    </div>

    <template v-else>
      <p v-if="options.length === 0" class="py-2 text-sm text-gray-700 dark:text-gray-300" role="status" data-testid="turn-failure-picker-empty">
        {{ t('turnFailure.picker.empty') }}
      </p>

      <!-- Phone: the phone Settings' rows; each opens its bottom sheet. -->
      <div v-else-if="phone" data-testid="turn-failure-picker-rows">
        <MobileChoiceSheet
          :model-value="values.runtimeKind || runtimeKinds[0]"
          label="Runtime"
          :items="runtimeItems"
          :disabled="submitting"
          test-id="turn-failure-runtime"
          item-noun="runtimes"
          @update:model-value="onPhoneRuntime"
        />
        <MobileChoiceSheet
          :model-value="values.llmModelIdentifier"
          label="Model"
          :items="modelItems"
          :selected-label="selected?.label ?? ''"
          :help="selectedIsSuggested ? t('turnFailure.picker.suggested') : ''"
          :disabled="submitting"
          test-id="turn-failure-model"
          item-noun="models"
          @update:model-value="onPhoneModel"
        />
        <MobileModelSettingRows
          v-if="phoneSchema"
          :key="`${values.runtimeKind}:${values.llmModelIdentifier}`"
          :schema="phoneSchema"
          :model-config="values.llmConfig"
          :disabled="submitting"
          :apply-defaults="true"
          id-prefix="turn-failure"
          @update:config="(config: Record<string, unknown> | null) => setConfig(config)"
        />
      </div>

      <!-- Desktop: Settings' card rows (RunSettingsCard), Model then the model's settings. -->
      <RunSettingsCard
        v-else
        :values="values"
        :fields="FIELDS"
        :resettable="false"
        :catalog="catalog"
        :suggested="suggestedOption"
        test-suffix="switch"
        @change="onCardChange"
      />

      <!-- Right under the rows, at the right of a card no wider than its rows: Cancel, then Switch and continue (founder, round 1).
           On the phone the action takes the rest of the row. -->
      <div class="flex flex-wrap items-center justify-end gap-2" :class="phone ? 'mt-3 [&>button:last-child]:flex-1 [&>button]:px-5' : 'mt-2'">
        <TurnFailureButton variant="secondary" :disabled="submitting" data-testid="turn-failure-picker-cancel" @click="emit('cancel')">
          {{ t('turnFailure.picker.cancel') }}
        </TurnFailureButton>
        <TurnFailureButton
          v-if="options.length > 0"
          variant="primary"
          :disabled="!selected || submitting"
          :aria-busy="submitting ? 'true' : undefined"
          data-testid="turn-failure-picker-submit"
          @click="submit"
        >
          <Icon v-if="submitting" icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
          {{ submitting ? t('turnFailure.picker.submitting') : t('turnFailure.picker.submit') }}
        </TurnFailureButton>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { Icon } from '@iconify/vue';
import TurnFailureButton from '~/components/conversation/TurnFailureButton.vue';
import RunSettingsCard from '~/components/run-settings/RunSettingsCard.vue';
import { useRunSettingsPresentation } from '~/components/run-settings/useRunSettingsPresentation';
import MobileChoiceSheet from '~/components/mobile/newRun/MobileChoiceSheet.vue';
import MobileModelSettingRows from '~/components/mobile/newRun/MobileModelSettingRows.vue';
import type { ChatModelOption } from '~/composables/chat/useChatModelCatalog';
import type { RunMemberSettingChange, RunSettingField, RunSettingsValues } from '~/types/runSettings/RunSettings';
import { useLocalization } from '~/composables/useLocalization';
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts';
import { readFallbackSuggestion } from '~/services/runContinuation/fallbackSuggestionReading';
import { nodeReadingCatalog, switchableModels, type FailedLaunch } from '~/services/runContinuation/nodeReadingCatalog';
import { readNodeRuntimes } from '~/services/runContinuation/nodeRuntimeReading';

/** What a switch asks for: the runtime and model, and that model's settings (null: the model's defaults). */
export type SwitchLaunch = FailedLaunch & { llmConfig: Record<string, unknown> | null };

const props = defineProps<{
  /** The agent the failed turn belongs to: the node suggests a model for it. */
  agentDefinitionId: string;
  /** The launch the turn failed on: never offered. */
  failed: FailedLaunch;
  /** A switch was sent and is waiting for the node's answer. */
  submitting: boolean;
}>();
const emit = defineEmits<{ (event: 'submit', launch: SwitchLaunch): void; (event: 'cancel'): void }>();
const { t } = useLocalization();
const presentation = useRunSettingsPresentation();
// The phone app's conversation (the design reference serves it under /mobile).
const phone = useRoute().path.startsWith('/mobile');

const FIELDS: readonly RunSettingField[] = ['model', 'thinking'];
const loading = ref(true);
const rootEl = ref<HTMLElement | null>(null);
const options = ref<ChatModelOption[]>([]);
const suggestedOption = ref<ChatModelOption | null>(null);
const selected = ref<ChatModelOption | null>(null);
const llmConfig = ref<Record<string, unknown> | null>(null);
const catalog = computed(() => nodeReadingCatalog(options.value));

const same = (a: FailedLaunch, b: FailedLaunch) => a.runtimeKind === b.runtimeKind && a.llmModelIdentifier === b.llmModelIdentifier;
const selectedIsSuggested = computed(() => Boolean(selected.value && suggestedOption.value && same(selected.value, suggestedOption.value)));

/** Settings' values for the chosen model: Settings' rows read them; workspace and tool approval are not part of a switch. */
const values = computed<RunSettingsValues>(() => ({
  workspace: null, runtimeKind: selected.value?.runtimeKind ?? '', llmModelIdentifier: selected.value?.llmModelIdentifier ?? '',
  llmConfig: llmConfig.value, autoExecuteTools: false,
}));

/** A new model starts on its own defaults, as Settings does. */
const choose = (option: ChatModelOption) => {
  if (selected.value && same(selected.value, option)) return;
  selected.value = option;
  llmConfig.value = null;
  presentation.ensureCatalog(option.runtimeKind);
};
const setConfig = (config: Record<string, unknown> | null) => { llmConfig.value = config; };

const onCardChange = (change: RunMemberSettingChange) => {
  if (change.field === 'model') {
    const option = options.value.find((item) => same(item, change.choice));
    if (option) choose(option);
  } else if (change.field === 'thinking') {
    setConfig(change.llmConfig);
  }
};

// Phone rows: the runtimes with a model that can run now (the suggestion's first), then that runtime's models.
const runtimeKinds = computed(() => {
  const kinds = [...new Set(options.value.map((option) => option.runtimeKind))];
  const first = suggestedOption.value?.runtimeKind;
  return first ? [first, ...kinds.filter((kind) => kind !== first)] : kinds;
});
const runtimeItems = computed(() => runtimeKinds.value.map((kind) => ({ id: kind, label: agentRuntimeName(kind) })));
const modelItems = computed(() => {
  const runtimeKind = selected.value?.runtimeKind ?? runtimeKinds.value[0];
  const models = options.value.filter((option) => option.runtimeKind === runtimeKind);
  const suggested = suggestedOption.value && suggestedOption.value.runtimeKind === runtimeKind ? suggestedOption.value : null;
  const ordered = suggested ? [suggested, ...models.filter((option) => !same(option, suggested))] : models;
  return ordered.map((option) => ({
    id: option.llmModelIdentifier, label: option.label,
    group: suggested && same(option, suggested) ? t('turnFailure.picker.suggested') : agentRuntimeName(option.runtimeKind),
  }));
});
const onPhoneRuntime = (runtimeKind: string) => {
  if (runtimeKind === selected.value?.runtimeKind) return;
  const suggested = suggestedOption.value?.runtimeKind === runtimeKind ? suggestedOption.value : null;
  const option = suggested ?? options.value.find((item) => item.runtimeKind === runtimeKind);
  if (option) choose(option);
};
const onPhoneModel = (identifier: string) => {
  const runtimeKind = selected.value?.runtimeKind ?? runtimeKinds.value[0];
  const option = options.value.find((item) => item.runtimeKind === runtimeKind && item.llmModelIdentifier === identifier);
  if (option) choose(option);
};
const phoneSchema = computed(() => presentation.schemaOf(values.value) as any);

/** The form opens inside the chat, below the card's buttons: bring all of it into view, with as little scrolling as needed. */
const reveal = async () => {
  await nextTick();
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  rootEl.value?.scrollIntoView?.({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
};

// What can run now is read when the form opens (a reading is cheap and spends no tokens); the suggestion is read beside it.
// The suggestion is preselected only when it is one of the models the reading lists (never the failed or a blocked one).
onMounted(async () => {
  void reveal();
  const [report, suggestion] = await Promise.all([
    readNodeRuntimes({ force: true }),
    readFallbackSuggestion(props.agentDefinitionId, props.failed),
  ]);
  options.value = report ? switchableModels(report, props.failed) : [];
  for (const kind of new Set(options.value.map((option) => option.runtimeKind))) presentation.ensureCatalog(kind);
  suggestedOption.value = suggestion ? options.value.find((option) => same(option, suggestion)) ?? null : null;
  if (suggestedOption.value) choose(suggestedOption.value);
  loading.value = false;
  void reveal();
});

const submit = () => {
  if (selected.value) emit('submit', { runtimeKind: selected.value.runtimeKind, llmModelIdentifier: selected.value.llmModelIdentifier, llmConfig: llmConfig.value });
};
</script>
