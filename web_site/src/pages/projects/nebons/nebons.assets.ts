import desktopMonitor from '../../../assets/images/projects/nebons/desktop-monitor.webp';
import phoneLineup from '../../../assets/images/projects/nebons/phone-lineup.webp';
import contactPhone from '../../../assets/images/projects/nebons/contact-phone.webp';
import faqPhone from '../../../assets/images/projects/nebons/faq-phone.webp';
import pencilIllustration from '../../../assets/images/projects/nebons/pencil-illustration.webp';
import galleryPhone from '../../../assets/images/projects/nebons/gallery-phone.webp';
import videoScreen from '../../../assets/images/projects/nebons/video-screen.webp';
import partnersScreen from '../../../assets/images/projects/nebons/partners-screen.webp';
import questionsScreen from '../../../assets/images/projects/nebons/questions-screen.webp';
import drillingPhone from '../../../assets/images/projects/nebons/drilling-phone.webp';
import newsPage from '../../../assets/images/projects/nebons/news-page.webp';
import homePage from '../../../assets/images/projects/nebons/home-page.webp';
import contactPage from '../../../assets/images/projects/nebons/contact-page.webp';
import workersIllustration from '../../../assets/images/projects/nebons/workers-illustration.webp';
import houseIllustration from '../../../assets/images/projects/nebons/house-illustration.webp';
import laptop from '../../../assets/images/projects/nebons/laptop.webp';

export const NEBONS_ASSETS = {
  'desktop-monitor': { src: desktopMonitor, width: 1099, height: 914 },
  'phone-lineup': { src: phoneLineup, width: 1440, height: 853 },
  'contact-phone': { src: contactPhone, width: 447, height: 895 },
  'faq-phone': { src: faqPhone, width: 447, height: 895 },
  'pencil-illustration': { src: pencilIllustration, width: 492, height: 453 },
  'gallery-phone': { src: galleryPhone, width: 559, height: 1047 },
  'video-screen': { src: videoScreen, width: 309, height: 728 },
  'partners-screen': { src: partnersScreen, width: 433, height: 835 },
  'questions-screen': { src: questionsScreen, width: 358, height: 838 },
  'drilling-phone': { src: drillingPhone, width: 299, height: 597 },
  'news-page': { src: newsPage, width: 418, height: 564 },
  'home-page': { src: homePage, width: 495, height: 831 },
  'contact-page': { src: contactPage, width: 521, height: 558 },
  'workers-illustration': { src: workersIllustration, width: 676, height: 747 },
  'house-illustration': { src: houseIllustration, width: 612, height: 493 },
  'laptop': { src: laptop, width: 1149, height: 724 },
} as const;

export type NebonsAssetId = keyof typeof NEBONS_ASSETS;
