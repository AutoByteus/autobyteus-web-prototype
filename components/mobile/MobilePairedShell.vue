<template>
  <!-- The paired phone (autobyteus-277): the screen the route names, over the run list that stays mounted (it keeps its
       scroll and folds). It owns the history load and poll, the status check, and the live collaboration stream. -->
  <section
    v-if="postPair && !firstCheckDone"
    class="flex min-h-screen w-full flex-col items-center justify-center px-6 text-center"
    role="status"
    data-testid="mobile-post-pair-checking"
  >
    <span class="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
      <Icon icon="heroicons:check-20-solid" class="h-8 w-8" aria-hidden="true" />
    </span>
    <h1 class="mt-5 text-[1.375rem] font-semibold leading-7 text-slate-950">Connected to {{ nodeName }}</h1>
    <p class="mt-2 text-[0.9375rem] leading-6 text-slate-600">Opening your runs…</p>
  </section>

  <div v-else class="contents" :class="split ? 'mobile-split' : ''" :data-layout="split ? 'split' : 'single'">
    <MobileRunList
      v-show="split || navigation.screen.value === 'list'"
      :tree="tree"
      :node-name="nodeName"
      :connection="connection"
      :notice="notice"
      :demo="demo"
      :place-shown="!split ? null : applicationsOpen ? 'applications' : navigation.screen.value === 'accounts' ? 'accounts' : null"
      @open-connection="showConnection = true"
      @new-run="navigation.openNewRun()"
      @retry="checkStatus()"
      @open-place="$event === 'applications' ? openApplications() : navigation.openAccounts()"
    />
    <!-- applications-on-phone-781: Applications and an open application, screens like the run's views (UC-001, UC-002). -->
    <MobileApplications
      v-if="navigation.screen.value === 'applications'"
      :node-name="nodeName"
      :connected="connected"
      @back="navigation.back()"
      @open="navigation.openApplication($event)"
      @open-connection="showConnection = true"
    />
    <!-- phone-account-switch-902: the node's accounts, from the run list's menu or a chat's signed-out card. -->
    <MobileAccounts
      v-if="navigation.screen.value === 'accounts'"
      :node-name="nodeName"
      @back="navigation.back()"
    />
    <MobileApplicationScreen
      v-if="keptApplicationId"
      v-show="navigation.screen.value === 'app'"
      :application-id="keptApplicationId"
      :shown="navigation.screen.value === 'app'"
      :configure-open="navigation.applicationConfigureOpen.value"
      @configure="navigation.openApplicationConfigure(keptApplicationId)"
      @close-configure="navigation.back()"
      :node-name="nodeName"
      :connected="connected"
      @back="navigation.back()"
      @open-connection="showConnection = true"
    />
    <!-- A view screen whose subject is being reopened at page start shows the run screen's "Opening…" (DEC-015). -->
    <MobileRunScreen v-if="navigation.screen.value === 'run' || (restoring && !viewTarget && VIEWS.has(navigation.screen.value))" :tree="tree" />
    <template v-else-if="viewTarget">
      <MobileArtifacts v-if="navigation.screen.value === 'artifacts'" :target="viewTarget" @back="navigation.back()" />
      <MobileFiles v-else-if="navigation.screen.value === 'files'" :target="viewTarget" @back="navigation.back()" />
      <MobileMessages v-else-if="navigation.screen.value === 'messages'" :target="viewTarget" @back="navigation.back()" />
      <MobileActivity v-else-if="navigation.screen.value === 'activity'" :target="viewTarget" @back="navigation.back()" />
      <MobileComputers v-else-if="navigation.screen.value === 'desktop'" :page-visible="pageVisible" />
      <MobileRunSettings
        v-else-if="navigation.screen.value === 'settings'"
        :target="viewTarget"
        :parent-name="tree.openRowParent.value?.name ?? null"
        @back="navigation.back()"
      />
    </template>
    <!-- closed-request-card-1047 (design): a tool card's details over the chat. The chat stays mounted, so Back finds the place. -->
    <MobileActivityDetail
      v-if="navigation.openCallId.value && viewTarget && !restoring"
      :run-id="viewTarget.context.state.runId"
      :activity-id="navigation.openCallId.value"
      @back="navigation.back()"
    />
    <MobileNewRun v-if="navigation.screen.value === 'new'" @close="navigation.back()" @launched="onLaunched" />

    <MobileConnectionSheet
      v-if="showConnection"
      :node-name="demo ? 'Demo' : nodeName"
      :demo="demo"
      :connected="connected"
      :is-checking="sessionStore.isCheckingStatus"
      :diagnostic="sessionStore.lastDiagnostic"
      @close="showConnection = false"
      @check="checkStatus()"
      @unpair="openUnpairConfirm"
      @leave-demo="leaveIosDemo()"
    />
    <MobileUnpairConfirm v-if="showUnpairConfirm" @cancel="showUnpairConfirm = false" @confirm="unpairPhone" />

    <!-- ios-demo-mode-279 (iPad, landscape): nothing is open yet, so the right pane says what it is for. -->
    <section v-if="split && navigation.screen.value === 'list'" class="mobile-split-empty fixed inset-y-0 right-0 flex flex-col items-center justify-center bg-slate-50 px-10 text-center" data-testid="mobile-split-empty">
      <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
        <Icon icon="heroicons:chat-bubble-left-right-20-solid" class="h-7 w-7" aria-hidden="true" />
      </span>
      <p class="mt-4 text-base font-semibold text-slate-900">Choose a run</p>
      <p class="mt-1 max-w-xs text-sm leading-5 text-slate-500">Its conversation opens here.</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import MobileConnectionSheet from '~/components/mobile/connection/MobileConnectionSheet.vue';
