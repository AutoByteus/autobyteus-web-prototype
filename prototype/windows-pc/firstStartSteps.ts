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

/** windows-sr014-792 (SR-017, design-spec B.12 item 6): the PC can't run Your AutoByteus. Checked before setup asks
 *  anything; shown in the "Not enough free space" block. */
export type PcCheck = 'VIRTUALIZATION_OFF' | 'WINDOWS_TOO_OLD' | 'NOT_X64'
/** windows-sr014-792 (SR-017): a step stops. Its line takes the place of the step's progress, with Try again. */
export type SetupFailure = 'DOWNLOAD_FAILED' | 'ARCHIVE_MISMATCH' | 'IMPORT_FAILED' | 'C_BELOW_5_GB' | 'START_FAILED'
export const FAILURE_STEP: Record<SetupFailure, Stage> = {
  DOWNLOAD_FAILED: 'download', ARCHIVE_MISMATCH: 'download', IMPORT_FAILED: 'setup', C_BELOW_5_GB: 'setup', START_FAILED: 'start',
}
/** Failures with a technical cause offer Copy details (never the raw text inline); C: running low has none. */
export const failureHasDetails = (failure: SetupFailure) => failure !== 'C_BELOW_5_GB'
/** Check again re-checks the PC; an Arm PC has nothing to do. */
export const pcCheckHasAction = (check: PcCheck) => check !== 'NOT_X64'

export interface FirstStartState {
  linux: LinuxStep
  stage: Stage
  downloadedGb: number
  drive: string | null
  /** The PC can't run it: nothing is asked and no step starts. */
  blocked?: PcCheck | null
  /** The step of `stage` stopped. */
  failure?: SetupFailure | null
  /** DEC-021: WSL's answer carried its virtualization error (HCS_E_HYPERV_NOT_INSTALLED, 0x80370102): the line says so. */
  virtualizationError?: boolean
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
      // The PC can't run it, or no drive can take it yet: nothing is asked.
      return s.linux === 'permission' && (s.blocked || !s.drive) ? 'waiting' : 'active'
    }
    const at = ORDER.indexOf(s.stage)
    const mine = ORDER.indexOf(id)
    if (at === mine && s.failure && FAILURE_STEP[s.failure] === id) return 'problem'
    return at > mine ? 'done' : at === mine ? 'active' : 'waiting'
  }
  const linuxLine = {
    permission: t('windowsFirstStart.linux.permission'), asking: t('windowsFirstStart.linux.permission'),
    refused: t('windowsFirstStart.linux.refused'), restart: t('windowsFirstStart.linux.restart'),
    restartLater: t('windowsFirstStart.linux.restartLater'), alreadyOn: t('windowsFirstStart.linux.alreadyOn'), done: t('windowsFirstStart.done'),
  }[s.linux]
  const linuxReady = s.linux === 'done' || s.linux === 'alreadyOn'
  const waitsForSpace = linuxReady && !s.drive && s.stage === 'linux'
  const failed = (id: Stage) => (s.failure && s.stage === id && FAILURE_STEP[s.failure] === id ? s.failure : null)
  const failureLine = (f: SetupFailure) => [
    t(`windowsFirstStart.failure.${f}`, { drive: s.drive ?? '' }),
    ...(s.virtualizationError ? [t('windowsFirstStart.failure.virtualization')] : []),
  ].join(' ').replace(/。 /g, '。') // no space after a Chinese full stop
  const steps: FirstStartStep[] = [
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
  // A stopped step: its line in place of its progress.
  return steps.map((step) => {
    const f = failed(step.id)
    return f ? { ...step, status: 'problem', percent: null, line: failureLine(f) } : step
  })
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Steps 2 to 4, scripted (seconds): AutoByteus downloads with its Linux, is set up on the drive, then starts. It goes on
 *  from the step it is at (Try again after a stopped step); `fail` stops it once at that failure, which it returns. */
export async function runSetup(s: FirstStartState, onChange: () => void = () => {}, fail: SetupFailure | null = null): Promise<SetupFailure | null> {
  const stop = (f: SetupFailure) => { s.failure = f; onChange(); return f }
  s.failure = null
  if (s.stage === 'linux' || s.stage === 'download') {
    // A download that stopped continues where it stopped.
    const from = s.stage === 'download' ? Math.round((s.downloadedGb / AUTOBYTEUS_GB) * 12) : 0
    s.stage = 'download'; onChange()
    for (let step = from; step <= 12; step += 1) {
      s.downloadedGb = Math.round((AUTOBYTEUS_GB * step) / 12 * 10) / 10; onChange()
      if (fail === 'DOWNLOAD_FAILED' && step === 7) return stop(fail)
      await wait(550)
    }
    if (fail === 'ARCHIVE_MISMATCH') {
      await wait(900) // checked after the download; Try again downloads the damaged part again
      s.downloadedGb = 1.9
      return stop(fail)
    }
    s.stage = 'setup'; onChange()
  }
  if (s.stage === 'setup') {
    if (fail === 'IMPORT_FAILED') { await wait(3200); return stop(fail) }
    if (fail === 'C_BELOW_5_GB') { await wait(2200); return stop(fail) }
    await wait(5000) // "about 30 seconds" on a real PC; shortened for review
    s.stage = 'start'; onChange()
  }
  if (fail === 'START_FAILED') { await wait(6000); return stop(fail) }
  await wait(9000) // AutoByteus is ready about 9 seconds after its start (the founder's PC)
  s.stage = 'ready'; onChange()
  return null
}
