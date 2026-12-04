// application-full-mode-exit-732 (design): the one way into full mode. Full mode is the application's route with
// `?view=app`, so browser Back leaves it like the bar's "AutoByteus" button (AC-002) and a window reload keeps the user
// in it. The layout's full-mode host follows the route (components/applications/fullMode/ApplicationFullModeHost.vue).
import type { RouteLocationNormalizedLoaded, RouteLocationRaw } from 'vue-router'

export const applicationFullModeRoute = (applicationId: string): RouteLocationRaw => ({
  path: `/applications/${encodeURIComponent(applicationId)}`,
  query: { view: 'app' },
})

/** The application shown in full mode by this route, or null. */
export const fullModeApplicationIdOf = (route: Pick<RouteLocationNormalizedLoaded, 'path' | 'query'>): string | null => {
  const match = /^\/applications\/([^/]+)$/.exec(route.path)
  return match && route.query.view === 'app' ? decodeURIComponent(match[1]) : null
}

/** An application's own page (before entering) counts as Applications for "back" (DEC-005). */
export const returnPathFor = (fromFullPath: string | undefined, applicationId: string): string => {
  if (!fromFullPath) return '/applications'
  const path = fromFullPath.split('?')[0]
  if (path === `/applications/${encodeURIComponent(applicationId)}` || path === `/applications/${applicationId}`) return '/applications'
  return fromFullPath
}

export const useApplicationEntry = () => ({
  enterApplication: (applicationId: string) => navigateTo(applicationFullModeRoute(applicationId)),
})
