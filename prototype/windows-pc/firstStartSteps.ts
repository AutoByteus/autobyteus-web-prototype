// windows-first-run-792 (design): the four steps of the Windows first start, as one function for both the standalone
// reference (`/windows-first-start`) and the app on the simulated PC, so their lines never drift. Timings are scripted for
// review; the sizes and times in the lines come from the founder's Windows PC where measured (about 420 MB, about 10 s).

export interface FirstStartStep {
  id: 'linux' | 'engine' | 'download' | 'start'
  label: string
  status: 'done' | 'active' | 'waiting' | 'problem'
  line: string
  percent: number | null
}

export type LinuxStep = 'permission' | 'asking' | 'refused' | 'restart' | 'restartLater' | 'done' | 'alreadyOn'
export type Stage = 'linux' | 'engine' | 'download' | 'start' | 'ready'

export interface FirstStartState {
  linux: LinuxStep
  stage: Stage
  /** Step 2: MB of AutoByteus's Linux downloaded, then setting it up. */
  engineMb: number
  engineSettingUp: boolean
  downloadedGb: number
  drive: string | null
}

export const ENGINE_MB = 420
export const AUTOBYTEUS_GB = 2.3
const ORDER: Stage[] = ['linux', 'engine', 'download', 'start', 'ready']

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
  const engineActive = s.stage === 'engine'
  const linuxReady = s.linux === 'done' || s.linux === 'alreadyOn'
  const engineLine = engineActive
    ? (s.engineSettingUp ? t('windowsFirstStart.engine.settingUp') : t('windowsFirstStart.engine.downloading', { done: Math.round(s.engineMb), total: ENGINE_MB }))
    : statusOf('engine') === 'done' ? t('windowsFirstStart.engine.doneOn', { drive: s.drive ?? '' })
      : linuxReady && !s.drive ? t('windowsFirstStart.engine.waitsForSpace') : ''
  return [
    { id: 'linux', label: t('windowsFirstStart.step.linux'), status: statusOf('linux'), percent: null, line: linuxLine },
    {
      id: 'engine', label: t('windowsFirstStart.step.engine'), status: linuxReady && !s.drive && !engineActive ? 'problem' : statusOf('engine'),
      percent: engineActive && !s.engineSettingUp ? Math.round((s.engineMb / ENGINE_MB) * 100) : null, line: engineLine,
    },
    {
      id: 'download', label: t('windowsFirstStart.step.download'), status: statusOf('download'),
      percent: s.stage === 'download' ? Math.round((s.downloadedGb / AUTOBYTEUS_GB) * 100) : null,
      line: s.stage === 'download'
        ? t('windowsFirstStart.download.progress', { done: s.downloadedGb.toFixed(1), total: AUTOBYTEUS_GB.toFixed(1), minutes: Math.max(1, Math.ceil(4 * (1 - s.downloadedGb / AUTOBYTEUS_GB))) })
        : statusOf('download') === 'done' ? t('windowsFirstStart.done') : '',
    },
    { id: 'start', label: t('windowsFirstStart.step.start'), status: statusOf('start'), percent: null, line: s.stage === 'start' ? t('windowsFirstStart.start.progress') : statusOf('start') === 'done' ? t('windowsFirstStart.done') : '' },
  ]
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Steps 2 to 4, scripted (seconds): AutoByteus's Linux downloads and sets up, AutoByteus downloads, then starts. */
export async function runSetup(s: FirstStartState, onChange: () => void = () => {}): Promise<void> {
  s.stage = 'engine'; s.engineMb = 0; s.engineSettingUp = false; onChange()
  for (let mb = 0; mb <= ENGINE_MB; mb += 70) { s.engineMb = mb; onChange(); await wait(400) }
  s.engineMb = ENGINE_MB; s.engineSettingUp = true; onChange()
  await wait(2200)
  s.stage = 'download'; s.downloadedGb = 0; onChange()
  for (let step = 0; step <= 12; step += 1) { s.downloadedGb = Math.round((AUTOBYTEUS_GB * step) / 12 * 10) / 10; onChange(); await wait(550) }
  s.stage = 'start'; onChange()
  await wait(9000) // AutoByteus is ready about 9 seconds after its start (the founder's PC)
  s.stage = 'ready'; onChange()
}
