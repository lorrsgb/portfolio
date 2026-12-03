import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { portfolioData } from '../data/portfolio'
import { SmartImage } from './SmartImage'
import { CoffeeDoodle, GradCapDoodle } from './Doodles'

function CompassDoodle({ className = 'h-16 w-16' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="24" cy="24" r="15" />
      <path d="M29 19l-3 8-8 3 3-8 8-3Z" />
      <circle cx="24" cy="24" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0 })
  const { school, degree, years, experience, career, logo } = portfolioData.education

  return (
    <motion.section
      id="education"
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative scroll-mt-20 bg-tint-3 w-full border-b border-stone-300/80 py-12 md:py-16"
    >
      {/* Small open-book doodle near the header */}
      <span className="absolute top-10 left-8 pointer-events-none" aria-hidden="true">
        <svg
          className="w-10 h-10"
          viewBox="0 0 48 48"
          fill="none"
          stroke="#A66E4E"
          strokeWidth="1.5"
          opacity="0.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 14c6-3 12-3 16 0 4-3 10-3 16 0v22c-6-3-12-3-16 0-4-3-10-3-16 0V14Z" />
          <path d="M24 14v22" />
        </svg>
      </span>
      {/* Tiny star near the top-right */}
      <span className="absolute top-12 right-12 pointer-events-none" aria-hidden="true">
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#A66E4E"
          strokeWidth="1.5"
          opacity="0.35"
          strokeLinejoin="round"
        >
          <path d="M12 2 L13.5 6.5 L18 8 L14 10.5 L14.5 15 L12 12 L9.5 15 L10 10.5 L6 8 L10.5 6.5 Z" />
        </svg>
      </span>
      {/* Graduation cap doodle near the header */}
      <span className="absolute top-10 right-24 hidden md:block pointer-events-none" aria-hidden="true">
        <GradCapDoodle className="w-10 h-10" />
      </span>

      <div className="px-6 md:px-16 lg:px-24 space-y-6">
        <h2 className="text-center font-serif text-2xl md:text-3xl font-bold text-primary">
          Education &amp; Career
        </h2>
        <p className="mt-3 text-center text-muted max-w-xl mx-auto">
          Where I&rsquo;m learning and leading.
        </p>
        {/* Wavy underline accent beneath the header */}
        <span className="relative -mt-2 block w-full pointer-events-none" aria-hidden="true">
          <svg
            className="w-full h-4"
            viewBox="0 0 300 12"
            fill="none"
            stroke="#A66E4E"
            strokeWidth="1.5"
            opacity="0.35"
          >
            <path
              d="M4 9 Q 40 5 78 8 Q 130 11 150 4 Q 180 2 220 6 Q 260 9 296 5"
              strokeLinecap="round"
            />
          </svg>
        </span>

        <div className="mt-10 grid gap-6 md:grid-cols-2 max-w-5xl mx-auto items-stretch">
          {/* Education */}
          <article className="glass rounded-2xl p-6 md:p-8 flex flex-col items-center text-center gap-4">
            <SmartImage
              sources={[
                logo,
                '/tup-logo.png',
                '/tup-logo.jpg',
                '/tup-logo.jpeg',
                '/tup-logo.svg',
              ]}
              alt={`${school} logo`}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-24 w-24 object-contain drop-shadow-[0_6px_10px_rgba(158,84,46,0.18)]"
            />
            <h3 className="font-serif text-lg md:text-xl font-semibold text-heading leading-snug">
              {school}
            </h3>
            <p className="text-sm md:text-base text-muted">
              <span className="font-medium text-heading">{degree}</span>
              <span className="ml-2 italic text-primary/80">{years}</span>
            </p>
            <p className="text-sm text-muted leading-relaxed">{experience}</p>
          </article>

          {/* Career */}
          <article className="glass rounded-2xl p-6 md:p-8 flex flex-col items-center text-center gap-4">
            <div className="flex h-24 w-24 items-center justify-center text-[#A66E4E] opacity-70">
              <CompassDoodle />
            </div>
            <h3 className="font-serif text-lg md:text-xl font-semibold text-heading">Career</h3>
            <p className="text-sm text-muted leading-relaxed">{career}</p>
            <span className="absolute bottom-4 right-5 hidden md:block pointer-events-none" aria-hidden="true">
              <CoffeeDoodle className="w-8 h-8" />
            </span>
          </article>
        </div>
      </div>
    </motion.section>
  )
}
