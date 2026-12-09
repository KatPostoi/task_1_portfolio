import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineLeaf, GuidelineSpread } from './GuidelineSpread';
import { GuidelineCopy } from './GuidelineText';
import { ARTWORK, COPY } from './guideline.data';

export const GraphicPrinciplesSpread = () => {
  const titleId = 'guideline-graphic-principles-title';
  return (
    <GuidelineSpread id="graphic-principles" labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={13} caption="Фирменная графика" titleId={titleId}>
        <GuidelineCopy paragraphs={COPY.graphicPrinciples} top={186.153} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" folio={14} caption="Правила оформления носителей" tone="blue">
        <GuidelineArtwork artwork={ARTWORK['graphic-poster-mockup']} />
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};

export const GraphicApplicationsSpread = () => {
  const titleId = 'guideline-graphic-applications-title';
  return (
    <GuidelineSpread id="graphic-applications" labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={15} caption="Фирменная графика" titleId={titleId}>
        <div className="guideline-graphic-examples" role="group" aria-label="Четыре горизонтальных применения паттерна">
          <GuidelineArtwork artwork={ARTWORK['graphic-landscape-header']} />
          <GuidelineArtwork artwork={ARTWORK['graphic-landscape-pattern']} />
          <GuidelineArtwork artwork={ARTWORK['graphic-landscape-application']} />
          <GuidelineArtwork artwork={ARTWORK['graphic-landscape-gray']} />
        </div>
        <GuidelineCopy paragraphs={COPY.graphicApplications} top={303} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" folio={16} caption="Правила оформления носителей">
        <GuidelineArtwork artwork={ARTWORK['graphic-portrait-white']} className="guideline-artwork--outlined" />
        <GuidelineArtwork artwork={ARTWORK['graphic-portrait-gray']} />
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};
