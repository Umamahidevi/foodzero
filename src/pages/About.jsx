import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import ReservationForm from '../components/ReservationForm'
import { Play } from '../components/Icons'

/* ------------------------------------------------------------------ */
/* Our Story                                                           */
/* ------------------------------------------------------------------ */
function OurStory() {
  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        {/* Text */}
        <Reveal className="order-2 lg:order-1">
          <h2 className="t-h2 font-display font-bold">Our Story</h2>
          <p className="mt-6 max-w-sm font-body text-[15px] leading-relaxed text-ash">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus
            imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc.
          </p>
        </Reveal>

        {/* Image + tomato decoration */}
        <Reveal delay={0.1} className="relative order-1 lg:order-2">
          <img
            src="/images/deco-tomato.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 -top-12 z-10 hidden w-[clamp(150px,15vw,210px)] select-none lg:block"
          />
          <img
            src="/images/about-story.png"
            alt="Chef plating a dish"
            className="relative w-full object-cover"
            style={{ aspectRatio: '792 / 567' }}
          />
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Team — staggered editorial layout (Manager + Executive Chef)        */
/* ------------------------------------------------------------------ */
function Team() {
  return (
    <section className="bg-white pb-24">
      <div className="container-x">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
          {/* LEFT COLUMN — Restaurant Manager */}
          <div>
            <h3 className="t-h2 font-display font-bold leading-none">Restuarant Manager</h3>
            <p className="mt-4 text-center font-body text-sm font-medium tracking-wide text-ink">
              Carson Hugn
            </p>
            <Reveal>
              <img
                src="/images/team-carson.png"
                alt="Carson Hugn — Restaurant Manager"
                className="mt-5 w-full object-cover"
                style={{ aspectRatio: '726 / 861' }}
              />
            </Reveal>

            {/* Long paragraph — centered, sits beside chef image lower area on desktop */}
            <p className="mx-auto mt-10 max-w-[320px] text-center font-body text-[15px] leading-relaxed text-ash lg:mt-20">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque
              ornare nunc nisl. Augue habitant accumsan, ut parturient orci ac etiam congue mi.
            </p>
          </div>

          {/* RIGHT COLUMN — Executive Chef */}
          <div className="lg:pl-2">
            {/* short paragraph near top */}
            <p className="max-w-[290px] font-body text-[15px] leading-relaxed text-ash lg:mt-24">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque
              ornare nunc nisl.
            </p>

            <div className="mt-14 lg:mt-24">
              <h3 className="t-h2 text-center font-display font-bold leading-none">Executive Chef</h3>
              <p className="mt-4 text-center font-body text-sm font-medium tracking-wide text-ink">
                Jane Cooper
              </p>
              <Reveal delay={0.1}>
                <img
                  src="/images/team-jane.png"
                  alt="Jane Cooper — Executive Chef"
                  className="mt-5 w-full object-cover"
                  style={{ aspectRatio: '726 / 861' }}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Delicious banner                                                    */
/* ------------------------------------------------------------------ */
function DeliciousBanner() {
  return (
    <section className="relative flex min-h-[58vh] items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/menu-hero.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/35" />
      <Reveal className="container-x relative z-10 text-center text-white">
        <h2 className="t-h2 font-display font-bold sm:text-6xl">It looks delicious</h2>
        <p className="mx-auto mt-3 max-w-md font-body text-sm text-white/85">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <button
          aria-label="Play video"
          className="mx-auto mt-8 flex h-16 w-16 items-center justify-center rounded-full border border-white/80 transition hover:scale-110 hover:bg-white hover:text-forest"
        >
          <Play className="ml-1 h-6 w-6" />
        </button>
      </Reveal>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Sophisticated Process                                               */
/* ------------------------------------------------------------------ */
function Process() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <img
        src="/images/deco-fern.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden w-[clamp(150px,18vw,310px)] select-none lg:block"
      />
      <img
        src="/images/deco-fern.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-0 hidden w-[clamp(150px,18vw,300px)] -scale-x-100 rotate-180 select-none lg:block"
      />
      <div className="container-x">
        <Reveal className="text-center">
          <h2 className="t-h2 font-display font-bold sm:text-6xl">Sophisticated Process</h2>
        </Reveal>

        {/* 01. Slice — image left, text right */}
        <Reveal className="mt-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <img
              src="/images/process-slice.png"
              alt="Slicing premium beef"
              className="w-full object-cover"
              style={{ aspectRatio: '792 / 638' }}
            />
            <div className="lg:pl-6">
              <h3 className="t-h3 font-display font-bold">01.Slice</h3>
              <p className="mt-5 max-w-md font-body text-[15px] leading-relaxed text-ash">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus
                imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis
                pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam
                etiam.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 03.Bake (text top / image below)  +  02.Pickled (image top / text below) — staggered */}
        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {/* Left: Bake */}
          <Reveal>
            <div>
              <h3 className="t-h3 font-display font-bold">03.Bake</h3>
              <p className="mt-4 max-w-sm font-body text-[15px] leading-relaxed text-ash">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus
                imperdiet.
              </p>
              <img
                src="/images/process-bake.png"
                alt="Beef cooking over open fire"
                className="mt-8 w-full object-cover"
                style={{ aspectRatio: '649 / 509' }}
              />
            </div>
          </Reveal>

          {/* Right: Pickled — offset higher to interlock with Bake */}
          <Reveal delay={0.1}>
            <div className="lg:-mt-24">
              <img
                src="/images/salt-pepper.png"
                alt="Seasoned ribeye with rosemary"
                className="w-full object-cover"
                style={{ aspectRatio: '650 / 533' }}
              />
              <h3 className="t-h3 mt-8 font-display font-bold">02.Pickled</h3>
              <p className="mt-4 max-w-sm font-body text-[15px] leading-relaxed text-ash">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus
                imperdiet.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Make a Reservation                                                  */
/* ------------------------------------------------------------------ */
function Reservation() {
  return (
    <section className="bg-sage py-20 lg:py-24">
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

export default function About() {
  return (
    <>
      <PageHero
        title="Who We Are"
        subtitle="The most important thing for us is to give you the comfortable dining experience"
        bg="/images/about-hero.png"
        overlay={18}
      />
      <OurStory />
      <Team />
      <DeliciousBanner />
      <Process />
      <Reservation />
    </>
  )
}
