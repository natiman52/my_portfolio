import { useMemo, useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { HiOutlineExternalLink } from 'react-icons/hi'
import LazyImage from './LazyImage'

export default function WorkSection({ works = [], categories = [], loading = false, error = '', onRetry }) {
  const [active, setActive] = useState('all')
  const orderedCategories = useMemo(() => {
    const order = ['web', 'design', 'systems']
    return [...categories].sort((a, b) => {
      const aIndex = order.indexOf(a.slug)
      const bIndex = order.indexOf(b.slug)
      return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex)
    })
  }, [categories])

  const filtered = useMemo(() => {
    if (active === 'all') return works
    return works.filter((work) => work.categories?.some((category) => category.slug === active))
  }, [active, works])

  return (
    <section id="work" className="px-5 py-10 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-3 text-xs tracking-[0.32em] text-[#F8F5FF]">
              <span className="h-px w-10 bg-[#F4C430]" />
              WORKS
            </p>
            <h2 className="serif mt-3 text-5xl text-[#F8F5FF] md:text-6xl">Featured Work</h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter work by category">
            <FilterChip active={active === 'all'} onClick={() => setActive('all')}>
              All
            </FilterChip>
            {orderedCategories.map((category) => (
              <FilterChip
                key={category.id}
                active={active === category.slug}
                onClick={() => setActive(category.slug)}
              >
                {category.name}
              </FilterChip>
            ))}
          </div>
        </div>

        <div className="mt-8 h-px bg-[#5C2E9A]" />

        <div className="mt-10 space-y-8">
          {loading ? (
            <div className="h-80 animate-pulse rounded-[28px] bg-[#29005C]" />
          ) : error && works.length === 0 ? (
            <div className="rounded-[28px] border border-[#5C2E9A] bg-[#29005C] px-6 py-12 text-center text-[#E6E0F0]">
              <p>{error}</p>
              {onRetry ? (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-4 rounded-full bg-[#F4C430] px-5 py-2 text-xs tracking-[0.18em] text-[#2D2A33] transition hover:bg-[#FFE8A3]"
                >
                  RETRY
                </button>
              ) : null}
            </div>
          ) : filtered.length === 0 ? (
            <p className="rounded-[28px] border border-[#5C2E9A] bg-[#29005C] px-6 py-16 text-center text-[#E6E0F0]">
              No projects found in this category.
            </p>
          ) : (
            filtered.map((work) => <WorkCard key={work.id} work={work} />)
          )}
        </div>
      </div>
    </section>
  )
}

function FilterChip({ active, onClick, children }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-full px-5 py-2 text-sm transition ${
        active
          ? 'bg-[#F4C430] text-[#2D2A33]'
          : 'text-[#F8F5FF] hover:text-[#F4C430]'
      }`}
    >
      {children}
    </button>
  )
}

export function WorkCard({ work }) {
  return (
    <article
      id={`work-${work.id}`}
      className="grid gap-8 rounded-[28px] border border-[#5C2E9A] bg-[#29005C] p-4 md:grid-cols-[1.3fr_0.7fr] md:p-6"
    >
      <div className="overflow-hidden rounded-2xl border border-[#5C2E9A] bg-[#1E0045]">
        <div className="flex items-center justify-between border-b border-[#5C2E9A] px-4 py-3">
          <div className="browser-dots flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" />
            <span className="h-2.5 w-2.5 rounded-full" />
            <span className="h-2.5 w-2.5 rounded-full" />
          </div>
          <p className="truncate text-xs text-[#E6E0F0]">{work.projectLink?.replace(/^https?:\/\//, '')}</p>
        </div>
        <LazyImage
          src={work.image}
          alt={`${work.title} project screenshot`}
          className="h-64 w-full object-cover object-top md:h-80"
        />
      </div>

      <div className="flex flex-col justify-center px-2 py-2 md:px-4">
        <h3 className="serif text-4xl text-[#F8F5FF]">{work.title}</h3>
        <div className="mt-4 h-px w-14 bg-[#F4C430]" />
        <p className="mt-5 text-base leading-7 text-[#E6E0F0]">{work.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {work.tags?.map((tag) => (
            <span
              key={tag.id}
              className="rounded-full bg-[#FFE8A3] px-3 py-1 text-xs tracking-[0.14em] text-[#330072]"
            >
              {tag.name}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-5">
          {work.codeLink ? (
            <a
              href={work.codeLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#F4C430] transition hover:text-[#FFE8A3]"
            >
              <FaGithub />
              GitHub
            </a>
          ) : <p className='text-sm text-[#999999]'>No code link</p>}
          {work.projectLink ? (
            <a
              href={work.projectLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#F4C430] transition hover:text-[#FFE8A3]"
            >
              <HiOutlineExternalLink />
              Live URL
            </a>
          ) : <p className='text-sm text-[#999999]'>No live URL available</p>}
        </div>
      </div>
    </article>
  )
}
