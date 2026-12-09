import { CROSS_OUTS } from './guideline.data';

export const GuidelineCrossOuts = ({ variant }: { variant: keyof typeof CROSS_OUTS }) => (
  <svg className="guideline-cross-outs" viewBox="0 0 595.276 595.276" aria-hidden="true">
    {CROSS_OUTS[variant].map(([x1, y1, x2, y2], index) => (
      <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} />
    ))}
  </svg>
);
