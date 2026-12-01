import type { ReactElement } from 'react'
import { MemoryRouter } from 'react-router'
import { render } from '@testing-library/react'
import { ThemeProvider } from '@mui/material/styles'
import type { Locale } from '../shared/i18n/context'
import { LocaleProvider } from '../shared/i18n/LocaleProvider'
import { theme } from '../shared/theme/theme'

interface RenderOptions {
  /** Initial URL, e.g. `/labs` or `/#stack`. */
  route?: string
  locale?: Locale
}

/** Renders `ui` inside the app providers (theme, locale, router). */
export function renderWithProviders(ui: ReactElement, { route = '/', locale = 'pt' }: RenderOptions = {}) {
  localStorage.setItem('bymota-locale', locale)

  return render(
    <ThemeProvider theme={theme} defaultMode="dark">
      <LocaleProvider>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </LocaleProvider>
    </ThemeProvider>,
  )
}
