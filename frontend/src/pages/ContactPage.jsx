import ContactSection from '../components/ContactSection'
import Seo from '../components/Seo'
import SkillsCarousel from '../components/SkillsCarousel'
import { usePortfolio } from '../context/PortfolioContext'

export default function ContactPage() {
  const { skills } = usePortfolio()

  return (
    <>
      <Seo
        title="Contact"
        description="Get in touch with Natnael Yazachew for collaborations, freelance work, or a friendly conversation."
        path="/contact"
      />
      <SkillsCarousel skills={skills} />
      <ContactSection />
    </>
  )
}
