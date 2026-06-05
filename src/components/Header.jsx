import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { Hamburger } from './Icons'
import { CONTACT } from '../data/site'

/**
 * Header
 * - variant="transparent": sits over a hero (light text). Turns solid forest on scroll.
 * - variant="solid": always solid forest (used on plain pages if needed).
 * - tone is derived so logo/links stay legible.
 */
export default function Header({ onOpenMenu, variant = 'transparent' }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = variant === 'solid' || scrolled
  const tone = 'light' // header always renders on dark (hero or forest bar)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-forest/95 py-3 shadow-lg shadow-black/10 backdrop-blur' : 'py-6'
      }`}
    >
      <div className="container-x flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Logo tone={tone} />
          <button
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="text-white/90 transition hover:text-olive-400"
          >
            <Hamburger className="h-8 w-8" />
          </button>
        </div>

        <div className="flex items-center gap-6 sm:gap-9">
          <a
            href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
            className="hidden font-body text-sm font-medium tracking-wide text-white/90 transition hover:text-olive-400 md:inline-block"
          >
            {CONTACT.phone}
          </a>
          <Link
            to="/contact"
            className="border border-white/80 px-5 py-2.5 font-display text-base text-white transition-all duration-300 hover:bg-white hover:text-forest sm:px-8 sm:py-3 sm:text-lg"
          >
            Reservations
          </Link>
        </div>
      </div>
    </header>
  )
}
