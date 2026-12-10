import { useEffect, type CSSProperties, type ReactNode } from 'react';
import {
  type ScrollDrivenHorizontalSectionHeightMode,
  type ScrollDrivenHorizontalSectionMobileScrollMode,
  useScrollDrivenHorizontalSection,
} from './useScrollDrivenHorizontalSection';
import './scroll-driven-horizontal-section.css';

const joinClassNames = (...classNames: Array<string | undefined>) => classNames.filter(Boolean).join(' ');

type ScrollDrivenHorizontalSectionProps = {
  id?: string;
  children: ReactNode;
  labelledBy: string;
  canvasClassName?: string;
  canvasStyle?: CSSProperties;
  className?: string;
  heightMode?: ScrollDrivenHorizontalSectionHeightMode;
  mobileScrollMode?: ScrollDrivenHorizontalSectionMobileScrollMode;
  overlay?: ReactNode;
  sectionStyle?: CSSProperties;
};

export const ScrollDrivenHorizontalSection = ({
  id,
  children,
  labelledBy,
  canvasClassName,
  canvasStyle,
  className,
  heightMode = 'viewport',
  mobileScrollMode = 'driven',
  overlay,
  sectionStyle,
}: ScrollDrivenHorizontalSectionProps) => {
  const { handleFocusCapture, isNativeScrollActive, sectionHeight, sectionRef, viewportRef, trackRef } = useScrollDrivenHorizontalSection({
    heightMode,
    mobileScrollMode,
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isNativeScrollActive) return;

    const handleWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey || event.shiftKey ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

      const overflow = track.scrollWidth - track.clientWidth;
      if (overflow <= 0) return;

      const styles = getComputedStyle(track);
      const lineHeight = parseFloat(styles.lineHeight) || parseFloat(styles.fontSize) * 1.2;
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? lineHeight
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? track.clientWidth : 1;
      const next = Math.min(Math.max(track.scrollLeft + event.deltaY * unit, 0), overflow);
      if (Math.abs(next - track.scrollLeft) < 0.5) return;

      event.preventDefault();
      track.scrollLeft = next;
    };

    track.addEventListener('wheel', handleWheel, { passive: false });
    return () => track.removeEventListener('wheel', handleWheel);
  }, [isNativeScrollActive, trackRef]);

  const rootStyle = {
    ...sectionStyle,
    height: !isNativeScrollActive && sectionHeight > 0 ? `${sectionHeight}px` : undefined,
  } as CSSProperties;

  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      data-scroll-layout-ready={sectionHeight > 0}
      aria-labelledby={labelledBy}
      className={joinClassNames(
        'scroll-driven-horizontal-section',
        heightMode === 'content' ? 'scroll-driven-horizontal-section--content-height' : undefined,
        isNativeScrollActive ? 'scroll-driven-horizontal-section--native-scroll' : undefined,
        className,
      )}
      ref={sectionRef}
      onFocusCapture={handleFocusCapture}
      style={rootStyle}
    >
      <div className="scroll-driven-horizontal-section__sticky">
        <div
          className={joinClassNames(
            'scroll-driven-horizontal-section__viewport',
            overlay ? 'scroll-driven-horizontal-section__viewport--with-overlay' : undefined,
          )}
          ref={viewportRef}
        >
          {overlay ? <div className="scroll-driven-horizontal-section__overlay">{overlay}</div> : null}
          <div className="scroll-driven-horizontal-section__track" ref={trackRef}>
            <div
              className={joinClassNames('scroll-driven-horizontal-section__canvas', canvasClassName)}
              style={canvasStyle}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
