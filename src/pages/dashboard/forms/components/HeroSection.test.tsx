import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../../../test/renderWithProviders'
import { HeroSection } from './HeroSection'

describe('HeroSection', () => {
  afterEach(() => vi.restoreAllMocks())

  it('scrolls to the contact section on every click of the contact button', async () => {
    const scrollIntoView = vi.fn()
    Element.prototype.scrollIntoView = scrollIntoView
    renderWithProviders(
      <>
        <HeroSection />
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

  it('draws the trailing "+" of a stat in the accent color', () => {
    renderWithProviders(<HeroSection />, { locale: 'en' })
    const stats = screen.getByRole('list', { name: 'Numbers' })
    const plus = Array.from(stats.querySelectorAll('span')).filter((span) => span.textContent === '+')
    expect(plus.length).toBeGreaterThan(0)
    plus.forEach((span) => expect(span).toHaveClass('text-primary'))
  })
})
