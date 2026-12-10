export const paths = {
  dashboard: '/',
  labs: '/labs',
} as const

/** Anchor ids of the home sections (used by the top bar and in-page links). */
export const sections = {
  architecture: 'architecture',
  modules: 'modules',
  experience: 'experience',
  labs: 'labs',
  contact: 'contact',
} as const

export type SectionId = (typeof sections)[keyof typeof sections]