import MobileUnpairConfirm from '~/components/mobile/connection/MobileUnpairConfirm.vue';
import MobileAccounts from '~/components/mobile/accounts/MobileAccounts.vue';
import MobileApplications from '~/components/mobile/applications/MobileApplications.vue';
import MobileApplicationScreen from '~/components/mobile/applications/MobileApplicationScreen.vue';
import MobileNewRun from '~/components/mobile/newRun/MobileNewRun.vue';
import MobileRunList from '~/components/mobile/runList/MobileRunList.vue';
import MobileRunScreen from '~/components/mobile/runScreen/MobileRunScreen.vue';
import MobileActivity from '~/components/mobile/views/MobileActivity.vue';
import MobileActivityDetail from '~/components/mobile/views/MobileActivityDetail.vue';
import MobileArtifacts from '~/components/mobile/views/MobileArtifacts.vue';
import MobileFiles from '~/components/mobile/views/MobileFiles.vue';
import MobileMessages from '~/components/mobile/views/MobileMessages.vue';
import MobileComputers from '~/components/mobile/views/MobileComputers.vue';
import MobileRunSettings from '~/components/mobile/views/MobileRunSettings.vue';
import { useAgentRunCollaborationSync } from '~/composables/agentCollaboration/useAgentRunCollaborationSync';
import { useMobileNavigation } from '~/composables/mobile/useMobileNavigation';
import { useMobileRouteRunSync } from '~/composables/mobile/useMobileRouteRunSync';
import { useMobileRunOpening } from '~/composables/mobile/useMobileRunOpening';
import { useMobileRunTree } from '~/composables/mobile/useMobileRunTree';
import { useMobileSubjectRestore } from '~/composables/mobile/useMobileSubjectRestore';
import { useRunHistorySectionLoad } from '~/composables/runHistory/useRunHistorySectionLoad';
import { useActiveContextStore } from '~/stores/activeContextStore';
import { useMobileNodeSessionStore } from '~/stores/mobileNodeSessionStore';
import { nodeNameOrDefault } from '~/utils/remoteAccess/nodeName';
import { agentRunRowKey } from '~/utils/runListProjection';
import { getShellBridge } from '~/utils/remoteAccess/shellBridge';
import { isIosDemo, leaveIosDemo } from '~/prototype/ios-demo/iosDemo';
import type { MobileRunListConnection } from '~/components/mobile/runList/MobileRunList.vue';

const props = defineProps<{
  /** Just paired: "Connected to <node>" shows until the first check ends. */
  postPair: boolean;
  /** The unsupported-route notice, shown above the run list. */
  notice: string | null;
}>();
const emit = defineEmits<{ (event: 'checked'): void }>();

