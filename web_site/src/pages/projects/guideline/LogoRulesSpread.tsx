import { textPosition } from './guideline.geometry';
import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineCrossOuts } from './GuidelineCrossOuts';
import { GuidelineLeaf, GuidelineSpread } from './GuidelineSpread';
import { GuidelineCopy, GuidelineLabel } from './GuidelineText';
import { ARTWORK, COPY } from './guideline.data';

export const LogoRulesSpread = () => {
  const titleId = 'guideline-logo-rules-title';
  return (
    <GuidelineSpread id="logo-rules" labelledBy={titleId}>
      <GuidelineLeaf side="left" folio={9} caption="Логотип / Охранное поле" titleId={titleId}>
        <GuidelineArtwork artwork={ARTWORK['logo-clearspace']} />
        <GuidelineLabel top={42.527} width={250}>/ Единица измерения - символ</GuidelineLabel>
        <GuidelineLabel top={42.527} left={309} width={254}>/ Единица измерения - величина х</GuidelineLabel>
        <div className="guideline-clearspace-measures" aria-label="Модульные размеры охранного поля">
          <GuidelineLabel top={85.33} left={539.661} width={25}>3х</GuidelineLabel>
          <GuidelineLabel top={186.243} left={534.843} width={35}>14х</GuidelineLabel>
          <GuidelineLabel top={292.117} left={548.051} width={18}>х</GuidelineLabel>
          <GuidelineLabel top={301.6} left={548.051} width={18}>х</GuidelineLabel>
          <GuidelineLabel top={311.251} left={548.051} width={18}>х</GuidelineLabel>
          <GuidelineLabel top={330.385} left={539.661} width={25}>3х</GuidelineLabel>
          <GuidelineLabel top={360.574} left={424.201} width={35}>14х</GuidelineLabel>
          <GuidelineLabel top={360.574} left={539.661} width={25}>3х</GuidelineLabel>
        </div>
        <GuidelineCopy paragraphs={COPY.logoRules} top={401.95} />
      </GuidelineLeaf>
      <GuidelineLeaf side="right" folio={10} caption="Логотип / Запрещенные модификации">
        <GuidelineArtwork artwork={ARTWORK['logo-minimum-sizes']} />
        <GuidelineLabel top={195.922} left={34.015} width={130}>55*70mm</GuidelineLabel>
        <GuidelineLabel top={195.922} left={270.708} width={100}>18*18mm</GuidelineLabel>
        <GuidelineLabel top={195.422} left={423.945} width={100}>65*10mm</GuidelineLabel>
        <h3 className="guideline-label guideline-label--heading" style={textPosition(229.9,34.015)}>Логотип / Минимальный размер</h3>
        <GuidelineArtwork artwork={ARTWORK['logo-forbidden']} />
        <GuidelineCrossOuts variant="logo" />
      </GuidelineLeaf>
    </GuidelineSpread>
  );
};
