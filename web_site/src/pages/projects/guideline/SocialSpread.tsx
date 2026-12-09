import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineLeaf, GuidelineSpread } from './GuidelineSpread';
import { GuidelineCopy } from './GuidelineText';
import { ARTWORK, COPY } from './guideline.data';

export const SocialSpread = () => {
  const titleId = 'guideline-social-title';
  const caption = 'Оформление группы и постов';
  return (
    <GuidelineSpread id="social" labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={25} caption={caption} titleId={titleId} tone="social">
        <GuidelineArtwork artwork={ARTWORK['social-posts-mockup']} />
        <GuidelineCopy paragraphs={COPY.social} top={445.46} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" folio={26} caption={caption} tone="social">
        <GuidelineArtwork artwork={ARTWORK['social-stories-mockup']} />
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};
