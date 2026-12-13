import { defineNuxtPlugin } from '#app'
import { installTurnFailureSimulation } from '~/prototype/turn-failure/turnFailureSimulation'
import { installUsageLimitSwitch } from '~/prototype/turn-failure/usageLimitSwitch'
import { designOnlyLayersEnabled } from '~/prototype/shared/design-only-layers'

/**
 * turn-failure-error-and-continue (design): everything beneath the UI for runs whose latest turn failed.
 *
 * - The run tree lists four stopped example runs (prototype/turn-failure/turnFailureFixture.ts); each reads Error.
 * - An opened example run shows its failed turn as one card; Continue and Switch and continue are scripted
 *   (turnFailureSimulation.ts); a typed message runs as any message.
 */
export default defineNuxtPlugin(() => {
  // Comparison runs against the pinned source turn the design-only data off (design-only-layers.ts).
  if (!designOnlyLayersEnabled()) return
  installTurnFailureSimulation()
  // switch-model-settings-820: the Model Router's switch of a running copy at a usage limit (hidden seed; time triggers it).
  installUsageLimitSwitch()
})
