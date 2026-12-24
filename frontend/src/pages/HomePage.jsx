import { useEffect } from 'react'
import AboutSection from '../components/AboutSection'
import ContactSection from '../components/ContactSection'
import Hero from '../components/Hero'
import Seo from '../components/Seo'
import SkillsCarousel from '../components/SkillsCarousel'
import WorkSection from '../components/WorkSection'
import { usePortfolio } from '../context/PortfolioContext'
import { SITE } from '../data/site'

export default function HomePage() {
  const { about, works, skills, categories, heroMockups, aboutMockups, loading } = usePortfolio()
  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace('#', '')
      if (!id) return
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const timer = window.setTimeout(scrollToHash, 80)
    window.addEventListener('hashchange', scrollToHash)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('hashchange', scrollToHash)
    }
  }, [loading])

  return (
    <>
      <Seo
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: SITE.name,
          url: SITE.url,
          email: SITE.email,
          jobTitle: SITE.role,
          sameAs: [SITE.github],
        }}
      />
      <Hero mockups={heroMockups} loading={loading} />
      <AboutSection about={about} mockups={aboutMockups} />
      <WorkSection works={works} categories={categories} loading={loading} />
      <SkillsCarousel skills={skills} />
      <ContactSection />
    </>
  )
}
