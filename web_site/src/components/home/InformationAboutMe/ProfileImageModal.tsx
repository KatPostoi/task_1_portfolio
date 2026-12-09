import { useEffect, useEffectEvent, useRef, useState, type MouseEvent, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import './profile-image-modal.css';

type ProfileImageModalProps = {
  alt: string;
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  src: string;
};

export const ProfileImageModal = ({ alt, isOpen, onClose, returnFocusRef, src }: ProfileImageModalProps) => {
  const [isMounted, setIsMounted] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const imageButtonRef = useRef<HTMLButtonElement>(null);
  const isPresent = isOpen || isMounted;

  const completeClose = useEffectEvent(() => {
    if (!isOpen) setIsMounted(false);
  });

  useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      const frame = window.requestAnimationFrame(() => {
        setIsVisible(true);
        imageButtonRef.current?.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const overlay = overlayRef.current;
    if (!overlay) return;

    setIsVisible(false);
    const styles = getComputedStyle(overlay);
    const duration = (parseFloat(styles.transitionDuration) + parseFloat(styles.transitionDelay)) * 1000;

    if (duration === 0 || parseFloat(styles.opacity) === 0) {
      completeClose();
      return;
    }

    let timeout = 0;
    const finish = () => {
      window.clearTimeout(timeout);
      overlay.removeEventListener('transitionend', handleTransitionEnd);
      completeClose();
    };
    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target === overlay && event.propertyName === 'opacity') finish();
    };

    overlay.addEventListener('transitionend', handleTransitionEnd);
    timeout = window.setTimeout(finish, duration + 50);
    return () => {
      window.clearTimeout(timeout);
      overlay.removeEventListener('transitionend', handleTransitionEnd);
    };
  }, [isOpen]);

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      imageButtonRef.current?.focus({ preventScroll: true });
    } else if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      onClose();
    }
  });

  useEffect(() => {
    if (!isPresent) return;

    const root = document.getElementById('root');
    const trigger = returnFocusRef.current;
    const previousInert = root?.inert ?? false;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const padding = parseFloat(getComputedStyle(document.body).paddingRight) || 0;

    if (root) root.inert = true;
    if (scrollbarWidth > 0) document.body.style.paddingRight = String(padding + scrollbarWidth) + 'px';
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (root) root.inert = previousInert;
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      if (trigger?.isConnected && !trigger.closest('[inert]')) trigger.focus({ preventScroll: true });
    };
  }, [isPresent, returnFocusRef]);

  const handleDialogClick = (event: MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
  };

  if (!isPresent) return null;

  return createPortal(
    <div
      className={'profile-image-modal' + (isVisible ? ' profile-image-modal--visible' : '')}
      onClick={onClose}
      ref={overlayRef}
      role="presentation"
    >
      <div
        aria-label="Просмотр фото профиля"
        aria-modal="true"
        className="profile-image-modal__dialog"
        onClick={handleDialogClick}
        role="dialog"
      >
        <button
          aria-label="Закрыть увеличенное фото профиля"
          className="profile-image-modal__image-button"
          onClick={onClose}
          ref={imageButtonRef}
          type="button"
        >
          <img alt={alt} className="profile-image-modal__image" src={src} />
        </button>
      </div>
    </div>,
    document.body,
  );
};
