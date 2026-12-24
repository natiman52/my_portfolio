import { useEffect, useMemo } from 'react'
import AboutSection from '../components/AboutSection'
import ContactSection from '../components/ContactSection'
import Hero from '../components/Hero'
import Seo from '../components/Seo'
import SkillsCarousel from '../components/SkillsCarousel'
import WorkSection from '../components/WorkSection'
import { usePortfolio } from '../context/PortfolioContext'
import { CV } from '../data/cv'
import { SITE } from '../data/site'

export default function HomePage() {
  const { about, works, skills, categories, heroMockups, aboutMockups, loading, error, reload } = usePortfolio()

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

  const jsonLd = useMemo(() => {
    const person = {
      '@type': 'Person',
      '@id': `${SITE.url}/#person`,
      name: SITE.name,
      alternateName: 'Natanael Yazachew',
      url: `${SITE.url}/`,
      image: `${SITE.url}/og-image.png`,
      email: `mailto:${SITE.email}`,
      jobTitle: SITE.role,
      description: CV.summary,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Addis Ababa',
        addressCountry: 'ET',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Addis Ababa University',
      },
      knowsAbout: [
        'Python',
        'Django',
        'Django REST Framework',
        'JavaScript',
        'TypeScript',
        'React',
        'Next.js',
        'HTMX',
        'TailwindCSS',
        'MySQL',
        'Pandas',
        'Celery',
        'Docker',
        'Linux VPS',
        'Nginx',
        'Telegram Mini Apps',
        'Role-Based Access Control',
        'Offline-First Synchronization',
      ],
      sameAs: [SITE.github],
    }

    const webpage = {
      '@type': 'ProfilePage',
      '@id': `${SITE.url}/#webpage`,
      url: `${SITE.url}/`,
      name: SITE.title,
      description: SITE.description,
      isPartOf: { '@id': `${SITE.url}/#website` },
      mainEntity: { '@id': `${SITE.url}/#person` },
      inLanguage: 'en-US',
    }

    const faq = {
      '@type': 'FAQPage',
      '@id': `${SITE.url}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What technologies does Natnael Yazachew specialize in?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Natnael Yazachew specializes in Python, Django, Django REST Framework, React, Next.js, JavaScript/TypeScript, HTMX, TailwindCSS, MySQL, Pandas, Celery, WebSockets, Docker, Linux VPS administration, and Nginx.',
          },
        },
        {
          '@type': 'Question',
          name: 'What kind of systems has Natnael Yazachew built?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'He has built a containerized Telegram Channel Ad Marketplace Mini App scaling to ~130,000 monthly visits, a role-based HR and ERP workflow system supporting 80 customers and 26 staff accounts, and an offline-capable desktop POS and inventory synchronization system.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where is Natnael Yazachew based and how can he be contacted?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `He is based in Addis Ababa, Ethiopia, and can be reached via email at ${SITE.email} or on GitHub at ${SITE.github}.`,
          },
        },
      ],
    }

    const graph = [person, webpage, faq]

    if (works.length > 0) {
      graph.push({
        '@type': 'ItemList',
        '@id': `${SITE.url}/#works`,
        name: 'Featured Projects by Natnael Yazachew',
        itemListElement: works.map((work, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: work.title,
            description: work.description,
            url: work.projectLink || work.codeLink || `${SITE.url}/#work-${work.id}`,
            applicationCategory: 'WebApplication',
            author: { '@id': `${SITE.url}/#person` },
          },
        })),
      })
    }

    return {
      '@context': 'https://schema.org',
      '@graph': graph,
    }
  }, [works])

  return (
    <>
      <Seo path="/" jsonLd={jsonLd} />
      <Hero mockups={heroMockups} loading={loading} />
      <AboutSection about={about} mockups={aboutMockups} />
      <WorkSection works={works} categories={categories} loading={loading} error={error} onRetry={reload} />
      <SkillsCarousel skills={skills} />
      <ContactSection />
    </>
  )
}
