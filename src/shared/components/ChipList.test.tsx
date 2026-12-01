import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ChipList } from './ChipList'

const chip = (label: string) => screen.getByText(label).closest('.MuiChip-root')

describe('ChipList', () => {
  it('renders one chip per item', () => {
    render(<ChipList items={['React', 'TypeScript']} />)
    expect(chip('React')).toBeInTheDocument()
    expect(chip('TypeScript')).toBeInTheDocument()
  })

  it('uses the list tone unless the item sets its own', () => {
    render(<ChipList tone="muted" items={['RabbitMQ', { label: 'C#', tone: 'primary' }]} />)
    expect(chip('RabbitMQ')).toHaveClass('MuiChip-outlined', 'text-muted')
    expect(chip('C#')).toHaveClass('MuiChip-filled', 'text-primary')
  })

  it('applies monospace text when isMono is set', () => {
    render(<ChipList items={['.NET']} isMono />)
    expect(chip('.NET')).toHaveClass('font-mono')
  })
})
