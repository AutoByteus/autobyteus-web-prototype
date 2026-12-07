<template>
  <!-- application-link-confirmation-749 (REQ-007): taking back "Don't ask again". For every application: AutoByteus can't
       tell from a package whether the app can open links (consistency check); for an app built with today's SDK the switch
       does nothing, because it never asks. On by default; "Don't ask again for <app>"
       in the link box turns it off. It applies at once (no Save), like the product's other switches, and is kept on the
       node for this application. -->
  <article
    data-testid="application-links-section"
    :class="articleClasses"
  >
    <h2 class="text-base font-semibold text-slate-900">{{ t('applications.links.heading') }}</h2>
    <div class="mt-4 flex items-center justify-between gap-4">
      <span id="application-links-ask-label" class="text-sm font-medium text-slate-700">{{ t('applications.links.askBeforeOpeningShort') }}</span>
      <button
        type="button"
        role="switch"
        data-testid="application-links-ask-switch"
        class="relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1"
        :class="asks ? 'bg-blue-600' : 'bg-slate-300'"
        :aria-checked="asks"
        :aria-label="t('applications.links.askBeforeOpening')"
        @click="links.setAskBeforeOpening(applicationId, !asks)"
      >
        <span
          aria-hidden="true"
          class="inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none"
          :class="asks ? 'translate-x-[1.375rem]' : 'translate-x-0.5'"
        />
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { useApplicationLinksStore } from '~/stores/applicationLinksStore'

const props = withDefaults(defineProps<{
  applicationId: string
  presentation?: 'page' | 'panel'
}>(), {
  presentation: 'page',
})

const { t } = useLocalization()
const links = useApplicationLinksStore()
const asks = computed(() => links.asksBeforeOpening(props.applicationId))
const articleClasses = computed(() => props.presentation === 'panel'
  ? 'border-t border-slate-200 pt-6'
  : 'rounded-xl border border-slate-200 bg-white p-6 shadow-sm')
</script>
