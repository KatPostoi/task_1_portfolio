import coverTexture from '../../../assets/images/projects/logobook/cover-texture.png';
import chameleonColor from '../../../assets/images/projects/logobook/chameleon-color.png';
import chameleonConstruction from '../../../assets/images/projects/logobook/chameleon-construction.png';
import chameleonMockup from '../../../assets/images/projects/logobook/chameleon-mockup.webp';
import salamanderColor from '../../../assets/images/projects/logobook/salamander-color.png';
import salamanderConstruction from '../../../assets/images/projects/logobook/salamander-construction.png';
import salamanderMockup from '../../../assets/images/projects/logobook/salamander-mockup.webp';
import frogColor from '../../../assets/images/projects/logobook/frog-color.png';
import frogConstruction from '../../../assets/images/projects/logobook/frog-construction.png';
import frogMockup from '../../../assets/images/projects/logobook/frog-mockup.webp';
import antConstruction from '../../../assets/images/projects/logobook/ant-construction.png';
import antMockup from '../../../assets/images/projects/logobook/ant-mockup.webp';
import antWhite from '../../../assets/images/projects/logobook/ant-white.png';
import stagBeetleConstruction from '../../../assets/images/projects/logobook/stag-beetle-construction.png';
import stagBeetleMockup from '../../../assets/images/projects/logobook/stag-beetle-mockup.webp';
import stagBeetleWhite from '../../../assets/images/projects/logobook/stag-beetle-white.png';
import dragonflyConstruction from '../../../assets/images/projects/logobook/dragonfly-construction.png';
import dragonflyMockup from '../../../assets/images/projects/logobook/dragonfly-mockup.webp';
import dragonflyWhite from '../../../assets/images/projects/logobook/dragonfly-white.png';
import protectColor from '../../../assets/images/projects/logobook/protect-color.png';
import protectConstruction from '../../../assets/images/projects/logobook/protect-construction.png';
import protectMockup from '../../../assets/images/projects/logobook/protect-mockup.webp';
import audienceCouple from '../../../assets/images/projects/logobook/audience-couple.webp';
import audienceGlasses from '../../../assets/images/projects/logobook/audience-glasses.webp';
import audienceGreenOutfit from '../../../assets/images/projects/logobook/audience-green-outfit.webp';
import audienceOlderCouple from '../../../assets/images/projects/logobook/audience-older-couple.webp';
import audienceRedOutfit from '../../../assets/images/projects/logobook/audience-red-outfit.webp';
import audienceSuitedMan from '../../../assets/images/projects/logobook/audience-suited-man.webp';
import moodboardArtistry from '../../../assets/images/projects/logobook/moodboard-artistry.webp';
import moodboardCuisine from '../../../assets/images/projects/logobook/moodboard-cuisine.webp';
import moodboardInformation from '../../../assets/images/projects/logobook/moodboard-information.webp';
import moodboardStyle from '../../../assets/images/projects/logobook/moodboard-style.webp';
import arfeColor from '../../../assets/images/projects/logobook/arfe-color.png';
import arfeConstruction from '../../../assets/images/projects/logobook/arfe-construction.png';
import arfePackagingMockup from '../../../assets/images/projects/logobook/arfe-packaging-mockup.webp';
import arfeToteMockup from '../../../assets/images/projects/logobook/arfe-tote-mockup.webp';
import seagullHandwrittenConstruction from '../../../assets/images/projects/logobook/seagull-handwritten-construction.png';
import seagullHandwrittenMockup from '../../../assets/images/projects/logobook/seagull-handwritten-mockup.webp';
import seagullHandwrittenWhite from '../../../assets/images/projects/logobook/seagull-handwritten-white.png';
import seagullGeometricConstruction from '../../../assets/images/projects/logobook/seagull-geometric-construction.png';
import seagullGeometricMockup from '../../../assets/images/projects/logobook/seagull-geometric-mockup.webp';
import seagullGeometricWhite from '../../../assets/images/projects/logobook/seagull-geometric-white.png';
import antBlack from '../../../assets/images/projects/logobook/ant-black.png';
import compositionTexture from '../../../assets/images/projects/logobook/composition-texture.png';
import dragonflyBlack from '../../../assets/images/projects/logobook/dragonfly-black.png';
import seagullGeometricBlack from '../../../assets/images/projects/logobook/seagull-geometric-black.png';
import seagullHandwrittenBlack from '../../../assets/images/projects/logobook/seagull-handwritten-black.png';
import stagBeetleBlack from '../../../assets/images/projects/logobook/stag-beetle-black.png';
import arfeMonochrome from '../../../assets/images/projects/logobook/arfe-monochrome.png';
import chameleonMonochrome from '../../../assets/images/projects/logobook/chameleon-monochrome.png';
import closingTexture from '../../../assets/images/projects/logobook/closing-texture.png';
import frogMonochrome from '../../../assets/images/projects/logobook/frog-monochrome.png';
import protectMonochrome from '../../../assets/images/projects/logobook/protect-monochrome.png';
import salamanderMonochrome from '../../../assets/images/projects/logobook/salamander-monochrome.png';

