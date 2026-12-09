import type { CSSProperties } from 'react';
import { ProjectImage } from '../../../components/shared/ProjectImage';
import { GUIDELINE_ASSETS } from './guideline.assets';
import type { GuidelineArtworkData } from './guideline.data';

export const GuidelineArtwork = ({ artwork, eager = false, className = '' }: { artwork: GuidelineArtworkData; eager?: boolean; className?: string }) => {
  const { frame } = artwork;
  const style = {
    left: `${frame.left}%`, top: `${frame.top}%`, width: `${frame.width}%`, height: `${frame.height}%`,
  } satisfies CSSProperties;
  return <ProjectImage image={GUIDELINE_ASSETS[artwork.asset]} alt={artwork.alt} eager={eager} className={`guideline-artwork ${className}`} style={style} />;
};
