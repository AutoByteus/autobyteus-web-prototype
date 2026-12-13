// applications-on-phone-781 (design): the paired node's installed applications as the phone sees them.
//
// UI reference simulation, not a production design. In the product the list is the node's catalog (774's list model:
// id, packageId, name, description, iconAssetPath) plus the running feed (`/ws/applications/running`, opened to phones
// by autobyteus-781), and an application's page is the node's page for it in a sandboxed frame. Here both are local,
// with a scripted timeline. Every name, description, icon and page is invented for this design.
//
// Starting state (localStorage `autobyteus.prototype.phoneApps`, then reload; no visible control):
//   (none)          Atlas Notebook running, Signal Desk not running (the phone may start it, DEC-003 a), Tide Planner
//                   installed but not set up yet (DEC-016)
//   all_set_up      as (none), but Tide Planner is set up (not running)
//   set_up_later    as (none); the owner finishes Tide Planner's setup on the computer 5 s after the phone first says
//                   it is not set up, so Try again then opens it
//   not_set_up_key  Tide Planner is not set up because its key is missing (only the computer can set it)
//   configure_refused  the node refuses the first changed setting of the first Save in Configure, with its reason at that
//                   setting (lead-radar-chat-phone-789); the agents and teams and the other settings save
//   runtime_not_ready  Signal Desk's Brief Writer is saved on Codex App Server, which is not signed in on the node:
//                   starting fails with that reason, and Configure shows the desktop's readiness notice
//   vault_unavailable  the node's secret store is not available: keys read "Can't be saved right now"
//   loading         the list keeps loading
//   empty           nothing installed
//   unreachable     the node does not answer (add `autobyteus.prototype.scenario` = `mobile_runs_node_offline` for the phone's banner)
//   open_fails      the first opening of any application fails with the node's reason; Try again opens it
//   start_fails     starting an application fails with the node's reason; Try again starts it
//   node_restarts   5 s after an application opens, the node restarts: the page stops
//   phone_removed   5 s after an application opens, the owner removes this phone: the node refuses it (pairing screen)
//   stopped_on_desktop  5 s after an application opens, the owner stops it on the desktop (DEC-014)
import { reactive } from 'vue';
import type { WorkspacePathRefusalReason } from '~/utils/workspace/workspacePathRefusal';

export type PhoneApplicationsState =
  | 'default' | 'all_set_up' | 'set_up_later' | 'not_set_up_key' | 'configure_refused' | 'runtime_not_ready' | 'vault_unavailable' | 'loading' | 'empty' | 'unreachable' | 'open_fails' | 'start_fails' | 'node_restarts'
  | 'phone_removed' | 'stopped_on_desktop';

export type PhoneApplication = {
  id: string;
  packageId: string;
  name: string;
  description: string;
  /** An invented icon (an inline SVG); null shows the initials, as the desktop card does. */
  icon: string | null;
};

export type PhoneRunStatus = 'running' | 'starting' | null;

const KEY = 'autobyteus.prototype.phoneApps';
export const phoneApplicationsState = (): PhoneApplicationsState =>
  ((typeof localStorage === 'undefined' ? '' : localStorage.getItem(KEY)) || 'default') as PhoneApplicationsState;

const svg = (body: string): string => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${body}</svg>`)}`;

const APPLICATIONS: readonly PhoneApplication[] = Object.freeze([
  {
    id: 'atlas-notebook', packageId: 'listing-atlas-notebook', name: 'Atlas Notebook',
    description: 'Keeps drafts, sources and review notes for one piece of writing together.',
    icon: svg('<rect width="48" height="48" rx="11" fill="#d97706"/><rect x="14" y="11" width="20" height="26" rx="3" fill="#fff"/><path d="M19 18h10M19 23h10M19 28h6" stroke="#d97706" stroke-width="2.4" stroke-linecap="round"/>'),
  },
  {
    id: 'signal-desk', packageId: 'local-signal-desk', name: 'Signal Desk',
    description: 'Reads your sources each morning and drafts a short brief of what changed.',
    icon: svg('<rect width="48" height="48" rx="11" fill="#0f766e"/><path d="M11 27c3-8 6-8 8 0s5 8 8 0 5-8 10-2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'),
  },
  {
    // lead-radar-chat-phone-789: an application with every kind of setting (text with help, choice, multi-choice of 9,
    // number with a range, key with help) and a Codex agent with model settings, as on the founder's phone. The icon is
    // invented; the settings' labels and help are Lead Radar's manifest declarations (UI text, not user data).
    id: 'lead-radar', packageId: 'listing-lead-radar', name: 'Lead Radar',
    description: 'Finds public posts from people who need a product, scores them as sales leads and drafts replies for you to approve.',
    icon: svg('<rect width="48" height="48" rx="11" fill="#1d4ed8"/><circle cx="24" cy="24" r="13" fill="none" stroke="#fff" stroke-width="2.4" opacity=".55"/><circle cx="24" cy="24" r="7" fill="none" stroke="#fff" stroke-width="2.4" opacity=".8"/><path d="M24 24 35 15" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><circle cx="24" cy="24" r="2.6" fill="#fff"/>'),
  },
  {
    id: 'tide-planner', packageId: 'listing-tide-planner', name: 'Tide Planner',
    description: 'Lays a week of work out as tides: what rises, what can wait.',
    icon: null,
  },
]);

