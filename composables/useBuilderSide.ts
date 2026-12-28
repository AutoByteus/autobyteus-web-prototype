import { onBeforeUnmount, watch } from 'vue'
import { useStartSurfaceTools } from '~/composables/layout/useStartSurfaceTools'
import { useRightPanel } from '~/composables/useRightPanel'
import { useRightSideTabs, type TabName } from '~/composables/useRightSideTabs'
import { insideBuilder } from '~/utils/builderRuns'

let before: { visible: boolean; tab: TabName } | null = null
let pages = 0

/**
 * evaluations-927 (design): the app's right side while a page of the Agent Builder is open (REQ-018). Open or closed is one choice for its main
 * page and its conversations, open at first; the tab Builder is open each time he comes. Elsewhere the right side is as he left it there.
 */
export function useBuilderSide() {
  const { isRightPanelVisible, setRightPanelVisible } = useRightPanel()
  const { activeTab, setActiveTab } = useRightSideTabs()
  const { startToolsOpen, writeStored } = useStartSurfaceTools('builder')
  if (!pages) before = { visible: isRightPanelVisible.value, tab: activeTab.value }
  pages += 1
  insideBuilder.value = true
  /** The tab Builder, also where the window is too narrow for the panel and only its button or icons show. */
  const showBuilder = () => { setRightPanelVisible(startToolsOpen.value); setActiveTab('builder') }
  watch(isRightPanelVisible, (visible) => writeStored(visible))
  onBeforeUnmount(() => {
    pages -= 1
    if (pages || !before) return
    insideBuilder.value = false
    setRightPanelVisible(before.visible)
    if (activeTab.value === 'builder') setActiveTab(before.tab)
  })
  return { showBuilder }
}
