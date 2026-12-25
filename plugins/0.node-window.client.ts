// voice-input-providers-853 (design): Nodes → Open on a node opens that node's own window in a tab of its own, so one
// journey can be walked across two windows (this computer allows other computers; the Docker node uses it). The tab is
// the desktop's external window, bound to that node's entry: only its starting-state keys differ, answered for that tab
// alone by its name. Both tabs share the simulated nodes (localStorage).
const PREFIX = 'autobyteus-node-window:'
// controlled-paired-nodes-950 (design): workshop-pc too.
const ENTRIES = ['remote-docker', 'remote-linux-box', 'remote-workshop-pc']

export default defineNuxtPlugin({
  name: 'node-window',
  enforce: 'pre',
  setup(nuxtApp) {
    const entryId = window.name.startsWith(PREFIX) ? window.name.slice(PREFIX.length) : null
    if (entryId) {
      const original = Storage.prototype.getItem
      Storage.prototype.getItem = function getItem(this: Storage, key: string) {
        if (this === window.localStorage) {
          if (key === 'autobyteus.prototype.context') return 'electron_external'
          if (key === 'autobyteus.prototype.windowEntry') return entryId
          if (key === 'autobyteus.prototype.scenario') return 'nodes_user'
        }
        return original.call(this, key)
      }
    }
    nuxtApp.hook('app:mounted', () => {
      const api = window.electronAPI
      if (!api?.openNodeWindow) return
      const todays = api.openNodeWindow.bind(api)
      api.openNodeWindow = async (target: string) => {
        // controlled-paired-nodes-950 (design): workshop-pc added on the page has an entry ID of its own.
        const added = (await api.getNodeRegistrySnapshot()).nodes.find((node: { id: string, baseUrl: string }) => node.id === target)
        const entry = String(added?.baseUrl).includes('192.0.2.20:') ? 'remote-workshop-pc' : target
        if (!ENTRIES.includes(entry)) return todays(target)
        window.open('/agents', `${PREFIX}${entry}`)
        return { windowId: 2, created: true }
      }
    })
  },
})
