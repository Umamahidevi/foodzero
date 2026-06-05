import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from '../components/Reveal'
import ReservationForm from '../components/ReservationForm'
import { ArrowRight, ArrowLeft, featureIcon } from '../components/Icons'
import { HOME_MENU, FEATURES, BLOG_TEASERS, CATEGORIES, TESTIMONIALS } from '../data/site'

function Bowls({ className = '', style }) {
  return (
    <div className={`flex items-center justify-center gap-[1.6vw] ${className}`} style={style}>
      {['/images/bowl-1.jpg', '/images/bowl-2.jpg', '/images/bowl-3.jpg'].map((src, i) => (
        <motion.img
          key={src}
          src={src}
          alt="Bowl of spices"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 rounded-full object-cover w-[clamp(64px,9.8vw,132px)] h-[clamp(64px,9.8vw,132px)]"
        />
      ))}
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest text-white">
      {/* ---------- desktop composition (overlapping, matched to the design) ---------- */}
      <div className="container-x hidden lg:block">
        <div className="relative" style={{ minHeight: 880 }}>
          {/* ceramic plate — top-right, extends down; sits in front of the headline tail */}
          <motion.img
            src="/images/hero-plate.jpg"
            alt="Steak with rosemary and onions on a white plate"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute z-20 object-cover shadow-2xl shadow-black/30"
            style={{ right: 0, top: 205, width: '51%', aspectRatio: '597 / 737' }}
          />

          {/* headline + copy */}
          <div className="relative z-10 pt-40" style={{ maxWidth: 620 }}>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="t-hero font-display font-bold"
            >
              Healthy Eating
              <br />
              is important
              <br />
              part of lifestyle
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="t-body mt-6 max-w-xs font-body text-white/85"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
            </motion.p>

            {/* scroll indicator */}
            <div className="mt-8 flex flex-col items-start gap-3">
              <span className="font-display text-xl [writing-mode:vertical-rl] rotate-180">Scroll</span>
              <span className="ml-2 block h-20 w-px origin-top animate-scroll-line border-l border-dashed border-white/60" />
            </div>
          </div>

          {/* spice bowls — row shifted right, overlapping the plate's lower-left */}
          <Bowls className="absolute z-30" style={{ left: '27%', top: 705 }} />
        </div>
      </div>

      {/* ---------- mobile / tablet (stacked) ---------- */}
      <div className="container-x relative pt-32 pb-14 lg:hidden">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="font-display text-5xl font-bold leading-[1.04] sm:text-6xl"
        >
          Healthy Eating is important part of lifestyle
        </motion.h1>
        <p className="mt-6 max-w-sm font-body text-white/85">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
        </p>
        <motion.img
          src="/images/hero-plate.jpg"
          alt="Steak with rosemary and onions on a white plate"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.9 }}
          className="mt-10 aspect-square w-full object-cover shadow-2xl shadow-black/30"
        />
        <Bowls className="-mt-12 relative z-10" />
      </div>
    </section>
  )
}

