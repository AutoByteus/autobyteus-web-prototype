// autobyteus-1083 (design): one click from a place outside Applications into an application. An application with
// something missing opens its own page instead, which says what (the same check that allows Enter there).
import { applicationFullModeRoute } from '~/composables/useApplicationEntry'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'
import { fetchApplicationJson } from '~/utils/application/applicationRestClient'

export const useApplicationOpening = () => {
  const node = useWindowNodeContextStore()
  const nothingMissing = async (applicationId: string): Promise<boolean> => {
    const rest = node.getBoundEndpoints().rest.replace(/\/+$/, '')
    const path = `/applications/${encodeURIComponent(applicationId)}`
    try {
      const [launch, settings] = await Promise.all([
        fetchApplicationJson<{ readiness: { status: string } }>(rest, `${path}/execution-resource-configurations`),
        fetchApplicationJson<{ readiness: { status: string } }>(rest, `${path}/configuration`),
      ])
      return launch.readiness.status === 'RUNNABLE' && settings.readiness.status === 'READY'
    } catch { return false }
  }
  const openApplication = async (applicationId: string) => {
    await navigateTo(await nothingMissing(applicationId) ? applicationFullModeRoute(applicationId) : `/applications/${encodeURIComponent(applicationId)}`)
  }
  return { openApplication }
}