/**
 * An application's Configure (DEC-016, UC-012): its agents and teams (slots) with runtime, model and model settings, its
 * folder, and its settings. The phone changes runtime, model and plain settings; keys and the folder are shown only
 * (DEC-017). Model identifiers are the reference catalog's (illustrative).
 */
export type PhoneSlot = {
  key: string; kind: 'agent' | 'team'; name: string;
  runtimeKind: string; llmModelIdentifier: string; llmConfig: Record<string, unknown> | null; folder: string;
};
/** 789: every kind the desktop's Configure draws (ApplicationConfigurationFieldInput), each with its help (`description`). */
export type PhoneSettingOption = { value: string; label: string };
export type PhoneSetting =
  | { key: string; kind: 'text'; label: string; value: string; required?: boolean; description?: string; maxLength?: number }
  | { key: string; kind: 'number'; label: string; value: number | null; required?: boolean; description?: string; min?: number; max?: number }
  | { key: string; kind: 'choice'; label: string; value: string; options: PhoneSettingOption[]; required?: boolean; description?: string }
  | { key: string; kind: 'multiChoice'; label: string; value: string[]; options: PhoneSettingOption[]; required?: boolean; description?: string }
  | { key: string; kind: 'secret'; label: string; set: boolean; required?: boolean; description?: string };
export type PhoneConfiguration = { slots: PhoneSlot[]; settings: PhoneSetting[] };

const folderOf = (id: string): string => `/Users/you/AutoByteus/applications/${id}/workspace`;
/** The node's folders New run offers (illustrative); "Open a folder by path" adds any absolute path. */
export const PHONE_NODE_FOLDERS: readonly string[] = ['/Users/you/Projects/launch-notes', '/Users/you/Projects/research'];
/** The node's runtimes that are not signed in (illustrative): an agent saved on one cannot run. */
export const NOT_SIGNED_IN_RUNTIMES: Readonly<Record<string, string>> = { codex_app_server: 'Codex App Server' };
export const vaultUnavailable = (): boolean => phoneApplicationsState() === 'vault_unavailable';

