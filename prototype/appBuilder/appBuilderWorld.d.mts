import type { Builder } from '~/prototype/builder/builderWorld.mjs'
import type { ToolInvocationStatus } from '~/types/segments'

/** Where an app stands: a team builds the part at hand, parts are open and no team is at work on them, it can't be opened, nothing is open, nothing was agreed yet; null can't be read. */
export type BuiltAppState = 'building' | 'stopped' | 'refused' | 'ready' | 'new'
export interface BuiltApp { id: string; name: string; description: string; state: BuiltAppState | null; /** The part at work, or the next one. */ task: string | null; /** The conversation that handed out its open parts: what he writes about the app goes there. */ openWork: string | null; /** How many parts are in it. */ parts: number }
export type AppWorkPart =
  | { type: 'text'; text: string }
  | { type: 'tool' | 'command'; id: string; name: string; arguments: Record<string, unknown>; status: ToolInvocationStatus; result: unknown }
export interface AppWorkLine { id: string; from: 'user' | 'builder'; at: number; files: any[]; part: AppWorkPart }
export interface AppWorkStart { builder: Builder | null; model: { runtimeKind: string; llmModelIdentifier: string; llmConfig?: Record<string, unknown> | null; autoExecuteTools?: boolean } | null; files?: any[]; /** The run of New chat it is. */ chat?: string | null }
export interface AppWork { id: string; /** Begun in New chat: that run, listed in Workspaces as every chat. */ chat: string | null; /** The app he put into the field; null for a new one. */ target: { id: string; name: string } | null; sentence: string; builder: AppWorkStart['builder']; model: AppWorkStart['model']; createdAt: number; lastAt: number; /** AutoByteus was closed since. */ offline: boolean; writing: boolean; working: boolean; /** The part its team builds. */ building: string | null; log: AppWorkLine[] }
export const APP_BUILDER: { kind: 'agent'; id: string; name: string }
export const appPageOf: (appId: string) => string
export const setLanguage: (language: 'en' | 'zh') => void
export const listWorks: () => AppWork[]
export const listApps: () => BuiltApp[]
export const builtPackages: () => Record<string, unknown>[]
export const isBuiltApp: (id: string) => boolean
export const builtPage: (id: string) => { title: string; sections: { title: string; rows: string[][] }[]; starter: { topic: string; write: string; writing: string; text: string } | null } | null
export const startWork: (target: { id: string; name: string } | null, text: string, more?: Partial<AppWorkStart>) => string
export const answer: (id: string, text: string, files?: any[]) => void
export const stopWork: (id: string) => void
export const deleteWork: (id: string) => void
export const removeApp: (packageId: string) => void
