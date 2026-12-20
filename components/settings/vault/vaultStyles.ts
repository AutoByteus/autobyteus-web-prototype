// vault-settings-779 (design): the page's few control styles, the same as on the API Keys page it replaces.
const focus = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1'
/** Below 1024 px: 44 px high for fingers, and 16 px text in fields, because an iPhone zooms into smaller ones. */
export const primaryButton = `inline-flex min-h-9 max-lg:min-h-11 items-center justify-center whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${focus}`
export const secondaryButton = `inline-flex min-h-9 max-lg:min-h-11 items-center justify-center whitespace-nowrap rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 ${focus}`
export const dangerButton = `inline-flex min-h-9 max-lg:min-h-11 items-center justify-center whitespace-nowrap rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 ${focus}`
export const linkButton = `rounded max-lg:min-h-11 max-lg:px-2 max-lg:-mx-2 text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline disabled:opacity-50 ${focus}`
export const field = 'w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm max-lg:min-h-11 max-lg:text-base text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500'
export const amberBox = 'rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900'
