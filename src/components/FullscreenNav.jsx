import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Close, SOCIALS } from './Icons'
import { NAV_LINKS, CONTACT } from '../data/site'

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
}
const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function FullscreenNav({ open, onClose }) {
  // Lock scroll while open + close on Escape.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {/* blurred botanical backdrop with dark olive wash */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/blogs-hero.jpg')" }}
          />
          <div className="absolute inset-0 bg-forest/90" />

          <div className="relative min-h-full">
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="absolute left-6 top-7 text-white/90 transition hover:rotate-90 hover:text-white sm:left-10"
            >
              <Close className="h-9 w-9" />
            </button>

            <div className="container-x flex min-h-screen flex-col justify-center gap-16 py-28 lg:flex-row lg:items-center lg:justify-between">
              {/* nav list */}
              <motion.nav variants={listVariants} initial="hidden" animate="show" className="max-w-md">
                <ul className="space-y-5">
                  {NAV_LINKS.map((link) => (
                    <motion.li key={link.label} variants={itemVariants}>
                      <Link
                        to={link.to}
                        onClick={onClose}
                        className="group inline-flex items-center font-display text-4xl text-white/90 transition hover:text-olive-400 sm:text-5xl"
                      >
                        <span className="mr-4 text-olive-400">•</span>
                        {link.label}
                      </Link>
                      {link.children && (
                        <ul className="mt-3 space-y-2 pl-10">
                          {link.children.map((c) => (
                            <li key={c.label}>
                              <Link
                                to={c.to}
                                onClick={onClose}
                                className="font-display text-xl text-white/70 transition hover:text-white"
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.li>
                  ))}
                </ul>
              </motion.nav>

              {/* contact panel */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="max-w-xs text-white/90"
              >
                <h3 className="font-display text-2xl">Contact</h3>
                <span className="mt-2 block h-px w-full border-b-2 border-dotted border-white/50" />
                <div className="mt-6 space-y-4 font-body text-sm leading-relaxed">
                  <p>{CONTACT.phone}</p>
                  <p>{CONTACT.email}</p>
                  <p>
                    {CONTACT.addressLine1}
                    <br />
                    {CONTACT.addressLine2}
                  </p>
                </div>
                <div className="mt-6 flex gap-5">
                  {SOCIALS.map(({ Icon, label, href }) => (
                    <a key={label} href={href} aria-label={label} className="text-white/80 transition hover:text-olive-400">
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
