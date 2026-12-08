import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/renderWithProviders'
import { useLocale } from '../i18n/useLocale'
import { LanguageToggle } from './LanguageToggle'

function ThemeLabel() {
  const { t } = useLocale()
  return <p>{t.topbar.toggleTheme}</p>
}

describe('LanguageToggle', () => {
  it('switches the UI language', async () => {
    renderWithProviders(
      <>
        <LanguageToggle />
        <ThemeLabel />
      </>,
      { locale: 'pt' },
    )
    expect(screen.getByText('Alternar tema')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'en' }))

    expect(screen.getByText('Toggle theme')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'en' })).toHaveAttribute('aria-pressed', 'true')
  })
})
