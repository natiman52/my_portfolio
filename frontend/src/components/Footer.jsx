import { FaGithub } from 'react-icons/fa'
import { SITE } from '../data/site'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#1E0045]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-sm text-white md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} All Rights Reserved</p>
        <div className="flex flex-wrap items-center gap-4 text-[#F4C430]">
          <a href={`mailto:${SITE.email}`} className="hover:text-[#FFE8A3]">
            {SITE.email}
          </a>
          <span className="hidden h-5 w-px bg-[#F4C430]/50 sm:block" aria-hidden="true" />
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 hover:text-[#FFE8A3]"
          >
            <FaGithub className="text-lg" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
