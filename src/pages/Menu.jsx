import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import ReservationForm from '../components/ReservationForm'
import { AvocadoOutline } from '../components/Leaf'
import { MENU_SECTIONS } from '../data/site'

const SUBTITLE = 'This is a section of your menu. Give your section a brief description'

function MenuHero() {
  return (
    <section className="relative flex items-center overflow-hidden" style={{ minHeight: 'clamp(380px, 40vw, 600px)' }}>
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/menu-hero.jpg')" }}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/12 to-transparent" />
      <div className="container-x relative z-10 pt-24 text-white">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="t-hero font-display font-bold"
        >
          View Our
          <br />
          New Menu
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 font-display text-lg text-white/90 sm:text-xl"
        >
          The freshest ingredients for you every day
        </motion.p>
      </div>
    </section>
  )
}

function Items({ items }) {
  return (
    <div className="space-y-14">
      {items.map((item) => (
        <div key={item.name}>
          <div className="mb-3 flex justify-end">
            <span className="t-price font-display font-bold">${item.price}</span>
          </div>
          <span className="block border-t-2 border-dotted border-ink/70" />
          <h3 className="t-h3 mt-4 max-w-[320px] font-display font-bold leading-[1.1]">{item.name}</h3>
          <p className="t-body mt-3 font-body text-ash">{item.desc}</p>
        </div>
      ))}
    </div>
  )
}

function Section({ section, index }) {
  const flip = index % 2 === 1 // Mains: items left, image right
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-20">
      {/* per-section botanical decoration */}
      {index === 0 && (
        <img
          src="/images/deco-berries.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-[5%] top-8 hidden w-[clamp(150px,16vw,260px)] select-none lg:block"
        />
      )}
      {index === 2 && (
        <AvocadoOutline className="pointer-events-none absolute left-1/2 top-4 hidden h-40 w-40 -translate-x-1/2 select-none text-ink/30 lg:block" />
      )}

      <div className="container-x relative">
        <Reveal className="text-center">
          <h2 className="t-h1 font-display font-bold">{section.name}</h2>
          <p className="t-eyebrow mt-3 font-body text-ash">{SUBTITLE}</p>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <Reveal className={flip ? 'lg:order-2' : ''}>
            <img
              src={section.img}
              alt={section.name}
              className={`aspect-card w-full max-w-[430px] object-cover ${flip ? 'lg:ml-auto' : ''}`}
            />
          </Reveal>
          <Reveal delay={0.1} className={flip ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}>
            <Items items={section.items} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ReservationBlock() {
  return (
    <section className="bg-sage py-20">
      <div className="container-x text-center">
        <Reveal>
          <h2 className="t-h1 font-display font-bold">Make a Reservation</h2>
          <p className="t-eyebrow mt-3 font-body text-ash">Get in touch with restaurant</p>
        </Reveal>
        <Reveal delay={0.15} className="mt-12">
          <ReservationForm />
        </Reveal>
      </div>
    </section>
  )
}

export default function Menu() {
  return (
    <>
      <MenuHero />
      {MENU_SECTIONS.map((s, i) => (
        <Section key={s.name} section={s} index={i} />
      ))}
      <ReservationBlock />
    </>
  )
}
