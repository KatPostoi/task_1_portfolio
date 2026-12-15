import type { LogobookAssetId } from './logobook.assets';

export type LogobookRect = { readonly left: number; readonly top: number; readonly width: number; readonly height: number };
export type PlacedLogobookImage = { readonly asset: LogobookAssetId; readonly alt: string; readonly frame: LogobookRect };
export type LogoStudy = {
  readonly id: string;
  readonly assignment: string;
  readonly caption: string;
  readonly construction: PlacedLogobookImage;
  readonly logo: PlacedLogobookImage;
  readonly mockups: readonly PlacedLogobookImage[];
};

export const LOGO_STUDIES = {
  "chameleon": {
    id: "chameleon",
    assignment: "Задание 1",
    caption: "Стилизация / персонаж / хамелеон",
    construction: { asset: "chameleon-construction", alt: "Построение знака: хамелеон", frame: { left: 27.3791, top: 22.05631, width: 44.72949, height: 62.99197 } },
    logo: { asset: "chameleon-color", alt: "Готовый знак: хамелеон", frame: { left: 28.36116, top: 14.94534, width: 43.36183, height: 72.95943 } },
    mockups: [
      { asset: "chameleon-mockup", alt: "Знак хамелеона на упаковочных пакетах", frame: { left: 8.58108, top: 16.01577, width: 82.83786, height: 72.89783 } },
    ],
  },
  "salamander": {
    id: "salamander",
    assignment: "Задание 1",
    caption: "Стилизация / персонаж / саламандра",
    construction: { asset: "salamander-construction", alt: "Построение знака: саламандра", frame: { left: 27.66871, top: 22.30158, width: 44.32434, height: 62.74669 } },
    logo: { asset: "salamander-color", alt: "Готовый знак: саламандра", frame: { left: 28.55853, top: 14.92468, width: 42.72518, height: 72.98009 } },
    mockups: [
      { asset: "salamander-mockup", alt: "Знак саламандры на бумажном стакане", frame: { left: 8.58108, top: 16.18823, width: 82.83763, height: 72.62117 } },
    ],
  },
  "frog": {
    id: "frog",
    assignment: "Задание 1",
    caption: "Стилизация / персонаж / лягушка",
    construction: { asset: "frog-construction", alt: "Построение знака: лягушка", frame: { left: 27.5824, top: 22.06334, width: 44.52272, height: 76.60339 } },
    logo: { asset: "frog-color", alt: "Готовый знак: лягушка", frame: { left: 37.31978, top: 14.95203, width: 28.33695, height: 72.95274 } },
    mockups: [
      { asset: "frog-mockup", alt: "Знак лягушки на банках напитка", frame: { left: 8.73291, top: 16.03814, width: 82.83785, height: 73.00946 } },
    ],
  },
  "ant": {
    id: "ant",
    assignment: "Задание 1",
    caption: "Стилизация / упрощение / муравей",
    construction: { asset: "ant-construction", alt: "Построение знака: муравей", frame: { left: 27.53376, top: 21.99797, width: 44.69575, height: 63.04221 } },
    logo: { asset: "ant-white", alt: "Готовый знак: муравей", frame: { left: 19.57205, top: 33.76971, width: 60.85579, height: 32.46067 } },
    mockups: [
      { asset: "ant-mockup", alt: "Знак муравья на банке косметики", frame: { left: 8.73291, top: 16.01577, width: 82.68602, height: 72.79376 } },
    ],
  },
  "stag-beetle": {
    id: "stag-beetle",
    assignment: "Задание 1",
    caption: "Стилизация / упрощение / жук-олень",
    construction: { asset: "stag-beetle-construction", alt: "Построение знака: жук-олень", frame: { left: 27.51139, top: 22.06338, width: 44.68152, height: 62.80885 } },
    logo: { asset: "stag-beetle-white", alt: "Готовый знак: жук-олень", frame: { left: 26.4461, top: 14.88083, width: 46.82601, height: 73.02394 } },
    mockups: [
      { asset: "stag-beetle-mockup", alt: "Знак жука-оленя на флаконе", frame: { left: 8.429, top: 16.01577, width: 83.14176, height: 72.91273 } },
    ],
  },
  "dragonfly": {
    id: "dragonfly",
    assignment: "Задание 1",
    caption: "Стилизация / упрощение / стрекоза",
    construction: { asset: "dragonfly-construction", alt: "Построение знака: стрекоза", frame: { left: 27.40413, top: 22.06338, width: 44.11052, height: 62.98472 } },
    logo: { asset: "dragonfly-white", alt: "Готовый знак: стрекоза", frame: { left: 28.28776, top: 14.95203, width: 42.37506, height: 72.95274 } },
    mockups: [
      { asset: "dragonfly-mockup", alt: "Знак стрекозы на флаконе с пипеткой", frame: { left: 8.73291, top: 16.01577, width: 82.53393, height: 73.03186 } },
    ],
  },
  "arfe-logo": {
    id: "arfe-logo",
    assignment: "Задание 3",
    caption: "Геометрический логотип / бар-кафе для дизайнеров",
    construction: { asset: "arfe-construction", alt: "Построение знака: Arfe", frame: { left: 27.41062, top: 22.06371, width: 45.05558, height: 62.98457 } },
    logo: { asset: "arfe-color", alt: "Готовый знак: Arfe", frame: { left: 27.04671, top: 15.00984, width: 46.0583, height: 72.89493 } },
    mockups: [
      { asset: "arfe-tote-mockup", alt: "Логотип Arfe на шоппере и печатных носителях", frame: { left: 8.73298, top: 16.01577, width: 82.83774, height: 31.55645 } },
      { asset: "arfe-packaging-mockup", alt: "Логотип Arfe на упаковке", frame: { left: 8.58108, top: 50.03158, width: 82.83764, height: 38.89708 } },
    ],
  },
  "seagull-handwritten": {
    id: "seagull-handwritten",
    assignment: "Задание 4",
    caption: "Рукописный шрифтово-символьный логотип / чайка",
    construction: { asset: "seagull-handwritten-construction", alt: "Построение знака: рукописная «Чайка»", frame: { left: 27.57957, top: 22.06338, width: 44.31217, height: 62.98476 } },
    logo: { asset: "seagull-handwritten-white", alt: "Готовый знак: рукописная «Чайка»", frame: { left: 34.11048, top: 14.95205, width: 32.1056, height: 74.5519 } },
    mockups: [
      { asset: "seagull-handwritten-mockup", alt: "Рукописный логотип «Чайка» на чашке", frame: { left: 8.73291, top: 18.09531, width: 82.68602, height: 70.95229 } },
    ],
  },
  "seagull-geometric": {
    id: "seagull-geometric",
    assignment: "Задание 4",
    caption: "Геометрический шрифтовой логотип / чайка",
    construction: { asset: "seagull-geometric-construction", alt: "Построение знака: геометрическая «Чайка»", frame: { left: 28.1309, top: 22.06338, width: 43.82854, height: 62.98457 } },
    logo: { asset: "seagull-geometric-white", alt: "Готовый знак: геометрическая «Чайка»", frame: { left: 32.0833, top: 15.26225, width: 35.87046, height: 72.64252 } },
    mockups: [
      { asset: "seagull-geometric-mockup", alt: "Геометрический логотип «Чайка» на круглой вывеске", frame: { left: 8.73291, top: 16.14022, width: 82.83785, height: 72.58989 } },
    ],
  },
} as const satisfies Record<string, LogoStudy>;

