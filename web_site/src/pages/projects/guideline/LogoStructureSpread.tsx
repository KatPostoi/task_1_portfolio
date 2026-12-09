import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineLeaf, GuidelineSpread } from './GuidelineSpread';
import { GuidelineCopy, GuidelineLabel } from './GuidelineText';
import { ARTWORK, COPY } from './guideline.data';

export const LogoStructureSpread = () => {
  const titleId = 'guideline-structure-title';
  const caption = 'Логотип / Структура логотипа';
  return (
    <GuidelineSpread id="logo-structure" labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={5} caption={caption} titleId={titleId}>
        <GuidelineCopy paragraphs={COPY.structure} top={42.527} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" folio={6} caption={caption}>
        <GuidelineArtwork artwork={ARTWORK['logo-structure']} />
        <GuidelineLabel top={42.527} left={34.015}>/ Логотип</GuidelineLabel>
        <div className="guideline-structure-labels">
          {['/ Знак', '/ Шрифтовой блок', '/ Название', '/ Подстрочник'].map((label) => <p key={label}>{label}</p>)}
        </div>
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};
