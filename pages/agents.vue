<template>
  <div class="h-full overflow-auto bg-gray-50">
    <div v-if="loading" class="flex min-h-[280px] items-center justify-center p-10">
      <div class="text-center">
        <div class="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-indigo-600"></div>
        <p class="mt-4 text-lg text-gray-600">{{ $t('agents.pages.agents.preparing_agent_manager') }}</p>
      </div>
    </div>

    <!-- shared-folders-808 (design, DEC-031): a computer With AutoByteus, switched to, has no agents yet -->
    <ComputerAgentsEmpty v-else-if="currentView === 'list' && usingComputer" :name="usingComputer.name" @create="handleNavigation({ view: 'create' })" />
    <AgentList v-else-if="currentView === 'list'" @navigate="handleNavigation" />
    <AgentCreate v-else-if="currentView === 'create'" @navigate="handleNavigation" />
    <AgentDetail
      v-else-if="currentView === 'detail' && currentId"
      :agent-definition-id="currentId"
      :return-to-team-id="returnToTeamId"
      @navigate="handleNavigation"
    />
    <AgentEdit v-else-if="currentView === 'edit' && currentId" :agent-definition-id="currentId" @navigate="handleNavigation" />

    <div v-else class="mx-auto mt-6 max-w-3xl rounded-xl border border-gray-200 bg-white p-8">
      <h2 class="text-xl font-bold text-gray-900">{{ $t('agents.pages.agents.invalid_view') }}</h2>
      <p class="mt-2 text-gray-600">{{ $t('agents.pages.agents.the_requested_view_is_not_available') }}</p>
      <button
        type="button"
        class="mt-4 text-indigo-600 hover:underline"
        @click="handleNavigation({ view: 'list' })"
      >{{ $t('agents.pages.agents.go_to_agents') }}</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useWorkspaceStore } from '~/stores/workspace';
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore';
import AgentList from '~/components/agents/AgentList.vue';
import ComputerAgentsEmpty from '~/components/settings/sharedFolders/ComputerAgentsEmpty.vue';
import { useManagedComputersStore } from '~/stores/managedComputersStore';
import AgentDetail from '~/components/agents/AgentDetail.vue';
import AgentCreate from '~/components/agents/AgentCreate.vue';
import AgentEdit from '~/components/agents/AgentEdit.vue';

const route = useRoute();
const router = useRouter();
const workspaceStore = useWorkspaceStore();
const agentDefStore = useAgentDefinitionStore();

const loading = ref(true);

onMounted(async () => {
  loading.value = true;
  try {
    await Promise.all([workspaceStore.fetchAllWorkspaces(), agentDefStore.fetchAllAgentDefinitions()]);
  } catch (error) {
    console.error('Failed to fetch initial data for agents page:', error);
  } finally {
    loading.value = false;
  }
});

type View = 'list' | 'detail' | 'create' | 'edit';

/** shared-folders-808 (design, DEC-031): this tab stands in for a computer's own AutoByteus window (opened by Open its
 *  AutoByteus, or the Nodes page's Open), `?computerWindow=<id>`, kept for the tab's life. */
const managedComputers = useManagedComputersStore();
const COMPUTER_WINDOW_KEY = 'autobyteus.prototype.computerWindow';
const computerWindowId = (() => {
  if (typeof window === 'undefined') return null;
  const asked = new URLSearchParams(window.location.search).get('computerWindow');
  if (asked) sessionStorage.setItem(COMPUTER_WINDOW_KEY, asked);
  return sessionStorage.getItem(COMPUTER_WINDOW_KEY);
})();
const usingComputer = computed(() => (computerWindowId ? managedComputers.byId(computerWindowId) ?? null : null));
if (usingComputer.value && typeof document !== 'undefined') document.title = `${usingComputer.value.name} · AutoByteus`;
const currentView = computed((): View => {
  const view = route.query.view as View;
  const validViews: View[] = ['list', 'detail', 'create', 'edit'];
  if (view && validViews.includes(view)) {
    return view;
  }
  return 'list';
});

const currentId = computed(() => route.query.id as string | undefined);
const returnToTeamId = computed(() => route.query.returnToTeam as string | undefined);
const returnToOrgId = computed(() => route.query.returnToOrg as string | undefined);

type AgentNavigationPayload =
  | { view: View; id?: string }
  | { target: 'agent-team'; view: 'team-detail'; id: string };

const handleNavigation = (payload: AgentNavigationPayload) => {
  if ('target' in payload && payload.target === 'agent-team') {
    router.push({ path: '/agent-teams', query: {
      view: payload.view,
      id: payload.id,
      ...(returnToOrgId.value ? { returnToOrg: returnToOrgId.value } : {}),
    } });
    return;
  }

  const { view, id } = payload;
  const query: Record<string, string> = { view };
  if (id) {
    query.id = id;
  }
  if (returnToTeamId.value && view !== 'list') {
    query.returnToTeam = returnToTeamId.value;
    if (returnToOrgId.value) query.returnToOrg = returnToOrgId.value;
  }
  router.push({ path: '/agents', query });
};
</script>
