import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'

/* ----------------------------------------------------------------
   Single Post — WITH Sidebar
   Two-column body: article (left, ~2/3) + sidebar (right, ~1/3),
   followed by a full-width prev/next banner, a comments thread,
   and a "Leave a Reply" form.
------------------------------------------------------------------- */

const AVATAR = '/images/avatar-john.jpg'
const POST_TITLE = 'Three Ideas for Cooking Goat Meat at Home'
const TAGS = ['Design', 'Photography', 'Images', 'Video', 'Music', 'Travel']

const CATEGORIES = [
  { label: 'Fashion', count: 16 },
  { label: 'Food', count: 20 },
  { label: 'Music', count: 12 },
  { label: 'Travel', count: 36 },
]

const RECENT_COMMENTS = [
  { who: 'John Mcoy', text: 'Vegan baked oatmeal with fresh berries', date: 'October 17,2021' },
  { who: 'Ava', text: '50 Foods That Are Super Healthy', date: 'October 17,2021' },
  { who: 'Candy', text: 'How Many Carbs Should You Eat for Weight Loss?', date: 'October 17,2021' },
  { who: 'Danny', text: '22 Foods That Can Give You More Energy', date: 'October 17,2021' },
]

const ARCHIVES = [
  { label: 'October 2021', count: 12 },
  { label: 'September 2021', count: 6 },
  { label: 'August 2021', count: 23 },
]

const RECENT_POSTED = [
  { img: '/images/blog-recent-leek.png', title: 'Vegan baked oatmeal with fresh berries', date: 'October 17,2021' },
  { img: '/images/blog-recent-sauce.png', title: 'Vegan baked oatmeal with fresh berries', date: 'October 17,2021' },
  { img: '/images/blog-leek.png', title: 'Vegan baked oatmeal with fresh berries', date: 'October 17,2021' },
  { img: '/images/blog-blacksauce.png', title: 'Vegan baked oatmeal with fresh berries', date: 'October 17,2021' },
]

const COMMENTS = [
  {
    name: 'Leslie Alexander',
    date: 'March 12,2020,7:08 pm',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.',
    replies: [
      {
        name: 'Jenifier Lopez',
        date: 'March 12,2020,7:08 pm',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.',
      },
    ],
  },
  {
    name: 'Jane Cooper',
    date: 'March 12,2020,7:08 pm',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.',
  },
  {
    name: 'Jenny Wilson',
    date: 'March 12,2020,7:08 pm',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.',
  },
]

