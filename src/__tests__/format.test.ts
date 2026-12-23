import { describe, it, expect } from 'vitest'
import { capitalize } from '../utils/format'

describe('capitalize', () => {
  it('gör första bokstaven stor', () => {
    expect(capitalize('vandring')).toBe('Vandring')
  })

  it('lämnar ett ord som redan har stor bokstav oförändrat', () => {
    expect(capitalize('Vandring')).toBe('Vandring')
  })

  it('hanterar svenska bokstäver', () => {
    expect(capitalize('övrigt')).toBe('Övrigt')
  })

  it('returnerar en tom sträng för en tom sträng', () => {
    expect(capitalize('')).toBe('')
  })
})