import { defineNuxtPlugin, useRouter } from '#app'
import { useActiveContextStore } from '~/stores/activeContextStore'
import { useRunHistoryStore } from '~/stores/runHistoryStore'
import { EXAMPLES } from '~/prototype/user-requests/userRequestsFixture'

/**
 * request-user-action-1016 (design-only review aid): the review page (pages/review-1016.vue) shows the app in frames and
 * tells each which example's chat to open. Without that page it does nothing. Goes with the two directions not chosen.
 */
export default defineNuxtPlugin((app) => {
  if (!/^card-[abc]/.test(window.name)) return
  const router = useRouter()
  let wanted = ''
  const pause = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))
  const open = async (key: string): Promise<void> => {
    wanted = key
    const example = EXAMPLES.find((item) => item.key === key)
    if (!example) return
    if (location.pathname.startsWith('/mobile')) {
      // As he does it: the list, then the run's row.
      const shows = () => document.querySelector('[data-testid="agent-conversation-feed"]')?.textContent?.includes(example.asked)
      for (let tries = 0; tries < 60 && !shows() && wanted === key; tries += 1) {
        if (router.currentRoute.value.query.screen) await router.replace({ path: '/mobile' })
        else [...document.querySelectorAll<HTMLElement>('[data-testid="mobile-run-open"]')].find((row) => row.textContent?.includes(example.title ?? ''))?.click()
        await pause(300)
      }
      return
    }
    if (router.currentRoute.value.path !== '/workspace') await router.replace('/workspace')
    const runs = useRunHistoryStore()
    // While the app starts it clears the selection once more: ask until the chat stays.
    const active = useActiveContextStore()
    for (let tries = 0, stays = 0; tries < 60 && stays < 4 && wanted === key; tries += 1) {
      if (active.activeAgentContext?.state.runId === example.desktop) stays += 1
      else { stays = 0; await runs.openRun(example.desktop).catch(() => null) }
      await pause(200)
    }
  }
  window.addEventListener('message', ({ data, origin }) => { if (origin === location.origin && data?.type === 'card-review-open') void open(String(data.key)) })
  app.hook('app:mounted', () => window.parent.postMessage({ type: 'card-review-ready', name: window.name }, location.origin))
})
