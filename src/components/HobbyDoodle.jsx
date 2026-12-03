const svgProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.5',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'h-full w-full',
  'aria-hidden': 'true',
  focusable: 'false',
}

function BooksDoodle() {
  return (
    <svg {...svgProps}>
      <rect x="8" y="13" width="32" height="8" rx="2" />
      <rect x="10" y="21" width="28" height="8" rx="2" />
      <rect x="12" y="29" width="24" height="8" rx="2" />
      <path d="M13 17h7M15 25h7M17 33h6" />
      <path d="M30 13v8l-2-1.5-2 1.5v-8" />
    </svg>
  )
}

function CookiesDoodle() {
  return (
    <svg {...svgProps}>
      <circle cx="24" cy="25" r="13" />
      <circle cx="19" cy="20" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="28" cy="18" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="30" cy="27" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="22" cy="30" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="17" cy="27" r="1.2" fill="currentColor" stroke="none" />
      <path d="M13 36c3 2 7 3 11 3" opacity=".5" />
    </svg>
  )
}

function JournalDoodle() {
  return (
    <svg {...svgProps}>
      <rect x="12" y="10" width="20" height="28" rx="2" />
      <path d="M18 10v28" />
      <path d="M22 18h6M22 23h6M22 28h4" />
      <path d="M33 15l4 4-9 13-5 1 1-5 9-13Z" />
      <path d="M32 17l3 3" opacity=".6" />
    </svg>
  )
}

export function HobbyDoodle({ title }) {
  if (title === 'Reading') return <BooksDoodle />
  if (title === 'Baking') return <CookiesDoodle />
  if (title === 'Journaling') return <JournalDoodle />
  return null
}
