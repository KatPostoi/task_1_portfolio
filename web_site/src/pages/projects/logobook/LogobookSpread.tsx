import type { CSSProperties, ReactNode } from 'react';

type SpreadProps = { id: string; labelledBy: string; children: ReactNode; logoPlateEnd?: number };
export const LogobookSpread = ({ id, labelledBy, children, logoPlateEnd }: SpreadProps) => (
  <section className="logobook-spread" id={`logobook-${id}`} aria-labelledby={labelledBy} data-logobook-block={id}
    style={logoPlateEnd === undefined ? undefined : { '--logobook-plate-end': `${logoPlateEnd}%` } as CSSProperties}>
    {children}
  </section>
);

type LeafProps = {
  assignment?: string;
  children: ReactNode;
  tone?: 'paper' | 'logo';
};
export const LogobookLeaf = ({ assignment, children, tone = 'paper' }: LeafProps) => (
  <div className={`logobook-leaf logobook-leaf--${tone}`}>
    <div className="logobook-sheet">
      {assignment ? <p className="logobook-assignment">{assignment}</p> : null}
      <div className="logobook-leaf__body">{children}</div>
    </div>
  </div>
);
