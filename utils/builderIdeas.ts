import type { BuilderTarget } from '~/prototype/builder/builderWorld.mjs'

/** The ideas of the tab Builder (REQ-026), in the order they stand: what to create, or what to improve about the agent or team in the field. */
export const IDEA_ICONS = {
  video: 'heroicons:video-camera', research: 'heroicons:user-group', email: 'heroicons:envelope', weekly: 'heroicons:calendar-days',
  feedback: 'heroicons:chat-bubble-left-right', mistakes: 'heroicons:arrow-path', clean: 'heroicons:sparkles', questions: 'heroicons:question-mark-circle',
  shorter: 'heroicons:bars-3-bottom-left', faster: 'heroicons:bolt', teach: 'heroicons:academic-cap', test: 'heroicons:beaker',
  teamwork: 'heroicons:arrows-right-left', weakest: 'heroicons:magnifying-glass', twice: 'heroicons:square-2-stack',
} as const
export type IdeaKey = keyof typeof IDEA_ICONS
/** What improves most, for every agent and team; the others stand a little apart below them. */
export const FIRST_IDEAS: readonly IdeaKey[] = ['feedback', 'mistakes', 'clean']

export const ideasFor = (kind: BuilderTarget['kind'] | null): IdeaKey[] => {
  if (!kind) return ['video', 'research', 'email', 'weekly']
  return [...FIRST_IDEAS, ...(kind === 'team' ? ['teamwork', 'weakest', 'twice', 'faster', 'test'] as const : ['questions', 'shorter', 'faster', 'teach', 'test'] as const)]
}
