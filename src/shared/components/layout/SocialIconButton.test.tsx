import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SocialIconButton } from './SocialIconButton'

describe('SocialIconButton', () => {
  it('renders a safe external link', () => {
    render(<SocialIconButton href="https://github.com/x" label="GitHub" icon="github" />)
    const link = screen.getByRole('link', { name: 'GitHub' })
    expect(link).toHaveAttribute('href', 'https://github.com/x')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('renders nothing when href is empty', () => {
    const { container } = render(<SocialIconButton href="" label="GitHub" icon="github" />)
    expect(container).toBeEmptyDOMElement()
  })
})
