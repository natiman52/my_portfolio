import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { clearApiCache, fetchPortfolio } from '../services/api'

const PortfolioContext = createContext(null)

function sortMockups(items = []) {
  return [...items].sort((a, b) => {
    const orderDiff = (Number(a.order) || 0) - (Number(b.order) || 0)
    if (orderDiff !== 0) return orderDiff
    return (Number(a.id) || 0) - (Number(b.id) || 0)
  })
}

const EMPTY_DATA = {
  about: [],
  works: [],
  skills: [],
  categories: [],
  mockups: [],
  brands: [],
  testimonials: [],
  experience: [],
}

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(EMPTY_DATA)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [ready, setReady] = useState(false)

  const load = useCallback(async ({ refresh = false } = {}) => {
    setLoading(true)
    setError('')
    if (refresh) clearApiCache()

    try {
      const payload = await fetchPortfolio()
      setData(payload)
    } catch (err) {
      setError(err.message || 'Unable to load portfolio data.')
    } finally {
      setLoading(false)
      setReady(true)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const value = useMemo(
    () => ({
      ...data,
      loading,
      error,
      ready,
      reload: () => load({ refresh: true }),
      heroMockups: sortMockups(data.mockups.filter((item) => item.placement === 'hero')),
      aboutMockups: sortMockups(data.mockups.filter((item) => item.placement === 'about')),
    }),
    [data, loading, error, ready, load],
  )

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}

export function usePortfolio() {
  const context = useContext(PortfolioContext)
  if (!context) {
    throw new Error('usePortfolio must be used within PortfolioProvider')
  }
  return context
}
