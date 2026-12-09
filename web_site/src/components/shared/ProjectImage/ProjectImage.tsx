import type { CSSProperties } from 'react';

export type ProjectImageProps = {
  image: { readonly src: string; readonly width: number; readonly height: number };
  alt: string;
  className?: string;
  eager?: boolean;
  style?: CSSProperties;
};

export const ProjectImage = ({ image, alt, className, eager = false, style }: ProjectImageProps) => (
  <img
    alt={alt}
    className={className}
    decoding="async"
    fetchPriority={eager ? 'high' : undefined}
    height={image.height}
    loading={eager ? 'eager' : 'lazy'}
    src={image.src}
    style={style}
    width={image.width}
  />
);
