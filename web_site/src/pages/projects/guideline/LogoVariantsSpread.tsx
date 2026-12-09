import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineLeaf, GuidelineSpread } from './GuidelineSpread';
import { GuidelineLabel } from './GuidelineText';
import { ARTWORK } from './guideline.data';

const VariantsLegend = ({ upper = false }: { upper?: boolean }) => (
  <div className={`guideline-variants-legend${upper ? ' guideline-variants-legend--upper' : ''}`}>
    <p>/ Знак</p><p>/ Шрифтовой блок</p><p>/ Знак + Шрифтовой блок / Вертикально</p><p>/ Знак + Шрифтовой блок / Горизонтально</p>
  </div>
);

export const LogoVariantsSpread = () => {
  const titleId = 'guideline-variants-title';
  const caption = 'Логотип / Возможные модификации';
  return (
    <GuidelineSpread id="logo-variants" labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={7} caption={caption} titleId={titleId}>
        <GuidelineLabel top={42.527}>/ Полноцветные варианты</GuidelineLabel>
        <GuidelineArtwork artwork={ARTWORK['logo-variants-light']} />
        <VariantsLegend />
        <GuidelineLabel top={461.054}>/ Черно-белые варианты</GuidelineLabel>
      </GuidelineLeaf>
      <GuidelineLeaf side="right" folio={8} caption={caption}>
        <GuidelineLabel top={42.527} left={34.015}>/ Полноцветные варианты</GuidelineLabel>
        <GuidelineArtwork artwork={ARTWORK['logo-variants-dark']} />
        <VariantsLegend upper /><VariantsLegend />
        <GuidelineLabel top={461.054} left={34.015}>/ Черно-белые варианты</GuidelineLabel>
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};
