'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { createWheelInterceptor } from './scroll-input';

const nativeScrollKeys = new Set([
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
  'Tab',
]);

function enableDesktopScrolling(): () => void {
  let lenis: Lenis | null = null;

  lenis = new Lenis({
    lerp: 0.09,
    wheelMultiplier: 0.9,
    smoothWheel: true,
    syncTouch: false,
    infinite: false,
    autoRaf: true,
    // Native anchors retain URL history, browser focus, and scroll padding.
    // The capture listener below cancels inertia before their default action.
    anchors: false,
    virtualScroll: createWheelInterceptor(() => lenis),
  });

  const resetMomentum = () => lenis?.reset();

  const onKeyDown = (event: KeyboardEvent) => {
    if (nativeScrollKeys.has(event.key)) resetMomentum();
  };

  const onLinkClick = (event: MouseEvent) => {
    if (event.composedPath().some(
      (node) => node instanceof HTMLAnchorElement && node.hasAttribute('href'),
    )) {
      resetMomentum();
    }
  };

  const onVisibilityChange = () => {
    if (document.hidden) resetMomentum();
  };

  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('click', onLinkClick, true);
  window.addEventListener('pointerdown', resetMomentum, true);
  window.addEventListener('focusin', resetMomentum, true);
  window.addEventListener('popstate', resetMomentum);
  window.addEventListener('hashchange', resetMomentum);
  window.addEventListener('pageshow', resetMomentum);
  document.addEventListener('visibilitychange', onVisibilityChange);

  return () => {
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('click', onLinkClick, true);
    window.removeEventListener('pointerdown', resetMomentum, true);
    window.removeEventListener('focusin', resetMomentum, true);
    window.removeEventListener('popstate', resetMomentum);
    window.removeEventListener('hashchange', resetMomentum);
    window.removeEventListener('pageshow', resetMomentum);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    lenis?.destroy();
    lenis = null;
  };
}

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    let disableScrolling: (() => void) | undefined;

    const updatePreference = () => {
      const useNativeScrolling = reducedMotion.matches || coarsePointer.matches;

      if (useNativeScrolling) {
        disableScrolling?.();
        disableScrolling = undefined;
      } else if (!disableScrolling) {
        disableScrolling = enableDesktopScrolling();
      }
    };

    // The media-query listeners are the only listeners installed on a touch
    // device or with reduced motion. No Lenis instance is constructed there.
    reducedMotion.addEventListener('change', updatePreference);
    coarsePointer.addEventListener('change', updatePreference);
    updatePreference();

    return () => {
      reducedMotion.removeEventListener('change', updatePreference);
      coarsePointer.removeEventListener('change', updatePreference);
      disableScrolling?.();
    };
  }, []);

  return null;
}
