/**
 * request-user-action-1016 (design-only review aid): the three directions for the card's look, until one is chosen.
 * The review page (pages/review-1016.vue) opens the app in frames named after their direction; each keeps its own chats.
 */
export type CardDirection = 'a' | 'b' | 'c'
const named = typeof window === 'undefined' ? undefined : /^card-([abc])/.exec(window.name)?.[1]
export const inReview = Boolean(named)
export const cardDirection = (named ?? 'a') as CardDirection
