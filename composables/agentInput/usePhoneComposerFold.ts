import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue';

/**
 * phone-fold-composer-836: on a phone, a tap on the conversation folds the message box into the bottom-right button.
 *
 * - Where: phones only (DEC-003): the device's shorter screen side is under 600 px (every phone, both orientations), or
 *   the window is narrower than 600 px. A full-screen or split iPad keeps the box open, as today.
 * - Which taps: a plain tap on the conversation. Never a scroll or swipe (the browser sends no click), a long press, a
 *   tap that clears a text selection, or a tap on anything that acts on a tap (links, buttons, file chips, tool cards,
 *   expanders, media, form controls), or anywhere on an agent's request card (its answer fields are in there, and its
 *   form is inert for the first half second, when a tap lands on the card itself).
 * - Never while dictating: the box shows the recording, and its text is still to come.
 * - With the keyboard open, the tap only closes the keyboard; the next tap folds. "Keyboard open" is a text field of this
 *   screen (the box's, or one in a request card) having focus AND the visual viewport being clearly shorter than without
 *   a keyboard: on Android the keyboard can be put away (Back, the keyboard's own hide key) while the field keeps focus,
 *   and then the first tap must fold (round 2, the founder's phone).
 */
export const PHONE_FOLD_MAX_SIDE = 600;
const LONG_PRESS_MS = 500;

/** Elements that act on a tap: a tap on them (or inside them) never folds. */
const ACTS_ON_TAP = [
  'a', 'button', 'input', 'textarea', 'select', 'summary', 'label', 'video', 'audio', 'img', 'iframe',
  '[role="button"]', '[role="link"]', '[role="switch"]', '[role="tab"]', '[role="menuitem"]', '[role="checkbox"]',
  '[role="option"]', '[tabindex]:not([tabindex="-1"])', '[contenteditable="true"]', '[contenteditable=""]',
  '.cursor-pointer', '[data-no-fold]', '[data-user-action-request]',
].join(',');

const isPhoneDevice = (): boolean => {
  if (typeof window === 'undefined') return false;
  const shorterScreenSide = Math.min(window.screen?.width ?? Infinity, window.screen?.height ?? Infinity);
  return shorterScreenSide < PHONE_FOLD_MAX_SIDE || window.innerWidth < PHONE_FOLD_MAX_SIDE;
};

/** Whether the fold applies here (re-read on resize and rotation). */
export const usePhoneFoldAvailable = (enabled: boolean): Ref<boolean> => {
  const available = ref(enabled && isPhoneDevice());
  const update = () => { available.value = enabled && isPhoneDevice(); };
  onMounted(() => { update(); window.addEventListener('resize', update); });
  onBeforeUnmount(() => window.removeEventListener('resize', update));
  return available;
};

export interface ConversationTapOptions {
  /** A text field of this screen has focus and the keyboard is up. */
  keyboardOpen: () => boolean;
  /** Whether a tap may fold now (not while dictating). */
  mayFold: () => boolean;
  closeKeyboard: () => void;
  fold: () => void;
}

/**
 * Listeners for the conversation: `pointerdown` (capture) notes what was true before the tap, `click` decides.
 * The browser sends no click for a scroll or a swipe, so scrolling never folds.
 */
