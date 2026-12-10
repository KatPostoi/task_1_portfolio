import type { ReactNode } from 'react';
import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineLeaf, GuidelineSpread } from './GuidelineSpread';
import { GuidelineCopy } from './GuidelineText';
import type { GuidelineApplication } from './guideline.data';

export const GuidelineApplicationSpread = ({ application, children }: { application: GuidelineApplication; children?: ReactNode }) => {
  const titleId = `guideline-${application.id}-title`;
  return (
    <GuidelineSpread id={application.id} labelledBy={titleId}>
      <GuidelineLeaf side="left" caption={application.caption} titleId={titleId}>
        <GuidelineCopy paragraphs={application.paragraphs} top={application.copyTop} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" caption={application.caption}>
        <GuidelineArtwork artwork={application.artwork} />
        {children}
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};
