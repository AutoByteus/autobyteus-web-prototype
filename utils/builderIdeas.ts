import type { BuilderTarget } from '~/prototype/builder/builderWorld.mjs'

/** The sample sentences below the message field (REQ-026), in the order they stand: what to create, or what to improve about the agent or team in the field. */
const CREATE = ['video', 'research', 'email', 'weekly'] as const
const FIRST = ['feedback', 'mistakes', 'clean'] as const
const AGENT = ['questions', 'shorter', 'faster', 'teach', 'test'] as const
const TEAM = ['teamwork', 'weakest', 'twice', 'faster', 'test'] as const
export type IdeaKey = (typeof CREATE | typeof FIRST | typeof AGENT | typeof TEAM)[number]

export const ideasFor = (kind: BuilderTarget['kind'] | null): IdeaKey[] => (kind ? [...FIRST, ...(kind === 'team' ? TEAM : AGENT)] : [...CREATE])
