/**
 * Dictation in the phone's message box. The source shows the microphone only inside the phone app, which records and
 * hands the page the audio; the node transcribes it. The UI reference has neither, so this module answers for both: the
 * app's side of one recording (the source's own capture drives it) and the node's two dictation routes. No microphone is
 * opened and no permission is asked; the transcribed text is invented.
 *
 * Starting states (`localStorage` `autobyteus.design.dictation`, no visible control):
 * - nothing set: the phone app records; the microphone shows;
 * - `no_mic`: a phone browser (or an app that does not record): no microphone;
 * - `transcribe_fails`: recording works and the node fails to transcribe it.
 */
import type { ShellBridge, ShellRecordingMessage } from '~/utils/remoteAccess/shellBridge'

const seed = (): string => { try { return localStorage.getItem('autobyteus.design.dictation') || '' } catch { return '' } }

export const phoneAppRecords = (): boolean => seed() !== 'no_mic'

const START_MS = 600
const FINISH_MS = 200
const TRANSCRIBE_MS = 3000

/** An empty WAV (header only): nothing was recorded. */
const EMPTY_WAV = 'UklGRiQAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQAAAAA='

/** The recording part of the app's bridge. The rest of the page still sees a browser: only dictation has an app here. */
export const dictationShell = (): ShellBridge => {
  const listeners = new Set<(message: ShellRecordingMessage) => void>()
  const cancelled = new Set<string>()
  const later = (ms: number, message: ShellRecordingMessage): void => {
    window.setTimeout(() => { if (!cancelled.has(message.id)) listeners.forEach((listener) => listener(message)) }, ms)
  }
  return {
    startRecording: (id: string) => later(START_MS, { type: 'recordingStarted', id }),
    stopRecording: (id: string) => later(FINISH_MS, { type: 'recordingFinished', id, wavBase64: EMPTY_WAV, limitReached: false }),
    cancelRecording: (id: string) => { cancelled.add(id) },
    onRecordingMessage: (listener: (message: ShellRecordingMessage) => void) => {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
  } as unknown as ShellBridge
}

const json = (status: number, body: unknown): Response =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

/** The node's answers to the phone's dictation routes, or null for any other request. */
export const phoneDictationRest = (url: URL, init?: RequestInit): Promise<Response> | null => {
  if (url.origin !== window.location.origin) return null
  const method = String(init?.method ?? 'GET').toUpperCase()
  if (url.pathname === '/rest/voice-input' && method === 'GET') return Promise.resolve(json(200, { available: true }))
  if (url.pathname !== '/rest/voice-input/transcribe' || method !== 'POST') return null
  const answer = seed() === 'transcribe_fails'
    ? json(500, { code: 'ACTION_FAILED', message: 'The recording could not be transcribed.' })
    : json(200, { output: { text: 'Add the delivery dates to the summary and keep the table short.', noSpeech: false, detectedLanguage: 'en' } })
  return new Promise((resolve) => { window.setTimeout(() => resolve(answer), TRANSCRIBE_MS) })
}
