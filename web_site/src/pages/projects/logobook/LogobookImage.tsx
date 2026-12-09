import type { CSSProperties } from 'react';
import { LOGOBOOK_ASSETS, type LogobookAssetId } from './logobook.assets';
import type { PlacedLogobookImage } from './logobook.data';

type ImageProps = {
  asset: LogobookAssetId;
  alt: string;
  className?: string;
  eager?: boolean;
  style?: CSSProperties;
};

export const LogobookImage = ({ asset, alt, className, eager = false, style }: ImageProps) => {
  const image = LOGOBOOK_ASSETS[asset];
  return <img
    alt={alt}
    className={className}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={image.height}
    loading={eager ? 'eager' : 'lazy'}
    src={image.src}
    style={style}
    width={image.width}
  />;
};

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
