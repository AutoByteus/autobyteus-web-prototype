import { onBeforeUnmount, onMounted } from 'vue';

/**
 * phone-fold-composer-836 round 2: the phone page asks the browser to resize the page for the on-screen keyboard
 * (`interactive-widget=resizes-content`) instead of panning it. Chrome on Android pans by default (since Chrome 108):
 * focusing the box then moved the run screen's header and the top of the conversation out of view, and a short
 * conversation left the whole screen above the box blank (seen on the founder's phone and on an Android 15 emulator,
 * Chrome 124, both when the box is tapped and when it comes back from the folded button). Resized, the header stays at
 * the top, the conversation shrinks, and the box sits right above the keyboard, as in the phone apps' web views.
 * Mounted once, by `MobileRemoteAccessShell`; the desktop page keeps its viewport.
 */
const KEY = 'interactive-widget';

export const useKeyboardResizesContent = (): void => {
  let previous: string | null = null;
  onMounted(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
    if (!meta || meta.content.includes(KEY)) return;
    previous = meta.content;
    meta.content = `${meta.content}, ${KEY}=resizes-content`;
  });
  onBeforeUnmount(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
    if (meta && previous !== null) meta.content = previous;
  });
};
