import { nextTick, onBeforeUnmount, watch, type Ref } from 'vue'

/** The form that is being replaced in this very step, where it stood, and whether he was in it. */
let replaced: { place: () => HTMLElement | null; top: number; focused: boolean } | null = null

/**
 * request-user-action-1016 (design): the card of an open request starts at its top. A chat opens at its end, so a card
 * taller than the window would show only its lower questions; then the chat moves up to the card's title. On the phone the
 * field he types in stays above the keyboard when the keyboard takes its room.
 * closed-request-card-1047 (design): when a later request replaces a form he sees, that form's card stands where the form
 * stood and the new form follows it; the chat moves only as far as the new form needs to be seen.
 */
export const useRequestInView = (card: Ref<HTMLElement | null>, phone: boolean, call: { open: Ref<boolean>; place: () => HTMLElement | null }): void => {
  const feedOf = (element: HTMLElement) => element.closest<HTMLElement>('[data-testid="agent-conversation-feed"]')
  let timer = 0
  let observer: ResizeObserver | null = null

  const showTop = (element: HTMLElement): void => {
    const feed = feedOf(element)
    if (!feed) return
    const hidden = feed.getBoundingClientRect().top + 8 - element.getBoundingClientRect().top
    if (hidden > 0) feed.scrollTop -= hidden
  }

  watch(call.open, (open) => {
    const [element, feed] = [card.value, card.value && feedOf(card.value)]
    if (open || !element || !feed) return
    const [form, view] = [element.getBoundingClientRect(), feed.getBoundingClientRect()]
    if (form.bottom <= view.top || form.top >= view.bottom) return
    replaced = { place: call.place, top: form.top, focused: element.contains(document.activeElement) }
    window.setTimeout(() => { replaced = null })
  }, { flush: 'pre' })

  const takePlace = async (element: HTMLElement, before: NonNullable<typeof replaced>): Promise<void> => {
    const move = (): void => {
      const [feed, old] = [feedOf(element), before.place()]
      if (!feed || !old) return
      // A form that began above the window leaves its card at the window's top, so the new form's name is in view.
      feed.scrollTop += old.getBoundingClientRect().top - Math.max(before.top, feed.getBoundingClientRect().top + 8)
      const [form, view] = [element.getBoundingClientRect(), feed.getBoundingClientRect()]
      const below = form.bottom + 8 - view.bottom
      if (below > 0) feed.scrollTop += Math.max(0, Math.min(below, form.top - view.top - 8))
      // Nearly at the end is the end: the chat, which follows its end, then has nothing left to move.
      if (feed.scrollHeight - feed.scrollTop - feed.clientHeight < 24) feed.scrollTop = feed.scrollHeight
    }
    if (before.focused) element.focus({ preventScroll: true })
    // After the chat's own move to its end, and before anything is painted.
    await nextTick()
    await nextTick()
    move()
    window.requestAnimationFrame(move)
  }

  watch(card, (element) => {
    window.clearTimeout(timer)
    observer?.disconnect()
    if (!element) return
    const before = replaced
    if (before) void takePlace(element, before)
    // After the chat's own move to its end.
    if (!before) timer = window.setTimeout(() => { if (!element.contains(document.activeElement)) showTop(element) }, 60)
    const feed = feedOf(element)
    if (!phone || !feed) return
    observer = new ResizeObserver(() => {
      const field = document.activeElement
      if (field instanceof HTMLTextAreaElement && element.contains(field)) {
        window.requestAnimationFrame(() => (field.closest('[data-testid="user-request-question"]') ?? field).scrollIntoView({ block: 'nearest' }))
      }
    })
    observer.observe(feed)
  }, { flush: 'post' })
  onBeforeUnmount(() => { window.clearTimeout(timer); observer?.disconnect() })
}
