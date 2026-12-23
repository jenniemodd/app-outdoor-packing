import { describe, it, expect } from 'vitest'
import { capitalize } from '../utils/format'

describe('capitalize', () => {
  it('gör första bokstaven stor', () => {
    expect(capitalize('vandring')).toBe('Vandring')
  })
})