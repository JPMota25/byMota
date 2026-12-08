import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../../../test/renderWithProviders'
import { ProfileCard } from './ProfileCard'

describe('ProfileCard', () => {
  afterEach(() => vi.restoreAllMocks())

  it('scrolls to the contact card on every click of the contact button', async () => {
    const scrollIntoView = vi.fn()
    Element.prototype.scrollIntoView = scrollIntoView
    renderWithProviders(
      <>
        <ProfileCard />
        <section id="contact" />
      </>,
      { locale: 'en' },
    )

    const button = screen.getByRole('button', { name: /get in touch/i })
    await userEvent.click(button)
    await userEvent.click(button)

    expect(scrollIntoView).toHaveBeenCalledTimes(2)
    expect(scrollIntoView.mock.contexts[0]).toHaveProperty('id', 'contact')
  })
})
