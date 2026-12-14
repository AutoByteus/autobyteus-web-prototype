// shared-file-system-834 (design): a node window the desktop opens with Nodes → Open on linux-box runs in a tab of its own
// (named `autobyteus-node-window:<entry>`). It is the desktop's external window bound to that entry, without changing the
// starting state of any other tab: the context keys are answered for this tab only.
export const NODE_WINDOW_PREFIX = 'autobyteus-node-window:'

export default defineNuxtPlugin({
  name: 'node-window',
  enforce: 'pre',
  setup() {
    if (!window.name.startsWith(NODE_WINDOW_PREFIX)) return
    const entry = window.name.slice(NODE_WINDOW_PREFIX.length)
    const original = Storage.prototype.getItem
    Storage.prototype.getItem = function getItem(this: Storage, key: string) {
      if (this === window.localStorage) {
        if (key === 'autobyteus.prototype.context') return 'electron_external'
        if (key === 'autobyteus.prototype.windowEntry') return entry
      }
      return original.call(this, key)
    }
  },
})
