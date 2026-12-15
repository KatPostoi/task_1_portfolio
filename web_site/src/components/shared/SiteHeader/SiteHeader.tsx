import { useEffect, useEffectEvent, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { NAVIGATION_LINKS } from '../../../data/navigation';
import './site-header.css';

const PROJECT_TAGS = ['#design1', '#design2', '#design3', '#design4', '#design5'] as const;

const MenuIcon = ({ expanded }: { expanded: boolean }) => (
  <span className={`site-header__icon${expanded ? ' site-header__icon--expanded' : ''}`} aria-hidden="true">
    <span />
    <span />
    <span />
  </span>
);

export const SiteHeader = ({ title }: { title?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const destinationRef = useRef<string | null>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const previous = root.style.getPropertyValue('--site-header-offset');
    // Anchors and the pinned timeline share the actual height, including wrapped titles/tags.
    const updateOffset = () => {
      root.style.setProperty('--site-header-offset', `${Math.ceil(header.getBoundingClientRect().height)}px`);
    };
    updateOffset();
    const observer = new ResizeObserver(updateOffset);
    observer.observe(header);
    return () => {
      observer.disconnect();
      if (previous) root.style.setProperty('--site-header-offset', previous);
      else root.style.removeProperty('--site-header-offset');
    };
  }, []);

  const completeClose = useEffectEvent(() => {
    const destination = destinationRef.current;
    destinationRef.current = null;
    dialogRef.current?.close();
    setIsOpen(false);
    setIsClosing(false);
    window.requestAnimationFrame(() => {
      if (destination) {
        const url = new URL(destination, window.location.href);
        const isSamePage = url.pathname === window.location.pathname;
        window.location.assign(url.href);
        if (isSamePage) {
          const target = document.getElementById(url.hash.slice(1));
          target?.scrollIntoView({ block: 'start', behavior: 'instant' });
          target?.focus({ preventScroll: true });
        }
      } else {
        triggerRef.current?.focus({ preventScroll: true });
      }
    });
  });

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const padding = parseFloat(getComputedStyle(document.body).paddingRight) || 0;
    const scrollbar = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    dialog.style.setProperty('--site-menu-right-offset', `${padding + scrollbar}px`);
    if (scrollbar) document.body.style.paddingRight = `${padding + scrollbar}px`;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    const frame = window.requestAnimationFrame(() => setIsVisible(true));
    return () => {
      window.cancelAnimationFrame(frame);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isClosing) return;
    const panel = panelRef.current;
    if (!panel) return;
    setIsVisible(false);
    const duration = parseFloat(getComputedStyle(panel).transitionDuration) * 1000;
    let completed = false;
    let timer = 0;
    const finish = () => {
      if (completed) return;
      completed = true;
      window.clearTimeout(timer);
      completeClose();
    };
    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target === panel && event.propertyName === 'transform') finish();
    };
    panel.addEventListener('transitionend', handleTransitionEnd);
    timer = window.setTimeout(finish, duration ? duration + 50 : 0);
    return () => {
      window.clearTimeout(timer);
      panel.removeEventListener('transitionend', handleTransitionEnd);
    };
  }, [isClosing]);

  const closeMenu = (destination: string | null = null) => {
    if (isClosing) return;
    destinationRef.current = destination;
    setIsClosing(true);
  };

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, destination: string) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    closeMenu(destination);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'Tab') return;
    const controls = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]');
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return (
    <>
      <header className={`site-header${title ? ' site-header--project' : ''}`} ref={headerRef}>
        {title && <h1 className="site-header__title" id="project-title">{title}</h1>}
        {title && (
          <ul className="site-header__tags" aria-label="Теги проекта">
            {PROJECT_TAGS.map(tag => <li className="site-header__tag" key={tag}>{tag}</li>)}
          </ul>
        )}
        <button
          className="site-header__toggle"
          type="button"
          aria-label="Открыть меню"
          aria-expanded={isOpen}
          aria-controls="site-menu"
          ref={triggerRef}
          onClick={() => setIsOpen(true)}
        >
          <MenuIcon expanded={isVisible} />
        </button>
      </header>
      {createPortal(
        <dialog
          className={`site-menu${isVisible ? ' site-menu--visible' : ''}`}
          id="site-menu"
          aria-label="Навигация по сайту"
          ref={dialogRef}
          onKeyDown={handleKeyDown}
          onCancel={event => { event.preventDefault(); closeMenu(); }}
          onClick={event => { if (event.target === event.currentTarget) closeMenu(); }}
        >
          <button
            className="site-header__toggle site-menu__close"
            type="button"
            aria-label="Закрыть меню"
            onClick={() => closeMenu()}
          >
            <MenuIcon expanded={isVisible} />
          </button>
          <div className="site-menu__panel" ref={panelRef}>
            <nav aria-label="Основные разделы">
              <ul className="site-menu__links">
                {NAVIGATION_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <a className="site-menu__link" href={href} onClick={event => handleNavigation(event, href)}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
};
