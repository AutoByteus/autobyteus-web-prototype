<template>
  <DefinitionAvatar
    :kind="target.kind"
    :name="target.name"
    :avatar-url="avatarUrl"
    alt=""
    :icon-class="small ? 'h-3.5 w-3.5' : 'h-5 w-5'"
    class="bg-slate-100 font-semibold text-slate-600"
    :class="[small ? 'h-6 w-6 text-[0.5625rem]' : 'h-10 w-10 text-sm', target.kind === 'team' ? (small ? 'rounded-md' : 'rounded-xl') : 'rounded-full']"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import DefinitionAvatar from '~/components/common/DefinitionAvatar.vue'
import type { EvaluationTarget } from '~/prototype/evaluations/evaluationsWorld.mjs'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'

const props = withDefaults(defineProps<{ target: EvaluationTarget; small?: boolean }>(), { small: false })
const agents = useAgentDefinitionStore()
const teams = useAgentTeamDefinitionStore()
const avatarUrl = computed(() => (props.target.kind === 'team'
  ? teams.agentTeamDefinitions.find((entry) => entry.id === props.target.id)?.avatarUrl
  : agents.getAgentDefinitionById(props.target.id)?.avatarUrl) ?? null)
</script>
