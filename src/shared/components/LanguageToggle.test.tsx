import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/renderWithProviders'
import { useLocale } from '../i18n/useLocale'
import { LanguageToggle } from './LanguageToggle'

function OverviewLabel() {
  const { t } = useLocale()
  return <p>{t.nav.overview}</p>
}

describe('LanguageToggle', () => {
  it('switches the UI language', async () => {
    renderWithProviders(
      <>
        <LanguageToggle />
        <OverviewLabel />
      </>,
      { locale: 'pt' },
    )
    expect(screen.getByText('Visão geral')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'en' }))

    expect(screen.getByText('Overview')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'en' })).toHaveAttribute('aria-pressed', 'true')
  })
})
