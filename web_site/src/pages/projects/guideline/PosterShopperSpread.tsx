import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineLeaf, GuidelineSpread } from './GuidelineSpread';
import { GuidelineCopy } from './GuidelineText';
import { ARTWORK, COPY } from './guideline.data';

export const PosterShopperSpread = () => {
  const titleId = 'guideline-poster-title';
  const caption = 'Оформление плаката';
  return (
    <GuidelineSpread id="poster-shopper" labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={23} caption={caption} titleId={titleId}>
        <GuidelineArtwork artwork={ARTWORK['poster-mockup']} />
        <GuidelineCopy paragraphs={COPY.poster} top={429.93} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" folio={24} caption={caption}>
        <GuidelineArtwork artwork={ARTWORK['shopper-mockup']} />
        <GuidelineCopy paragraphs={COPY.shopper} top={429.93} left={34.015} />
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};
