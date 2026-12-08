import { describe, expect, it } from 'vitest'
import { en } from './en'
import { pt } from './pt'

/** Flattens nested entries: { topbar: { home: 'x' } } → [['topbar.home', 'x']]. */
function entries(value: object, prefix = ''): [string, unknown][] {
  return Object.entries(value).flatMap(([key, child]): [string, unknown][] =>
    typeof child === 'object' && child !== null ? entries(child, `${prefix}${key}.`) : [[`${prefix}${key}`, child]],
  )
}

const keys = (value: object) => entries(value).map(([path]) => path).sort()

describe('dictionaries', () => {
  it('pt and en have exactly the same keys', () => {
    expect(keys(en)).toEqual(keys(pt))
  })

  it.each([
    ['pt', pt],
    ['en', en],
  ])('%s has no empty translations', (_, dictionary) => {
    const empty = entries(dictionary).filter(([, text]) => typeof text !== 'string' || text.trim() === '')
    expect(empty).toEqual([])
  })
})
