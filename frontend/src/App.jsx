import { lazy, Suspense, useEffect, useState } from 'react'
import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import ErrorState from './components/ErrorState'
import Layout from './components/Layout'
import SplashScreen from './components/SplashScreen'
import { usePortfolio } from './context/PortfolioContext'

const HomePage = lazy(() => import('./pages/HomePage'))
const CvPage = lazy(() => import('./pages/CvPage'))

function PageFallback() {
  return <div className="mx-auto my-24 h-64 max-w-5xl animate-pulse rounded-3xl bg-[#1E0045]" />
}

function HashRedirect({ to }) {
  return <Navigate to={to} replace />
}

function WorkIdRedirect() {
  const { id } = useParams()
  return <Navigate to={`/#work-${id}`} replace />
}

export default function App() {
  const { loading, error, ready, reload } = usePortfolio()
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    if (!ready || loading) return undefined
    const timer = window.setTimeout(() => setShowSplash(false), error ? 0 : 450)
    return () => window.clearTimeout(timer)
  }, [ready, loading, error])

  if (showSplash || loading) {
    return <SplashScreen error={error} onRetry={reload} />
  }

  if (error) {
    return (
      <div className="site-shell min-h-screen">
        <ErrorState message={error} onRetry={reload} />
      </div>
    )
  }

  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<HashRedirect to="/#work" />} />
          <Route path="/work/:id" element={<WorkIdRedirect />} />
          <Route path="/about" element={<HashRedirect to="/#about" />} />
          <Route path="/contact" element={<HashRedirect to="/#contact" />} />
          <Route path="/cv" element={<CvPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
