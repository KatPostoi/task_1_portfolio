import { PlacedImage } from './LogobookImage';
import { LogobookLeaf, LogobookSpread } from './LogobookSpread';
import type { LogoStudy } from './logobook.data';

export const LogoStudySpread = ({ study }: { study: LogoStudy }) => {
  const titleId = `logobook-${study.id}-title`;
  return (
    <LogobookSpread id={study.id} labelledBy={titleId}>
      <LogobookLeaf folioAlign="left" assignment={study.assignment} folio={study.folios[0]} tone="logo">
        <div className="logobook-study-top">
          <PlacedImage image={study.construction} />
          <h2 className="logobook-study-caption" id={titleId}>{study.caption}</h2>
        </div>
        <div className="logobook-logo-plate"><PlacedImage image={study.logo} /></div>
      </LogobookLeaf>
      <LogobookLeaf assignment={study.assignment} folio={study.folios[1]}>
        <p className="logobook-mockup-caption">/ mockup</p>
        <div className="logobook-mockups">
          {study.mockups.map((image) => <PlacedImage key={image.asset} image={image} />)}
        </div>
      </LogobookLeaf>
    </LogobookSpread>
  );
};
