import { nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useComputerFocus } from '~/composables/useComputerFocus'
import { useRightSideTabs } from '~/composables/useRightSideTabs'
import { useActiveContextStore } from '~/stores/activeContextStore'
import { useAgentSelectionStore } from '~/stores/agentSelectionStore'
import { buildAgentRunChatRoute, resolveSelectionRoute } from '~/services/workspace/workspaceNavigationService'

/**
 * Open (shared-folders-808, DEC-027): the conversation view's Computers tab with this computer selected: an agent's
 * computer in its own conversation, a kept one in the conversation the user last had open (the tab lists kept computers
 * in every one), else New chat. windows-own-desktop-792: also used by Agent Runtimes' "Open its screen" on Windows.
 */
export function useGoToComputer() {
  const router = useRouter()
  const { openComputer } = useComputerFocus()
  const rightTabs = useRightSideTabs()
  const activeContext = useActiveContextStore()
  const selection = useAgentSelectionStore()
  const lastConversation = () => {
    const type = selection.selectedType
    const runId = selection.selectedRunId
    return runId && (type === 'agent' || type === 'team') ? resolveSelectionRoute({ type, runId }) : '/chat'
  }
  return async (target: { id: string; runId: string | null }) => {
    // The view's tool shell reveals the Computers tab for the request (docked, or the drawer on a narrow window).
    await router.push(target.runId ? buildAgentRunChatRoute(target.runId) : lastConversation())
    // The conversation opens first, so its own default tab does not replace Computers.
    for (let waited = 0; target.runId && activeContext.activeAgentContext?.state.runId !== target.runId && waited < 8000; waited += 100) {
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
    await nextTick()
    await openComputer(target.id, (tab) => rightTabs.selectTabExplicitly(tab))
  }
}
