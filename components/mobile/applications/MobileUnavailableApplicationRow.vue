<template>
  <!-- autobyteus-816 (UC-003, REQ-005): an installed application the node refused, on the phone: a neutral tile, its name,
       and why it does not open, the desktop info icon's sentence (SR-008g; the phone installs and updates nothing,
       DEC-004, and cannot see the list, so it never promises an update). It is not a button: a tap opens nothing. -->
  <div
    class="flex w-full items-start gap-3 px-4 py-3.5"
    :data-testid="`mobile-unavailable-application-row-${application.id}`"
    :data-refusal="application.refusal"
  >
    <ApplicationIconTile :application="{ name: application.name, iconAssetPath: null }" size="row" class="mt-0.5 grayscale opacity-60" />
    <span class="min-w-0 flex-1">
      <span class="block min-w-0 truncate text-base font-semibold leading-6 text-slate-600">{{ application.name }}</span>
      <!-- SR-008g: the name and the info icon's sentence -->
      <span class="mt-0.5 block text-sm font-medium leading-5 text-amber-800" data-testid="mobile-unavailable-application-reason">{{ reason }}</span>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import ApplicationIconTile from '~/components/applications/ApplicationIconTile.vue';
import { useLocalization } from '~/composables/useLocalization';
import type { UnavailableApplication } from '~/prototype/applications/refusedApplications';

const props = defineProps<{ application: UnavailableApplication }>();

const { t } = useLocalization();

/** SR-008g: the desktop info icon's sentence (the phone has no hover and no buttons). The minimum comes from the
 *  list, which the phone does not read, so a newer-AutoByteus row says "Made for a newer AutoByteus." */
const reason = computed(() => {
  const application = props.application;
  if (application.refusal === 'INVALID') return t('applicationsPage.unavailable.reason.broken');
  if (application.refusal === 'NEEDS_NEWER_AUTOBYTEUS') {
    return application.minimumAutoByteus
      ? t('applicationsPage.unavailable.reason.newerMinimum', { minimum: application.minimumAutoByteus })
      : t('applicationsPage.unavailable.reason.newer');
  }
  return t('applicationsPage.unavailable.reason.older');
});
</script>
