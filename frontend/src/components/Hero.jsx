import { SITE } from '../data/site'
import LazyImage from './LazyImage'

const FAN = [
  '-rotate-[10deg] translate-y-3 md:-rotate-[14deg] md:translate-y-8 md:-translate-x-4',
  'z-10 scale-[1.03] md:scale-[1.04]',
  'rotate-[10deg] translate-y-3 md:rotate-[14deg] md:translate-y-8 md:translate-x-4',
]

export default function Hero({ mockups = [], loading = false }) {
  const cards = mockups.slice(0, 3)

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-16 pt-8 md:px-8 md:pb-24 md:pt-14">
      <div className="mx-auto max-w-6xl text-center">
        <h1 className="serif text-4xl leading-none text-[#F8F5FF] sm:text-7xl md:text-8xl">
          {SITE.name}
        </h1>
        <p className="mt-4 text-xs tracking-[0.28em] text-[#E6E0F0] md:text-sm">{SITE.role.toUpperCase()}</p>
      </div>

      <div className="hero-stage mx-auto mt-10 grid max-w-6xl grid-cols-3 gap-2 md:mt-16 md:gap-4">
        {loading
          ? Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-40 animate-pulse rounded-2xl bg-[#E6E0F0] md:h-72" />
            ))
          : cards.map((card, index) => (
              <article
                key={card.id}
                className={`hero-card relative overflow-hidden rounded-xl bg-[#330072] shadow-[0_30px_80px_rgba(30,0,69,0.18)] md:rounded-2xl ${FAN[index] || ''}`}
              >
                <div className="flex items-center justify-between px-2 py-2 text-[8px] tracking-[0.16em] text-white md:px-4 md:py-3 md:text-[10px] md:tracking-[0.22em]">
                  <span className="truncate">{card.title.toUpperCase()}</span>
                  <span className="hidden sm:inline">{index === 1 ? 'VIEW WORK' : 'MENU'}</span>
                </div>
                <div className="relative h-28 overflow-hidden sm:h-40 md:h-64">
                  <LazyImage
                    src={card.image}
                    alt={`${card.title} mockup`}
                    eager
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E0045] via-[#330072]/45 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-2 text-left md:p-5">
                    <p className="text-[8px] tracking-[0.16em] text-[#F4C430] md:text-[11px] md:tracking-[0.24em]">
                      {card.subtitle}
                    </p>
                    <h2 className="serif mt-1 text-sm leading-tight text-white md:mt-2 md:text-2xl">{card.title}</h2>
                    <p className="mt-1 hidden line-clamp-2 text-sm text-[#FFE8A3] sm:block md:mt-2">{card.description}</p>
                    {card.link ? (
                      <a
                        href={card.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-block text-[8px] tracking-[0.14em] text-[#F4C430] md:mt-3 md:text-[11px] md:tracking-[0.2em]"
                      >
                        {card.cta_label || 'VIEW PROJECT'}
                      </a>
                    ) : (
                      <a href="#work" className="mt-1 inline-block text-[8px] tracking-[0.14em] text-[#F4C430] md:mt-3 md:text-[11px] md:tracking-[0.2em]">
                        VIEW PROJECTS
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
      </div>
    </section>
  )
}
