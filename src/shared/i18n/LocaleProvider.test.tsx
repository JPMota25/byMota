import type { ReactNode } from 'react'
import { act, render, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LocaleProvider } from './LocaleProvider'
import { useLocale } from './useLocale'

function wrapper({ children }: { children: ReactNode }) {
  return <LocaleProvider>{children}</LocaleProvider>
}

describe('LocaleProvider', () => {
  afterEach(() => vi.restoreAllMocks())

  it('uses the locale saved in localStorage', () => {
    localStorage.setItem('bymota-locale', 'en')
    const { result } = renderHook(() => useLocale(), { wrapper })
    expect(result.current.locale).toBe('en')
    expect(result.current.t.topbar.toggleTheme).toBe('Toggle theme')
  })

  it('falls back to Portuguese for a pt browser when nothing is saved', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('pt-BR')
    const { result } = renderHook(() => useLocale(), { wrapper })
    expect(result.current.locale).toBe('pt')
  })

  it('falls back to English for other browser languages', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('de-DE')
    const { result } = renderHook(() => useLocale(), { wrapper })
    expect(result.current.locale).toBe('en')
  })

  it('setLocale switches the dictionary, persists it and updates <html lang>', () => {
    localStorage.setItem('bymota-locale', 'pt')
    const { result } = renderHook(() => useLocale(), { wrapper })
    expect(document.documentElement.lang).toBe('pt-BR')

    act(() => result.current.setLocale('en'))

    expect(result.current.t.topbar.toggleTheme).toBe('Toggle theme')
    expect(localStorage.getItem('bymota-locale')).toBe('en')
    expect(document.documentElement.lang).toBe('en')
  })

  it('l() resolves a { pt, en } field to the current locale', () => {
    localStorage.setItem('bymota-locale', 'en')
    const { result } = renderHook(() => useLocale(), { wrapper })
    expect(result.current.l({ pt: 'Olá', en: 'Hello' })).toBe('Hello')
  })

  it('useLocale throws outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    function Orphan() {
      useLocale()
      return null
    }
    expect(() => render(<Orphan />)).toThrow('useLocale must be used within <LocaleProvider>')
  })
})
