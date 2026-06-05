import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowLeft, ArrowRight } from '../components/Icons'

/* 3x3 grid-dots icon (back to portfolio grid) */
function GridDots({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      {[4, 12, 20].map((cy) =>
        [4, 12, 20].map((cx) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" />)
      )}
    </svg>
  )
}

const COCKTAIL = '/images/portfolio-cocktail.png'
const PLATE = '/images/portfolio-salmon-plate.png'
const BLUE = '/images/portfolio-salmon-blue.png'

/* ------------------------------------------------------------------ */
/* Editorial overlap block — desktop: a proportional cqw-scaled stage   */
/* so every image + paragraph stays exactly aligned to the design.      */
/* ------------------------------------------------------------------ */
function EditorialDesktop() {
  // font sizes expressed in cqw (1cqw = 1% of stage width) => fully proportional
  const h = 'font-display font-bold text-ink leading-[1.1] text-[2.05cqw]'
  const hLg = 'font-display font-bold text-ink leading-[1.1] text-[2.55cqw]'
  const p = 'font-body text-ash text-[1.12cqw] leading-[1.7]'
  return (
    <div className="mx-auto hidden w-full max-w-[1400px] px-8 lg:block">
      <div className="relative [container-type:inline-size]" style={{ aspectRatio: '1920 / 2004' }}>
        {/* Cocktail image (Image 20) — top-left, sits IN FRONT of the salmon plate */}
        <img
          src={COCKTAIL}
          alt="Cocktail with lime and herb"
          className="absolute left-[11.77%] top-[1%] z-10 h-[35.4%] w-[25.1%] object-cover"
        />

        {/* Melt in Your Mouth — top right */}
        <div className="absolute left-[58.65%] top-[1.2%] w-[26.5%]">
          <h2 className={h}>Melt in Your Mouth</h2>
          <p className={`${p} mt-[1.6cqw]`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <p className={`${p} mt-[1.6cqw]`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque
            ornare nunc nisl. Augue habitant accumsan, ut parturient orci ac etiam congue mi.
          </p>
        </div>

        {/* Salmon plate image (Image 21) — sits BEHIND the cocktail, shifted right/down */}
        <img
          src={PLATE}
          alt="Pan-seared salmon with grain salad"
          className="absolute left-[14%] top-[24.6%] z-0 h-[44%] w-[52%] object-cover"
        />

        {/* The Best Taste — right, aligned to lower plate */}
        <div className="absolute left-[68.8%] top-[56.2%] w-[23%]">
          <h2 className={h}>The Best Taste</h2>
          <p className={`${p} mt-[1.2cqw]`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        {/* Cooking Suggestions — centered text block lower down */}
        <div className="absolute left-[36.82%] top-[79.4%] w-[26%]">
          <p className={p}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque
            ornare nunc nisl. Augue habitant accumsan, ut parturient orci ac etiam congue mi.
          </p>
          <h2 className={`${hLg} mt-[1.6cqw]`}>Cooking Suggestions</h2>
          <p className={`${p} mt-[1.2cqw]`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
      </div>
    </div>
  )
}

/* Mobile / tablet — clean stacked version */
function EditorialMobile() {
  return (
    <div className="container-x space-y-12 lg:hidden">
      <img src={COCKTAIL} alt="Cocktail with lime and herb" className="w-full max-w-sm object-cover" style={{ aspectRatio: '486 / 678' }} />
      <div>
        <h2 className="t-h3 font-display font-bold">Melt in Your Mouth</h2>
        <p className="mt-4 font-body text-[15px] leading-relaxed text-ash">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <p className="mt-4 font-body text-[15px] leading-relaxed text-ash">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque ornare
          nunc nisl. Augue habitant accumsan, ut parturient orci ac etiam congue mi.
        </p>
      </div>
      <img src={PLATE} alt="Pan-seared salmon with grain salad" className="w-full object-cover" style={{ aspectRatio: '822 / 903' }} />
      <div>
        <h2 className="t-h3 font-display font-bold">The Best Taste</h2>
        <p className="mt-4 font-body text-[15px] leading-relaxed text-ash">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>
      <div>
        <p className="font-body text-[15px] leading-relaxed text-ash">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque ornare
          nunc nisl. Augue habitant accumsan, ut parturient orci ac etiam congue mi.
        </p>
        <h2 className="mt-5 t-h3 font-display font-bold">Cooking Suggestions</h2>
        <p className="mt-4 font-body text-[15px] leading-relaxed text-ash">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>
    </div>
  )
}

function Pagination() {
  return (
    <section className="bg-sage py-16">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-3 items-center gap-4 px-8">
        {/* Previous */}
        <Link to="/portfolio" className="group text-left">
          <span className="flex items-center gap-3 font-body text-xs uppercase tracking-[0.2em] text-ash">
            <ArrowLeft className="h-4 w-5 transition group-hover:-translate-x-1" />
            Previous Page
          </span>
          <span className="mt-2 block font-display text-xl font-bold text-forest transition group-hover:text-olive sm:text-2xl">
            Strip Steak With Rosemary Butter
          </span>
        </Link>

        {/* Grid */}
        <Link to="/portfolio" aria-label="Back to portfolio" className="mx-auto text-forest transition hover:text-olive">
          <GridDots className="h-7 w-7" />
        </Link>

        {/* Next */}
        <Link to="/portfolio" className="group text-right">
          <span className="flex items-center justify-end gap-3 font-body text-xs uppercase tracking-[0.2em] text-ash">
            Next Page
            <ArrowRight className="h-4 w-5 transition group-hover:translate-x-1" />
          </span>
          <span className="mt-2 block font-display text-xl font-bold text-forest transition group-hover:text-olive sm:text-2xl">
            Option of natural wine available
          </span>
        </Link>
      </div>
    </section>
  )
}

export default function PortfolioSingle() {
  return (
    <>
      <PageHero
        title="Deep Sea Snow White Cod Fillet"
        bg="/images/portfolio-single-hero.png"
        overlay={30}
        scroll
      />

      <section className="bg-white py-24 lg:py-28">
        <EditorialDesktop />
        <EditorialMobile />

        {/* Bottom wide image (1360x756) — centered */}
        <Reveal className="mx-auto mt-16 w-full max-w-[1400px] px-8 lg:mt-4">
          <img
            src={BLUE}
            alt="Crispy salmon on a blue plate with vegetables"
            className="mx-auto w-full object-cover lg:w-[70.8%]"
            style={{ aspectRatio: '1360 / 756' }}
          />
        </Reveal>
      </section>

      <Pagination />
    </>
  )
}
