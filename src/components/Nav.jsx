import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export function Nav() {
  const [active, setActive] = useState('#home')
  const [isOpen, setIsOpen] = useState(false)

  // Scroll spy: keep the nav highlight in sync with the section on screen.
  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const offset = 140
      let current = LINKS[0].href

      for (const link of LINKS) {
        const section = document.querySelector(link.href)
        if (section && section.getBoundingClientRect().top <= offset) {
          current = link.href
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) current = LINKS[LINKS.length - 1].href

      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const linkClass = (href) =>
    `relative py-2 px-3 text-sm font-medium rounded-full transition-all duration-200 ${
      active === href
        ? 'bg-primary/10 text-primary'
        : 'text-muted hover:text-primary hover:bg-primary/5'
    }`

  const closeMenu = () => setIsOpen(false)

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative sticky top-0 z-50 glass-sticky"
    >
      <nav className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-6 py-4 md:px-16 lg:px-24">
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2.5 font-semibold text-[0.95rem] text-heading sm:text-lg max-[389px]:text-[0.85rem]"
        >
          <img
            src={`${import.meta.env.BASE_URL}favicon.png?v=3`}
            alt=""
            aria-hidden="true"
            className="h-8 w-auto shrink-0"
          />
          <span className="whitespace-nowrap">{portfolioData.hero.name}</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass(link.href)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span
            className={`h-0.5 w-6 bg-text transition-transform duration-200 ${
              isOpen ? 'translate-y-[6px] rotate-45' : ''
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-text transition-opacity duration-200 ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-text transition-transform duration-200 ${
              isOpen ? '-translate-y-[6px] rotate-45' : ''
            }`}
          />
        </button>

        <ul
          className={`absolute top-full right-0 left-0 glass-sticky rounded-xl py-3 px-6 flex flex-col gap-2 md:hidden ${
            isOpen ? 'flex' : 'hidden'
          }`}
        >
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass(link.href)} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}
