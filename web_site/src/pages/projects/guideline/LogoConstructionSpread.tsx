import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineLeaf, GuidelineSpread } from './GuidelineSpread';
import { GuidelineCopy } from './GuidelineText';
import { ARTWORK, COPY } from './guideline.data';

export const LogoConstructionSpread = () => {
  const titleId = 'guideline-construction-title';
  const caption = 'Логотип / Построение по сетке';
  return (
    <GuidelineSpread id="logo-construction" labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={3} caption={caption} titleId={titleId}>
        <GuidelineArtwork artwork={ARTWORK['logo-solid']} />
        <GuidelineCopy paragraphs={COPY.constructionLeft} top={324.991} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" folio={4} caption={caption}>
        <GuidelineArtwork artwork={ARTWORK['logo-construction']} />
        <GuidelineCopy paragraphs={COPY.constructionRight} top={435.125} left={35.04} />
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};
