<template>
  <!-- applications-page-774 (round 7, founder): "Info" in an installed application's ⋯ opens what the node knows about it,
       with no new data (Solution Designer DEC-009): the full description, its version (list installs only; with the newer
       one on the list), where it was installed from (the list, a file with its name, a folder with its path, or built in), and the other applications of
       the same folder. No Publisher row: "AutoByteus's list" says who published it. Rows without a value are left out (a file, folder or
       built-in install has no version; never "unknown"). Closed with ✕, Esc
       or a click outside; nothing in it changes the application. -->
  <Teleport to="body">
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" data-testid="application-info-overlay" @click.self="emit('close')">
      <section
        ref="panel"
        class="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl focus:outline-none"
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-info-title"
        tabindex="-1"
        data-testid="application-info-dialog"
        @keydown.esc.prevent="emit('close')"
      >
        <header class="flex items-start gap-4 px-6 pb-4 pt-5">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-base font-semibold tracking-wide text-slate-700" aria-hidden="true">{{ initials }}</span>
          <div class="min-w-0 flex-1 pt-0.5">
            <h2 id="application-info-title" class="truncate text-lg font-semibold text-slate-900">{{ application.name }}</h2>
            <p class="mt-1 text-sm leading-6 text-slate-600">{{ description }}</p>
          </div>
          <button
            type="button"
            :aria-label="t('applicationsPage.own.close')"
            :title="t('applicationsPage.own.close')"
            class="-mr-2 -mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            @click="emit('close')"
          >
            <Icon icon="heroicons:x-mark" class="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <dl class="mx-6 mb-6 divide-y divide-slate-100 border-t border-slate-100 text-sm" data-testid="application-info-rows">
          <div v-for="row in rows" :key="row.key" class="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-3 py-2.5" :data-testid="`application-info-${row.key}`">
            <dt class="text-slate-500">{{ row.label }}</dt>
            <dd class="min-w-0 text-slate-900">
              <span :class="row.tabular ? 'tabular-nums' : ''">{{ row.value }}</span>
              <span v-if="row.extra" class="text-slate-400"> · </span><span v-if="row.extra" class="font-medium text-blue-700">{{ row.extra }}</span>
              <span v-if="row.detail" class="mt-0.5 block break-all font-mono text-xs leading-5 text-slate-500">{{ row.detail }}</span>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useLocalization } from '~/composables/useLocalization'
import type { ApplicationCatalogEntry } from '~/stores/applicationStore'
import type { ApplicationPackageListItem } from '~/stores/applicationPackagesStore'
import type { ApplicationListingItem } from '~/types/applicationListing'

const props = defineProps<{
  application: ApplicationCatalogEntry
  initials: string
  pkg: ApplicationPackageListItem | null
  listingItem: ApplicationListingItem | null
  together: string[]
}>()
const emit = defineEmits<{ close: [] }>()
const { t } = useLocalization()

interface Row { key: string; label: string; value: string; extra?: string; detail?: string; tabular?: boolean }

const description = computed(() => props.application.description?.trim() || t('applications.shared.noDescriptionProvided'))
const joinNames = (names: string[]): string => (names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`)

const rows = computed<Row[]>(() => {
  const list: Row[] = []
  const item = props.listingItem
  const kind = props.pkg?.sourceKind ?? null
  if (item?.installedVersion) {
    list.push({
      key: 'version',
      label: t('applicationsPage.info.version'),
      value: item.installedVersion,
      extra: item.updateAvailable && item.version ? t('applicationsPage.info.newer', { version: item.version }) : undefined,
      tabular: true,
    })
  }
  if (kind === 'LOCAL_PATH') list.push({ key: 'source', label: t('applicationsPage.info.source'), value: t('applicationsPage.info.fromFolder'), detail: props.pkg?.sourceSummary ?? undefined })
  else if (kind === 'FILE') list.push({ key: 'source', label: t('applicationsPage.info.source'), value: t('applicationsPage.info.fromFile'), detail: props.pkg?.fileName ?? undefined })
  else if (kind === 'BUILT_IN') list.push({ key: 'source', label: t('applicationsPage.info.source'), value: t('applicationsPage.info.builtIn') })
  else if (kind === 'LISTING' || item) list.push({ key: 'source', label: t('applicationsPage.info.source'), value: t('applicationsPage.info.fromList') })
  const others = props.together.filter((name) => name !== props.application.name)
  if (others.length) list.push({ key: 'together', label: t('applicationsPage.info.together'), value: joinNames(others) })
  return list
})

const panel = ref<HTMLElement | null>(null)
let returnFocus: HTMLElement | null = null
onMounted(async () => {
  returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  await nextTick()
  panel.value?.focus()
})
onBeforeUnmount(() => { if (returnFocus?.isConnected) returnFocus.focus() })
</script>
