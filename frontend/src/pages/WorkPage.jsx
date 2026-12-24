import Seo from '../components/Seo'
import WorkSection from '../components/WorkSection'
import { usePortfolio } from '../context/PortfolioContext'

export default function WorkPage() {
  const { works, categories, loading } = usePortfolio()

  return (
    <>
      <Seo
        title="Featured Work"
        description="Selected web, design, and systems projects by Natnael Yazachew."
        path="/work"
      />
      <WorkSection works={works} categories={categories} loading={loading} />
    </>
  )
}
