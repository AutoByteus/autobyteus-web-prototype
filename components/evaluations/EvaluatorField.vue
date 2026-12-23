<template>
  <!-- Quiet until opened: most people keep the ready-made evaluator. -->
  <div data-testid="evaluation-evaluator">
    <p v-if="!open" class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
      <span>{{ t('evaluations.form.evaluatedBy') }}</span>
      <span class="font-medium text-slate-900" data-testid="evaluation-evaluator-name">{{ evaluator.name }}</span>
      <template v-if="modelText"><span aria-hidden="true">·</span><span data-testid="evaluation-evaluator-model">{{ modelText }}</span></template>
      <button ref="changeRef" type="button" class="ml-1 rounded font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="evaluation-evaluator-change" @click="show">{{ t('evaluations.form.change') }}</button>
    </p>
    <div v-else data-testid="evaluation-evaluator-settings">
      <label for="evaluation-evaluator-field" class="block text-sm font-medium text-slate-700">{{ t('evaluations.form.evaluatedBy') }}</label>
      <RunTargetSwitcher
        class="mt-2"
        field
        no-orgs
        field-id="evaluation-evaluator-field"
        :name="evaluator.name"
        :current-key="`${evaluator.kind}:${evaluator.id}`"
        :leading="{ ...READY_MADE_EVALUATOR, description: t('evaluations.form.evaluatorHelp') }"
        :exclude-key="subject ? `${subject.kind}:${subject.id}` : ''"
        @choose="choose"
      >
        <template #field-value><EvaluationAvatar :target="evaluator" small /><span class="min-w-0 truncate font-medium text-slate-900">{{ evaluator.name }}</span></template>
      </RunTargetSwitcher>
      <div class="mt-3 max-w-md">
        <RunSettingsCard :values="values" :fields="['model', 'thinking']" drill-in @change="change" />
      </div>
      <!-- An own evaluator without a model that can run here: said before the start. -->
      <p v-if="error && !values.llmModelIdentifier" class="mt-1 text-sm text-red-600" role="alert" data-testid="evaluation-evaluator-error">{{ t('evaluations.form.evaluatorModelRequired') }}</p>
      <div v-if="members.length" class="mt-2 flex">
        <div><RunMembersLine subject-kind="team" :subject-name="evaluator.name" :nodes="members" @change="changeMember" @reset="resetMember" @reset-all="overrides = {}" /></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import RunTargetSwitcher, { type RunTargetChoice } from '~/components/run-settings/RunTargetSwitcher.vue'
import RunSettingsCard from '~/components/run-settings/RunSettingsCard.vue'
import RunMembersLine from '~/components/run-settings/RunMembersLine.vue'
import { useRunSettingsPresentation } from '~/components/run-settings/useRunSettingsPresentation'
import { useLocalization } from '~/composables/useLocalization'
import { READY_MADE_EVALUATOR, type EvaluationTarget } from '~/prototype/evaluations/evaluationsWorld.mjs'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'
import { useLLMProviderConfigStore } from '~/stores/llmProviderConfig'
import type { AgentConfigOverride } from '~/types/agent/TeamRunConfig'
import { DEFAULT_AGENT_RUNTIME_KIND } from '~/types/agent/AgentRunConfig'
import { normalizeDefaultLaunchConfig } from '~/types/launch/defaultLaunchConfig'
import type { RunMemberSettingChange, RunMemberSettingReset, RunSettingsValues } from '~/types/runSettings/RunSettings'
import { readChatLastModel } from '~/utils/chat/chatLastModelPreference'
import { explicitChatModelConfig } from '~/utils/runSettings/explicitModelConfig'
import { editMemberOverride, resetMemberOverride, type MemberOverrideDeps } from '~/utils/runSettings/memberOverrides'
import { buildTeamMemberTree } from '~/utils/runSettings/runMemberTree'
import { startModelCatalog } from '~/services/runSettings/startModelCatalog'
import { definitionStartOrder, resolveStartModel } from '~/utils/runSettings/startModelDefaults'
import EvaluationAvatar from './EvaluationAvatar.vue'

const props = defineProps<{ subject: EvaluationTarget | null }>()
const evaluator = defineModel<EvaluationTarget>({ required: true })

const { t } = useLocalization()
const agents = useAgentDefinitionStore()
const teams = useAgentTeamDefinitionStore()
const catalogs = useLLMProviderConfigStore()
const presentation = useRunSettingsPresentation()

