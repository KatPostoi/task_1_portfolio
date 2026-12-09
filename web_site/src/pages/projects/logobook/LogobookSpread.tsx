import type { ReactNode } from 'react';

type SpreadProps = { id: string; labelledBy: string; children: ReactNode };
export const LogobookSpread = ({ id, labelledBy, children }: SpreadProps) => (
  <section className="logobook-spread" id={`logobook-${id}`} aria-labelledby={labelledBy} data-logobook-block={id}>
    {children}
  </section>
);

type LeafProps = {
  assignment?: string;
  folio: number;
  folioAlign?: 'left' | 'right';
  children: ReactNode;
  tone?: 'paper' | 'logo' | 'texture' | 'composition';
};
export const LogobookLeaf = ({ assignment, folio, children, tone = 'paper', folioAlign = 'right' }: LeafProps) => (
  <div className={`logobook-leaf logobook-leaf--${tone}`}>
    {assignment ? <p className="logobook-assignment">{assignment}</p> : null}
    <div className="logobook-leaf__body">{children}</div>
    <span className={`logobook-folio logobook-folio--${folioAlign}`} aria-hidden="true">{folio}</span>
  </div>
);
