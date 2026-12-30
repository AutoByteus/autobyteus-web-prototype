import { onBeforeUnmount, watch } from 'vue'
import { useStartSurfaceTools } from '~/composables/layout/useStartSurfaceTools'
import { useRightPanel } from '~/composables/useRightPanel'
import { useRightSideTabs } from '~/composables/useRightSideTabs'
import { insideBuilder } from '~/utils/builderRuns'

/**
 * evaluations-927 (design): the app's right side while the Agent Builder's main page is open (REQ-018): open at first, with the tab Builder each
 * time he comes, and open or closed as he left it here. What the page does by itself says nothing about the rest of the app: a conversation, also
 * one of the Agent Builder, has its right side as every conversation. When he opens or closes it himself, that counts there too, as in New chat.
 */
export function useBuilderSide() {
  const { isRightPanelVisible, setRightPanelVisible } = useRightPanel()
  const { activeTab, setActiveTab } = useRightSideTabs()
  const { startToolsOpen, writeStored } = useStartSurfaceTools('builder')
  const before = { visible: isRightPanelVisible.value, tab: activeTab.value }
  let ours = isRightPanelVisible.value
  insideBuilder.value = true
  /** The tab Builder, also where the window is too narrow for the panel and only its button shows. */
  const showBuilder = () => { ours = startToolsOpen.value; setRightPanelVisible(ours); setActiveTab('builder') }
  watch(isRightPanelVisible, (visible) => {
    writeStored(visible)
    if (visible !== ours) before.visible = visible
    ours = visible
  })
  onBeforeUnmount(() => {
    insideBuilder.value = false
    setRightPanelVisible(before.visible)
    if (activeTab.value === 'builder') setActiveTab(before.tab)
  })
  return { showBuilder }
}
