import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { ActionButton } from './ActionButton'

describe('ActionButton', () => {
  it('opens href links in a new tab without leaking the opener', () => {
    render(<ActionButton href="https://example.com">site</ActionButton>)
    const link = screen.getByRole('link', { name: 'site' })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('keeps mailto links in the same tab', () => {
    render(
      <ActionButton href="mailto:me@example.com" isExternal={false}>
        mail
      </ActionButton>,
    )
    expect(screen.getByRole('link', { name: 'mail' })).not.toHaveAttribute('target')
  })

  it('renders a router link for `to`', () => {
    render(
      <MemoryRouter>
        <ActionButton to="/labs">labs</ActionButton>
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'labs' })).toHaveAttribute('href', '/labs')
  })

  it('renders a button for `onClick` and applies the variant', async () => {
    const handleClick = vi.fn()
    render(
      <ActionButton onClick={handleClick} variant="outline">
        go
      </ActionButton>,
    )
    const button = screen.getByRole('button', { name: 'go' })
    expect(button).toHaveClass('border-line-strong')
    await userEvent.click(button)
    expect(handleClick).toHaveBeenCalledOnce()
  })
})
