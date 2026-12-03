const doodleProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: '#A66E4E',
  strokeWidth: '1.5',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  opacity: '0.35',
  'aria-hidden': 'true',
  focusable: 'false',
}

export function CoffeeDoodle({ className = 'w-8 h-8' }) {
  return (
    <svg {...doodleProps} className={className}>
      <path d="M10 19h20v9a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8V19Z" />
      <path d="M30 21h4a4 4 0 0 1 0 8h-4" />
      <path d="M15 15c0-3 2-4 2-7M21 15c0-3 2-4 2-7M27 15c0-3 2-4 2-7" />
      <path d="M9 40h26" />
    </svg>
  )
}

export function GradCapDoodle({ className = 'w-9 h-9' }) {
  return (
    <svg {...doodleProps} className={className}>
      <path d="M7 20 24 12l17 8-17 8-17-8Z" />
      <path d="M14 24v7c0 3 4.5 5 10 5s10-2 10-5v-7" />
      <path d="M41 20v9" />
      <path d="M41 29l2 3" />
    </svg>
  )
}

export function MagnifierDoodle({ className = 'w-8 h-8' }) {
  return (
    <svg {...doodleProps} className={className}>
      <circle cx="20" cy="20" r="11" />
      <path d="M28 28 40 40" />
      <path d="M14 17c1-3 3-5 6-6" />
      <path d="M38 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z" />
    </svg>
  )
}

export function LightbulbDoodle({ className = 'w-8 h-8' }) {
  return (
    <svg {...doodleProps} className={className}>
      <path d="M24 7a9 9 0 0 0-5 16.5V28h10v-4.5A9 9 0 0 0 24 7Z" />
      <path d="M19 32h10M20 36h8M22 40h4" />
      <path d="M10 14l-3-3M38 14l3-3M8 24H4M44 24h-4" />
    </svg>
  )
}

export function HeartDoodle({ className = 'w-5 h-5' }) {
  return (
    <svg {...doodleProps} className={className}>
      <path d="M24 40C16 33 8 26 8 18a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 8-8 15-16 22Z" />
    </svg>
  )
}

export function StarDoodle({ className = 'w-4 h-4' }) {
  return (
    <svg {...doodleProps} className={className}>
      <path d="M24 6l3 10 10 3-10 3-3 10-3-10-10-3 10-3 3-10Z" />
    </svg>
  )
}
