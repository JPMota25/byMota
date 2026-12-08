import { render, screen } from '@testing-library/react'
import ScienceOutlined from '@mui/icons-material/ScienceOutlined'
import { describe, expect, it } from 'vitest'
import { DashboardCard } from './DashboardCard'

describe('DashboardCard', () => {
  it('renders the title as a heading, the action, the body and the anchor id', () => {
    render(
      <DashboardCard id="stack" title="Stack" icon={ScienceOutlined} action={<button>more</button>}>
        body
      </DashboardCard>,
    )
    expect(screen.getByRole('heading', { level: 2, name: 'Stack' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'more' })).toBeInTheDocument()
    expect(screen.getByText('body')).toBeInTheDocument()
    expect(document.getElementById('stack')).toBeInTheDocument()
  })

  it('omits the header without a title', () => {
    const { container } = render(<DashboardCard>body</DashboardCard>)
    expect(container.querySelector('header')).toBeNull()
  })

  it.each([
    ['default', 'border-line', 'p-5'],
    ['highlight', 'border-primary/40', 'p-5'],
    ['compact', 'border-line', 'p-4'],
  ] as const)('applies the %s variant', (variant, cardClass, bodyClass) => {
    const { container } = render(
      <DashboardCard title="Title" variant={variant}>
        body
      </DashboardCard>,
    )
    const card = container.querySelector('section')
    expect(card).toHaveAttribute('data-variant', variant)
    expect(card).toHaveClass(cardClass)
    expect(screen.getByText('body')).toHaveClass(bodyClass)
  })
})
