import type { ReactNode } from 'react';
import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineLeaf, GuidelineSpread } from './GuidelineSpread';
import { GuidelineCopy } from './GuidelineText';
import type { GuidelineApplication } from './guideline.data';

export const GuidelineApplicationSpread = ({ application, children }: { application: GuidelineApplication; children?: ReactNode }) => {
  const titleId = `guideline-${application.id}-title`;
  return (
    <GuidelineSpread id={application.id} labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={application.folios[0]} caption={application.caption} titleId={titleId}>
        <GuidelineCopy paragraphs={application.paragraphs} top={application.copyTop} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" folio={application.folios[1]} caption={application.caption}>
        <GuidelineArtwork artwork={application.artwork} />
        {children}
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};
