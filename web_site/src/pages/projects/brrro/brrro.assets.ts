import cover from '../../../assets/images/projects/brrro/cover.webp';
import indexPage from '../../../assets/images/projects/brrro/index-page.webp';
import laptopMockups from '../../../assets/images/projects/brrro/laptop-mockups.webp';
import motionPoster from '../../../assets/images/projects/brrro/motion-poster.webp';
import motionVideo from '../../../assets/videos/projects/brrro/total-video.mp4';

export const BRRRO_IMAGES = {
  cover: { src: cover, width: 1920, height: 1088 },
  indexPage: { src: indexPage, width: 1920, height: 3480 },
  laptopMockups: { src: laptopMockups, width: 1536, height: 1024 },
} as const;

export const BRRRO_MOTION = { src: motionVideo, poster: motionPoster, width: 761, height: 1080 } as const;
