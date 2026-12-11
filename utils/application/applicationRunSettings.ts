import type { ApplicationResolvedLaunchBaselineLeaf } from '@autobyteus/application-sdk-contracts'
import type { RunMemberSettingChange, RunMemberSettingReset, RunSettingField, RunSettingsValues } from '~/types/runSettings/RunSettings'
import type { UiModelConfigSchema } from '~/utils/llmConfigSchema'
import { applyModelOption, onlyModelOptions, withoutModelOptions } from '~/utils/runSettings/modelOptions'
import { modelConfigsEqual } from '~/utils/teamRunConfigUtils'

/**
 * applications-page-774 (REQ-010 / AC-013): an application's launch profile edited with the run settings card.
 * A profile stores the fields the card edits (`runtimeKind`, `llmModelIdentifier`, `llmConfig`); a blank field
 * means "the app's own value", which the card shows as the inherited value with Reset. No tool approval: an
 * application profile has no such field.
 */
export type ApplicationRunProfile = {
  runtimeKind: string
  llmModelIdentifier: string
  /** Present: this profile's own model settings. Absent: the inherited ones (or the model's defaults with its own model). */
  llmConfig?: Record<string, unknown> | null
}

/**
 * Every row, for every app's agent, team and member (REQ-013 / DEC-012: an app no longer limits what the user may
 * change): Model (runtime and model together) and Thinking with the model's other settings.
 */
export const APPLICATION_RUN_FIELDS: readonly RunSettingField[] = ['model', 'thinking']

export const runValues = (runtimeKind: string, llmModelIdentifier: string, llmConfig: Record<string, unknown> | null): RunSettingsValues => ({
  workspace: null,
  runtimeKind,
  llmModelIdentifier,
  llmConfig,
  autoExecuteTools: false,
})

export const leafValues = (leaf: ApplicationResolvedLaunchBaselineLeaf | null | undefined): RunSettingsValues =>
  runValues(leaf?.runtimeKind ?? '', leaf?.llmModelIdentifier ?? '', (leaf?.llmConfig as Record<string, unknown> | null) ?? null)

const hasOwnConfig = (profile: ApplicationRunProfile) => Object.prototype.hasOwnProperty.call(profile, 'llmConfig')
const ownsModel = (profile: ApplicationRunProfile) => Boolean(profile.runtimeKind.trim() || profile.llmModelIdentifier.trim())

/** What a profile runs with on top of what it inherits. */
export const profileValues = (profile: ApplicationRunProfile, parent: RunSettingsValues): RunSettingsValues => {
  const model = ownsModel(profile)
  return runValues(
    profile.runtimeKind.trim() || parent.runtimeKind,
    profile.llmModelIdentifier.trim() || (model && profile.runtimeKind.trim() !== parent.runtimeKind ? '' : parent.llmModelIdentifier),
    hasOwnConfig(profile) ? (profile.llmConfig ?? null) : model ? null : parent.llmConfig,
  )
}

/** One card edit as the profile's new fields. Choosing the inherited model again goes back to the app's own value. */
export const applyRunChange = <T extends ApplicationRunProfile>(
  profile: T,
  parent: RunSettingsValues,
  change: RunMemberSettingChange,
): T => {
  const next: T = { ...profile }
  if (change.field === 'model') {
    const inherited = change.choice.runtimeKind === parent.runtimeKind && change.choice.llmModelIdentifier === parent.llmModelIdentifier
    next.runtimeKind = inherited ? '' : change.choice.runtimeKind
    next.llmModelIdentifier = inherited ? '' : change.choice.llmModelIdentifier
    delete next.llmConfig
    return next
  }
  if (change.field === 'thinking') {
    if (!ownsModel(next) && modelConfigsEqual(change.llmConfig, parent.llmConfig)) delete next.llmConfig
    else next.llmConfig = change.llmConfig
  }
  return next
}

/** Reset a row (or one other model setting, or everything) to the inherited value. */
export const applyRunReset = <T extends ApplicationRunProfile>(
  profile: T,
  parent: RunSettingsValues,
  reset: RunMemberSettingReset,
  schema: UiModelConfigSchema | null,
): T => {
  const next: T = { ...profile }
  if (reset.field === 'model' || reset.field === 'all') {
    next.runtimeKind = ''
    next.llmModelIdentifier = ''
    delete next.llmConfig
    return next
  }
  const current = profileValues(profile, parent).llmConfig
  let config: Record<string, unknown> | null = current
  if (reset.field === 'thinking') {
    config = { ...(withoutModelOptions(schema, parent.llmConfig) ?? {}), ...(onlyModelOptions(schema, current) ?? {}) }
  } else if (reset.field === 'option') {
    config = applyModelOption(current, reset.key, parent.llmConfig?.[reset.key])
  }
  const normalized = config && Object.keys(config).length ? config : null
  if (modelConfigsEqual(normalized, parent.llmConfig)) delete next.llmConfig
  else next.llmConfig = normalized
  return next
}
