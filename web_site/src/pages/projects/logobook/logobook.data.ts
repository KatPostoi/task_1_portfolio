import type { LogobookAssetId } from './logobook.assets';

export type LogobookRect = { readonly left: number; readonly top: number; readonly width: number; readonly height: number };
export type PlacedLogobookImage = { readonly asset: LogobookAssetId; readonly alt: string; readonly frame: LogobookRect };
export type LogoStudy = {
  readonly id: string;
  readonly assignment: string;
  readonly folios: readonly [number, number];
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
    folios: [3, 4],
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
    folios: [5, 6],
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
    folios: [7, 8],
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
    folios: [9, 10],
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
    folios: [11, 12],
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
    folios: [13, 14],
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
    folios: [19, 20],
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
    folios: [21, 22],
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
    folios: [23, 24],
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

export const COMPOSITION_IMAGES = [
  { asset: "chameleon-color", alt: "", frame: { left: 8.58107, top: 11.13013, width: 27.04945, height: 22.77637 } },
  { asset: "salamander-color", alt: "", frame: { left: 41.04732, top: 11.13013, width: 27.04945, height: 22.88736 } },
  { asset: "frog-color", alt: "", frame: { left: 73.51357, top: 11.09535, width: 17.64381, height: 22.86166 } },
  { asset: "seagull-geometric-black", alt: "", frame: { left: 51.81873, top: 36.58728, width: 25.73681, height: 25.8029 } },
  { asset: "stag-beetle-black", alt: "", frame: { left: 8.63189, top: 36.58728, width: 18.81753, height: 14.60608 } },
  { asset: "dragonfly-black", alt: "", frame: { left: 31.18767, top: 36.58728, width: 17.02747, height: 14.60596 } },
  { asset: "ant-black", alt: "", frame: { left: 8.65162, top: 52.11208, width: 39.56357, height: 10.52618 } },
  { asset: "protect-color", alt: "", frame: { left: 8.58107, top: 65.24234, width: 33.66521, height: 23.62953 } },
  { asset: "arfe-color", alt: "", frame: { left: 61.21618, top: 65.16759, width: 30.20276, height: 23.71555 } },
  { asset: "seagull-handwritten-black", alt: "", frame: { left: 79.09031, top: 36.58728, width: 12.3285, height: 14.68541 } },
] as const satisfies readonly PlacedLogobookImage[];

export const CLOSING_IMAGES = [
  { asset: "salamander-monochrome", alt: "", frame: { left: 8.58107, top: 70.46295, width: 12.27665, height: 10.47632 } },
  { asset: "frog-monochrome", alt: "", frame: { left: 28.20962, top: 70.50581, width: 7.96411, height: 10.45493 } },
  { asset: "chameleon-monochrome", alt: "", frame: { left: 43.67122, top: 70.48428, width: 12.65755, height: 10.47646 } },
  { asset: "stag-beetle-white", alt: "", frame: { left: 61.14858, top: 70.55099, width: 13.62593, height: 10.40975 } },
  { asset: "dragonfly-white", alt: "", frame: { left: 79.59469, top: 70.48435, width: 11.82414, height: 10.45491 } },
  { asset: "ant-white", alt: "", frame: { left: 8.58107, top: 88.20352, width: 21.23789, height: 5.66418 } },
  { asset: "protect-monochrome", alt: "", frame: { left: 33.3549, top: 83.51487, width: 14.72961, height: 10.22663 } },
  { asset: "arfe-monochrome", alt: "", frame: { left: 51.62056, top: 83.41277, width: 13.22041, height: 10.45493 } },
  { asset: "seagull-geometric-white", alt: "", frame: { left: 80.9909, top: 83.41278, width: 10.42791, height: 10.45469 } },
  { asset: "seagull-handwritten-white", alt: "", frame: { left: 68.37719, top: 83.41278, width: 9.00484, height: 10.45492 } },
] as const satisfies readonly PlacedLogobookImage[];
