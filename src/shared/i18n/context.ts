import { createContext } from 'react'
import type { Dictionary } from './pt'

export type Locale = 'pt' | 'en'

/** Translated content text (used in the pages' data.ts files). */
export type Localized = Record<Locale, string>

export interface LocaleContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Dictionary
  /** Resolves a { pt, en } field to the current locale. */
  l: (value: Localized) => string
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)