const sessionStore = useMobileNodeSessionStore();
/**
 * ios-demo-mode-279: a tablet in landscape (1024 CSS px wide and more, an iPad Air 11-inch is 1180) shows the run list
 * beside what is open, as iPad apps do; narrower screens (a phone, an iPad in portrait) keep one screen at a time.
 */
const SPLIT_QUERY = '(min-width: 1024px)';
const split = ref(typeof window !== 'undefined' && window.matchMedia(SPLIT_QUERY).matches);
let splitQuery: MediaQueryList | null = null;
const onSplitChange = (event: MediaQueryListEvent): void => { split.value = event.matches; };
onMounted(() => { splitQuery = window.matchMedia(SPLIT_QUERY); splitQuery.addEventListener('change', onSplitChange); });
onBeforeUnmount(() => splitQuery?.removeEventListener('change', onSplitChange));
/** ios-demo-mode-279: the iOS app's demo (its own screens on the built-in sample world). */
const demo = isIosDemo();
const activeContext = useActiveContextStore();
const navigation = useMobileNavigation();
const tree = useMobileRunTree();

// The page is in front: a phone in the background or asleep polls nothing (E-25, R-002).
const pageVisible = ref(typeof document === 'undefined' || document.visibilityState !== 'hidden');
const onVisibilityChange = (): void => { pageVisible.value = document.visibilityState !== 'hidden'; };
onMounted(() => document.addEventListener('visibilitychange', onVisibilityChange));
onBeforeUnmount(() => document.removeEventListener('visibilitychange', onVisibilityChange));

// The desktop Runs view's complete history, polled only while the list is on screen (DS-001).
const historyLoad = useRunHistorySectionLoad({
  window: () => null,
  polling: () => navigation.screen.value === 'list' && pageVisible.value,
});
// The selected run's live collaboration stream, whatever screen shows (its children's states).
useAgentRunCollaborationSync();

const firstCheckDone = ref(false);
let firstCheckEnded: () => void = () => undefined;
const firstCheck = new Promise<void>((resolve) => { firstCheckEnded = resolve; });
/**
 * One phone check (open, Retry, Check): the credential check, the public status (the connection sheet's diagnostic) and
 * the history read (the list's content) together. The outcome comes only from the credential check: a credential the
 * node no longer accepts (401, auth codes, a revoked device) ends the session (E-27); Phone Access off keeps it and says
 * so; otherwise reachable or not.
 */
async function checkStatus(first = false): Promise<void> {
  // ios-demo-mode-279: the demo has no node to check; it reads its sample world only.
  if (demo) {
    await (first ? historyLoad.initialLoad : historyLoad.load()).catch(() => undefined);
    return;
  }
  const [outcome] = await Promise.all([
    sessionStore.checkCredential(),
    sessionStore.fetchStatus().catch(() => null),
    (first ? historyLoad.initialLoad : historyLoad.load()).catch(() => undefined),
  ]);
  if (outcome === 'session_rejected') {
    sessionStore.rejectLocalSessionForAuthFailure();
    return;
  }
  sessionStore.recordCheckOutcome(outcome);
}
onMounted(async () => {
  try {
    await checkStatus(true);
  } finally {
    firstCheckDone.value = true;
    firstCheckEnded();
    if (props.postPair) emit('checked');
  }
});

/** The Android app's name for this node (its first page's name); `''` in a browser or while the app has not answered. */
const appNodeName = ref('');
onMounted(async () => {
  const hello = await getShellBridge()?.hello();
  appNodeName.value = hello?.nodeName ?? '';
});
/**
 * The node's name, never its address (autobyteus-433): the app's name for it, else the name from the QR the page paired
 * with (absent for sessions paired before it was kept), else "AutoByteus node".
 */
const nodeName = computed(() => nodeNameOrDefault(appNodeName.value, sessionStore.session?.nodeName));
/** Reachable until the first check says otherwise. */
const connected = computed(() => demo || !firstCheckDone.value || sessionStore.authorizedApiReachable);
/** The run list's connection state: Phone Access off is its own state, not "Not reachable". */
const connection = computed<MobileRunListConnection>(() => {
  if (sessionStore.phoneAccessOff) return 'phone_access_off';
  return connected.value ? 'connected' : 'unreachable';
});

