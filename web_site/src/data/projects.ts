export type ProjectMetadata = {
  readonly title: string;
  readonly path: `/projects/${string}`;
  readonly year: number;
  readonly isDateApproximate: boolean;
  readonly description: string;
  readonly tags: readonly string[];
};

export const PROJECTS = {
  'nebons-007': {
    tags: ['Redisign', 'Logo', 'UX/UI', 'Illustration', '2023'],
    title: 'Проект «Nebons.007»',
    path: '/projects/nebons-007',
    year: 2024,
    isDateApproximate: false,
    description: 'Ребрендинг компании Nebons.007 и редизайн интерфейса — проект Екатерины Постой.',
  },
  brrro: {
    tags: ['Redisign', 'UX/UI', 'Animation', 'Icon', '2024'],
    title: 'Проект «BRRRO»',
    path: '/projects/brrro',
    year: 2024,
    isDateApproximate: true,
    description: 'Редизайн сайта BRRRO: каталог амуниции для собак, выразительная графика, анимация и иконки — проект Екатерины Постой.',
  },
  logobook: {
    tags: ['Graphic design', 'Logo', 'Target audience', 'Mockup', '2024'],
    title: 'Проект «Логобук»',
    path: '/projects/logobook',
    year: 2025,
    isDateApproximate: true,
    description: 'Коллекция логотипов и эмблем Екатерины Постой: стилизации животных, Protect, Arfe и два варианта логотипа «Чайка».',
  },
  guideline: {
    tags: ['Graphic design', 'Logo', 'Identity', 'Social media', '2025'],
    title: 'Проект «Гайдлайн»',
    path: '/projects/guideline',
    year: 2025,
    isDateApproximate: true,
    description: 'Гайдлайн студии «ЛОГОПЕДиЯ»: логотип, фирменные цвета и типографика, оформление носителей и веб-дизайн.',
  },
  logopediya: {
    tags: ['UX/UI', 'Information technology', 'Website', 'Prototype', '2026'],
    title: 'Проект «ЛОГОПЕДиЯ»',
    path: '/projects/logopediya',
    year: 2026,
    isDateApproximate: false,
    description: 'UX/UI-дизайн сайта студии «ЛОГОПЕДиЯ»: страницы занятий, запись на урок, состояния интерфейса и дизайн-система — проект Екатерины Постой.',
  },
} as const satisfies Record<string, ProjectMetadata>;

export type ProjectId = keyof typeof PROJECTS;

export const PROJECT_ORDER = ['nebons-007', 'brrro', 'logobook', 'guideline', 'logopediya'] as const satisfies readonly ProjectId[];