/** Why the application cannot run with its saved setup (the node's launch readiness), or null. */
export function readinessProblems(id: string): { slotName: string; runtimeName: string }[] {
  // 789: Codex is signed in on the node except in `runtime_not_ready` (Lead Radar's Lead Finder uses it).
  if (phoneApplicationsState() !== 'runtime_not_ready') return [];
  const config = world.configurations[id];
  return (config?.slots ?? []).filter((slot) => NOT_SIGNED_IN_RUNTIMES[slot.runtimeKind])
    .map((slot) => ({ slotName: slot.name, runtimeName: NOT_SIGNED_IN_RUNTIMES[slot.runtimeKind] }));
}
const CONFIGURATIONS: Record<string, () => PhoneConfiguration> = {
  'atlas-notebook': () => ({
    slots: [
      { key: 'draftingAgent', kind: 'agent', name: 'Documentation Writer', runtimeKind: 'autobyteus', llmModelIdentifier: 'mock/gpt-prototype', llmConfig: null, folder: folderOf('atlas-notebook') },
      { key: 'reviewTeam', kind: 'team', name: 'Product Review Team', runtimeKind: 'autobyteus', llmModelIdentifier: 'mock/gpt-prototype', llmConfig: null, folder: folderOf('atlas-notebook') },
    ],
    settings: [],
  }),
  'signal-desk': () => ({
    slots: [
      { key: 'briefAgent', kind: 'agent', name: 'Brief Writer', runtimeKind: phoneApplicationsState() === 'runtime_not_ready' ? 'codex_app_server' : 'autobyteus', llmModelIdentifier: 'mock/reasoning-prototype', llmConfig: null, folder: folderOf('signal-desk') },
      { key: 'reviewTeam', kind: 'team', name: 'Source Review Team', runtimeKind: 'autobyteus', llmModelIdentifier: 'mock/gpt-prototype', llmConfig: null, folder: folderOf('signal-desk') },
    ],
    settings: [
      { key: 'sources', kind: 'text', label: 'Sources', value: 'Trial registry, literature, company news', required: true },
      { key: 'briefWords', kind: 'number', label: 'Brief length', value: 300 },
      { key: 'searchKey', kind: 'secret', label: 'Search API key', set: true, required: true },
    ],
  }),
  'lead-radar': () => ({
    slots: [
      { key: 'leadFinder', kind: 'agent', name: 'Lead Finder', runtimeKind: 'codex_app_server', llmModelIdentifier: 'gpt-5.6-sol', llmConfig: { reasoning_effort: 'low' }, folder: folderOf('lead-radar') },
    ],
    settings: [
      { key: 'disclosureName', kind: 'text', label: 'Your name in the disclosure line', value: '', maxLength: 120,
        description: 'Used in each draft’s disclosure, for example “disclosure: I’m Ryan and I work on Cal.com”. Leave empty to write “disclosure: I work on <product>”.' },
      { key: 'draftTone', kind: 'choice', label: 'Draft tone', value: 'friendly', required: true,
        options: [{ value: 'friendly', label: 'Friendly' }, { value: 'professional', label: 'Professional' }, { value: 'short', label: 'Short' }] },
      { key: 'platforms', kind: 'multiChoice', label: 'Sites to search', required: true, value: ['reddit', 'hackernews', 'indiehackers', 'stackoverflow', 'quora', 'x', 'linkedin', 'devto', 'medium'],
        options: [
          { value: 'reddit', label: 'Reddit' }, { value: 'hackernews', label: 'Hacker News' }, { value: 'indiehackers', label: 'Indie Hackers' },
          { value: 'stackoverflow', label: 'Stack Overflow' }, { value: 'quora', label: 'Quora' }, { value: 'x', label: 'X' },
          { value: 'linkedin', label: 'LinkedIn' }, { value: 'devto', label: 'dev.to' }, { value: 'medium', label: 'Medium' },
        ] },
      { key: 'maxLeads', kind: 'number', label: 'Maximum leads per search', value: 20, required: true, min: 1, max: 20 },
      { key: 'tavilyApiKey', kind: 'secret', label: 'Tavily API key', set: true, required: true,
        description: 'Lead Radar reads the product and finds posts and companies through Tavily. Get a free key at tavily.com (1,000 credits a month, about 40 searches). The key stays in AutoByteus’s vault.' },
    ],
  }),
  'tide-planner': () => ({
    slots: [
      { key: 'plannerAgent', kind: 'agent', name: 'Week Planner', runtimeKind: 'autobyteus', llmModelIdentifier: phoneApplicationsState() === 'not_set_up_key' ? 'mock/gpt-prototype' : '', llmConfig: null, folder: folderOf('tide-planner') },
    ],
    settings: [
      { key: 'crewName', kind: 'text', label: 'Crew name', value: 'Release crew', required: true },
      { key: 'calendarKey', kind: 'secret', label: 'Calendar key', set: phoneApplicationsState() !== 'not_set_up_key', required: true },
    ],
  }),
};

const LIST_MS = 700;
const OPEN_MS = 900;
const START_MS = 1800;
const AFTER_OPEN_EVENT_MS = 5000;

export type OpenState =
  | { kind: 'opening' }
  | { kind: 'starting' }
  | { kind: 'open'; generation: number }
  | { kind: 'not_set_up'; onPhone: boolean }
  | { kind: 'failed'; reason: string; during: 'open' | 'start' }
  | { kind: 'restarted' }
  | { kind: 'stopped' };

