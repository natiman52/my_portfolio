import { useMemo, useState } from 'react'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import LazyImage from './LazyImage'

export default function SkillsCarousel({ skills = [] }) {
  const [page, setPage] = useState(0)
  const pageSize = 8
  const pages = Math.max(1, Math.ceil(skills.length / pageSize) || 1)

  const visible = useMemo(() => {
    if (skills.length <= pageSize) return skills
    const start = page * pageSize
    return skills.slice(start, start + pageSize)
  }, [page, skills])

  const go = (direction) => {
    setPage((current) => (current + direction + pages) % pages)
  }

  return (
    <section className="px-5 py-10 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="sr-only">Skills and Technologies</h2>
        <div className="section-rule">
          <span>SKILLS & TECHNOLOGIES</span>
        </div>

        <div className="mt-10 flex items-center gap-3 md:gap-6">
          <button
            type="button"
            onClick={() => go(-1)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#F8F5FF] text-xl text-[#F8F5FF] hover:bg-[#5C2E9A] hover:text-white"
            aria-label="Previous skills"
          >
            <HiChevronLeft />
          </button>

          <div className="grid flex-1 grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
            {visible.length === 0
              ? Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="h-24 animate-pulse rounded-xl bg-[#E6E0F0]" />
                ))
              : visible.map((skill) => (
                  <div key={skill.id} className="flex flex-col items-center gap-3 text-center">
                    <div className="grid h-16 w-16 place-items-center">
                      <LazyImage
                        src={skill.icon}
                        alt={skill.name}
                        className="skill-icon h-14 w-14 object-contain"
                      />
                    </div>
                    <p className="text-sm text-[#F8F5FF]">{skill.name}</p>
                  </div>
                ))}
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#F8F5FF] text-xl text-[#F8F5FF] hover:bg-[#5C2E9A] hover:text-white"
            aria-label="Next skills"
          >
            <HiChevronRight />
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: pages }).map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Show skills page ${index + 1}`}
              onClick={() => setPage(index)}
              className={`h-2 rounded-full transition ${
                index === page ? 'w-6 bg-[#F4C430]' : 'w-2 bg-[#E6E0F0]'
              }`}
            />
          ))}
        </div>

        <div className="section-rule mt-10">
          <span className="sr-only">End of skills</span>
        </div>
      </div>
    </section>
  )
}
