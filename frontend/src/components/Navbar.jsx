import { useState } from 'react'
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi'
import { SITE } from '../data/site'

const links = [
  { href: '/#work', label: 'Work' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-6 md:pt-5">
      <nav
        className="floating-nav pointer-events-auto mx-auto flex max-w-5xl items-center justify-between px-5 py-3 md:px-7"
        aria-label="Primary"
      >
        <a
          href="/#home"
          className="serif text-2xl tracking-[0.14em] text-white md:text-3xl"
          onClick={() => setOpen(false)}
        >
          {SITE.shortName}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-[0.12em] text-white transition hover:text-[#F4C430]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/cv"
            className="rounded-full border border-[#F4C430] px-4 py-1.5 text-sm tracking-[0.16em] text-[#F4C430] transition hover:bg-[#F4C430] hover:text-[#2D2A33]"
          >
            CV
          </a>
        </div>

        <button
          type="button"
          className="text-2xl text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="floating-nav pointer-events-auto mx-auto mt-2 max-w-5xl px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm tracking-[0.16em] text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/cv"
              onClick={() => setOpen(false)}
              className="inline-flex w-fit rounded-full border border-[#F4C430] px-4 py-1.5 text-sm tracking-[0.16em] text-[#F4C430]"
            >
              CV
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}
