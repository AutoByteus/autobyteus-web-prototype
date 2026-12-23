import type { ToolInvocationStatus } from '~/types/segments'

export interface BuilderTarget { kind: 'agent' | 'team'; id: string; name: string; description?: string; members?: string[] }
/** Who answers in a conversation. */
export interface Builder { kind: 'agent' | 'team'; id: string; name: string; description: string }
/** What the app knows of every conversation: it works, it has an open request to the user, it ended its turn, or it was stopped. */
export type WorkState = 'working' | 'needsAnswer' | 'finished' | 'stopped'
export type WorkPart =
  | { type: 'text'; text: string }
  | { type: 'tool'; id: string; name: string; path?: string; arguments: Record<string, unknown>; status: ToolInvocationStatus; result: unknown }
  | { type: 'request'; action: string; description: string }
export interface WorkLine { id: string; from: 'user' | 'builder'; at: number; files: any[]; parts: WorkPart[] }
export interface WorkStart { builder: Builder | null; model: { runtimeKind: string; llmModelIdentifier: string } | null; files?: any[] }
export interface Work { id: string; /** The agent or team he chose; null for a new one. */ target: BuilderTarget | null; /** What he wrote; may be empty with a target. */ sentence: string; state: WorkState; /** When it began this turn, or ended it. */ since: number; /** The app was restarted since. */ offline: boolean; /** Computers that are there belong to it. */ computers: boolean; createdAt: number; builder: WorkStart['builder']; model: WorkStart['model']; log: WorkLine[] }
export type EngineState = 'ready' | 'missing' | 'off' | 'busy' | 'notHere'
export const AGENT_BUILDER: BuilderTarget
export const BUILDER_FOLDER: string
export const listWorks: (now?: number) => Work[]
export const startWithWords: (text: string, targets: BuilderTarget[], more: WorkStart) => string
export const startWithTarget: (target: BuilderTarget, text: string, more: WorkStart) => string
export const answer: (id: string, text: string, targets?: BuilderTarget[], files?: any[]) => void
export const stopWork: (id: string) => void
export const deleteWork: (id: string) => void
export const createdSubjects: () => BuilderTarget[]
export const fileText: (path: string) => string | null
export const setNode: (next: { engine?: EngineState; keys?: string[]; download?: { gb: number; minutes: number } | null; packaged?: Record<string, string> }) => void
export const signInComputer: (number: number, account: string, email: string) => void
export const signInPagesIn: (number: number) => { account: string; email: string | null }[]
export const setLanguage: (language: 'en' | 'zh') => void
export const computersMade: (now?: number) => { number: number; id: string; name: string }[]
