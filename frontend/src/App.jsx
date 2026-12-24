import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/Layout'

const HomePage = lazy(() => import('./pages/HomePage'))
const CvPage = lazy(() => import('./pages/CvPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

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
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
