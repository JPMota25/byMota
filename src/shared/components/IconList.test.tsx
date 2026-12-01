import { render, screen } from '@testing-library/react'
import ScienceOutlined from '@mui/icons-material/ScienceOutlined'
import { describe, expect, it } from 'vitest'
import { IconList, type IconListVariant } from './IconList'

const items = [
  { id: 'access', icon: ScienceOutlined, title: 'Access control', description: 'Turnstiles' },
  { id: 'stock', icon: ScienceOutlined, title: 'Inventory' },
]

describe('IconList', () => {
  it.each<IconListVariant>(['badge', 'plain', 'node'])('renders icon, title and optional description (%s)', (variant) => {
    render(<IconList items={items} variant={variant} />)
    const [withDescription, withoutDescription] = screen.getAllByRole('listitem')
    expect(withDescription.querySelector('svg')).toBeInTheDocument()
    expect(withDescription).toHaveTextContent('Access control')
    expect(withDescription).toHaveTextContent('Turnstiles')
    expect(withoutDescription.querySelectorAll('p')).toHaveLength(1)
  })

  it('truncates text in the node variant', () => {
    render(<IconList items={items} variant="node" />)
    expect(screen.getByText('Access control')).toHaveClass('truncate')
  })
})
