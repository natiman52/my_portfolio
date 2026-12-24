import { Link, useParams } from 'react-router-dom'
import ErrorState from '../components/ErrorState'
import Seo from '../components/Seo'
import { WorkCard } from '../components/WorkSection'
import { usePortfolio } from '../context/PortfolioContext'
import { mediaUrl } from '../services/api'

export default function WorkDetailPage() {
  const { id } = useParams()
  const { works, loading } = usePortfolio()
  const work = works.find((item) => String(item.id) === String(id))

  if (loading) {
    return <div className="mx-auto my-20 h-80 max-w-6xl animate-pulse rounded-[28px] bg-[#E6E0F0]" />
  }

  if (!work) {
    return <ErrorState message="This project could not be found." />
  }

  return (
    <div className="px-5 py-12 md:px-8">
      <Seo
        title={work.title}
        description={work.description}
        path={`/work/${work.id}`}
        image={mediaUrl(work.image)}
        type="article"
      />
      <div className="mx-auto max-w-6xl">
        <Link to="/work" className="text-sm tracking-[0.18em] text-[#F8F5FF] hover:text-[#F4C430]">
          ← BACK TO WORK
        </Link>
        <div className="mt-8">
          <WorkCard work={work} />
        </div>
      </div>
    </div>
  )
}