export const PROTECT_ART = {
  construction: { asset: "protect-construction", alt: "Построение логотипа Protect", frame: { left: 8.58107, top: 22.06338, width: 44.8866, height: 62.98457 } },
  logo: { asset: "protect-color", alt: "Зелёно-жёлтый логотип Protect", frame: { left: 24.39711, top: 15.22915, width: 51.56039, height: 72.67562 } },
  mockup: { asset: "protect-mockup", alt: "Логотип Protect на туристическом рюкзаке", frame: { left: 8.58108, top: 50.00003, width: 82.85453, height: 39.00473 } },
} as const satisfies Record<string, PlacedLogobookImage>;

export const CLOSING_IMAGES = [
  { asset: "salamander-monochrome", alt: "" },
  { asset: "frog-monochrome", alt: "" },
  { asset: "chameleon-monochrome", alt: "" },
  { asset: "stag-beetle-white", alt: "" },
  { asset: "dragonfly-white", alt: "" },
  { asset: "ant-white", alt: "" },
  { asset: "protect-monochrome", alt: "" },
  { asset: "arfe-monochrome", alt: "" },
  { asset: "seagull-geometric-white", alt: "" },
  { asset: "seagull-handwritten-white", alt: "" },
] as const satisfies readonly Pick<PlacedLogobookImage, 'asset' | 'alt'>[];
