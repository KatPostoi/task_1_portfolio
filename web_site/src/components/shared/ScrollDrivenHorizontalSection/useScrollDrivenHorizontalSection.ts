import { useCallback, useEffect, useEffectEvent, useRef, useState, type FocusEvent } from 'react';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const NATIVE_SCROLL_BREAKPOINT = 768;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const FOCUS_MARGIN = 8;
const NATIVE_SCROLL_CLASS = 'scroll-driven-horizontal-section--native-scroll';

export type ScrollDrivenHorizontalSectionHeightMode = 'viewport' | 'content';
export type ScrollDrivenHorizontalSectionMobileScrollMode = 'driven' | 'native';

type UseScrollDrivenHorizontalSectionOptions = {
  heightMode?: ScrollDrivenHorizontalSectionHeightMode;
  mobileScrollMode?: ScrollDrivenHorizontalSectionMobileScrollMode;
};

export const useScrollDrivenHorizontalSection = ({
  heightMode = 'viewport',
  mobileScrollMode = 'driven',
}: UseScrollDrivenHorizontalSectionOptions = {}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const visibleBlockSizeRef = useRef(0);
  const horizontalOverflowRef = useRef(0);
  const sectionHeightRef = useRef(0);
  const appliedOffsetRef = useRef(0);
  const stickyOffsetRef = useRef(0);
  const [sectionHeight, setSectionHeight] = useState(0);
  const [isNativeScrollActive, setIsNativeScrollActive] = useState(() =>
    window.matchMedia(REDUCED_MOTION_QUERY).matches ||
    (mobileScrollMode === 'native' && window.innerWidth <= NATIVE_SCROLL_BREAKPOINT),
  );
  const isNativeScrollActiveRef = useRef(isNativeScrollActive);

  const revealFocusedElement = useCallback((target: HTMLElement) => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;

    // The section itself is a page anchor, not an item to reveal horizontally.
    if (!section || !viewport || target === section || !section.contains(target)) return;

    if (isNativeScrollActiveRef.current) {
      target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      return;
    }

    const overflow = horizontalOverflowRef.current;
    const range = sectionHeightRef.current - visibleBlockSizeRef.current;

    if (overflow <= 0 || range <= 0) return;

    const bounds = viewport.getBoundingClientRect();
    const focused = target.getBoundingClientRect();
    const left = bounds.left + FOCUS_MARGIN;
    const right = bounds.right - FOCUS_MARGIN;
    const delta = focused.left < left
      ? focused.left - left
      : focused.right > right
        ? focused.right - right
        : 0;
    const verticallyVisible = focused.top >= stickyOffsetRef.current && focused.bottom <= window.innerHeight;

    if (delta === 0 && verticallyVisible) return;

    const offset = clamp(appliedOffsetRef.current + delta, 0, overflow);
    const sectionTop = window.scrollY + section.getBoundingClientRect().top - stickyOffsetRef.current;

    window.scrollTo({ top: sectionTop + offset / overflow * range, behavior: 'instant' });
  }, []);

  const handleFocusCapture = (event: FocusEvent<HTMLElement>) => {
    revealFocusedElement(event.target);
  };

  const syncTrackOffset = useEffectEvent(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const overflow = horizontalOverflowRef.current;
    const range = sectionHeightRef.current - visibleBlockSizeRef.current;
    const sectionTop = window.scrollY + section.getBoundingClientRect().top - stickyOffsetRef.current;
    const offset = !isNativeScrollActiveRef.current && overflow > 0 && range > 0
      ? overflow * clamp((window.scrollY - sectionTop) / range, 0, 1)
      : 0;

    appliedOffsetRef.current = offset;
    track.style.setProperty('--scroll-driven-track-offset', String(-offset) + 'px');
  });

  const measureLayout = useEffectEvent(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const viewportHeight = viewport.getBoundingClientRect().height;
    const stickyOffset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--site-header-offset')) || 0;
    stickyOffsetRef.current = stickyOffset;
    // A sticky viewport taller than the screen would hide content during traversal.
    const nextIsNative = window.matchMedia(REDUCED_MOTION_QUERY).matches ||
      (mobileScrollMode === 'native' && window.innerWidth <= NATIVE_SCROLL_BREAKPOINT) ||
      viewportHeight > window.innerHeight - stickyOffset + 1;
    const visibleSize = heightMode === 'content' || nextIsNative
      ? viewportHeight
      : viewport.clientHeight;
    const overflow = nextIsNative ? 0 : Math.max(track.scrollWidth - viewport.clientWidth, 0);
    const nextHeight = visibleSize + overflow;

    if (!nextIsNative) track.scrollLeft = 0;
    visibleBlockSizeRef.current = visibleSize;
    horizontalOverflowRef.current = overflow;
    sectionHeightRef.current = nextHeight;
    isNativeScrollActiveRef.current = nextIsNative;
    setIsNativeScrollActive(nextIsNative);
    setSectionHeight(nextHeight);
    syncTrackOffset();

    // Wait for the DOM to reflect a mode switch before revealing a focused item.
    const focused = document.activeElement;
    if (section.classList.contains(NATIVE_SCROLL_CLASS) === nextIsNative && focused instanceof HTMLElement) {
      revealFocusedElement(focused);
    }
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    let scrollFrame = 0;
    let measureFrame = 0;
    let disposed = false;
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);

    const scheduleScrollSync = () => {
      if (disposed || scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        syncTrackOffset();
      });
    };

    const scheduleMeasure = () => {
      if (disposed || measureFrame) return;
      measureFrame = window.requestAnimationFrame(() => {
        measureFrame = 0;
        measureLayout();
      });
    };

    const resizeObserver = new ResizeObserver(scheduleMeasure);
    resizeObserver.observe(viewport);
    resizeObserver.observe(track);
    window.addEventListener('scroll', scheduleScrollSync, { passive: true });
    window.addEventListener('resize', scheduleMeasure);
    reducedMotion.addEventListener('change', scheduleMeasure);
    scheduleMeasure();
    document.fonts.ready.then(scheduleMeasure).catch(() => undefined);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(scrollFrame);
      window.cancelAnimationFrame(measureFrame);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleScrollSync);
      window.removeEventListener('resize', scheduleMeasure);
      reducedMotion.removeEventListener('change', scheduleMeasure);
    };
  }, [heightMode, mobileScrollMode, isNativeScrollActive]);

  return {
    handleFocusCapture,
    isNativeScrollActive,
    sectionHeight,
    sectionRef,
    viewportRef,
    trackRef,
  };
};
