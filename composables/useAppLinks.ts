// autobyteus-1083 (design): a link to an app's page (`/applications/<id>`) in a message goes straight into the app. Alone in its
// paragraph it is drawn as a button, in a sentence it stays a link. An app that is not here any more leaves its name as plain text.
import { onMounted, watch, type Ref } from 'vue'
import { useApplicationOpening } from '~/composables/useApplicationOpening'
import { useApplicationStore } from '~/stores/applicationStore'

const APP_PAGE = /^\/applications\/([^/?#]+)$/
export const appIdOfHref = (href: string | null): string | null => APP_PAGE.exec(href ?? '')?.[1] ?? null
const appIdOf = (anchor: Element): string | null => appIdOfHref(anchor.getAttribute('href'))

export function useAppLinks(container: Ref<HTMLElement | null>, content: Ref<unknown>) {
  const applications = useApplicationStore()
  const { openApplication } = useApplicationOpening()
  const draw = () => {
    for (const anchor of container.value?.querySelectorAll('a[href^="/applications/"]') ?? []) {
      const id = appIdOf(anchor)
      if (!id) continue
      const gone = applications.hasFetched && !applications.applications.some((entry) => entry.id === id)
      const alone = anchor.parentElement?.tagName === 'P' && anchor.parentElement.textContent?.trim() === anchor.textContent?.trim()
      anchor.classList.toggle('app-open-gone', gone)
      anchor.classList.toggle('app-open-button', alone && !gone)
      if (gone) { anchor.setAttribute('aria-disabled', 'true'); anchor.setAttribute('tabindex', '-1') } else { anchor.removeAttribute('aria-disabled'); anchor.removeAttribute('tabindex') }
    }
  }
  onMounted(() => {
    draw()
    if (!applications.hasFetched && container.value?.querySelector('a[href^="/applications/"]')) void applications.fetchApplications().catch(() => undefined)
  })
  watch([content, () => applications.applications, () => applications.hasFetched], draw, { flush: 'post' })
  /** True when the click was on such a link. */
  const follow = (event: MouseEvent, anchor: Element): boolean => {
    const id = appIdOf(anchor)
    if (!id) return false
    event.preventDefault()
    if (!anchor.classList.contains('app-open-gone')) void openApplication(decodeURIComponent(id))
    return true
  }
  return { follow }
}
