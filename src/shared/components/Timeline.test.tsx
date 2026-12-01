import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Timeline } from './Timeline'
import { TimelineItem } from './TimelineItem'

describe('Timeline', () => {
  it('renders an ordered list with highlighted and regular items', () => {
    render(
      <Timeline>
        <TimelineItem isHighlighted>current job</TimelineItem>
        <TimelineItem>previous job</TimelineItem>
      </Timeline>,
    )
    const [current, previous] = screen.getAllByRole('listitem')
    expect(screen.getByRole('list').tagName).toBe('OL')
    expect(current).toHaveTextContent('current job')
    expect(current.querySelector('[data-highlighted]')).toHaveAttribute('data-highlighted', 'true')
    expect(previous.querySelector('[data-highlighted]')).toHaveAttribute('data-highlighted', 'false')
  })
})
