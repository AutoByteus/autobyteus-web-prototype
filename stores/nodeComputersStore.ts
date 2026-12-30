import { defineStore } from 'pinia';
import { computed, ref, shallowRef } from 'vue';
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore';
import {
  NodeRefusal, computersClient,
  type ComputerProgress, type NodeComputer, type NodeComputers,
} from '~/utils/computersClient';

/** How a computer shows: the node's `ready` is "Running". */
export type ShownState = 'running' | 'starting' | 'stopping' | 'stopped';
/** What this window says on a row after an action the node refused. */
export type ActionNote = { id: string; kind: 'runningFull' } | { id: string; kind: 'refused'; message: string };
/** A download on a row: sizes in GB, and the minutes left at the rate seen so far. */
export type Download = { what: ComputerProgress['what']; version: string | null; doneGb: number; totalGb: number; minutesLeft: number };

/** The rate assumed until a download shows its own (flow 5.2). */
const ASSUMED_BYTES_PER_MS = (1.2e9) / (2 * 60_000);
const POLL_BUSY_MS = 1500;
const POLL_IDLE_MS = 10_000;

export const shownStateOf = (computer: Pick<NodeComputer, 'state'>): ShownState => (computer.state === 'ready' ? 'running' : computer.state);
export const isKept = (computer: NodeComputer): computer is NodeComputer & { owner: { kind: 'user'; name: string } } => computer.owner.kind === 'user';

/**
 * The node's computers as the phone's Computers lists them (phone-computers-baseline-correction-1016): the source's
 * `stores/managedComputersStore.ts`, without what only the Computer Engine's card does (New, Edit, Delete, Restart, Update).
 * It has its own name here because the design's `managedComputersStore` holds the accepted shared-folders-808 design. The
 * node's answers are invented (`prototype/computers/computersWorld.mjs`).
 */
export const useManagedComputersStore = defineStore('nodeComputers', () => {
  const windowNode = useWindowNodeContextStore();
  const view = shallowRef<NodeComputers | null>(null);
  const status = ref<'loading' | 'loaded' | 'error'>('loading');
  /** When the answer shown now (the list, or that it could not be asked) was asked for (`performance.now()`), -1 before
   *  the first: a screen that must not decide from an earlier look waits for one asked for since it opened. */
  const answerAskedAt = ref(-1);
  /** Always idle on a phone: the engine is restarted on the desktop. */
  const phase = ref<'idle' | 'restarting'>('idle');
  const note = ref<ActionNote | null>(null);
  const downloadSeen = new Map<string, { at: number; bytes: number }>();

  const computers = computed(() => view.value?.computers ?? []);
  const limits = computed(() => view.value?.limits ?? { running: 4, kept: 8 });
  const kept = computed(() => computers.value.filter(isKept));
  const temporary = computed(() => computers.value.filter((computer) => computer.owner.kind === 'run'));
  const byId = (id: string | null) => computers.value.find((computer) => computer.computerId === id) ?? null;
  const busy = computed(() => computers.value.some((computer) => computer.state === 'starting' || computer.state === 'stopping' || computer.progress));

  const endpoints = () => windowNode.getBoundEndpoints();
  let latestAsk = 0;
  async function refresh(): Promise<void> {
    const ask = ++latestAsk;
    const askedAt = performance.now();
    try {
      const listed = await computersClient.list(endpoints());
      if (ask !== latestAsk) return;
      view.value = listed;
      status.value = 'loaded';
      answerAskedAt.value = askedAt;
    } catch (error) {
      if (ask !== latestAsk) return;
      console.warn('[computers] could not ask the node for its computers:', error);
      status.value = 'error';
      answerAskedAt.value = askedAt;
      return;
    }
    for (const id of [...downloadSeen.keys()]) if (!byId(id)?.progress) downloadSeen.delete(id);
  }

  let observers = 0;
  let timer: ReturnType<typeof setTimeout> | null = null;
  const tick = async () => {
    timer = null;
    await refresh();
    if (observers > 0 && !timer) timer = setTimeout(() => { void tick(); }, busy.value ? POLL_BUSY_MS : POLL_IDLE_MS);
  };
  /** A panel shows the computers: the list is asked for now and kept fresh until the last panel is gone. */
  function observe(): () => void {
    observers += 1;
    if (observers === 1) void tick();
    return () => {
      observers -= 1;
      if (observers === 0 && timer) { clearTimeout(timer); timer = null; }
    };
  }
  /** After an action: the list now, and the next ask soon (a start or stop is under way). */
  const settle = async () => {
    if (timer) { clearTimeout(timer); timer = null; }
    await tick();
  };

  /** An action of a row; the node's refusal becomes the row's note. */
  const act = async (id: string, work: () => Promise<unknown>): Promise<boolean> => {
    note.value = null;
    try {
      await work();
      return true;
    } catch (error) {
      if (!(error instanceof NodeRefusal)) throw error;
      note.value = error.code === 'COMPUTER_LIMIT_REACHED' ? { id, kind: 'runningFull' } : { id, kind: 'refused', message: error.message };
      return false;
    } finally {
      await settle();
    }
  };

  /** A download on its row (DS-L3), in GB, with the minutes left at the rate seen since it first showed here. */
  function downloadOf(computer: NodeComputer): Download | null {
    const progress = computer.progress;
    if (!progress || progress.totalBytes <= 0) return null;
    const now = Date.now();
    const seen = downloadSeen.get(computer.computerId) ?? { at: now, bytes: progress.doneBytes };
    if (!downloadSeen.has(computer.computerId)) downloadSeen.set(computer.computerId, seen);
    const measured = now - seen.at > 3000 && progress.doneBytes > seen.bytes ? (progress.doneBytes - seen.bytes) / (now - seen.at) : 0;
    const rate = measured || ASSUMED_BYTES_PER_MS;
    const gb = (bytes: number) => Math.round(bytes / 1e8) / 10;
    return {
      what: progress.what, version: progress.version, doneGb: gb(progress.doneBytes), totalGb: gb(progress.totalBytes),
      minutesLeft: Math.max(1, Math.ceil((progress.totalBytes - progress.doneBytes) / rate / 60_000)),
    };
  }

  const startComputer = (id: string) => act(id, () => computersClient.act(endpoints(), id, 'start'));
  return { computers, status, answerAskedAt, phase, note, limits, kept, temporary, byId, downloadOf, observe, refresh, startComputer };
});
