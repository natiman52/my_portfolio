import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFoundPage() {
  return (
    <div className="grid min-h-[60vh] place-items-center px-5 text-center">
      <Seo title="Page not found" description="The page you requested does not exist." path="/404" noindex />
      <div>
        <p className="serif text-6xl text-[#F8F5FF]">404</p>
        <p className="mt-4 text-[#E6E0F0]">This page is not part of the portfolio.</p>
        <Link to="/" className="mt-6 inline-block text-sm tracking-[0.18em] text-[#F8F5FF] hover:text-[#F4C430]">
          RETURN HOME
        </Link>
      </div>
    </div>
  )
}
