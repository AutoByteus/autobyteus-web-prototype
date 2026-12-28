<template>
  <div class="relative" :data-testid="`extension-page-${extensionId}`">
    <iframe
      ref="frame"
      :title="title"
      :src="src"
      sandbox="allow-scripts"
      allow="clipboard-write"
      referrerpolicy="no-referrer"
      class="block w-full border-0 bg-transparent"
      :style="{ height: `${height}px` }"
      @load="onLoad"
    />
    <p v-if="!sized" class="absolute inset-x-0 top-0 flex items-center gap-2 text-sm text-gray-500">
      <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-gray-200 border-t-gray-500 motion-reduce:animate-none" aria-hidden="true" />
      {{ t('extensions.page.loading') }}
    </p>
    <!-- shared-file-system-834 (design, DC-005): the system's own folder window (Electron's folder dialog), drawn by the design's
         stand-in; not a proposed AutoByteus dialog. -->
    <SystemFolderPicker v-if="picking" @result="picked" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import SystemFolderPicker from '~/components/settings/sharedFolders/osStandIns/SystemFolderPicker.vue';
import { usePickerDisks } from '~/prototype/shared-folders/sharedFoldersWorld';
import { pickerDisks } from '~/prototype/shared-file-system/sharedFileSystemWorld.mjs';
import { useLocalization } from '~/composables/useLocalization';
import { connectExtensionPage } from '~/services/extensions/extensionPageBridge';
import { useExtensionsStore } from '~/stores/extensionsStore';
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore';
import { deriveNodeEndpoints } from '~/utils/nodeEndpoints';

/**
 * An extension's own page (extension-contract.md §5), served by this window's node from the installed package with
 * the sandbox CSP, in a sandboxed frame without `allow-same-origin`: it reaches neither the node nor this page, only
 * its own extension's actions through the bridge. Its height comes from its `{ resize }` message.
 */
const props = defineProps<{ extensionId: string; title: string }>();
const { t, resolvedLocale } = useLocalization();
const store = useExtensionsStore();
const windowNode = useWindowNodeContextStore();
const route = useRoute();
const router = useRouter();
const frame = ref<HTMLIFrameElement | null>(null);
const height = ref(120);
const sized = ref(false);
const src = computed(() => `${deriveNodeEndpoints(windowNode.nodeBaseUrl).rest}/extensions/${encodeURIComponent(props.extensionId)}/ui/index.html`);

// shared-file-system-834 (design, DC-005): the folder window opens for a page only in the computer's own window.
const picking = ref(false);
let settlePick: ((path: string | null) => void) | null = null;
const picked = (path: string | null) => { picking.value = false; usePickerDisks(null); settlePick?.(path); settlePick = null; };
const pickFolder = () => new Promise<string | null>((resolve) => { settlePick?.(null); usePickerDisks(pickerDisks()); settlePick = resolve; picking.value = true; });

const bridge = connectExtensionPage({
  extensionId: props.extensionId,
  frame: () => frame.value,
  call: (action, input) => store.callAction(props.extensionId, action, input),
  ownComputer: () => windowNode.isEmbeddedWindow,
  pickFolder,
  statusChanged: () => { void store.refresh(); },
  // autobyteus-vpn-945 (design): two of AutoByteus's own pages, and a small file saved to this computer.
  openPage: (page) => { void navigateTo(page === 'phoneSetup' ? '/nodes?nodeTab=phoneSetup&way=vpn' : '/nodes?nodeTab=manage#found-on-vpn'); },
  // phone-vpn-path-951 (design): "Add a phone" or a phone's "New code" pressed in Phone Setup opens it here, once: going back to this page later doesn't make a new code.
  open: () => {
    const { add, renew, ...query } = route.query;
    if (route.query.extension !== props.extensionId || (add !== 'phone' && typeof renew !== 'string')) return null;
    void router.replace({ query });
    return add === 'phone' ? { panel: 'addPhone' } : { panel: 'newCode', device: String(renew) };
  },
  saveFile: (fileName, content) => {
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
    Object.assign(document.createElement('a'), { href: url, download: fileName }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },
  resize: (next) => { height.value = next; sized.value = true; },
  // Contract §5 `openUrl` (autobyteus-661): the desktop's main process opens it; a browser window opens a new tab.
  openUrl: (url) => {
    if (window.electronAPI?.openExtensionPageUrl) void window.electronAPI.openExtensionPageUrl(props.extensionId, url);
    else window.open(url, '_blank', 'noopener');
  },
});
const onLoad = () => bridge.pageLoaded(String(resolvedLocale.value ?? 'en'));
onBeforeUnmount(() => bridge.dispose());
</script>
