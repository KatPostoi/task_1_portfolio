import { LogobookImage } from './LogobookImage';
import { LogobookLeaf, LogobookSpread } from './LogobookSpread';
import type { LogoStudy } from './logobook.data';

export const LogoStudySpread = ({ study }: { study: LogoStudy }) => {
  const titleId = `logobook-${study.id}-title`;
  return (
    <LogobookSpread id={study.id} labelledBy={titleId}>
      <LogobookLeaf assignment={study.assignment} className="logobook-study-leaf">
        <div className="logobook-study-top">
          <LogobookImage {...study.construction} className="logobook-construction" />
          <h2 className="logobook-study-caption" id={titleId}>{study.caption}</h2>
        </div>
        <div className="logobook-logo-plate"><LogobookImage {...study.logo} className="logobook-logo" /></div>
      </LogobookLeaf>
      <LogobookLeaf assignment={study.assignment}>
        <p className="logobook-mockup-caption">/ mockup</p>
        <div className="logobook-mockups">
          {study.mockups.map((image) => <LogobookImage key={image.asset} {...image} />)}
        </div>
      </LogobookLeaf>
    </LogobookSpread>
  );
};
