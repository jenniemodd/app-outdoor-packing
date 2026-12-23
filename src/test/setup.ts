import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Städa bort renderade komponenter efter varje test
afterEach(() => {
  cleanup()
})