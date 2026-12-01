import type { Localized } from '../../../shared/i18n/context'
import type { Experience, Stat } from './types'

/** Both languages are filled in. */
export function isLocalizedFilled(value: Localized): boolean {
  return value.pt.trim().length > 0 && value.en.trim().length > 0
}

/** Accepts https URLs only (blocks javascript:, data:, etc. in hrefs). */
export function isSafeUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function isValidStat(stat: Stat): boolean {
  return stat.value.trim().length > 0 && isLocalizedFilled(stat.label)
}

/** Sorted experiences: current first, then array order. */
export function sortExperiences(items: Experience[]): Experience[] {
  return [...items].sort((a, b) => Number(b.current) - Number(a.current))
}
