import { defineNuxtPlugin } from '#app'
import { installPhoneRunSimulation } from '~/prototype/mobile-runs/phoneRunSimulation'

/**
 * phone-run-screen-baseline-refresh-836: what lies beneath the phone run screen's Send and Stop and its run's stream
 * (prototype/mobile-runs/phoneRunSimulation.ts). Installed after the turn-failure layer, which keeps its own example runs.
 */
export default defineNuxtPlugin(() => {
  installPhoneRunSimulation()
})
