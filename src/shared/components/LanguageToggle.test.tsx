import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/renderWithProviders'
import { useLocale } from '../i18n/useLocale'
import { LanguageToggle } from './LanguageToggle'

function HomeLabel() {
  const { t } = useLocale()
  return <p>{t.topbar.home}</p>
}

describe('LanguageToggle', () => {
  it('switches the UI language', async () => {
    renderWithProviders(
      <>
        <LanguageToggle />
        <HomeLabel />
      </>,
      { locale: 'pt' },
    )
    expect(screen.getByText('byMota, início')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'en' }))

    expect(screen.getByText('byMota, home')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'en' })).toHaveAttribute('aria-pressed', 'true')
  })
})
