import coverOutline from '../../../assets/images/projects/guideline/cover-outline.webp';
import coverIcon from '../../../assets/images/projects/guideline/cover-icon.webp';
import logoConstruction from '../../../assets/images/projects/guideline/logo-construction.webp';
import logoSolid from '../../../assets/images/projects/guideline/logo-solid.webp';
import logoStructure from '../../../assets/images/projects/guideline/logo-structure.webp';
import logoVariantsLight from '../../../assets/images/projects/guideline/logo-variants-light.webp';
import logoVariantsDark from '../../../assets/images/projects/guideline/logo-variants-dark.webp';
import logoMinimumSizes from '../../../assets/images/projects/guideline/logo-minimum-sizes.webp';
import logoClearspace from '../../../assets/images/projects/guideline/logo-clearspace.webp';
import logoForbidden from '../../../assets/images/projects/guideline/logo-forbidden.webp';
import palette from '../../../assets/images/projects/guideline/palette.webp';
import typeExample from '../../../assets/images/projects/guideline/type-example.webp';
import paletteForbidden from '../../../assets/images/projects/guideline/palette-forbidden.webp';
import graphicPosterMockup from '../../../assets/images/projects/guideline/graphic-poster-mockup.webp';
import graphicLandscapeHeader from '../../../assets/images/projects/guideline/graphic-landscape-header.webp';
import graphicLandscapePattern from '../../../assets/images/projects/guideline/graphic-landscape-pattern.webp';
import graphicPortraitWhite from '../../../assets/images/projects/guideline/graphic-portrait-white.webp';
import graphicLandscapeApplication from '../../../assets/images/projects/guideline/graphic-landscape-application.webp';
import graphicLandscapeGray from '../../../assets/images/projects/guideline/graphic-landscape-gray.webp';
import graphicPortraitGray from '../../../assets/images/projects/guideline/graphic-portrait-gray.webp';
import businessCardMockup from '../../../assets/images/projects/guideline/business-card-mockup.webp';
import badgeMockup from '../../../assets/images/projects/guideline/badge-mockup.webp';
import notebookMockup from '../../../assets/images/projects/guideline/notebook-mockup.webp';
import posterMockup from '../../../assets/images/projects/guideline/poster-mockup.webp';
import shopperMockup from '../../../assets/images/projects/guideline/shopper-mockup.webp';
import socialStoriesMockup from '../../../assets/images/projects/guideline/social-stories-mockup.webp';
import socialPostsMockup from '../../../assets/images/projects/guideline/social-posts-mockup.webp';
import websiteBooking from '../../../assets/images/projects/guideline/website-booking.webp';
import websiteHome from '../../../assets/images/projects/guideline/website-home.webp';
import websiteFaq from '../../../assets/images/projects/guideline/website-faq.webp';
import closingLogo from '../../../assets/images/projects/guideline/closing-logo.webp';

export const GUIDELINE_ASSETS = {
  'cover-outline': { src: coverOutline, width: 1116, height: 1068 },
  'cover-icon': { src: coverIcon, width: 159, height: 154 },
  'logo-construction': { src: logoConstruction, width: 1710, height: 1803 },
  'logo-solid': { src: logoSolid, width: 1058, height: 1110 },
  'logo-structure': { src: logoStructure, width: 2150, height: 1521 },
  'logo-variants-light': { src: logoVariantsLight, width: 2150, height: 1341 },
  'logo-variants-dark': { src: logoVariantsDark, width: 2150, height: 1341 },
  'logo-minimum-sizes': { src: logoMinimumSizes, width: 3160, height: 833 },
  'logo-clearspace': { src: logoClearspace, width: 2150, height: 1291 },
  'logo-forbidden': { src: logoForbidden, width: 2150, height: 735 },
  'palette': { src: palette, width: 1920, height: 398 },
  'type-example': { src: typeExample, width: 1920, height: 1046 },
  'palette-forbidden': { src: paletteForbidden, width: 1920, height: 508 },
  'graphic-poster-mockup': { src: graphicPosterMockup, width: 3134, height: 2090 },
  'graphic-landscape-header': { src: graphicLandscapeHeader, width: 1052, height: 308 },
  'graphic-landscape-pattern': { src: graphicLandscapePattern, width: 1052, height: 315 },
  'graphic-portrait-white': { src: graphicPortraitWhite, width: 595, height: 842 },
  'graphic-landscape-application': { src: graphicLandscapeApplication, width: 1052, height: 644 },
  'graphic-landscape-gray': { src: graphicLandscapeGray, width: 1052, height: 644 },
  'graphic-portrait-gray': { src: graphicPortraitGray, width: 595, height: 842 },
  'business-card-mockup': { src: businessCardMockup, width: 1216, height: 816 },
  'badge-mockup': { src: badgeMockup, width: 1152, height: 864 },
  'notebook-mockup': { src: notebookMockup, width: 2000, height: 1544 },
  'poster-mockup': { src: posterMockup, width: 2313, height: 1596 },
  'shopper-mockup': { src: shopperMockup, width: 2160, height: 1554 },
  'social-stories-mockup': { src: socialStoriesMockup, width: 1461, height: 1097 },
  'social-posts-mockup': { src: socialPostsMockup, width: 1463, height: 1095 },
  'website-booking': { src: websiteBooking, width: 1920, height: 2251 },
  'website-home': { src: websiteHome, width: 718, height: 1906 },
  'website-faq': { src: websiteFaq, width: 1920, height: 1233 },
  'closing-logo': { src: closingLogo, width: 1131, height: 1130 },
} as const;

export type GuidelineAssetId = keyof typeof GUIDELINE_ASSETS;
