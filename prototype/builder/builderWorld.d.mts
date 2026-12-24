import type { AgentConfigOverride } from '~/types/agent/TeamRunConfig'
import type { ToolInvocationStatus } from '~/types/segments'

export interface BuilderTarget { kind: 'agent' | 'team'; id: string; name: string; description?: string; members?: string[] }
/** Who answers in a conversation. */
export interface Builder { kind: 'agent' | 'team'; id: string; name: string; description: string }
/** What the app knows of every conversation. */
export type WorkState = 'working' | 'idle'
export type WorkPart =
  | { type: 'text'; text: string }
  | { type: 'tool' | 'command'; id: string; name: string; path?: string; arguments: Record<string, unknown>; status: ToolInvocationStatus; result: unknown; /** What a member of the team wrote to the reviewer. */ message?: string }
  /** What the team's reviewer answered. */
  | { type: 'message'; id: string; text: string }
export interface WorkLine { id: string; from: 'user' | 'builder'; at: number; files: any[]; parts: WorkPart[] }
export interface WorkStart { builder: Builder | null; model: { runtimeKind: string; llmModelIdentifier: string; llmConfig?: Record<string, unknown> | null; autoExecuteTools?: boolean } | null; /** What single members of a team run with, by address. */ members?: Record<string, AgentConfigOverride>; files?: any[] }
/** A step the builder named; it is at the one that is `running`, or `waiting` while the conversation does not work. */
export interface WorkStep { text: string; state: 'done' | 'running' | 'waiting' | 'next' }
export interface Work { id: string; /** What the builder says it goes through (REQ-027). */ steps: WorkStep[]; /** The files it published, under its own short names. */ results: { path: string; name: string }[]; /** The agent or team he chose; null for a new one. */ target: BuilderTarget | null; /** What he wrote; may be empty with a target. */ sentence: string; state: WorkState; /** The app was restarted since. */ offline: boolean; createdAt: number; builder: WorkStart['builder']; model: WorkStart['model']; members: Record<string, AgentConfigOverride>; /** The team's reviewer checks something. */ reviewing: boolean; log: WorkLine[] }
export const AGENT_BUILDER: BuilderTarget
export const BUILDER_FOLDER: string
export const PACKAGED: Record<string, string>
export const listWorks: (now?: number) => Work[]
export const startWithWords: (text: string, targets: BuilderTarget[], more: WorkStart) => string
export const startWithTarget: (target: BuilderTarget, text: string, more: WorkStart) => string
export const answer: (id: string, text: string, files?: any[]) => void
export const stopWork: (id: string) => void
export const deleteWork: (id: string) => void
export const createdSubjects: () => BuilderTarget[]
export const fileText: (path: string) => string | null
export const setLanguage: (language: 'en' | 'zh') => void