export type LogobookImageAsset = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
};

export const LOGOBOOK_ASSETS = {
  'cover-texture': { src: coverTexture, width: 595, height: 842 },
  'chameleon-color': { src: chameleonColor, width: 926, height: 1095 },
  'chameleon-construction': { src: chameleonConstruction, width: 783, height: 781 },
  'chameleon-mockup': { src: chameleonMockup, width: 1744, height: 2177 },
  'salamander-color': { src: salamanderColor, width: 996, height: 1207 },
  'salamander-construction': { src: salamanderConstruction, width: 775, height: 779 },
  'salamander-mockup': { src: salamanderMockup, width: 692, height: 864 },
  'frog-color': { src: frogColor, width: 657, height: 1200 },
  'frog-construction': { src: frogConstruction, width: 779, height: 951 },
  'frog-mockup': { src: frogMockup, width: 1519, height: 1899 },
  'ant-construction': { src: antConstruction, width: 782, height: 782 },
  'ant-mockup': { src: antMockup, width: 601, height: 750 },
  'ant-white': { src: antWhite, width: 1094, height: 414 },
  'stag-beetle-construction': { src: stagBeetleConstruction, width: 782, height: 779 },
  'stag-beetle-mockup': { src: stagBeetleMockup, width: 611, height: 750 },
  'stag-beetle-white': { src: stagBeetleWhite, width: 752, height: 832 },
  'dragonfly-construction': { src: dragonflyConstruction, width: 772, height: 782 },
  'dragonfly-mockup': { src: dragonflyMockup, width: 602, height: 750 },
  'dragonfly-white': { src: dragonflyWhite, width: 1084, height: 1324 },
  'protect-color': { src: protectColor, width: 1489, height: 1489 },
  'protect-construction': { src: protectConstruction, width: 785, height: 782 },
  'protect-mockup': { src: protectMockup, width: 1449, height: 968 },
  'audience-couple': { src: audienceCouple, width: 420, height: 535 },
  'audience-glasses': { src: audienceGlasses, width: 441, height: 556 },
  'audience-green-outfit': { src: audienceGreenOutfit, width: 644, height: 1159 },
  'audience-older-couple': { src: audienceOlderCouple, width: 497, height: 623 },
  'audience-red-outfit': { src: audienceRedOutfit, width: 566, height: 1010 },
  'audience-suited-man': { src: audienceSuitedMan, width: 545, height: 977 },
  'moodboard-artistry': { src: moodboardArtistry, width: 1123, height: 959 },
  'moodboard-cuisine': { src: moodboardCuisine, width: 501, height: 748 },
  'moodboard-information': { src: moodboardInformation, width: 720, height: 1084 },
  'moodboard-style': { src: moodboardStyle, width: 563, height: 751 },
  'arfe-color': { src: arfeColor, width: 1327, height: 1490 },
  'arfe-construction': { src: arfeConstruction, width: 788, height: 781 },
  'arfe-packaging-mockup': { src: arfePackagingMockup, width: 1449, height: 966 },
  'arfe-tote-mockup': { src: arfeToteMockup, width: 1449, height: 784 },
  'seagull-handwritten-construction': { src: seagullHandwrittenConstruction, width: 775, height: 782 },
  'seagull-handwritten-mockup': { src: seagullHandwrittenMockup, width: 1132, height: 1344 },
  'seagull-handwritten-white': { src: seagullHandwrittenWhite, width: 831, height: 1369 },
  'seagull-geometric-construction': { src: seagullGeometricConstruction, width: 766, height: 781 },
  'seagull-geometric-mockup': { src: seagullGeometricMockup, width: 1165, height: 1448 },
  'seagull-geometric-white': { src: seagullGeometricWhite, width: 1046, height: 1488 },
  'ant-black': { src: antBlack, width: 1094, height: 413 },
  'composition-texture': { src: compositionTexture, width: 842, height: 595 },
  'dragonfly-black': { src: dragonflyBlack, width: 1084, height: 1323 },
  'seagull-geometric-black': { src: seagullGeometricBlack, width: 1046, height: 1488 },
  'seagull-handwritten-black': { src: seagullHandwrittenBlack, width: 831, height: 1369 },
  'stag-beetle-black': { src: stagBeetleBlack, width: 751, height: 833 },
  'arfe-monochrome': { src: arfeMonochrome, width: 1327, height: 1489 },
  'chameleon-monochrome': { src: chameleonMonochrome, width: 926, height: 1094 },
  'closing-texture': { src: closingTexture, width: 595, height: 842 },
  'frog-monochrome': { src: frogMonochrome, width: 656, height: 1200 },
  'protect-monochrome': { src: protectMonochrome, width: 1490, height: 1489 },
  'salamander-monochrome': { src: salamanderMonochrome, width: 996, height: 1206 },
} as const satisfies Record<string, LogobookImageAsset>;

export type LogobookAssetId = keyof typeof LOGOBOOK_ASSETS;
