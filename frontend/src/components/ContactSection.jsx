import { FaGithub } from 'react-icons/fa'
import { HiOutlineCode, HiOutlineMail } from 'react-icons/hi'
import { CONTACT_COPY, SITE } from '../data/site'

const channels = [
  { href: SITE.github, label: 'GitHub', icon: FaGithub, external: true },
  { href: `mailto:${SITE.email}`, label: 'Email', icon: HiOutlineMail, external: false },
  { href: '#work', label: 'Work', icon: HiOutlineCode, external: false },
]

export default function ContactSection() {
  return (
    <section id="contact" className="px-5 py-16 text-center md:px-8 md:py-20">
      <h2 className="serif text-6xl text-[#F8F5FF] md:text-7xl">{CONTACT_COPY.heading}</h2>
      <div className="mx-auto mt-5 h-px w-16 bg-[#F4C430]" />
      <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#E6E0F0]">{CONTACT_COPY.body}</p>

      <div className="mx-auto mt-10 flex max-w-xl items-center justify-center">
        {channels.map((channel, index) => {
          const Icon = channel.icon
          return (
            <div key={channel.label} className="flex items-center">
              {index > 0 ? <span className="mx-5 h-10 w-px bg-[#E6E0F0]" aria-hidden="true" /> : null}
              <a
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noreferrer' : undefined}
                aria-label={channel.label}
                className="text-4xl text-[#F4C430] transition hover:text-[#5C2E9A]"
              >
                <Icon />
              </a>
            </div>
          )
        })}
      </div>
    </section>
  )
}
