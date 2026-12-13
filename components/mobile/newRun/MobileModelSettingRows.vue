<template>
  <!-- lead-radar-chat-phone-789 (DC-P04, REQ-015, UC-017): the chosen model's settings on the phone (Configure and New
       run), drawn as the phone's own rows instead of the desktop's boxed selects (ModelConfigSection). The parameters,
       their names, options, defaults and rules are the desktop's (same schema, same "Default" option when the setting has
       no default); only the drawing changes. A choice opens the choice sheet with the setting's description at its top
       (the desktop's ⓘ); an on/off setting is a switch in the row. -->
  <div data-testid="mobile-model-settings">
    <template v-for="(param, key) in schema" :key="key">
      <MobileChoiceSheet
        v-if="param.enum"
        :model-value="choiceValue(String(key), param)"
        :label="labelOf(String(key), param)"
        :items="choiceItems(param)"
        :sheet-note="param.description ?? ''"
        :disabled="disabled"
        :test-id="`${idPrefix}-model-setting-${key}`"
        @update:model-value="pick(String(key), $event)"
      />
      <section v-else-if="param.type === 'boolean'" class="border-b border-slate-100 bg-white" :data-testid="`${idPrefix}-model-setting-${key}`">
        <label class="flex min-h-[3.5rem] w-full items-center gap-3 py-2">
          <span class="min-w-0 flex-1 text-[0.9375rem] leading-5 text-slate-700">{{ labelOf(String(key), param) }}</span>
          <button
            type="button"
            role="switch"
            :aria-checked="config[String(key)] === true"
            :disabled="disabled"
            class="relative inline-flex h-7 w-12 flex-shrink-0 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50"
            :class="config[String(key)] === true ? 'bg-blue-600' : 'bg-slate-300'"
            @click="update(String(key), config[String(key)] !== true)"
          >
            <span class="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform" :class="config[String(key)] === true ? 'translate-x-[1.375rem]' : 'translate-x-0.5'" aria-hidden="true" />
          </button>
        </label>
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import MobileChoiceSheet from '~/components/mobile/newRun/MobileChoiceSheet.vue';
import { applyModelConfigSchemaDefaults, getValidSchemaDefault, resolveEffectiveConfigValue, type UiModelConfigSchema } from '~/utils/llmConfigSchema';

const DEFAULT_OPTION = '__default__';
const props = withDefaults(defineProps<{
  schema: UiModelConfigSchema;
  modelConfig: Record<string, unknown> | null | undefined;
  disabled?: boolean;
  idPrefix?: string;
}>(), { disabled: false, idPrefix: 'mobile-run' });
const emit = defineEmits<{ (event: 'update:config', value: Record<string, unknown> | null): void }>();

const config = computed<Record<string, unknown>>(() => applyModelConfigSchemaDefaults(props.schema, props.modelConfig ?? {}) ?? {});
/** The desktop's label: the schema title, else the key in words ("reasoning_effort" → "Reasoning Effort"). */
const labelOf = (key: string, param: UiModelConfigSchema[string]): string => param.title
  ?? key.split('_').map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
const choiceItems = (param: UiModelConfigSchema[string]) => [
  ...(getValidSchemaDefault(param) === undefined ? [{ id: DEFAULT_OPTION, label: 'Default' }] : []),
  ...(param.enum ?? []).map((option) => ({ id: String(option), label: String(option) })),
];
const choiceValue = (key: string, param: UiModelConfigSchema[string]): string => {
  const value = resolveEffectiveConfigValue(param, config.value[key]);
  return value === undefined ? DEFAULT_OPTION : String(value);
};
function update(key: string, value: unknown): void {
  const next = { ...config.value };
  if (value === undefined) delete next[key]; else next[key] = value;
  emit('update:config', Object.keys(next).length ? next : null);
}
function pick(key: string, value: string): void { update(key, value === DEFAULT_OPTION ? undefined : value); }
</script>