const DotDivider = ({ className = '' }) => (
  <span className={`block border-t-2 border-dotted border-ink/25 ${className}`} />
)

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section
      className="relative flex min-h-[62vh] items-end overflow-hidden bg-cover bg-center lg:min-h-[68vh]"
      style={{ backgroundImage: "url('/images/blog-single-hero.png')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/45" />
      <div className="container-x relative z-10 pb-14 pt-32 text-white">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block border border-white/80 px-6 py-1.5 font-body text-sm tracking-wide">
            Fashion
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-[56px]">
            {POST_TITLE}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-sm text-white/90">
            <img src={AVATAR} alt="Julie Christie" className="h-9 w-9 rounded-full object-cover ring-2 ring-white/70" />
            <span>Julie Christie</span>
            <span className="text-white/50">•</span>
            <span>October 17,2021</span>
            <span className="text-white/50">•</span>
            <span>3:33 pm</span>
            <span className="text-white/50">•</span>
            <span>2 comments</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- SIDEBAR ---------------- */
function SidebarHeading({ children }) {
  return (
    <div className="mb-4">
      <h3 className="font-display text-2xl font-bold text-ink">{children}</h3>
      <DotDivider className="mt-3" />
    </div>
  )
}

function Sidebar() {
  return (
    <aside className="space-y-12">
      {/* Search */}
      <div className="flex items-center justify-between border-b border-ink/30 pb-3">
        <input
          type="text"
          placeholder="Search......"
          className="w-full bg-transparent font-body text-sm text-ink placeholder:text-ash focus:outline-none"
        />
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-ink" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.2-3.2" />
        </svg>
      </div>

      {/* Categories */}
      <div>
        <SidebarHeading>Categories</SidebarHeading>
        <ul className="space-y-3 font-body text-[15px] text-ink/80">
          {CATEGORIES.map((c) => (
            <li key={c.label} className="flex items-center justify-between">
              <span className="transition hover:text-olive">{c.label}</span>
              <span className="text-ash">{c.count}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Recent Comments */}
      <div>
        <SidebarHeading>Recent Comments</SidebarHeading>
        <ul className="space-y-3 font-body text-[13px] leading-snug text-ink/70">
          {RECENT_COMMENTS.map((c, i) => (
            <li key={i}>
              <span className="text-olive">{c.who}</span> <span className="text-ink/80">{c.text}</span>
              <div className="mt-0.5 text-xs text-ash">{c.date}</div>
            </li>
          ))}
        </ul>
      </div>

      {/* Archives */}
      <div>
        <SidebarHeading>Archives</SidebarHeading>
        <ul className="space-y-4 font-body text-[15px] text-ink/80">
          {ARCHIVES.map((a) => (
            <li key={a.label} className="flex items-center justify-between border-b border-dotted border-ink/20 pb-3 last:border-0">
              <span className="transition hover:text-olive">{a.label}</span>
              <span className="text-ash">{a.count}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Recent Posted */}
      <div>
        <SidebarHeading>Recent Posted</SidebarHeading>
        <ul className="space-y-5">
          {RECENT_POSTED.map((p, i) => (
            <li key={i} className="flex gap-4">
              <img src={p.img} alt="" className="h-14 w-14 shrink-0 object-cover" />
              <div className="min-w-0">
                <p className="font-body text-sm font-medium leading-snug text-ink">{p.title}</p>
                <p className="mt-1 font-body text-xs text-olive">
                  Julie Christie <span className="text-ash">{p.date}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags */}
      <div>
        <SidebarHeading>Tags</SidebarHeading>
        <div className="flex flex-wrap gap-2.5">
          {TAGS.map((t) => (
            <span
              key={t}
              className="border border-ink/30 px-4 py-1.5 font-body text-sm text-ink/80 transition hover:bg-forest hover:text-white"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </aside>
  )
}

/* ---------------- ARTICLE (left column) ---------------- */
function Article() {
  return (
    <div className="min-w-0">
      {/* breadcrumb */}
      <nav className="font-body text-sm text-ash">
        <Link to="/" className="transition hover:text-ink">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/blogs" className="transition hover:text-ink">Blog</Link>
        <span className="mx-2">/</span>
        <span className="text-ink/70">{POST_TITLE}</span>
      </nav>

      <Reveal>
        <p className="mt-8 font-body text-[15px] leading-[1.9] text-ink/80">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.
          Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis
          fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor
          sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas
          ultricies purus auctor tincidunt lacus nunc.
        </p>
      </Reveal>

      {/* image cluster: big left + two stacked right, heights aligned */}
      <Reveal delay={0.05}>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-12">
          {/* big image defines the block height via its aspect ratio */}
          <div className="sm:col-span-8" style={{ aspectRatio: '792 / 848' }}>
            <img
              src="/images/blog-single-lamb.png"
              alt="Plated rack of lamb with greens"
              className="h-full w-full object-cover"
            />
          </div>
          {/* right column stretches to the same height; two equal rows */}
          <div className="grid grid-cols-2 gap-5 sm:col-span-4 sm:grid-cols-1 sm:grid-rows-2">
            <img
              src="/images/blog-leek.png"
              alt="Leek on a green brushstroke"
              className="h-full w-full object-cover"
            />
            <img
              src="/images/blog-blacksauce.png"
              alt="Plated dish with black sauce"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <p className="mt-10 font-body text-[15px] leading-[1.9] text-ink/80">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.
          Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis
          fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor
          sit amet consectetur adipiscing elit.
        </p>
      </Reveal>

      {/* inline quote */}
      <div className="relative my-12">
        <span className="pointer-events-none absolute -top-6 right-2 select-none font-display text-[120px] leading-none text-olive/15">
          &rdquo;
        </span>
        <blockquote className="mx-auto max-w-[560px] text-center font-display text-xl font-bold italic leading-[1.6] text-olive sm:text-2xl">
          &ldquo; Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus
          imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc.
        </blockquote>
      </div>

      <Reveal>
        <p className="font-body text-[15px] leading-[1.9] text-ink/80">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.
          Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis
          fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor
          sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas
          ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis fringilla sagittis.
          Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor sit amet, consectetur
          adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id
          penatibus imperdiet.
        </p>
      </Reveal>

      {/* tags */}
      <div className="mt-10 flex flex-wrap items-center gap-2.5">
        <span className="mr-2 font-display text-lg font-bold text-ink">Tags:</span>
        {TAGS.map((t) => (
          <span
            key={t}
            className="border border-ink/30 px-4 py-1.5 font-body text-sm text-ink/80 transition hover:bg-forest hover:text-white"
          >
            {t}
          </span>
        ))}
      </div>

      {/* author */}
      <div className="mt-12 flex items-center gap-6">
        <img src={AVATAR} alt="Julie Christie" className="h-24 w-24 shrink-0 rounded-full object-cover" />
        <div>
          <h4 className="font-display text-2xl font-bold text-ink">Julie Christie</h4>
          <p className="mt-2 max-w-md font-body leading-relaxed text-ash">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ---------------- PREV / NEXT BANNER ---------------- */
function PrevNext() {
  return (
    <section className="relative w-full">
      <img
        src="/images/blog-prevnext.png"
        alt="Previous post: 7 Reasons to Start Your Day With Lemon Water — Next post: 12 Sparkling Wines We're Loving This Summer"
        className="block w-full object-cover"
      />
      {/* transparent click zones over each half */}
      <Link
        to="/blogs/goat-meat"
        aria-label="Previous post: 7 Reasons to Start Your Day With Lemon Water"
        className="absolute inset-y-0 left-0 w-1/2"
      />
      <Link
        to="/blogs/goat-meat"
        aria-label="Next post: 12 Sparkling Wines We're Loving This Summer"
        className="absolute inset-y-0 right-0 w-1/2"
      />
    </section>
  )
}

/* ---------------- COMMENTS ---------------- */
function CommentItem({ c, nested = false }) {
  return (
    <div className={nested ? 'mt-8 pl-10 sm:pl-16' : 'mt-8'}>
      <div className="flex items-start gap-4">
        <img src={AVATAR} alt={c.name} className="h-11 w-11 shrink-0 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h4 className="font-display text-base font-bold text-ink">{c.name}</h4>
              <p className="mt-0.5 font-body text-xs text-ash">{c.date}</p>
            </div>
            <button className="font-display text-sm font-bold text-ink transition hover:text-olive">
              Reply
            </button>
          </div>
          <p className="mt-3 font-body text-[15px] leading-relaxed text-ink/80">{c.text}</p>
        </div>
      </div>
      {c.replies?.map((r, i) => (
        <CommentItem key={i} c={r} nested />
      ))}
    </div>
  )
}

function Comments() {
  return (
    <section className="container-x py-16 lg:py-20">
      <h2 className="text-center font-display text-3xl font-bold text-ink sm:text-4xl">5 Comments</h2>
      <div className="mx-auto mt-8 max-w-[820px]">
        {COMMENTS.map((c, i) => (
          <CommentItem key={i} c={c} />
        ))}
        <DotDivider className="mt-12" />
      </div>
    </section>
  )
}

/* ---------------- REPLY FORM ---------------- */
function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block font-display text-base font-bold text-ink">{label}</label>
      {children}
    </div>
  )
}

function ReplyForm() {
  const input = 'w-full border border-ink/25 bg-white px-4 py-3 font-body text-[15px] text-ink focus:border-forest focus:outline-none'
  return (
    <section className="container-x pb-20 lg:pb-28">
      <div className="mx-auto max-w-[820px]">
        <h2 className="text-center font-display text-3xl font-bold text-ink sm:text-4xl">Leave a Reply</h2>
        <div className="mt-10 space-y-6">
          <Field label="Comment">
            <textarea rows={6} className={`${input} resize-none`} />
          </Field>
          <Field label="Name*">
            <input type="text" className={input} />
          </Field>
          <Field label="Email*">
            <input type="email" className={input} />
          </Field>
          <Field label="Website">
            <input type="text" className={input} />
          </Field>
          <button className="bg-olive px-8 py-3.5 font-body text-sm font-medium uppercase tracking-[0.12em] text-white transition hover:bg-forest">
            Post Comment
          </button>
        </div>
      </div>
    </section>
  )
}

/* ---------------- PAGE ---------------- */
export default function BlogSingle() {
  return (
    <>
      <Hero />

      <section className="bg-white pt-14 lg:pt-20">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
          <Article />
          <Sidebar />
        </div>
      </section>

      <div className="mt-16 lg:mt-20">
        <PrevNext />
      </div>

      <Comments />
      <ReplyForm />
    </>
  )
}