const showConnection = ref(false);
const showUnpairConfirm = ref(false);
/** The confirmation replaces the sheet, so nothing covers it (CRR-003 F-03). */
function openUnpairConfirm(): void {
  showConnection.value = false;
  showUnpairConfirm.value = true;
}
function unpairPhone(): void {
  showUnpairConfirm.value = false;
  showConnection.value = false;
  sessionStore.deleteLocalSession();
}

/**
 * A page start whose route names a run list row that is not open (a reload, Android's restore after process death)
 * reopens it (autobyteus-435 REQ-005). Created before the watch below: while it restores, nothing goes to the list.
 */
const { restoring } = useMobileSubjectRestore({ tree, opening: useMobileRunOpening(tree), navigation, firstCheck });

/** A view screen shows the open target; a view whose subject is gone (and is not being reopened) gives the list. */
const viewTarget = computed(() => activeContext.activeWorkspaceTarget);
const VIEWS = new Set(['artifacts', 'files', 'messages', 'activity', 'desktop', 'settings']);
watch([() => navigation.screen.value, viewTarget, restoring], ([screen, target, isRestoring]) => {
  if (VIEWS.has(screen) && !target && !isRestoring) void navigation.toList();
}, { immediate: true });

/**
 * Create run: the new run's conversation, for its first message, in place of New run. The route names the draft's row
 * (`agent:temp-…`) until the first send promotes it; then it names the node's run (DS-006b).
 */
/**
 * The kept page (DEC-012, as the desktop's 732 kept page): the last application opened stays as it was left while the
 * phone shows another screen, so opening it again shows it as it was. Opening another application replaces it.
 */
const keptApplicationId = ref<string | null>(null);
watch(() => navigation.openApplicationId.value, (id) => { if (id) keptApplicationId.value = id; }, { immediate: true });
const applicationsOpen = computed(() => navigation.screen.value === 'applications' || navigation.screen.value === 'app');
/** Already open (the iPad's right pane): an open application goes back to Applications; Applications stays. */
function openApplications(): void {
  if (navigation.screen.value === 'applications') return;
  if (navigation.screen.value === 'app') { void navigation.back(); return; }
  void navigation.openApplications();
}

const onLaunched = (draftRunId: string): void => { void navigation.openRun({ replace: true, rowKey: agentRunRowKey(draftRunId) }); };
useMobileRouteRunSync(navigation);
</script>

<style>
/* ios-demo-mode-279: the iPad's landscape layout. The run list is a 380 px pane on the left (its + stays in it); every
   screen the list opens (the run, its views, New run) fills the rest; the run's ← is not needed beside the list. */
.mobile-split [data-testid='mobile-run-list'] { right: auto; width: 380px; border-right: 1px solid rgb(226 232 240); z-index: 25; }
.mobile-split [data-testid='mobile-new-run-button'] { right: auto; left: 308px; }
.mobile-split-empty,
.mobile-split [data-testid='mobile-run-screen'],
.mobile-split [data-testid='mobile-new-run'],
.mobile-split [data-testid='mobile-artifacts'],
.mobile-split [data-testid='mobile-files'],
.mobile-split [data-testid='mobile-messages'],
.mobile-split [data-testid='mobile-activity'],
.mobile-split [data-testid='mobile-activity-detail'],
.mobile-split [data-testid='mobile-run-settings'],
.mobile-split [data-testid='mobile-computers'],
.mobile-split [data-testid='mobile-desktop-viewer'],
.mobile-split [data-testid='mobile-file-viewer'],
.mobile-split [data-testid='mobile-team-reference-viewer'],
.mobile-split [data-testid='mobile-applications'],
.mobile-split [data-testid='mobile-accounts'],
.mobile-split [data-testid='mobile-application-screen'],
.mobile-split [data-testid='mobile-application-configure'] { left: 380px; }
/* applications-on-phone-781, phone-account-switch-902: beside the list, Applications and Accounts need no ← (their entry in the list's menu is marked instead).
   The run screen leaves out its own ← beside the list (the source's run components, autobyteus-279). */
.mobile-split [data-testid='mobile-applications'] [data-testid='mobile-screen-back'],
.mobile-split [data-testid='mobile-accounts'] [data-testid='mobile-screen-back'] { display: none; }
.mobile-split [data-testid='mobile-applications'] [data-testid='mobile-screen-title'],
.mobile-split [data-testid='mobile-accounts-heading'] { padding-left: 12px; }
</style>
