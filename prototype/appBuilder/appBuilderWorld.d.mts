import type { Builder } from '~/prototype/builder/builderWorld.mjs'
import type { ToolInvocationStatus } from '~/types/segments'

/** Where an app stands: `next` has parts nobody works on yet, `new` has no part at all, null can't be read. */
export type BuiltAppState = 'building' | 'stopped' | 'refused' | 'next' | 'ready' | 'new'
export interface BuiltApp { id: string; name: string; description: string; state: BuiltAppState | null; /** The part at work, or the next one. */ task: string | null }
export type AppWorkPart =
  | { type: 'text'; text: string }
  | { type: 'tool' | 'command'; id: string; name: string; arguments: Record<string, unknown>; status: ToolInvocationStatus; result: unknown }
export interface AppWorkLine { id: string; from: 'user' | 'builder'; at: number; files: any[]; part: AppWorkPart }
export interface AppWorkStart { builder: Builder | null; model: { runtimeKind: string; llmModelIdentifier: string; llmConfig?: Record<string, unknown> | null; autoExecuteTools?: boolean } | null; files?: any[] }
export interface AppWork { id: string; /** The app he put into the field; null for a new one. */ target: { id: string; name: string } | null; sentence: string; builder: AppWorkStart['builder']; model: AppWorkStart['model']; createdAt: number; lastAt: number; /** AutoByteus was closed since. */ offline: boolean; writing: boolean; working: boolean; log: AppWorkLine[] }
export const APP_BUILDER: { kind: 'agent'; id: string; name: string }
export const appPageOf: (appId: string) => string
export const setLanguage: (language: 'en' | 'zh') => void
export const listWorks: () => AppWork[]
export const listApps: () => BuiltApp[]
export const builtPackages: () => Record<string, unknown>[]
export const isBuiltApp: (id: string) => boolean
export const builtPage: (id: string) => { title: string; sections: { title: string; rows: string[][] }[]; empty: string } | null
export const startWork: (target: { id: string; name: string } | null, text: string, more?: Partial<AppWorkStart>) => string
export const answer: (id: string, text: string, files?: any[]) => void
export const stopWork: (id: string) => void
export const deleteWork: (id: string) => void
export const removeApp: (packageId: string) => void
