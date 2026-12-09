import type { ReactNode } from 'react';
import { textPosition } from './guideline.geometry';

type CopyProps = { paragraphs: readonly string[]; top: number; left?: number; width?: number };
export const GuidelineCopy = ({ paragraphs, top, left, width }: CopyProps) => (
  <div className="guideline-copy" style={textPosition(top, left, width)}>
    {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
  </div>
);

type LabelProps = { children: ReactNode; top: number; left?: number; width?: number; className?: string };
export const GuidelineLabel = ({ children, top, left, width, className = '' }: LabelProps) => (
  <p className={`guideline-label ${className}`} style={textPosition(top, left, width)}>{children}</p>
);
