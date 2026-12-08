import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders'
import { Breadcrumb } from './Breadcrumb'

describe('Breadcrumb', () => {
  it.each([
    ['/', 'Overview'],
    ['/labs', 'Labs'],
    ['/missing', 'Page not found'],
  ])('shows the page title for %s', (route, title) => {
    renderWithProviders(<Breadcrumb />, { route, locale: 'en' })
    expect(screen.getByText(title)).toBeInTheDocument()
  })
})
