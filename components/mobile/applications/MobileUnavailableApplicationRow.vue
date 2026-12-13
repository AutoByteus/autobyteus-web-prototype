<template>
  <!-- autobyteus-816 (UC-003, REQ-005): an installed application the node refused, on the phone: a neutral tile, its name,
       why it does not open and what to do on the computer (the phone installs and updates nothing, DEC-004). It is not
       a button: a tap opens nothing. -->
  <div
    class="flex w-full items-start gap-3 px-4 py-3.5"
    :data-testid="`mobile-unavailable-application-row-${application.id}`"
    :data-refusal="application.refusal"
  >
    <ApplicationIconTile :application="{ name: application.name, iconAssetPath: null }" size="row" class="mt-0.5 grayscale opacity-60" />
    <span class="min-w-0 flex-1">
      <span class="block min-w-0 truncate text-base font-semibold leading-6 text-slate-600">{{ application.name }}</span>
      <!-- SR-008: the name and the same one line as the desktop card -->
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

/** SR-008: the desktop card's one line. The phone has no listing view; a known newer version means an update. */
const reason = computed(() => {
  const application = props.application;
  if (application.sourceKind === 'BUILT_IN' || application.refusal === 'NEEDS_NEWER_AUTOBYTEUS') return t('applicationsPage.unavailable.needsNewer');
  if (application.sourceKind === 'FILE' || application.sourceKind === 'LOCAL_PATH') return t('applicationsPage.unavailable.needsReinstall');
  if (application.refusal === 'MADE_FOR_OLDER_AUTOBYTEUS' || application.availableVersion) return t('applicationsPage.unavailable.needsUpdate');
  return t('applicationsPage.unavailable.needsReinstall');
});
</script>
