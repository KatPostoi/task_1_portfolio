export type ProjectMetadata = {
  readonly title: string;
  readonly path: `/projects/${string}`;
  readonly year: number;
  readonly isDateApproximate: boolean;
  readonly description: string;
};

export const PROJECTS = {
  'nebons-007': {
    title: 'Проект «Nebons.007»',
    path: '/projects/nebons-007',
    year: 2024,
    isDateApproximate: false,
    description: 'Ребрендинг компании Nebons.007 и редизайн интерфейса — проект Екатерины Постой.',
  },
  brrro: {
    title: 'Проект «BRRRO»',
    path: '/projects/brrro',
    year: 2024,
    isDateApproximate: true,
    description: 'Проект «BRRRO» в портфолио Екатерины Постой. Подробное описание готовится.',
  },
  logobook: {
    title: 'Проект «Логобук»',
    path: '/projects/logobook',
    year: 2025,
    isDateApproximate: true,
    description: 'Коллекция логотипов и эмблем Екатерины Постой: стилизации животных, Protect, Arfe и два варианта логотипа «Чайка».',
  },
  guideline: {
    title: 'Проект «Гайдлайн»',
    path: '/projects/guideline',
    year: 2025,
    isDateApproximate: true,
    description: 'Гайдлайн студии «ЛОГОПЕДиЯ»: логотип, фирменные цвета и типографика, оформление носителей и веб-дизайн.',
  },
  logopediya: {
    title: 'Проект «ЛОГОПЕДиЯ»',
    path: '/projects/logopediya',
    year: 2026,
    isDateApproximate: false,
    description: 'Айдентика, брендбук и веб-сайт образовательной студии «ЛОГОПЕДиЯ» — проект Екатерины Постой.',
  },
} as const satisfies Record<string, ProjectMetadata>;

export type ProjectId = keyof typeof PROJECTS;

export const PROJECT_ORDER = ['nebons-007', 'brrro', 'logobook', 'guideline', 'logopediya'] as const satisfies readonly ProjectId[];
