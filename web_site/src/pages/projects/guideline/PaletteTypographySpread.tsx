import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineCrossOuts } from './GuidelineCrossOuts';
import { GuidelineLeaf, GuidelineSpread } from './GuidelineSpread';
import { GuidelineCopy } from './GuidelineText';
import { ARTWORK, COPY } from './guideline.data';

export const PaletteTypographySpread = () => {
  const titleId = 'guideline-palette-title';
  return (
    <GuidelineSpread id="palette-typography" labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={11} caption="Фирменные и дополнительные цвета" titleId={titleId}>
        <GuidelineArtwork artwork={ARTWORK.palette} />
        <GuidelineCopy paragraphs={COPY.paletteIntro} top={166.724} />
        <GuidelineArtwork artwork={ARTWORK['palette-forbidden']} />
        <GuidelineCrossOuts variant="palette" />
        <GuidelineCopy paragraphs={COPY.paletteCaution} top={411.503} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" folio={12} caption="Фирменные и дополнительные шрифты">
        <GuidelineArtwork artwork={ARTWORK['type-example']} />
        <GuidelineCopy paragraphs={COPY.typography} top={329.826} left={34.015} />
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};
