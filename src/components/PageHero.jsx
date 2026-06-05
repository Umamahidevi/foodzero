import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function PageHero({ title, subtitle, bg, breadcrumb, scroll = false, overlay = 55 }) {
  return (
    <section className="relative flex min-h-[78vh] items-center justify-center overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${bg}')` }}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/35" />

      <div className="container-x relative z-10 pt-28 text-center text-white">
        <motion.h1
          className="t-hero font-display font-bold"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="mx-auto mt-5 max-w-xl font-display text-lg text-white/90 sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {scroll && (
        <div className="absolute bottom-0 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center">
          <span className="mb-6 rotate-90 font-body text-xs uppercase tracking-[0.3em] text-white/80">
            Scroll
          </span>
          <span className="h-24 w-px origin-top bg-white/60 animate-scroll-line" />
        </div>
      )}

      {breadcrumb && (
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="container-x pb-6">
            <nav className="font-body text-sm text-white/80">
              <Link to="/" className="transition hover:text-white">
                Home
              </Link>
              {breadcrumb.map((b, i) => (
                <span key={i}>
                  <span className="mx-2 text-white/50">/</span>
                  {b.to ? (
                    <Link to={b.to} className="transition hover:text-white">
                      {b.label}
                    </Link>
                  ) : (
                    <span className="text-white">{b.label}</span>
                  )}
                </span>
              ))}
            </nav>
          </div>
        </div>
      )}
    </section>
  )
}
