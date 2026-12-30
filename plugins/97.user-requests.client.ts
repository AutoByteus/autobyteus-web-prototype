import { defineNuxtPlugin } from '#app'
import { installUserRequests } from '~/prototype/user-requests/userRequestsSimulation'
import { designOnlyLayersEnabled } from '~/prototype/shared/design-only-layers'
import { useLocalization } from '~/composables/useLocalization'

/** request-user-action-1016 (design): the agents that wait for the user (prototype/user-requests/). */
export default defineNuxtPlugin(() => {
  if (!designOnlyLayersEnabled()) return
  installUserRequests(useLocalization().t as never)
})