const world = reactive({
  listState: 'loading' as 'loading' | 'ready' | 'error',
  applications: [] as PhoneApplication[],
  running: { 'atlas-notebook': 'running', 'lead-radar': 'running' } as Record<string, PhoneRunStatus>,
  /** DEC-016: installed, but its setup (keys, agents) is not finished; Enter is off, as on the desktop (canEnter). */
  notSetUp: (phoneApplicationsState() === 'all_set_up' ? {} : { 'tide-planner': true }) as Record<string, boolean>,
  configurations: Object.fromEntries(Object.entries(CONFIGURATIONS).map(([id, make]) => [id, make()])) as Record<string, PhoneConfiguration>,
  refusedOnce: false,
  open: {} as Record<string, OpenState>,
  failedOnce: {} as Record<string, boolean>,
  generation: 0,
});

let started = false;
const timers = new Set<ReturnType<typeof setTimeout>>();
const later = (ms: number, fn: () => void): void => {
  const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
  timers.add(id);
};

/** The phone reads the list (first open of Applications, Retry). */
export function loadPhoneApplications(): void {
  const state = phoneApplicationsState();
  world.listState = 'loading';
  if (state === 'loading') return;
  later(LIST_MS, () => {
    if (state === 'unreachable') { world.listState = 'error'; return; }
    world.applications = state === 'empty' ? [] : [...APPLICATIONS];
    world.listState = 'ready';
  });
}

export function usePhoneApplications() {
  if (!started) { started = true; loadPhoneApplications(); }
  return world;
}

export const phoneApplicationById = (id: string): PhoneApplication | null => APPLICATIONS.find((app) => app.id === id) ?? null;

/**
 * Opens an application on the phone: a running one opens its page; one that is not running starts first (DEC-003 a).
 * `onRemoved` is the shell's own path for a refused credential (E-27).
 */
export function openPhoneApplication(id: string, onRemoved: () => void, nodeName = 'the node'): void {
  const state = phoneApplicationsState();
  // The page itself; after a start it shows at once, so the screen goes Starting → the page (no Opening step).
  const showPage = (): void => {
    {
      if (state === 'open_fails' && !world.failedOnce[id]) {
        world.failedOnce[id] = true;
        world.open[id] = { kind: 'failed', during: 'open', reason: 'The application’s page did not answer in time.' };
        return;
      }
      if (state === 'unreachable') {
        world.open[id] = { kind: 'failed', during: 'open', reason: 'The node did not answer.' };
        return;
      }
      world.generation += 1;
      world.open[id] = { kind: 'open', generation: world.generation };
      if (state === 'node_restarts') later(AFTER_OPEN_EVENT_MS, () => { if (world.open[id]?.kind === 'open') { world.open[id] = { kind: 'restarted' }; world.running = {}; } });
      if (state === 'stopped_on_desktop') later(AFTER_OPEN_EVENT_MS, () => { if (world.open[id]?.kind === 'open') { world.open[id] = { kind: 'stopped' }; world.running[id] = null; } });
      if (state === 'phone_removed') later(AFTER_OPEN_EVENT_MS, () => { if (world.open[id]?.kind === 'open') onRemoved(); });
    }
  };
  const openPage = (): void => {
    world.open[id] = { kind: 'opening' };
    later(OPEN_MS, showPage);
  };
  if (world.notSetUp[id]) {
    world.open[id] = { kind: 'not_set_up', onPhone: setUpOnPhone(id) };
    if (state === 'set_up_later') later(AFTER_OPEN_EVENT_MS, () => { delete world.notSetUp[id]; });
    return;
  }
  if (world.running[id] === 'running') { openPage(); return; }
  world.open[id] = { kind: 'starting' };
  world.running[id] = 'starting';
  later(START_MS, () => {
    const problem = readinessProblems(id)[0];
    if (problem) {
      world.running[id] = null;
      world.open[id] = { kind: 'failed', during: 'start', reason: `${problem.runtimeName} isn’t signed in on ${nodeName}.` };
      return;
    }
    if (state === 'start_fails' && !world.failedOnce[id]) {
      world.failedOnce[id] = true;
      world.running[id] = null;
      world.open[id] = { kind: 'failed', during: 'start', reason: 'Its backend stopped while starting: port 4610 is in use.' };
      return;
    }
    world.running[id] = 'running';
    showPage();
  });
}

/**
 * "Try again" on the not-set-up screen (DEC-016): the node is asked again; the application opens (and starts,
 * DEC-003 a) when it has been set up since. Nothing is started by the question itself.
 */
