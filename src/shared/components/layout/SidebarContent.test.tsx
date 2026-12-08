import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { SidebarContent } from './SidebarContent'

describe('SidebarContent', () => {
  it('marks the item matching path and hash as current', () => {
    renderWithProviders(<SidebarContent />, { route: '/#stack', locale: 'en' })
    expect(screen.getByRole('link', { name: 'Stack' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Overview' })).not.toHaveAttribute('aria-current')
  })

  it('marks Overview on the dashboard without a hash', () => {
    renderWithProviders(<SidebarContent />, { route: '/', locale: 'en' })
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute('aria-current', 'page')
  })

  it('calls onNavigate when a link is clicked', async () => {
    const onNavigate = vi.fn()
    renderWithProviders(<SidebarContent onNavigate={onNavigate} />, { locale: 'en' })
    await userEvent.click(screen.getByRole('link', { name: 'Stack' }))
    expect(onNavigate).toHaveBeenCalledOnce()
  })
})
