import AboutSection from '../components/AboutSection'
import Seo from '../components/Seo'
import { usePortfolio } from '../context/PortfolioContext'

export default function AboutPage() {
  const { about, aboutMockups } = usePortfolio()

  return (
    <>
      <Seo
        title="About"
        description="Learn about Natnael Yazachew, a full stack developer building modern digital systems and interfaces."
        path="/about"
      />
      <AboutSection about={about} mockups={aboutMockups} compact />
    </>
  )
}
