// windows-first-run-792 (design): the four steps of the Windows first start, as one function for both the standalone
// reference (`/windows-first-start`) and the app on the simulated PC, so their lines never drift. Timings are scripted for
// review. windows-one-download-792 (DEC-014, the Solution Designer's correction of 2026-12-13): AutoByteus runs directly in
// its own Linux, and that Linux and AutoByteus are one download (about 2.3 GB); step 2 downloads it, step 3 sets it up on
// the chosen drive (about 30 seconds). There is no separate Linux download.

export interface FirstStartStep {
  id: 'linux' | 'download' | 'setup' | 'start'
  label: string
  status: 'done' | 'active' | 'waiting' | 'problem'
  line: string
  percent: number | null
}

export type LinuxStep = 'permission' | 'asking' | 'refused' | 'restart' | 'restartLater' | 'done' | 'alreadyOn'
export type Stage = 'linux' | 'download' | 'setup' | 'start' | 'ready'

export interface FirstStartState {
  linux: LinuxStep
  stage: Stage
  downloadedGb: number
  drive: string | null
}

/** AutoByteus with its Linux, one download (C-W1 of autobyteus-792; measured at the first release build). */
export const AUTOBYTEUS_GB = 2.3
const ORDER: Stage[] = ['linux', 'download', 'setup', 'start', 'ready']

type T = (key: string, params?: Record<string, string | number>) => string

export function buildFirstStartSteps(t: T, s: FirstStartState): FirstStartStep[] {
  const statusOf = (id: Stage): FirstStartStep['status'] => {
    if (id === 'linux') {
      if (s.linux === 'done' || s.linux === 'alreadyOn') return 'done'
      if (s.linux === 'refused') return 'problem'
      // No drive can take it yet: nothing is asked until there is space.
      return s.linux === 'permission' && !s.drive ? 'waiting' : 'active'
    }
    const at = ORDER.indexOf(s.stage)
    const mine = ORDER.indexOf(id)
    return at > mine ? 'done' : at === mine ? 'active' : 'waiting'
  }
  const linuxLine = {
    permission: t('windowsFirstStart.linux.permission'), asking: t('windowsFirstStart.linux.permission'),
    refused: t('windowsFirstStart.linux.refused'), restart: t('windowsFirstStart.linux.restart'),
    restartLater: t('windowsFirstStart.linux.restartLater'), alreadyOn: t('windowsFirstStart.linux.alreadyOn'), done: t('windowsFirstStart.done'),
  }[s.linux]
  const linuxReady = s.linux === 'done' || s.linux === 'alreadyOn'
  const waitsForSpace = linuxReady && !s.drive && s.stage === 'linux'
  return [
    { id: 'linux', label: t('windowsFirstStart.step.linux'), status: statusOf('linux'), percent: null, line: linuxLine },
    {
      id: 'download', label: t('windowsFirstStart.step.download'), status: waitsForSpace ? 'problem' : statusOf('download'),
      percent: s.stage === 'download' ? Math.round((s.downloadedGb / AUTOBYTEUS_GB) * 100) : null,
      line: s.stage === 'download'
        ? t('windowsFirstStart.download.progress', { done: s.downloadedGb.toFixed(1), total: AUTOBYTEUS_GB.toFixed(1), minutes: Math.max(1, Math.ceil(4 * (1 - s.downloadedGb / AUTOBYTEUS_GB))) })
        : statusOf('download') === 'done' ? t('windowsFirstStart.done') : waitsForSpace ? t('windowsFirstStart.waitsForSpace') : '',
    },
    {
      id: 'setup', label: s.drive ? t('windowsFirstStart.step.setup', { drive: s.drive }) : t('windowsFirstStart.step.setupNoDrive'),
      status: statusOf('setup'), percent: null,
      line: s.stage === 'setup' ? t('windowsFirstStart.setup.progress') : statusOf('setup') === 'done' ? t('windowsFirstStart.done') : '',
    },
    { id: 'start', label: t('windowsFirstStart.step.start'), status: statusOf('start'), percent: null, line: s.stage === 'start' ? t('windowsFirstStart.start.progress') : statusOf('start') === 'done' ? t('windowsFirstStart.done') : '' },
  ]
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Steps 2 to 4, scripted (seconds): AutoByteus downloads with its Linux, is set up on the drive, then starts. */
export async function runSetup(s: FirstStartState, onChange: () => void = () => {}): Promise<void> {
  s.stage = 'download'; s.downloadedGb = 0; onChange()
  for (let step = 0; step <= 12; step += 1) { s.downloadedGb = Math.round((AUTOBYTEUS_GB * step) / 12 * 10) / 10; onChange(); await wait(550) }
  s.stage = 'setup'; onChange()
  await wait(5000) // "about 30 seconds" on a real PC; shortened for review
  s.stage = 'start'; onChange()
  await wait(9000) // AutoByteus is ready about 9 seconds after its start (the founder's PC)
  s.stage = 'ready'; onChange()
}
