import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Logo from '../components/Logo'
import { CONTACT } from '../data/site'

// Target ~2 months out so the countdown stays lively.
const TARGET = new Date()
TARGET.setMonth(TARGET.getMonth() + 2)
TARGET.setDate(TARGET.getDate() + 3)

function diff() {
  const ms = Math.max(0, TARGET - new Date())
  const Month = Math.floor(ms / (1000 * 60 * 60 * 24 * 30))
  const Days = Math.floor((ms / (1000 * 60 * 60 * 24)) % 30)
  const Hours = Math.floor((ms / (1000 * 60 * 60)) % 24)
  const Minutes = Math.floor((ms / (1000 * 60)) % 60)
  const Second = Math.floor((ms / 1000) % 60)
  return { Month, Days, Hours, Minutes, Second }
}

export default function ComingSoon() {
  const [t, setT] = useState(diff())
  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      {/* background + green gradient overlay (lighter at top, darker at the table) */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/coming-soon-bg.jpg')" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-forest/45 via-forest/64 to-forest/88" />

      {/* header (overlay) */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="container-x flex items-center justify-between py-7">
          <Logo tone="light" />
          <div className="flex items-center gap-6">
            <span className="hidden font-body text-sm text-white/90 md:inline">{CONTACT.phone}</span>
            <Link
              to="/contact"
              className="border border-white/80 px-7 py-3 font-display text-lg transition hover:bg-white hover:text-forest"
            >
              Reservations
            </Link>
          </div>
        </div>
      </header>

      {/* content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center px-6 pb-[10vh] pt-[33vh] text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display font-bold uppercase tracking-[0.2em] text-4xl sm:text-6xl lg:text-[78px]"
        >
          Coming Soon
        </motion.h1>

        <span className="mt-8 block w-full max-w-[1010px] border-t-2 border-dotted border-white/55" />

        <div className="mt-12 flex w-full max-w-[1010px] items-start justify-between gap-4">
          {Object.entries(t).map(([label, value], i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="flex flex-1 flex-col items-center"
            >
              <div className="font-display font-bold leading-none text-5xl sm:text-7xl lg:text-[86px]">
                {String(value).padStart(2, '0')}
              </div>
              <div className="mt-3 font-body text-sm text-white/85 sm:text-base">{label}</div>
            </motion.div>
          ))}
        </div>

        <Link
          to="/menu"
          className="mt-[clamp(3rem,11vh,140px)] inline-flex items-center justify-center border border-white/80 px-14 py-5 font-display text-xl transition hover:bg-white hover:text-forest"
        >
          View Menu
        </Link>
      </div>
    </div>
  )
}