export const useConversationTapToFold = (options: ConversationTapOptions) => {
  let downAt = 0;
  let hadSelection = false;
  let keyboardWasOpen = false;

  const onPointerDown = () => {
    downAt = Date.now();
    const selection = typeof window !== 'undefined' ? window.getSelection() : null;
    hadSelection = Boolean(selection && !selection.isCollapsed && selection.toString().trim());
    keyboardWasOpen = options.keyboardOpen();
  };

  /** Read from the tap's own path: a control can redraw itself on the tap (a request card's choice replaces its mark),
      and then the tapped element is no longer in the page when this runs. */
  const actsOnTap = (event: Event, root: Element): boolean => {
    for (const el of event.composedPath()) {
      if (el === root) return false;
      if (el instanceof Element && !el.classList.contains('conv-feed') && el.matches(ACTS_ON_TAP)) return true;
    }
    return false;
  };

  const onClick = (event: MouseEvent) => {
    const root = event.currentTarget as Element | null;
    if (!root || event.defaultPrevented) return;
    if (actsOnTap(event, root)) return;
    // The tap is this screen's. Otherwise Chrome on Android takes a tap that changes nothing as "look this word up": it
    // selects the word and slides a search panel over the bottom of the screen, where the icon is.
    event.preventDefault();
    if (hadSelection) return;
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && selection.toString().trim()) return;
    if (downAt && Date.now() - downAt > LONG_PRESS_MS) return;
    if (keyboardWasOpen || options.keyboardOpen()) {
      options.closeKeyboard();
      return;
    }
    if (options.mayFold()) options.fold();
  };

  return { onPointerDown, onClick };
};

/**
 * Whether an on-screen keyboard is showing: the visual viewport is at least 120 px (or 15%) shorter than its height
 * without one. The height without a keyboard is the tallest seen at this width (a rotation starts again).
 */
let fullHeight = 0;
let fullHeightWidth = 0;
/** The same answer, kept up to date for templates. */
const keyboardShowing = ref(false);
export const useOnScreenKeyboardShowing = (): Readonly<Ref<boolean>> => keyboardShowing;
const noteViewport = () => {
  const vv = window.visualViewport;
  const width = vv?.width ?? window.innerWidth;
  const height = vv?.height ?? window.innerHeight;
  if (Math.abs(width - fullHeightWidth) > 1) { fullHeightWidth = width; fullHeight = height; }
  else fullHeight = Math.max(fullHeight, height);
  keyboardShowing.value = fullHeight - height > Math.max(120, fullHeight * 0.15);
};
if (typeof window !== 'undefined') {
  noteViewport();
  window.visualViewport?.addEventListener('resize', noteViewport);
  window.addEventListener('resize', noteViewport);
}
export const onScreenKeyboardShowing = (): boolean => {
  if (typeof window === 'undefined') return false;
  noteViewport();
  return keyboardShowing.value;
};

const AT_LATEST_PX = 40; // the feed's own measure of "at the latest message"
/**
 * The conversation's space changes when the box folds, unfolds or grows and when the keyboard opens. A conversation that
 * shows its latest message keeps showing it; a reader further up keeps their place (the browser holds the top line).
 */
export const useStayAtLatest = (root: Ref<HTMLElement | null>, enabled: Ref<boolean>): void => {
  let feed: HTMLElement | null = null;
  let atLatest = true;
  let observer: ResizeObserver | null = null;
  let height = 0; // the space last answered by the observer
  // A scroll event can come between the box growing and the observer's turn. It would measure the new space against the old
  // place and take a conversation at its latest message for one that is read further up, so the observer answers first.
  const note = () => { if (feed && feed.clientHeight === height) atLatest = feed.scrollHeight - feed.scrollTop - feed.clientHeight <= AT_LATEST_PX; };
  const stop = () => { observer?.disconnect(); feed?.removeEventListener('scroll', note); observer = null; feed = null; };
  watch([root, enabled], () => {
    stop();
    feed = enabled.value ? root.value?.querySelector<HTMLElement>('.conv-feed') ?? null : null;
    if (!feed) return;
    height = feed.clientHeight;
    note();
    feed.addEventListener('scroll', note, { passive: true });
    // More space can bring the latest message into view without a scroll: then the conversation is at the latest again.
    observer = new ResizeObserver(() => {
      if (!feed) return;
      height = feed.clientHeight;
      if (atLatest) feed.scrollTop = feed.scrollHeight;
      else note();
    });
    observer.observe(feed);
  }, { flush: 'post', immediate: true });
  onBeforeUnmount(stop);
};
