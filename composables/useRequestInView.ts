import { onBeforeUnmount, watch, type Ref } from 'vue'

/**
 * request-user-action-1016 (design): the card of an open request starts at its top. A chat opens at its end, so a card
 * taller than the window would show only its lower questions; then the chat moves up to the card's title. On the phone the
 * field he types in stays above the keyboard when the keyboard takes its room.
 */
export const useRequestInView = (card: Ref<HTMLElement | null>, phone: boolean): void => {
  const feedOf = (element: HTMLElement) => element.closest<HTMLElement>('[data-testid="agent-conversation-feed"]')
  let timer = 0
  let observer: ResizeObserver | null = null

  const showTop = (element: HTMLElement): void => {
    const feed = feedOf(element)
    if (!feed) return
    const hidden = feed.getBoundingClientRect().top + 8 - element.getBoundingClientRect().top
    if (hidden > 0) feed.scrollTop -= hidden
  }

  watch(card, (element) => {
    window.clearTimeout(timer)
    observer?.disconnect()
    if (!element) return
    // After the chat's own move to its end.
    timer = window.setTimeout(() => { if (!element.contains(document.activeElement)) showTop(element) }, 60)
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
