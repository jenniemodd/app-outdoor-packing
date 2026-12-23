import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import ItemList from '../components/ItemList'
import type { Item } from '../types'

const makeItem = (overrides: Partial<Item>): Item => ({
  id: '1', title: 'Pryl', subtitle: '', category: '', status: 'Har',
  rating: null, imageUrl: '', notes: '', tags: [], date: null,
  createdAt: '2026-01-01', updatedAt: '2026-01-01',
  ...overrides,
})

const items = [
  makeItem({ id: '1', title: 'Jacka', category: 'Kläder', status: 'Packad' }),
  makeItem({ id: '2', title: 'Mössa', category: 'Kläder', status: 'Har' }),
  makeItem({ id: '3', title: 'Gryta', category: 'Mat', status: 'Att skaffa' }),
]

describe('ItemList', () => {
  it('visar prylarna grupperade per kategori med antal packade', () => {
    render(
      <MemoryRouter>
        <ItemList items={items} isLoading={false} error="" onStatusChange={vi.fn()} />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: /Kläder/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Mat/ })).toBeInTheDocument()
    expect(screen.getByText('1 av 2')).toBeInTheDocument()
    expect(screen.getByText('0 av 1')).toBeInTheDocument()
  })

  it('anropar onStatusChange med rätt pryl och status vid klick', async () => {
    const user = userEvent.setup()
    const onStatusChange = vi.fn()

    render(
      <MemoryRouter>
        <ItemList items={items} isLoading={false} error="" onStatusChange={onStatusChange} />
      </MemoryRouter>,
    )

    const picker = screen.getByRole('group', { name: 'Status för Mössa' })
    await user.click(within(picker).getByRole('radio', { name: 'Packad' }))

    expect(onStatusChange).toHaveBeenCalledWith(items[1], 'Packad')
  })
})