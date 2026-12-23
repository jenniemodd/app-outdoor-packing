import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import ItemsPage from '../pages/ItemsPage'
import type { Item } from '../types'

const makeItem = (overrides: Partial<Item>): Item => ({
  id: '1', title: 'Pryl', subtitle: '', category: '', status: 'Har',
  rating: null, imageUrl: '', notes: '', tags: [], date: null,
  createdAt: '2026-01-01', updatedAt: '2026-01-01',
  ...overrides,
})

const renderPage = () =>
  render(
    <MemoryRouter>
      <ItemsPage />
    </MemoryRouter>,
  )

describe('ItemsPage', () => {
  beforeEach(() => {
    localStorage.clear()

      it('visar ett begripligt fel när servern svarar med HTML i stället för JSON', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: async () => {
          throw new SyntaxError("Unexpected token '<', \"<!DOCTYPE \"... is not valid JSON")
        },
      }),
    )

    renderPage()

    expect(
      await screen.findByText('Kunde inte hämta packlistan: Servern svarade med fel (500)'),
    ).toBeInTheDocument()
  })

  it('visar ett fel även när felsvaret saknar message', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
        json: async () => ({}),
      }),
    )

    renderPage()

    expect(
      await screen.findByText('Kunde inte hämta packlistan: Servern svarade med fel (503)'),
    ).toBeInTheDocument()
  })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('hämtar prylar från API:t och visar dem', async () => {
    const items = [
      makeItem({ id: '1', title: 'Jacka', category: 'Kläder' }),
      makeItem({ id: '2', title: 'Gryta', category: 'Mat' }),
    ]
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => items,
    })
    vi.stubGlobal('fetch', fetchMock)

    renderPage()

    expect(await screen.findByText('Jacka')).toBeInTheDocument()
    expect(screen.getByText('Gryta')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalled()
  })

  it('visar ett felmeddelande när API:t svarar med fel', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: async () => ({ message: 'Serverfel' }),
      }),
    )

    renderPage()

    expect(
      await screen.findByText('Kunde inte hämta packlistan: Serverfel'),
    ).toBeInTheDocument()
  })
})