function StartPlan() {
  return (
    <section className="bg-forest pb-28 pt-16 text-white lg:pt-24">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <img
            src="/images/soup.jpg"
            alt="Creamy clam chowder"
            className="w-full object-cover"
            style={{ aspectRatio: '815 / 552' }}
          />
          <h2 className="t-h2 mt-9 font-display font-bold">
            Start to plan
            <br />
            your diet today
          </h2>
          <p className="t-body mt-5 max-w-md font-body text-white/80">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
          </p>
        </Reveal>
        <Reveal delay={0.15} className="lg:pl-10 lg:pt-2">
          <div className="lg:ml-auto lg:w-[62%]">
            <p className="t-body max-w-xs font-body text-white/80 lg:max-w-none">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
            </p>
            <img
              src="/images/salt-pepper.jpg"
              alt="Salt and pepper grinders"
              className="mt-10 w-full object-cover lg:mt-16"
              style={{ aspectRatio: '510 / 690' }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function OurMenu() {
  return (
    <section className="relative overflow-hidden bg-white py-20">
      <img
        src="/images/menu-leaves.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden w-[clamp(280px,34vw,560px)] select-none lg:block"
      />
      <div className="container-x relative">
        <Reveal>
          <h2 className="t-h2 font-display font-bold">Our Menu</h2>
          <p className="t-eyebrow mt-4 max-w-xs font-body text-ash">This is a section of your menu. Give your section a brief description</p>
        </Reveal>
        <div className="mt-16 grid gap-x-16 gap-y-16 md:grid-cols-2">
          {HOME_MENU.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.05}>
              <div>
                <div className="mb-2 flex justify-end">
                  <span className="t-price font-display font-bold">${item.price}</span>
                </div>
                <span className="block border-t-2 border-dotted border-ink/70" />
                <h3 className="t-h3 mt-5 font-display font-bold">{item.name}</h3>
                <p className="t-body mt-4 font-body text-ash">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExcellentCook() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24" style={{ backgroundColor: '#eaf0e4' }}>
      {/* bottom-right monstera leaf decoration (extracted from the design) */}
      <img
        src="/images/leaf-monstera.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[8%] right-[4%] hidden w-[clamp(220px,23vw,470px)] select-none lg:block"
      />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <img
            src="/images/excellent-cook.png"
            alt="Chef plating a salmon dish"
            className="w-full select-none object-contain"
          />
        </Reveal>
        <Reveal delay={0.15} className="relative lg:pl-2">
          <h2 className="font-display text-5xl font-bold leading-[1.04] sm:text-6xl lg:text-7xl">
            Excellent
            <br />
            cook
          </h2>
          <p className="mt-7 max-w-md font-body text-base leading-relaxed text-ash sm:text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas
            ultricies purus auctor tincidunt lacus nunc.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="bg-white py-20">
      <div className="container-x grid gap-12 text-center sm:grid-cols-3">
        {FEATURES.map((f, i) => {
          const Icon = featureIcon[f.icon]
          return (
            <Reveal key={f.title} delay={i * 0.1}>
              <div className="flex flex-col items-center">
                <span className="flex h-32 w-32 items-center justify-center rounded-full bg-sage">
                  <Icon className="h-14 w-14 text-ink" />
                </span>
                <h3 className="t-feat mt-6 font-display font-bold">{f.title}</h3>
                <p className="t-body mt-4 max-w-xs font-body text-ash">{f.desc}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function BlogTeasers() {
  return (
    <section className="bg-white pb-24">
      <div className="container-x grid gap-12 md:grid-cols-2">
        {BLOG_TEASERS.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.1}>
            <article>
              <div className="relative overflow-hidden">
                <img src={post.img} alt={post.title} className="aspect-wide w-full object-cover transition duration-700 hover:scale-105" />
                <span className="absolute right-0 top-6 bg-olive px-7 py-2.5 font-display text-xl text-white">{post.tag}</span>
              </div>
              <div className="t-meta mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-olive">
                <img src={post.avatar} alt={post.author} className="h-7 w-7 rounded-full object-cover" />
                <span className="font-medium">{post.author}</span>
                <span className="text-ash">•</span>
                <span>{post.date}</span>
                <span className="text-ash">•</span>
                <span>{post.time}</span>
                <span className="text-ash">•</span>
                <span>{post.comments} comments</span>
              </div>
              <h3 className="t-h3 mt-4 font-display font-bold">{post.title}</h3>
              <span className="mt-4 block border-t-2 border-dotted border-ink/40" />
              <p className="t-body mt-4 font-body font-medium text-ink/80">{post.excerpt}</p>
              <Link to="/blogs" className="group mt-5 inline-flex items-center gap-3 font-body font-medium text-ink">
                Read More
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Reservation() {
  return (
    <section className="bg-sage py-20">
      <div className="container-x text-center">
        <Reveal>
          <h2 className="t-h1 font-display font-bold">Make a Reservation</h2>
          <p className="t-eyebrow mt-4 font-body text-ash">Get in touch with restaurant</p>
        </Reveal>
        <Reveal delay={0.15} className="mt-14">
          <ReservationForm />
        </Reveal>
      </div>
    </section>
  )
}

function Categories() {
  return (
    <section className="bg-white py-20">
      <div className="container-x text-center">
        <Reveal>
          <h2 className="t-h1 mx-auto max-w-3xl font-display font-bold">Calories Energy Balance</h2>
          <p className="t-eyebrow mt-5 font-body text-ash">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Reveal>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.1}>
              <Link to="/menu" className="group relative block overflow-hidden">
                <img src={c.img} alt={c.name} className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
                  <h3 className="t-h3 font-display font-bold text-ink">{c.name}</h3>
                  <ArrowRight className="h-7 w-7 text-ink transition group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  const t = TESTIMONIALS[i]
  const go = (d) => setI((p) => (p + d + TESTIMONIALS.length) % TESTIMONIALS.length)
  return (
    <section className="bg-white pb-24">
      <div className="container-x">
        <Reveal>
          <div className="relative">
            <span className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[12rem] leading-none text-sage" aria-hidden="true">
              ”
            </span>
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="relative max-w-[640px] font-display font-medium leading-snug text-[clamp(1.2rem,2vw,2.3rem)]"
              >
                “ {t.quote}
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-between">
            <div className="flex items-center gap-5">
              <img src={t.avatar} alt={t.name} className="h-16 w-16 rounded-full object-cover" />
              <div>
                <p className="font-display text-xl font-bold">{t.name}</p>
                <p className="font-body text-sm text-ash">{t.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <button onClick={() => go(-1)} aria-label="Previous" className="text-forest transition hover:text-olive">
                <ArrowLeft className="h-7 w-7" />
              </button>
              <span className="font-display text-lg font-bold">
                {i + 1} / {TESTIMONIALS.length}
              </span>
              <button onClick={() => go(1)} aria-label="Next" className="text-forest transition hover:text-olive">
                <ArrowRight className="h-7 w-7" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <StartPlan />
      <OurMenu />
      <ExcellentCook />
      <Features />
      <BlogTeasers />
      <Reservation />
      <Categories />
      <Testimonials />
    </>
  )
}
