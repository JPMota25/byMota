import type { Localized } from '../../../shared/i18n/context'

export interface Project {
  id: string
  name: string
  description: Localized
  stack: string[]
  repoUrl?: string
  demoUrl?: string
  /** Screenshot shown at the top of the card (https only; its host must be in the CSP img-src). */
  previewUrl?: string
  /** true = the demo can be opened in an iframe inside the portfolio (its domain must be in the CSP frame-src in vercel.json). */
  embeddable: boolean
}
