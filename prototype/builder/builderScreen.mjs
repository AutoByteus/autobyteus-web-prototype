/**
 * evaluations-927 (design): what the user sees on the screen of one of the Agent Builder's two computers, in the app's own
 * Computers tab. NOT product UI: the sign-in page is the account provider's own; this invented one only lets the way
 * through it be clicked, once he switched from View only to Control (prototype/source-observation/fake-rfb.mjs plays it).
 */
const W = 1024
const H = 640
const FONT = 'system-ui, sans-serif'
const TAB = { x: 40, y: 34, w: 250, h: 46 }
const BUTTON = { x: 292, y: 380, w: 440, h: 72 }
const inside = (box, x, y) => x >= box.x && x < box.x + box.w && y >= box.y && y < box.y + box.h

/** `pagesOf()`: the sign-in pages open in it, `{ account, email }`; none shows the empty desktop. */
export const createBuilderScreen = (pagesOf, signIn) => {
  let active = 0
  const listeners = new Set()
  const redraw = () => { for (const listener of listeners) listener() }
  return {
    paint() {
      const canvas = document.createElement('canvas')
      Object.assign(canvas, { width: W, height: H })
      const pen = canvas.getContext('2d')
      const box = (x, y, w, h, colour, radius = 0) => { pen.fillStyle = colour; pen.beginPath(); pen.roundRect(x, y, w, h, radius); pen.fill() }
      const text = (words, x, y, size, colour, weight = 400, align = 'center') => { pen.font = `${weight} ${size}px ${FONT}`; pen.fillStyle = colour; pen.textAlign = align; pen.textBaseline = 'middle'; pen.fillText(words, x, y) }
      box(0, 0, W, H, '#cbd5e1'); box(0, H - 32, W, 32, '#334155')
      const pages = pagesOf()
      if (pages.length) {
        const page = pages[active] ?? pages[0]
        box(24, 24, W - 48, H - 80, '#ffffff', 10); box(24, 24, W - 48, 56, '#e2e8f0', 10)
        pages.forEach((entry, index) => { if (entry === page) box(TAB.x + index * TAB.w, TAB.y, TAB.w - 8, TAB.h, '#ffffff', 8); text(entry.account, TAB.x + index * TAB.w + 24, TAB.y + 24, 24, '#0f172a', entry === page ? 600 : 400, 'left') })
        if (page.email) { text(`You are signed in to ${page.account}`, W / 2, 270, 40, '#047857', 600); text(page.email, W / 2, 330, 28, '#475569') } else {
          text(`Sign in to ${page.account}`, W / 2, 210, 44, '#0f172a', 600)
          pen.strokeStyle = '#94a3b8'; pen.lineWidth = 2; pen.strokeRect(BUTTON.x, 280, BUTTON.w, 64); text('mia@example.com', BUTTON.x + 20, 313, 28, '#0f172a', 400, 'left')
          box(BUTTON.x, BUTTON.y, BUTTON.w, BUTTON.h, '#0f172a', 10); text('Continue', W / 2, BUTTON.y + BUTTON.h / 2, 30, '#ffffff', 600)
        }
      }
      return new Uint8Array(pen.getImageData(0, 0, W, H).data)
    },
    click(x, y) {
      const pages = pagesOf()
      const tab = pages.findIndex((_, index) => inside({ ...TAB, x: TAB.x + index * TAB.w }, x, y))
      if (tab >= 0) active = tab
      else if (inside(BUTTON, x, y)) { const page = pages[active] ?? pages[0]; if (page && !page.email) signIn(page.account) }
      redraw()
    },
    redraw,
    onChange(listener) { listeners.add(listener); return () => listeners.delete(listener) },
  }
}
