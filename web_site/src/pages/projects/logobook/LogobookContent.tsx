import { ArfeResearchSpread } from './ArfeResearchSpread';
import { CompositionSpread } from './CompositionSpread';
import { LogobookClosing } from './LogobookClosing';
import { LogoStudySpread } from './LogoStudySpread';
import { ProtectSpread } from './ProtectSpread';
import { LOGO_STUDIES } from './logobook.data';

export const LogobookContent = () => (
  <div className="logobook-content">
    <LogoStudySpread study={LOGO_STUDIES.chameleon} />
    <LogoStudySpread study={LOGO_STUDIES.salamander} />
    <LogoStudySpread study={LOGO_STUDIES.frog} />
    <LogoStudySpread study={LOGO_STUDIES.ant} />
    <LogoStudySpread study={LOGO_STUDIES['stag-beetle']} />
    <LogoStudySpread study={LOGO_STUDIES.dragonfly} />
    <ProtectSpread />
    <ArfeResearchSpread />
    <LogoStudySpread study={LOGO_STUDIES['arfe-logo']} />
    <LogoStudySpread study={LOGO_STUDIES['seagull-handwritten']} />
    <LogoStudySpread study={LOGO_STUDIES['seagull-geometric']} />
    <CompositionSpread />
    <LogobookClosing />
  </div>
);
