import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { ArrowRight } from '../components/Icons'
import { PORTFOLIO, PORTFOLIO_FILTERS } from '../data/site'

const spanCls = { 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4' }

function Card({ item }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden ${spanCls[item.span]}`}
      style={{ aspectRatio: item.aspect }}
    >
      <Link to="/portfolio/cod-fillet" className="absolute inset-0 z-10" aria-label={item.title} />
      <img
        src={item.img}
        alt={item.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Cards whose title/arrow are baked into the artwork skip the code overlay */}
      {!item.composed && (
        <>
          {/* legibility gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* arrow — always visible on the featured card, on hover for the rest */}
          <span
            className={`absolute bottom-7 right-7 text-white transition-opacity duration-300 ${
              item.featured ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
          >
            <ArrowRight className="h-7 w-12" />
          </span>

          <div className="absolute inset-x-0 bottom-0 p-7">
            <h3 className="max-w-[85%] font-display text-2xl font-medium leading-tight text-white sm:text-[28px]">
              {item.title}
            </h3>
            <p className="mt-3 font-body text-sm text-white/85">{item.tags.join('  ·  ')}</p>
          </div>
        </>
      )}
    </motion.article>
  )
}

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const [loading, setLoading] = useState(false)
  const [extra, setExtra] = useState(0)

  const base =
    active === 'All'
      ? PORTFOLIO
      : PORTFOLIO.filter((p) => p.cats.includes(active.toLowerCase()))

  // "Load more" appends repeated batches (demo data) with a brief loading state.
  const items = []
  for (let i = 0; i <= extra; i++) {
    base.forEach((p, j) => items.push({ ...p, _k: `${i}-${j}` }))
  }

  const select = (f) => {
    setActive(f)
    setExtra(0)
  }

  const loadMore = () => {
    if (loading) return
    setLoading(true)
    setTimeout(() => {
      setExtra((e) => e + 1)
      setLoading(false)
    }, 800)
  }

  return (
    <>
      <PageHero title="Portfolio - Grids" bg="/images/portfolio-hero.jpg" scroll />

      <section className="bg-white py-16 sm:py-24">
        {/* Filter tabs */}
        <nav className="container-x mb-12 flex flex-wrap items-center justify-center gap-x-9 gap-y-3 sm:mb-16">
          {PORTFOLIO_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => select(f)}
              className={`relative pb-2 font-body text-lg transition-colors ${
                active === f ? 'text-ink' : 'text-ash hover:text-ink'
              }`}
            >
              {f}
              {active === f && (
                <span className="absolute inset-x-0 bottom-0 mx-auto block h-px w-full border-b-2 border-dotted border-ink" />
              )}
            </button>
          ))}
        </nav>

        {/* Masonry grid: 6-col system, spans 4/2 · 2/4 · 3/3 */}
        <div className="container-x">
          <motion.div
            layout
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-6 lg:gap-10"
          >
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <Card key={item._k} item={item} />
              ))}
            </AnimatePresence>
          </motion.div>

          {base.length > 0 && (
            <div className="mt-14 flex justify-center sm:mt-20">
              <button
                onClick={loadMore}
                className="inline-flex items-center justify-center border border-ink/70 px-10 py-3 font-body text-sm tracking-wide text-ink transition-all duration-300 hover:bg-ink hover:text-white"
              >
                {loading ? 'Loading…' : 'Load More'}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
