import { Link } from 'react-router-dom'

// Bracket-framed "FoodZero" wordmark from the design.
// `tone` controls colour: 'light' (on dark/photo) or 'dark' (on light bg).
export default function Logo({ tone = 'light', className = '' }) {
  const color = tone === 'dark' ? 'text-forest' : 'text-white'
  const border = tone === 'dark' ? 'border-forest/70' : 'border-white/70'
  return (
    <Link to="/" className={`inline-flex items-center ${className}`} aria-label="FoodZero home">
      <span className={`relative inline-block px-3 ${color}`}>
        {/* top + bottom bracket frame, open on the sides */}
        <span className={`pointer-events-none absolute inset-x-0 top-0 h-2 border-t border-l border-r ${border}`} />
        <span className={`pointer-events-none absolute inset-x-0 bottom-0 h-2 border-b border-l border-r ${border}`} />
        <span className="font-display text-3xl font-bold tracking-tight sm:text-[2rem]">FoodZero</span>
      </span>
    </Link>
  )
}
