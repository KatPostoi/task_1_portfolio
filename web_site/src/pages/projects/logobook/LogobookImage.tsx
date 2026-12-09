import type { CSSProperties } from 'react';
import { ProjectImage, type ProjectImageProps } from '../../../components/shared/ProjectImage';
import { LOGOBOOK_ASSETS, type LogobookAssetId } from './logobook.assets';
import type { PlacedLogobookImage } from './logobook.data';

type ImageProps = Omit<ProjectImageProps, 'image'> & { asset: LogobookAssetId };

export const LogobookImage = ({ asset, ...props }: ImageProps) => (
  <ProjectImage image={LOGOBOOK_ASSETS[asset]} {...props} />
);

export const PlacedImage = ({ image, className = '' }: { image: PlacedLogobookImage; className?: string }) => {
  const { frame } = image;
  const style = {
    '--art-left': `${frame.left}%`,
    '--art-top': `${frame.top}%`,
    '--art-width': `${frame.width}%`,
    '--art-height': `${frame.height}%`,
  } as CSSProperties;
  return <LogobookImage asset={image.asset} alt={image.alt} className={`logobook-artwork ${className}`} style={style} />;
};
