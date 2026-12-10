export const HOME_SECTION_IDS = { about: 'about', projects: 'projects', contacts: 'contacts' } as const;

export const NAVIGATION_LINKS = [
  { label: 'Обо мне', href: `/#${HOME_SECTION_IDS.about}` },
  { label: 'Проекты', href: `/#${HOME_SECTION_IDS.projects}` },
  { label: 'Контакты', href: `/#${HOME_SECTION_IDS.contacts}` },
] as const;