const values = ref<RunSettingsValues>({ workspace: null, runtimeKind: DEFAULT_AGENT_RUNTIME_KIND, llmModelIdentifier: '', llmConfig: null, autoExecuteTools: true })
const overrides = ref<Record<string, AgentConfigOverride>>({})
const modelText = computed(() => presentation.modelLabel(values.value))

const schemaFor = (runtimeKind: string, llmModelIdentifier: string) => catalogs.modelConfigSchemaByIdentifier(runtimeKind, llmModelIdentifier)
const deps: MemberOverrideDeps = { defaultConfigFor: (choice) => explicitChatModelConfig(schemaFor(choice.runtimeKind, choice.llmModelIdentifier), null), schemaFor }

/** A chosen evaluator starts with its own usual model, as in New chat. */
watch(() => evaluator.value.id, async () => {
  overrides.value = {}
  const target = evaluator.value
  const definition = target.kind === 'team' ? teams.agentTeamDefinitions.find((entry) => entry.id === target.id) : agents.getAgentDefinitionById(target.id)
  const choice = await resolveStartModel(
    definitionStartOrder({ definitionDefaults: normalizeDefaultLaunchConfig(definition?.defaultLaunchConfig), lastChatModel: readChatLastModel() }),
    startModelCatalog(), DEFAULT_AGENT_RUNTIME_KIND,
  ).catch(() => null)
  if (!choice || evaluator.value.id !== target.id) return
  values.value = { ...values.value, runtimeKind: choice.runtimeKind, llmModelIdentifier: choice.llmModelIdentifier, llmConfig: explicitChatModelConfig(schemaFor(choice.runtimeKind, choice.llmModelIdentifier), choice.llmConfig) }
}, { immediate: true })

const choose = (choice: RunTargetChoice) => {
  if (choice.definitionId === READY_MADE_EVALUATOR.id) { evaluator.value = READY_MADE_EVALUATOR; return }
  const name = choice.kind === 'team' ? teams.agentTeamDefinitions.find((entry) => entry.id === choice.definitionId)?.name : agents.getAgentDefinitionById(choice.definitionId)?.name
  evaluator.value = { kind: choice.kind === 'team' ? 'team' : 'agent', id: choice.definitionId, name: name ?? '' }
}
// The subject was chosen after its evaluator: nobody judges itself.
watch(() => props.subject?.id, (id) => { if (id === evaluator.value.id) evaluator.value = READY_MADE_EVALUATOR })

const change = (value: RunMemberSettingChange) => {
  if (value.field === 'model') values.value = { ...values.value, ...value.choice, llmConfig: deps.defaultConfigFor(value.choice) }
  else if (value.field === 'thinking') values.value = { ...values.value, llmConfig: value.llmConfig }
}

const members = computed(() => {
  const team = evaluator.value.kind === 'team' ? teams.agentTeamDefinitions.find((entry) => entry.id === evaluator.value.id) : null
  return team ? buildTeamMemberTree({ team, root: values.value, agentOverrides: overrides.value, pinnedAddresses: [], launchNotes: {} }, { schemaFor, sameWorkspace: () => true }) : []
})
const setOverride = (key: string, next: AgentConfigOverride | null) => {
  const { [key]: _old, ...rest } = overrides.value
  overrides.value = next ? { ...rest, [key]: next } : rest
}
const changeMember = (key: string, value: RunMemberSettingChange) => { if (value.field !== 'workspace') setOverride(key, editMemberOverride(overrides.value[key], values.value, value, deps)) }
const resetMember = (key: string, value: RunMemberSettingReset) => setOverride(key, resetMemberOverride(overrides.value[key], values.value, value, deps))

const open = ref(false)
const changeRef = ref<HTMLElement | null>(null)
const error = ref(false)
/** Called at Start: opens the settings when the evaluator cannot run. */
const check = async () => {
  error.value = !values.value.llmModelIdentifier
  if (error.value) { open.value = true; await nextTick(); document.querySelector<HTMLElement>('[data-testid="evaluation-evaluator-settings"] [data-test="run-setting-model"] button')?.focus() }
  return !error.value
}
defineExpose({ check })
const show = async () => { open.value = true; await nextTick(); document.getElementById('evaluation-evaluator-field')?.focus() }
</script>
