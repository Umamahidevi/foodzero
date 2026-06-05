import { useSearchParams, Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/Icons'
import { BLOG_POSTS } from '../data/site'

function Meta({ post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-sm text-olive">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-forest text-xs font-medium text-white">
        {post.author.charAt(0)}
      </span>
      <span className="font-medium">{post.author}</span>
      <span className="text-ash">•</span>
      <span>{post.date}</span>
      <span className="text-ash">•</span>
      <span>{post.time}</span>
      <span className="text-ash">•</span>
      <span>{post.comments} comments</span>
    </div>
  )
}

function PostCard({ post, horizontal = false }) {
  if (horizontal) {
    return (
      <article className="grid items-center gap-10 md:grid-cols-2">
        <div className="relative overflow-hidden">
          <img src={post.img} alt={post.title} className="w-full object-cover transition duration-700 hover:scale-105" style={{ aspectRatio: '4/3' }} />
          <span className="absolute right-0 top-6 bg-olive px-6 py-2 font-display text-lg text-white">{post.tag}</span>
        </div>
        <div className="flex flex-col justify-center">
          <Meta post={post} />
          <h3 className="mt-4 t-h3 font-display font-bold">{post.title}</h3>
          <span className="mt-4 block border-t-2 border-dotted border-ink/40" />
          <p className="mt-4 font-body font-medium text-ink/80">{post.excerpt}</p>
          <Link to="/blogs/goat-meat" className="group mt-5 inline-flex items-center gap-3 font-body font-medium text-ink">
            Read More <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    )
  }
  return (
    <article>
      <div className="relative overflow-hidden">
        <img src={post.img} alt={post.title} className="w-full object-cover transition duration-700 hover:scale-105" style={{ aspectRatio: '4/3' }} />
        <span className="absolute right-0 top-6 bg-olive px-6 py-2 font-display text-lg text-white">{post.tag}</span>
      </div>
      <div className="mt-6">
        <Meta post={post} />
        <h3 className="mt-4 t-h3 font-display font-bold">{post.title}</h3>
        <span className="mt-4 block border-t-2 border-dotted border-ink/40" />
        <p className="mt-4 font-body font-medium text-ink/80">{post.excerpt}</p>
        <Link to="/blogs/goat-meat" className="group mt-5 inline-flex items-center gap-3 font-body font-medium text-ink">
          Read More <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  )
}

const LAYOUTS = [
  { key: 'two', label: '2 Columns' },
  { key: 'one', label: '1 Column' },
]

export default function Blogs() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('layout')
  const layout = ['two', 'one'].includes(requested) ? requested : 'two'

  const titleMap = {
    two: 'Blogs - Two Columns',
    one: 'Blog List - One Column',
  }
  const crumbMap = {
    two: 'Blog Two Columns',
    one: 'Blog List One Column',
  }

  return (
    <>
      <PageHero
        title={titleMap[layout]}
        subtitle="It is easy way to create your beautiful blog for daily"
        bg="/images/blogs-hero.jpg"
        breadcrumb={[{ label: 'Blog', to: '/blogs' }, { label: crumbMap[layout] }]}
      />

      <section className="bg-white py-16">
        <div className="container-x">
          {/* layout switcher */}
          <div className="mb-12 flex flex-wrap gap-3">
            {LAYOUTS.map((l) => (
              <button
                key={l.key}
                onClick={() => setParams({ layout: l.key })}
                className={`px-5 py-2 font-body text-sm tracking-wide transition ${
                  layout === l.key ? 'bg-forest text-white' : 'border border-forest/40 text-forest hover:bg-sage'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {layout === 'two' && (
            <>
              <div className="grid gap-x-12 gap-y-16 md:grid-cols-2">
                {BLOG_POSTS.map((p, i) => (
                  <Reveal key={p.title} delay={(i % 2) * 0.08}>
                    <PostCard post={p} />
                  </Reveal>
                ))}
              </div>
              <nav className="mt-16 flex items-center justify-center gap-3 font-body text-sm">
                <button className="px-4 py-2 text-ash transition hover:text-ink">Prev</button>
                {[2, 3, 4].map((n) => (
                  <button
                    key={n}
                    className="flex h-10 w-10 items-center justify-center border border-forest/40 text-forest transition hover:bg-forest hover:text-white"
                  >
                    {n}
                  </button>
                ))}
                <button className="border border-forest/40 px-4 py-2 text-forest transition hover:bg-forest hover:text-white">
                  Next
                </button>
              </nav>
            </>
          )}

          {layout === 'one' && (
            <div className="space-y-16">
              {BLOG_POSTS.map((p, i) => (
                <Reveal key={p.title} delay={0.04 * i}>
                  <PostCard post={p} horizontal />
                </Reveal>
              ))}
              <div className="flex justify-center pt-4">
                <button className="inline-flex items-center justify-center border border-ink/40 px-8 py-2.5 font-body text-sm text-ink transition-all duration-300 hover:bg-ink hover:text-white">
                  Loading…
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
