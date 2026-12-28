import { defineNuxtPlugin } from '#app'
import { WALK_PHONE_FRAME } from '~/prototype/phone-walk/phoneWalkWorld.mjs'

/**
 * phone-vpn-path-951 (design-only): on the review page /review-951 the phone's frame shares this browser's storage with the computer's
 * frame. In the phone's frame (known by its name) the app reads the phone's own starting state: a phone connected to Home Mac.
 */
export default defineNuxtPlugin({
  name: 'phone-walk',
  enforce: 'pre',
  setup() {
    if (window.name !== WALK_PHONE_FRAME) return
    const now = '2026-11-06T08:00:00.000Z'
    const own: Record<string, string | null> = {
      'autobyteus.prototype.context': 'paired',
      'autobyteus.prototype.scenario': null,
      'autobyteus.localization.preference-mode': 'en',
      'autobyteus.prototype.mobileSeeded': '1',
      'autobyteus.prototype.runtimeAccounts': 'phone',
      'autobyteus.remote_access.mobile_session': JSON.stringify({
        entryId: 'mobile-paired-node', serverBaseUrl: window.location.origin, nodeName: 'Home Mac', credential: 'prototype_mobile_session',
        device: { deviceId: 'prototype-phone', displayName: 'Pixel 9', clientFacingBaseUrl: window.location.origin, createdAt: now, lastSeenAt: now, revokedAt: null },
        pairedAt: now,
      }),
    }
    const getItem = Storage.prototype.getItem
    Storage.prototype.getItem = function (key: string) { return this === window.localStorage && key in own ? own[key]! : getItem.call(this, key) }
  },
})
