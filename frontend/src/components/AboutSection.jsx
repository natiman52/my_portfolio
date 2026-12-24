import { ABOUT_COPY } from '../data/site'
import LazyImage from './LazyImage'

const POSITIONS = [
  'left-[4%] top-[8%] w-[42%] -rotate-6',
  'left-[38%] top-[2%] w-[40%] rotate-3',
  'left-[68%] top-[10%] w-[30%] rotate-[8deg]',
  'left-[10%] top-[38%] w-[36%] rotate-2',
  'left-[40%] top-[34%] w-[38%] -rotate-3',
  'left-[62%] top-[42%] w-[34%] rotate-6',
  'left-[6%] top-[68%] w-[34%] -rotate-2',
  'left-[36%] top-[66%] w-[40%] rotate-2',
  'left-[66%] top-[70%] w-[30%] -rotate-6',
]

export default function AboutSection({ about = [], mockups = [], compact = false }) {
  const body = ABOUT_COPY.body
  const cards = mockups.slice(0, 9)

  return (
    <section id="about" className={`px-5 py-16 md:px-8 ${compact ? 'md:py-20' : 'md:py-28'}`}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs tracking-[0.32em] text-[#F8F5FF]">{ABOUT_COPY.eyebrow}</p>
          <h2 className="serif mt-5 max-w-md text-5xl leading-[0.95] text-[#F8F5FF] md:text-6xl">
            {ABOUT_COPY.heading}
          </h2>
          <div className="mt-6 h-px w-16 bg-[#F4C430]" />
          <p className="mt-6 max-w-md text-base leading-7 text-[#E6E0F0]">{body}</p>
          {about.length > 1 ? (
            <ul className="mt-6 space-y-2 text-sm text-[#E6E0F0]">
              {about.slice(1, 4).map((item) => (
                <li key={item.id}>
                  <span className="text-[#F8F5FF]">{item.title}</span>
                  {' — '}
                  {item.description}
                </li>
              ))}
            </ul>
          ) : null}
          <a
            href="#work"
            className="mt-8 inline-flex items-center gap-3 text-sm tracking-[0.22em] text-[#F8F5FF] hover:text-[#F4C430]"
          >
            {ABOUT_COPY.cta}
            <span aria-hidden="true">⟶</span>
          </a>
        </div>

        <div className="relative">
          {cards.length === 0 ? (
            <div className="grid min-h-[280px] place-items-center rounded-3xl border border-[#E6E0F0] bg-white text-sm text-[#7A7385]">
              Mockups will appear here once they are added.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 lg:hidden">
                {cards.map((card) => (
                  <article
                    key={card.id}
                    className="overflow-hidden rounded-xl border border-[#E6E0F0] bg-white"
                  >
                    <LazyImage src={card.image} alt={card.title} className="h-28 w-full object-cover" />
                  </article>
                ))}
              </div>
              <div className="relative hidden min-h-[560px] lg:block">
                {cards.map((card, index) => (
                  <article
                    key={card.id}
                    className={`collage-card absolute overflow-hidden rounded-xl border border-[#E6E0F0] bg-white shadow-2xl ${POSITIONS[index]}`}
                  >
                    <LazyImage src={card.image} alt={card.title} className="h-36 w-full object-cover" />
                  </article>
                ))}
                <span className="absolute right-[8%] top-[28%] text-2xl text-[#F4C430]" aria-hidden="true">
                  ✦
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
