import { useEffect, useState } from 'react'
import { API_URL } from '../config'
import type { Item } from '../types'

// Hämtar EN pryl. id kommer från useParams, som kan vara undefined enligt TypeScript
const useItem = (id: string | undefined) => {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [item, setItem] = useState<Item | null>(null)

  useEffect(() => {
    const fetchItem = async () => {
      setIsLoading(true)
      setError('')
      try {
            const response = await fetch(`${API_URL}/${id}`)

        if (!response.ok) {
          const data = await response.json().catch(() => null)
          setError(
            response.status === 404
              ? 'Prylen hittades inte'
              : data?.message || `Servern svarade med fel (${response.status})`,
          )
          return
        }

        const data = await response.json()
        setItem(data)
        
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Okänt fel')
      } finally {
        setIsLoading(false)
      }
    }

    fetchItem()
  }, [id])

  return { item, isLoading, error }
}

export default useItem