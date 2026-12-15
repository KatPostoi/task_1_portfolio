import type { ReactNode } from 'react';

type SpreadProps = { id: string; labelledBy: string; children: ReactNode };
export const LogobookSpread = ({ id, labelledBy, children }: SpreadProps) => (
  <section className="logobook-spread" id={`logobook-${id}`} aria-labelledby={labelledBy} data-logobook-block={id}>
    {children}
  </section>
);

type LeafProps = {
  assignment?: string;
  children: ReactNode;
  className?: string;
};
export const LogobookLeaf = ({ assignment, children, className = '' }: LeafProps) => (
  <div className={['logobook-leaf', className].filter(Boolean).join(' ')}>
    <div className="logobook-sheet">
      {assignment ? <p className="logobook-assignment">{assignment}</p> : null}
      <div className="logobook-leaf__body">{children}</div>
    </div>
  </div>
);
