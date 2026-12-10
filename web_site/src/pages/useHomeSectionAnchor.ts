import { useEffect } from 'react';
import { HOME_SECTION_IDS } from '../data/navigation';

// Initial cross-page fragments must wait for React, fonts and section measurements.
export const useHomeSectionAnchor = () => {
  useEffect(() => {
    let disposed = false;
    let frame = 0;
    const revealSection = () => {
      const id = window.location.hash.slice(1);
      if (!Object.values<string>(HOME_SECTION_IDS).includes(id)) return;
      // Start font loading before taking the ready promise, even on a cached navigation.
      document.getElementById(id)?.getBoundingClientRect();
      void document.fonts.ready.then(() => {
        if (disposed || window.location.hash.slice(1) !== id) return;
        window.cancelAnimationFrame(frame);
        const alignWhenMeasured = () => {
          if (disposed || window.location.hash.slice(1) !== id) return;
          // A frame count alone cannot guarantee React has committed the measured heights.
          if (document.querySelector('[data-scroll-layout-ready="false"]')) {
            frame = window.requestAnimationFrame(alignWhenMeasured);
            return;
          }
          const section = document.getElementById(id);
          section?.scrollIntoView({ block: 'start', behavior: 'instant' });
          section?.focus({ preventScroll: true });
        };
        frame = window.requestAnimationFrame(() => {
          frame = window.requestAnimationFrame(alignWhenMeasured);
        });
      });
    };
    revealSection();
    window.addEventListener('hashchange', revealSection);
    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', revealSection);
    };
  }, []);
};
