// Inline SVG icons used across the site.

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const ArrowRight = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}><path d="M4 12h15M13 6l6 6-6 6" /></svg>
)
export const ArrowLeft = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}><path d="M20 12H5M11 6l-6 6 6 6" /></svg>
)
export const Chevron = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}><path d="M6 9l6 6 6-6" /></svg>
)
export const Hamburger = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}><path d="M3 7h18M3 14h18" /></svg>
)
export const Close = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}><path d="M5 5l14 14M19 5L5 19" /></svg>
)
export const Play = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke="none"><path d="M8 5.5v13l11-6.5-11-6.5Z" /></svg>
)

// Feature icons (chunky outline to echo the design)
export const Fish = ({ className = '' }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
    <path d="M6 24c8-9 20-12 28-9 4 1.5 7 4.5 8 9-1 4.5-4 7.5-8 9-8 3-20 0-28-9Z" />
    <path d="M6 24c-2-3-2-6 0-9 3 2 4 5 4 9-0 4-1 7-4 9-2-3-2-6 0-9Z" />
    <circle cx="33" cy="21" r="1.6" fill="currentColor" stroke="none" />
  </svg>
)
export const Carrot = ({ className = '' }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
    <path d="M14 34c-2 4-2 8-2 8s4 0 8-2l16-16c2-2 2-5 0-7s-5-2-7 0L14 34Z" />
    <path d="M30 14c1-4 4-6 8-6-0 4-2 7-6 8M34 18c4-1 7 1 8 5-4 1-7-0-9-3" />
    <path d="M18 30l4 4M24 24l4 4" />
  </svg>
)
export const Citrus = ({ className = '' }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
    <circle cx="24" cy="24" r="17" />
    <circle cx="24" cy="24" r="11" />
    {Array.from({ length: 8 }).map((_, i) => (
      <line key={i} x1="24" y1="24" x2={24 + 11 * Math.cos((Math.PI * 2 * i) / 8)} y2={24 + 11 * Math.sin((Math.PI * 2 * i) / 8)} />
    ))}
  </svg>
)
export const featureIcon = { fish: Fish, carrot: Carrot, citrus: Citrus }

// Social
export const Instagram = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>
)
export const Twitter = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke="none"><path d="M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.9 3.7A11.4 11.4 0 0 1 3.6 4.5a4 4 0 0 0 1.3 5.4c-.7 0-1.3-.2-1.8-.5v.1a4 4 0 0 0 3.2 3.9c-.6.2-1.2.2-1.8.1a4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18a11.3 11.3 0 0 0 6.1 1.8c7.4 0 11.4-6.1 11.4-11.4v-.5c.8-.6 1.5-1.3 2-2Z" /></svg>
)
export const Facebook = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke="none"><path d="M13.5 21v-7.3h2.5l.4-2.9h-2.9V8.9c0-.8.2-1.4 1.4-1.4h1.5V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8v2.9h2.3V21h3.2Z" /></svg>
)
export const Youtube = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}><rect x="3" y="6" width="18" height="12" rx="3.5" /><path d="M10.5 9.5l4.5 2.5-4.5 2.5v-5Z" fill="currentColor" stroke="none" /></svg>
)
export const SOCIALS = [
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: Twitter, label: 'Twitter', href: '#' },
  { Icon: Facebook, label: 'Facebook', href: '#' },
  { Icon: Youtube, label: 'YouTube', href: '#' },
]
