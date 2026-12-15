import { PlacedImage } from './LogobookImage';
import { LogobookLeaf, LogobookSpread } from './LogobookSpread';
import type { LogoStudy } from './logobook.data';

export const LogoStudySpread = ({ study }: { study: LogoStudy }) => {
  const titleId = `logobook-${study.id}-title`;
  const logoPlateEnd = Math.max(...study.mockups.map(({ frame }) => frame.top + frame.height));
  return (
    <LogobookSpread id={study.id} labelledBy={titleId} logoPlateEnd={logoPlateEnd}>
      <LogobookLeaf assignment={study.assignment} tone="logo">
        <div className="logobook-study-top">
          <PlacedImage image={study.construction} />
          <h2 className="logobook-study-caption" id={titleId}>{study.caption}</h2>
        </div>
        <div className="logobook-logo-plate"><PlacedImage image={study.logo} /></div>
      </LogobookLeaf>
      <LogobookLeaf assignment={study.assignment}>
        <p className="logobook-mockup-caption">/ mockup</p>
        <div className="logobook-mockups">
          {study.mockups.map((image) => <PlacedImage key={image.asset} image={image} />)}
        </div>
      </LogobookLeaf>
    </LogobookSpread>
  );
};
