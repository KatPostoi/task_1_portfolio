import type { LogobookAssetId } from './logobook.assets';

export type LogobookArtwork = { readonly asset: LogobookAssetId; readonly alt: string };
export type LogoStudy = {
  readonly id: string;
  readonly assignment: string;
  readonly caption: string;
  readonly construction: LogobookArtwork;
  readonly logo: LogobookArtwork;
  readonly mockups: readonly LogobookArtwork[];
};

export const LOGO_STUDIES = {
  "chameleon": {
    id: "chameleon",
    assignment: "Задание 1",
    caption: "Стилизация / персонаж / хамелеон",
    construction: { asset: "chameleon-construction", alt: "Построение знака: хамелеон" },
    logo: { asset: "chameleon-color", alt: "Готовый знак: хамелеон" },
    mockups: [
      { asset: "chameleon-mockup", alt: "Знак хамелеона на упаковочных пакетах" },
    ],
  },
  "salamander": {
    id: "salamander",
    assignment: "Задание 1",
    caption: "Стилизация / персонаж / саламандра",
    construction: { asset: "salamander-construction", alt: "Построение знака: саламандра" },
    logo: { asset: "salamander-color", alt: "Готовый знак: саламандра" },
    mockups: [
      { asset: "salamander-mockup", alt: "Знак саламандры на бумажном стакане" },
    ],
  },
  "frog": {
    id: "frog",
    assignment: "Задание 1",
    caption: "Стилизация / персонаж / лягушка",
    construction: { asset: "frog-construction", alt: "Построение знака: лягушка" },
    logo: { asset: "frog-color", alt: "Готовый знак: лягушка" },
    mockups: [
      { asset: "frog-mockup", alt: "Знак лягушки на банках напитка" },
    ],
  },
  "ant": {
    id: "ant",
    assignment: "Задание 1",
    caption: "Стилизация / упрощение / муравей",
    construction: { asset: "ant-construction", alt: "Построение знака: муравей" },
    logo: { asset: "ant-white", alt: "Готовый знак: муравей" },
    mockups: [
      { asset: "ant-mockup", alt: "Знак муравья на банке косметики" },
    ],
  },
  "stag-beetle": {
    id: "stag-beetle",
    assignment: "Задание 1",
    caption: "Стилизация / упрощение / жук-олень",
    construction: { asset: "stag-beetle-construction", alt: "Построение знака: жук-олень" },
    logo: { asset: "stag-beetle-white", alt: "Готовый знак: жук-олень" },
    mockups: [
      { asset: "stag-beetle-mockup", alt: "Знак жука-оленя на флаконе" },
    ],
  },
  "dragonfly": {
    id: "dragonfly",
    assignment: "Задание 1",
    caption: "Стилизация / упрощение / стрекоза",
    construction: { asset: "dragonfly-construction", alt: "Построение знака: стрекоза" },
    logo: { asset: "dragonfly-white", alt: "Готовый знак: стрекоза" },
    mockups: [
      { asset: "dragonfly-mockup", alt: "Знак стрекозы на флаконе с пипеткой" },
    ],
  },
  "arfe-logo": {
    id: "arfe-logo",
    assignment: "Задание 3",
    caption: "Геометрический логотип / бар-кафе для дизайнеров",
    construction: { asset: "arfe-construction", alt: "Построение знака: Arfe" },
    logo: { asset: "arfe-color", alt: "Готовый знак: Arfe" },
    mockups: [
      { asset: "arfe-tote-mockup", alt: "Логотип Arfe на шоппере и печатных носителях" },
      { asset: "arfe-packaging-mockup", alt: "Логотип Arfe на упаковке" },
    ],
  },
  "seagull-handwritten": {
    id: "seagull-handwritten",
    assignment: "Задание 4",
    caption: "Рукописный шрифтово-символьный логотип / чайка",
    construction: { asset: "seagull-handwritten-construction", alt: "Построение знака: рукописная «Чайка»" },
    logo: { asset: "seagull-handwritten-white", alt: "Готовый знак: рукописная «Чайка»" },
    mockups: [
      { asset: "seagull-handwritten-mockup", alt: "Рукописный логотип «Чайка» на чашке" },
    ],
  },
  "seagull-geometric": {
    id: "seagull-geometric",
    assignment: "Задание 4",
    caption: "Геометрический шрифтовой логотип / чайка",
    construction: { asset: "seagull-geometric-construction", alt: "Построение знака: геометрическая «Чайка»" },
    logo: { asset: "seagull-geometric-white", alt: "Готовый знак: геометрическая «Чайка»" },
    mockups: [
      { asset: "seagull-geometric-mockup", alt: "Геометрический логотип «Чайка» на круглой вывеске" },
    ],
  },
} as const satisfies Record<string, LogoStudy>;

export const PROTECT_ART = {
  construction: { asset: "protect-construction", alt: "Построение логотипа Protect" },
  logo: { asset: "protect-color", alt: "Зелёно-жёлтый логотип Protect" },
  mockup: { asset: "protect-mockup", alt: "Логотип Protect на туристическом рюкзаке" },
} as const satisfies Record<string, LogobookArtwork>;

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
] as const satisfies readonly LogobookArtwork[];
