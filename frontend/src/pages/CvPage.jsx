import Seo from '../components/Seo'
import { CV } from '../data/cv'
import { SITE } from '../data/site'

export default function CvPage() {
  return (
    <div className="px-4 py-8 md:px-8">
      <Seo
        title="Curriculum Vitae"
        description={`Curriculum vitae for ${SITE.name}, ${SITE.role} based in ${CV.location}. ${CV.summary}`}
        path="/cv"
        type="profile"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ProfilePage',
              '@id': `${SITE.url}/cv#webpage`,
              url: `${SITE.url}/cv`,
              name: `Curriculum Vitae | ${SITE.name}`,
              mainEntity: { '@id': `${SITE.url}/#person` },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
                { '@type': 'ListItem', position: 2, name: 'CV', item: `${SITE.url}/cv` },
              ],
            },
          ],
        }}
      />
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex justify-end">
          <a
            href={SITE.cv}
            download="Natnael-Yazachew-CV.pdf"
            className="inline-flex items-center justify-center rounded-full bg-[#F4C430] px-5 py-2 text-sm tracking-[0.16em] text-[#2D2A33] transition hover:bg-[#FFE8A3]"
          >
            DOWNLOAD CV
          </a>
        </div>

        <article className="cv-sheet mx-auto border border-[#E6E0F0] bg-white px-6 py-10 text-[#2D2A33] shadow-[0_24px_70px_rgba(30,0,69,0.12)] sm:px-10 md:px-14 md:py-14">
          <header>
            <h1 className="text-3xl font-semibold tracking-tight text-[#330072] md:text-4xl">{CV.name}</h1>
            <p className="mt-2 text-base text-[#333]">{CV.title}</p>
            <p className="mt-2 text-sm leading-6 text-[#555]">
              {CV.location}
              <span className="px-2 text-[#999]">|</span>
              <a href={`tel:${CV.phone.replace(/\s/g, '')}`} className="hover:underline">
                {CV.phone}
              </a>
              <span className="px-2 text-[#999]">|</span>
              <a href={`mailto:${CV.email}`} className="text-[#330072] hover:text-[#5C2E9A] hover:underline">
                {CV.email}
              </a>
              <span className="px-2 text-[#999]">|</span>
              <a href={CV.github} target="_blank" rel="noreferrer" className="text-[#330072] hover:text-[#5C2E9A] hover:underline">
                GitHub
              </a>
              <span className="px-2 text-[#999]">|</span>
              <a href={CV.portfolio} target="_blank" rel="noreferrer" className="text-[#330072] hover:text-[#5C2E9A] hover:underline">
                Portfolio
              </a>
            </p>
          </header>

          <CvSection title="PROFESSIONAL SUMMARY">
            <p className="text-sm leading-7 text-[#333]">{CV.summary}</p>
          </CvSection>

          <CvSection title="EXPERIENCE & KEY PROJECTS">
            <div className="space-y-6">
              {CV.experience.map((item) => (
                <section key={item.role}>
                  <h3 className="text-sm font-semibold text-[#330072] md:text-base">{item.role}</h3>
                  {item.note ? <p className="mt-1 text-sm italic text-[#555]">{item.note}</p> : null}
                  <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-7 text-[#333]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </CvSection>

          <CvSection title="TECHNICAL SKILLS">
            <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[#333]">
              {CV.skills.map((skill) => (
                <li key={skill.label}>
                  <span className="font-semibold text-[#330072]">{skill.label}:</span> {skill.value}
                </li>
              ))}
            </ul>
          </CvSection>

          <CvSection title="EDUCATION">
            <p className="text-sm leading-7 text-[#333]">{CV.education}</p>
          </CvSection>

          <CvSection title="LANGUAGES">
            <p className="text-sm leading-7 text-[#333]">{CV.languages}</p>
          </CvSection>
        </article>
      </div>
    </div>
  )
}

function CvSection({ title, children }) {
  return (
    <section className="mt-8">
      <h2 className="border-b border-[#F4C430] pb-1 text-sm font-semibold tracking-[0.08em] text-[#330072]">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}
