import { ProjectImage, type ProjectImageProps } from '../../../components/shared/ProjectImage';
import { LOGOBOOK_ASSETS, type LogobookAssetId } from './logobook.assets';

type ImageProps = Omit<ProjectImageProps, 'image'> & { asset: LogobookAssetId };

export const LogobookImage = ({ asset, ...props }: ImageProps) => (
  <ProjectImage image={LOGOBOOK_ASSETS[asset]} {...props} />
);
