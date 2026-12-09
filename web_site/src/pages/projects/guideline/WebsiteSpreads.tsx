import { textPosition } from './guideline.geometry';
import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineLeaf, GuidelineSpread } from './GuidelineSpread';
import { GuidelineCopy } from './GuidelineText';
import { ARTWORK, COPY } from './guideline.data';

export const WebsiteOverviewSpread = () => {
  const titleId = 'guideline-website-title';
  return (
    <GuidelineSpread id="website-overview" labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={27} caption="Веб-сайт" titleId={titleId}>
        <div className="guideline-website-intro" style={textPosition(42.037,45.354,270)}>
          <p>Сайт представляет собой пять{' '}<br />страниц:</p>
          <ol>
            <li>«Главная страница»;</li><li>«Логопедические занятия»;</li><li>«Логопедический массаж»;</li><li>«Подготовка к школе»;</li><li>«Запись на урок».</li>
          </ol>
        </div>
        <GuidelineCopy paragraphs={COPY.websiteOverview} top={180.424} width={254.946} />
        <GuidelineArtwork artwork={ARTWORK['website-home']} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" folio={28} caption="Веб-сайт">
        <GuidelineArtwork artwork={ARTWORK['website-booking']} />
        <GuidelineCopy paragraphs={COPY.websiteBooking} top={294.81} left={461.937} width={90.96} />
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};

export const WebsiteFaqSpread = () => {
  const titleId = 'guideline-faq-title';
  return (
    <GuidelineSpread id="website-faq" labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={29} caption="Веб-сайт" titleId={titleId}>
        <GuidelineArtwork artwork={ARTWORK['website-faq']} />
        <GuidelineCopy paragraphs={COPY.websiteFaq} top={370.323} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" tone="social"><span className="guideline-sr-only">Декоративный синий лист</span></GuidelineLeaf>
    </GuidelineSpread>
  );
};
