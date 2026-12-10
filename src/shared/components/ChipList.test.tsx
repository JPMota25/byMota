import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ChipList } from './ChipList'

describe('ChipList', () => {
  it('renders a named list with one item per chip', () => {
    render(<ChipList items={['React', 'TypeScript']} label="Stack" />)
    expect(screen.getByRole('list', { name: 'Stack' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('uses the list tone unless the item sets its own', () => {
    render(<ChipList tone="muted" items={['RabbitMQ', { label: 'C#', tone: 'primary' }]} />)
    expect(screen.getByText('RabbitMQ')).toHaveAttribute('data-tone', 'muted')
    expect(screen.getByText('RabbitMQ')).toHaveClass('text-muted')
    expect(screen.getByText('C#')).toHaveAttribute('data-tone', 'primary')
    expect(screen.getByText('C#')).toHaveClass('bg-primary-soft', 'text-primary')
  })

  it('applies the size classes', () => {
    render(<ChipList items={['.NET']} size="sm" />)
    expect(screen.getByText('.NET')).toHaveClass('h-7', 'font-mono')
  })
})