export function recheckPhoneApplication(id: string, onRemoved: () => void, nodeName = 'the node'): void {
  const was = world.open[id]?.kind;
  world.open[id] = { kind: 'opening' };
  later(OPEN_MS, () => {
    if (was === 'not_set_up' && world.notSetUp[id]) world.open[id] = { kind: 'not_set_up', onPhone: setUpOnPhone(id) };
    else openPhoneApplication(id, onRemoved, nodeName);
  });
}

/**
 * Reload page (DEC-013): a new page of the same running application, as the desktop's ⋯ › Reload page does. Only the
 * phone's frame changes; nothing is asked of the node and the application keeps running.
 */
export function reloadPhoneApplication(id: string): void {
  world.open[id] = { kind: 'opening' };
  later(OPEN_MS / 2, () => {
    world.generation += 1;
    world.open[id] = { kind: 'open', generation: world.generation };
  });
}

/** What is missing: a model or a required plain setting (the phone can finish it), or a key / folder (the computer). */
export function missingSetup(config: PhoneConfiguration): { phone: boolean; computer: boolean } {
  const phone = config.slots.some((slot) => !slot.llmModelIdentifier)
    || config.settings.some((setting) => setting.required && ((setting.kind === 'text' && !setting.value.trim()) || (setting.kind === 'number' && setting.value === null)));
  const computer = config.settings.some((setting) => setting.kind === 'secret' && setting.required && !setting.set);
  return { phone, computer };
}
/** UC-011: Configure is offered only when everything missing can be set on the phone. */
function setUpOnPhone(id: string): boolean {
  const missing = missingSetup(world.configurations[id]);
  return missing.phone && !missing.computer;
}

/**
 * Save in Configure (the desktop's rules): part by part, as the desktop saves each agent or team and the settings; a part
 * the node refuses keeps its reason and stays unsaved, the others are saved. The application keeps running; its new work
 * uses the change. `configure_refused`: the settings part of the first Save is refused.
 */
export function savePhoneConfiguration(id: string, next: PhoneConfiguration): Promise<Record<string, string>> {
  return new Promise((resolve) => later(800, () => {
    const current = world.configurations[id];
    // 789: a refusal belongs to one setting (keyed `setting:<key>`) and shows at it; the others save. The node's own
    // rules (illustrative wording): a number out of its range, a required choice left empty.
    const refused: Record<string, string> = {};
    const changed = next.settings.filter((setting, index) => JSON.stringify(setting) !== JSON.stringify(current.settings[index]));
    for (const setting of changed) {
      if (setting.kind === 'number' && setting.value !== null && ((setting.min !== undefined && setting.value < setting.min) || (setting.max !== undefined && setting.value > setting.max))) {
        refused[`setting:${setting.key}`] = `Must be from ${setting.min} to ${setting.max}.`;
      } else if (setting.required && ((setting.kind === 'multiChoice' && !setting.value.length) || (setting.kind === 'number' && setting.value === null) || (setting.kind === 'text' && !setting.value.trim()))) {
        refused[`setting:${setting.key}`] = setting.kind === 'multiChoice' ? 'Choose at least one.' : 'This is required.';
      }
    }
    if (phoneApplicationsState() === 'configure_refused' && !world.refusedOnce && changed.length && !Object.keys(refused).length) {
      world.refusedOnce = true;
      refused[`setting:${changed[0].key}`] = 'The node could not save this setting: its disk is full.';
    }
    const merged: PhoneConfiguration = {
      slots: next.slots.map((slot) => JSON.parse(JSON.stringify(slot)) as PhoneSlot),
      settings: next.settings.map((setting, index) => JSON.parse(JSON.stringify(refused[`setting:${setting.key}`] ? current.settings[index] : setting)) as PhoneSetting),
    };
    world.configurations[id] = merged;
    const missing = missingSetup(merged);
    if (!missing.phone && !missing.computer) delete world.notSetUp[id];
    resolve(refused);
  }));
}

export function closePhoneApplication(id: string): void {
  delete world.open[id];
}

/**
 * The application's own page (invented; the product shows the node's page for it). It fits a phone and has the parts
 * a real application has at the top: its own header with its icon and name.
 */
