import { GraphicApplicationsSpread, GraphicPrinciplesSpread } from './GraphicRulesSpreads';
import { GuidelineApplicationSpread } from './GuidelineApplicationSpread';
import { GuidelineClosing, GuidelineCover } from './GuidelineCover';
import { LogoConstructionSpread } from './LogoConstructionSpread';
import { LogoRulesSpread } from './LogoRulesSpread';
import { LogoStructureSpread } from './LogoStructureSpread';
import { LogoVariantsSpread } from './LogoVariantsSpread';
import { PaletteTypographySpread } from './PaletteTypographySpread';
import { PosterShopperSpread } from './PosterShopperSpread';
import { SocialSpread } from './SocialSpread';
import { WebsiteFaqSpread, WebsiteOverviewSpread } from './WebsiteSpreads';
import { APPLICATIONS } from './guideline.data';

export const GuidelineDocument = () => (
  <div className="guideline-document">
    <GuidelineCover />
    <LogoConstructionSpread />
    <LogoStructureSpread />
    <LogoVariantsSpread />
    <LogoRulesSpread />
    <PaletteTypographySpread />
    <GraphicPrinciplesSpread />
    <GraphicApplicationsSpread />
    <GuidelineApplicationSpread application={APPLICATIONS.businessCard} />
    <GuidelineApplicationSpread application={APPLICATIONS.badge}><span className="guideline-badge-mark" aria-hidden="true" /></GuidelineApplicationSpread>
    <GuidelineApplicationSpread application={APPLICATIONS.notebook} />
    <PosterShopperSpread />
    <SocialSpread />
    <WebsiteOverviewSpread />
    <WebsiteFaqSpread />
    <GuidelineClosing />
  </div>
);
