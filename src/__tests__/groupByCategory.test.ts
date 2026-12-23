import { describe, it, expect } from 'vitest'
import { groupByCategory } from '../utils/groupByCategory'
import type { Item } from '../types'

// Hjälpfunktion: skapar en låtsaspryl, så att varje test bara anger det som är viktigt
const makeItem = (overrides: Partial<Item>): Item => ({
  id: '1',
  title: 'Pryl',
  subtitle: '',
  category: '',
  status: 'Har',
  rating: null,
  imageUrl: '',
  notes: '',
  tags: [],
  date: null,
  createdAt: '2026-01-01',
  updatedAt: '2026-01-01',
  ...overrides,
})

describe('groupByCategory', () => {
  it('returnerar en tom lista när det inte finns några prylar', () => {
    expect(groupByCategory([])).toEqual([])
  })

  it('lägger prylar med samma kategori i samma grupp', () => {
    const jacka = makeItem({ id: '1', title: 'Jacka', category: 'Kläder' })
    const mössa = makeItem({ id: '2', title: 'Mössa', category: 'Kläder' })
    const gryta = makeItem({ id: '3', title: 'Gryta', category: 'Mat' })

    const groups = groupByCategory([jacka, gryta, mössa])

    expect(groups).toEqual([
      ['Kläder', [jacka, mössa]],
      ['Mat', [gryta]],
    ])
  })

  it('lägger prylar utan kategori i gruppen "Utan kategori"', () => {
    const pryl = makeItem({ category: '' })

    const groups = groupByCategory([pryl])

    expect(groups).toEqual([['Utan kategori', [pryl]]])
  })

  it('sorterar grundkategorierna i samma ordning som i config', () => {
    const items = [
      makeItem({ id: '1', category: 'Övrig utrustning' }),
      makeItem({ id: '2', category: 'Mat' }),
      makeItem({ id: '3', category: 'Kläder' }),
    ]

    const names = groupByCategory(items).map(([name]) => name)

    expect(names).toEqual(['Kläder', 'Mat', 'Övrig utrustning'])
  })

  it('lägger egna kategorier efter grundkategorierna, i bokstavsordning', () => {
    const items = [
      makeItem({ id: '1', category: 'Ölkylning' }),
      makeItem({ id: '2', category: 'Kläder' }),
      makeItem({ id: '3', category: 'Annat' }),
    ]

    const names = groupByCategory(items).map(([name]) => name)

    expect(names).toEqual(['Kläder', 'Annat', 'Ölkylning'])
  })
})