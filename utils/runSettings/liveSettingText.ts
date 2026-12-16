import { setModelOptionLabels } from '~/utils/runSettings/modelOptions'
import type { useRunSettingsPresentation } from '~/components/run-settings/useRunSettingsPresentation'

type Presentation = ReturnType<typeof useRunSettingsPresentation>
type Translate = (key: string, params?: Readonly<Record<string, string | number>>) => string
type Selection = { runtimeKind: string; llmModelIdentifier: string; llmConfig: Record<string, unknown> | null }

/**
 * team-member-stop-729 (UIR-01): one text for a setting wherever a running Team's Settings show one (member line,
 * preview, lead, "Will lose their own setting"): "<model> · <runtime>", then "Thinking: <level>" when thinking is on,
 * then the model options that are set (e.g. "Fast").
 */
export const liveSettingText = (presentation: Presentation, t: Translate, selection: Selection): string => {
  if (!selection.llmModelIdentifier) return ''
  const menu = presentation.thinkingMenu(selection as never)
  const thinking = menu.mode !== 'hidden' && menu.active ? t('runSettings.liveTeam.thinking', { level: menu.summary }) : ''
  return [presentation.modelLabel(selection as never) || selection.llmModelIdentifier, presentation.runtimeLabel(selection.runtimeKind),
    thinking, ...setModelOptionLabels(presentation.modelOptions(selection as never))].filter(Boolean).join(' · ')
}
