import type { ReactNode } from 'react';

type SpreadProps = { id: string; labelledBy: string; children: ReactNode };
export const GuidelineSpread = ({ id, labelledBy, children }: SpreadProps) => (
  <section className="guideline-spread" id={`guideline-${id}`} aria-labelledby={labelledBy} data-guideline-block={id}>
    {children}
  </section>
);

type LeafProps = {
  side: 'left' | 'right';
  children: ReactNode;
  folio?: number;
  caption?: string;
  titleId?: string;
  tone?: 'paper' | 'blue' | 'social';
};
export const GuidelineLeaf = ({ side, children, folio, caption, titleId, tone = 'paper' }: LeafProps) => (
  <div className={`guideline-leaf guideline-leaf--${side} guideline-leaf--${tone}`}>
    {caption ? (
      titleId ? <h2 className="guideline-caption" id={titleId}>{caption}</h2> : <p className="guideline-caption">{caption}</p>
    ) : null}
    <div className="guideline-leaf__body">{children}</div>
    {folio !== undefined ? <span className="guideline-folio" aria-hidden="true">{folio}</span> : null}
  </div>
);
