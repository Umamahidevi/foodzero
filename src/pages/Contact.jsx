import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import ReservationForm from '../components/ReservationForm'
import { CONTACT } from '../data/site'

const OPEN_TIMES = [
  ['Brunch', '11:00–12:00'],
  ['Lunch', '13:00–17:00'],
  ['Dinner', '18:00–20:00'],
]

/* Hero with the "Open Time" panel overlaid at the lower right, per the design. */
function ContactHero() {
  return (
    <section className="relative flex min-h-[92vh] flex-col overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/contact-hero.jpg')" }}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
      />
      {/* light neutral scrims keep the autumn photo bright while text stays legible */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/5 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/30 to-transparent" />

      <div className="container-x relative z-10 flex flex-1 flex-col pb-12 pt-[26vh] text-white sm:pb-16">
        <div className="max-w-3xl">
          <motion.h1
            className="t-hero font-display font-bold"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Get in Touch
          </motion.h1>
          <motion.p
            className="mt-5 font-display text-lg text-white/90 sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            The freshest ingredients for you every day
          </motion.p>
        </div>

        <motion.div
          className="ml-auto mt-auto w-full max-w-2xl pt-16"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          <div className="flex items-baseline justify-between">
            <span className="font-display text-2xl font-bold sm:text-3xl">Open Time</span>
            <span className="font-body text-sm text-white/85 sm:text-base">Sunday - Friday</span>
          </div>
          <span className="my-4 block border-t-2 border-dotted border-white/60" />
          <div className="grid grid-cols-3 gap-4 font-body">
            {OPEN_TIMES.map(([k, v], i) => (
              <div key={k} className={i === OPEN_TIMES.length - 1 ? 'text-right' : ''}>
                <p className="text-sm text-white sm:text-base">{k}</p>
                <p className="text-sm text-white/80 sm:text-base">{v}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ContactInfo() {
  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-12 sm:pt-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <img
            src="/images/contact-table.jpg"
            alt="Elegant table setting"
            className="w-full object-cover lg:max-w-[460px]"
            style={{ aspectRatio: '800 / 628' }}
            loading="lazy"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="t-h3 font-display text-xl font-medium leading-snug text-forest">
            We can be contacted via email{' '}
            <a href={`mailto:${CONTACT.email}`} className="text-olive hover:underline">
              {CONTACT.email}
            </a>{' '}
            or telephone on{' '}
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="text-olive hover:underline">
              {CONTACT.phone}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Location() {
  return (
    <section className="bg-white pt-12 pb-16 sm:pb-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="lg:order-2">
          <img
            src="/images/contact-greenhouse.jpg"
            alt="Greenhouse dining"
            className="ml-auto w-full object-cover lg:max-w-[460px]"
            style={{ aspectRatio: '720 / 782' }}
            loading="lazy"
          />
        </Reveal>
        <Reveal delay={0.1} className="lg:order-1">
          <p className="max-w-md font-display text-xl font-medium leading-snug text-forest">
            We are located in {CONTACT.addressLine1} {CONTACT.addressLine2}
          </p>
          <a
            href="https://maps.google.com/?q=1959+Sepulveda+Blvd+Culver+City+CA"
            target="_blank"
            rel="noreferrer"
            className="btn-outline-dark mt-10"
          >
            View in maps
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function ReservationBlock() {
  return (
    <section className="relative overflow-hidden bg-sage py-20 sm:py-24">
      <div className="container-x">
        <div className="relative text-center">
          <Reveal>
            <h2 className="relative font-display t-h1 font-bold text-ink">Make a Reservation</h2>
            <p className="relative mt-3 font-body text-ash">Get in touch with restaurant</p>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="mt-14">
          <ReservationForm full />
        </Reveal>
      </div>
    </section>
  )
}

export default function Contact() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <Location />
      <ReservationBlock />
    </>
  )
}
