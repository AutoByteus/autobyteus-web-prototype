import { onBeforeUnmount, watch } from 'vue'
import { useStartSurfaceTools } from '~/composables/layout/useStartSurfaceTools'
import { useRightPanel } from '~/composables/useRightPanel'
import { useRightSideTabs } from '~/composables/useRightSideTabs'
import { insideBuilder } from '~/utils/builderRuns'

/**
 * evaluations-927 (design): the app's right side while the main page of the Agent Builder or the App Builder is open (REQ-018): open at first, with its own tab each
 * time he comes, and open or closed as he left it here. What the page does by itself says nothing about the rest of the app: a conversation, also
 * one of the Agent Builder, has its right side as every conversation. When he opens or closes it himself, that counts there too, as in New chat.
 */
export function useBuilderSide(of: 'builder' | 'apps' = 'builder') {
  const { isRightPanelVisible, setRightPanelVisible } = useRightPanel()
  const { activeTab, setActiveTab } = useRightSideTabs()
  const { startToolsOpen, writeStored } = useStartSurfaceTools(of)
  const before = { visible: isRightPanelVisible.value, tab: activeTab.value }
  let ours = isRightPanelVisible.value
  insideBuilder.value = of
  /** The page's own tab, also where the window is too narrow for the panel and only its button shows. */
  const showBuilder = () => { ours = startToolsOpen.value; setRightPanelVisible(ours); setActiveTab(of) }
  watch(isRightPanelVisible, (visible) => {
    writeStored(visible)
    if (visible !== ours) before.visible = visible
    ours = visible
  })
  onBeforeUnmount(() => {
    insideBuilder.value = null
    setRightPanelVisible(before.visible)
    if (activeTab.value === of) setActiveTab(before.tab)
  })
  return { showBuilder }
}