export function phoneApplicationPageHtml(app: PhoneApplication): string {
  const accent = app.id === 'signal-desk' ? '#0f766e' : app.id === 'atlas-notebook' ? '#d97706' : app.id === 'lead-radar' ? '#1d4ed8' : '#4f46e5';
  const mark = app.icon ? `<img src="${app.icon}" alt="" width="32" height="32" style="border-radius:8px">` : `<span class="mk">${app.name.split(' ').map((w) => w[0]).join('')}</span>`;
  const body = app.id === 'signal-desk'
    ? `<h1>Today’s brief</h1><p class="lead">Three of your sources changed overnight.</p>
       <ul class="items">
         <li><b>Trial registry</b><span>Two studies moved to recruiting.</span><a href="https://clinicaltrials.example.org/study/EX-2041">clinicaltrials.example.org</a></li>
         <li><b>Literature</b><span>A review on the target was published.</span><a href="https://pubmed.ncbi.nlm.nih.gov/00000000/">pubmed.ncbi.nlm.nih.gov</a></li>
         <li><b>Company news</b><span>No change since yesterday.</span></li>
       </ul>
       <button class="go">Write today’s brief</button>`
    : app.id === 'lead-radar'
      ? `<h1>Find people who need your product</h1><p class="lead">A sentence about your product; the agent does the rest.</p>
         <input placeholder="cal.com — small agencies booking client calls"><button class="go">Find leads</button>
         <ul class="items"><li><b>cal.com — small agencies</b><span>12 leads · 2 days ago</span></li><li><b>Notion templates for teachers</b><span>8 leads · last week</span></li></ul>`
    : app.id === 'atlas-notebook'
      ? `<h1>Your pieces</h1><p class="lead">Pick up where you left off.</p>
         <ul class="items">
           <li><b>Launch notes</b><span>4 sources · review in progress</span></li>
           <li><b>Quarterly letter</b><span>Draft 2 · 1,240 words</span></li>
           <li><b>Interview summary</b><span>Waiting for sources</span></li>
         </ul>
         <label>New piece</label><input placeholder="A title for the piece"><button class="go">Start drafting</button>`
      : `<h1>This week</h1><p class="lead">What rises first, and what can wait.</p>
         <ul class="items"><li><b>Monday</b><span>Release review · 2 tasks</span></li><li><b>Tuesday</b><span>Customer calls · 3 tasks</span></li><li><b>Later</b><span>Docs refresh</span></li></ul>
         <button class="go">Plan the week</button>`;
  return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>
    *{box-sizing:border-box}body{margin:0;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#0f172a;background:#f8fafc}
    header{display:flex;align-items:center;gap:10px;padding:14px 18px;background:#fff;border-bottom:1px solid #e2e8f0}
    header b{font-size:18px}.mk{display:inline-flex;width:32px;height:32px;border-radius:8px;background:${accent};color:#fff;font-weight:700;font-size:13px;align-items:center;justify-content:center}
    main{padding:22px 18px 40px}h1{margin:0;font-size:26px;line-height:1.2;letter-spacing:-.01em}.lead{margin:6px 0 18px;color:#475569}
    .items{list-style:none;margin:0 0 20px;padding:0;background:#fff;border:1px solid #e2e8f0;border-radius:14px}
    .items li{display:flex;flex-direction:column;padding:12px 14px;border-top:1px solid #e2e8f0}.items li:first-child{border-top:0}
    .items span{color:#475569;font-size:14px}.items a{color:${accent};font-size:14px;margin-top:2px}
    label{display:block;font-size:13px;font-weight:600;color:#475569;margin-bottom:6px}input{width:100%;font:inherit;padding:12px 14px;border:1px solid #cbd5e1;border-radius:12px;margin-bottom:12px;background:#fff}
    .go{width:100%;font:inherit;font-weight:600;padding:13px;border:0;border-radius:12px;background:${accent};color:#fff}
  </style></head><body><header>${mark}<b>${app.name}</b></header><main>${body}</main>
  <script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;e.preventDefault();parent.postMessage({channel:'autobyteus.application.host',eventName:'autobyteus.application.link.open',payload:{applicationId:${JSON.stringify(app.id)},url:a.href}},'*');});</script>
  </body></html>`;
}

/**
 * "Open a folder by path" (DEC-018, as New run): the path goes to the node, which opens it or refuses it with its own
 * reason (`WORKSPACE_PATH_REFUSED`). The synthetic node is a Mac: a path not starting with / is not absolute, and a
 * path containing "missing" does not exist.
 */
export async function openPhoneNodeFolder(path: string): Promise<WorkspacePathRefusalReason | null> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (!path.startsWith('/')) return 'not_absolute';
  if (/missing/i.test(path)) return 'missing';
  return null;
}
