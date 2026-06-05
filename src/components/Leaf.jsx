// Thin line-art botanical decorations echoing the Figma design's accents.

export function MonsteraLeaf({ className = '', stroke = 'currentColor' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke={stroke} strokeWidth="1" aria-hidden="true">
      <path d="M100 12c-30 0-58 22-72 52-12 26-14 56 2 84 14 24 40 40 70 40s56-16 70-40c16-28 14-58 2-84C158 34 130 12 100 12Z" />
      <path d="M100 26v160" />
      <path d="M100 60c-16-6-30-4-44 6M100 60c16-6 30-4 44 6" />
      <path d="M100 98c-20-8-38-6-56 6M100 98c20-8 38-6 56 6" />
      <path d="M100 138c-18-6-34-4-50 6M100 138c18-6 34-4 50 6" />
      <path d="M62 70c-4 10-6 22-4 34M138 70c4 10 6 22 4 34" />
    </svg>
  )
}

export function HerbSprig({ className = '', stroke = 'currentColor' }) {
  return (
    <svg viewBox="0 0 240 120" className={className} fill="none" stroke={stroke} strokeWidth="1" aria-hidden="true">
      <path d="M10 60c60-4 130-10 220-46" />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 30 + i * 22
        const y = 58 - i * 4.5
        return (
          <g key={i}>
            <path d={`M${x} ${y} q14 -20 30 -18 q-6 18 -30 18`} />
            <path d={`M${x} ${y} q14 16 32 12 q-8 -16 -32 -12`} />
          </g>
        )
      })}
    </svg>
  )
}

export function TomatoOutline({ className = '', stroke = 'currentColor' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke={stroke} strokeWidth="1" aria-hidden="true">
      <circle cx="80" cy="120" r="56" />
      <circle cx="80" cy="120" r="40" />
      {Array.from({ length: 7 }).map((_, i) => (
        <ellipse key={i} cx="80" cy="120" rx="10" ry="26" transform={`rotate(${(360 / 7) * i} 80 120)`} />
      ))}
      <path d="M80 64c-6-14-18-22-34-22 2 16 12 28 28 30M80 64c6-14 18-22 34-22-2 16-12 28-28 30M80 64v-22" />
    </svg>
  )
}

export function CitrusOutline({ className = '', stroke = 'currentColor' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke={stroke} strokeWidth="1" aria-hidden="true">
      <circle cx="100" cy="100" r="80" />
      <circle cx="100" cy="100" r="62" />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1="100" y1="100" x2={100 + 62 * Math.cos((Math.PI * 2 * i) / 10)} y2={100 + 62 * Math.sin((Math.PI * 2 * i) / 10)} />
      ))}
    </svg>
  )
}

// Delicate vine + avocado flourish for the "Pastries & Drinks" heading
export function AvocadoOutline({ className = '', stroke = 'currentColor' }) {
  // Two-avocado line-art (whole + half with pit) — drawn to match the menu design motif.
  return (
    <svg viewBox="0 0 260 230" className={className} fill="none" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* whole avocado (upright, back) */}
      <path d="M150 38 C181 50 196 96 190 138 C185 178 165 205 138 205 C112 205 96 176 99 136 C101 99 119 49 150 38 Z" />
      {/* stem + leaf */}
      <path d="M150 38 C150 26 154 16 166 10" />
      <path d="M166 10 C182 6 198 12 205 26 C190 30 173 26 166 10 Z" />
      {/* front avocado half (tilted) */}
      <path d="M70 96 C104 78 150 96 168 132 C184 165 168 196 132 200 C92 204 55 178 50 142 C46 118 52 106 70 96 Z" transform="rotate(-8 110 150)" />
      {/* pit of the front half */}
      <ellipse cx="108" cy="158" rx="30" ry="34" transform="rotate(-8 108 158)" />
    </svg>
  )
}

export function PastryFlourish({ className = '', stroke = 'currentColor' }) {
  return (
    <svg viewBox="0 0 520 150" className={className} fill="none" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" aria-hidden="true">
      {/* left trailing vine */}
      <path d="M60 110c40 18 92 8 120-26" />
      <path d="M96 96c-10-8-12-22-6-34 10 6 14 20 8 33M120 90c-12-4-20-16-20-30 12 2 22 14 22 28" />
      {/* right trailing vine */}
      <path d="M460 110c-40 18-92 8-120-26" />
      <path d="M424 96c10-8 12-22 6-34-10 6-14 20-8 33M400 90c12-4 20-16 20-30-12 2-22 14-22 28" />
      {/* central avocado outline */}
      <ellipse cx="260" cy="78" rx="26" ry="38" />
      <ellipse cx="260" cy="92" rx="11" ry="14" />
      {/* small sprig on top */}
      <path d="M260 40c-4-12-14-18-26-18 1 12 9 20 22 22M260 40c4-12 14-18 26-18-1 12-9 20-22 22M260 40v-16" />
    </svg>
  )
}
