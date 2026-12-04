import type { VirtualScrollData } from 'lenis';

type ScrollMotion = {
  animatedScroll: number;
  targetScroll: number;
  velocity: number;
  reset: () => void;
};

const nativeScrollSelector = [
  'input',
  'textarea',
  'select',
  '[contenteditable]:not([contenteditable="false"])',
  '[data-lenis-prevent]',
  '[data-lenis-prevent-wheel]',
  '[data-lenis-prevent-vertical]',
].join(',');

function hasNativeScrollTarget(event: Event): boolean {
  for (const node of event.composedPath()) {
    if (node === document.body || node === document.documentElement) break;
    if (!(node instanceof HTMLElement)) continue;
    if (node.matches(nativeScrollSelector)) return true;

    // Leave an overflow container native even at its boundary. The browser
    // decides whether its scroll should chain to the page.
    if (node.scrollHeight > node.clientHeight + 1) {
      const { overflowY } = getComputedStyle(node);
      if (overflowY === 'auto' || overflowY === 'scroll') return true;
    }
  }

  return false;
}

/** Runs before Lenis consumes a wheel delta, never after its own listener. */
export function createWheelInterceptor(getMotion: () => ScrollMotion | null) {
  return ({ deltaX, deltaY, event }: VirtualScrollData): boolean => {
    const motion = getMotion();
    if (!motion) return false;

    const keepNative = event.type !== 'wheel'
      || event.defaultPrevented
      || !event.cancelable
      || event.ctrlKey
      || event.metaKey
      || event.shiftKey
      || deltaY === 0
      || Math.abs(deltaX) >= Math.abs(deltaY)
      || hasNativeScrollTarget(event);

    if (keepNative) {
      // Native touch, focusable fields, and nested scrollers take ownership
      // immediately rather than competing with the previous page animation.
      motion.reset();
      return false;
    }

    const remainingDistance = motion.targetScroll - motion.animatedScroll;
    const travelDirection = Math.sign(remainingDistance) || Math.sign(motion.velocity);

    if (travelDirection !== 0 && Math.sign(deltaY) !== travelDirection) {
      // reset() stops only the old animation. Returning true lets Lenis apply
      // this same opposing delta, including a flip before the first RAF.
      motion.reset();
    }

    return true;
  };
}
