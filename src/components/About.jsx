import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { portfolioData } from '../data/portfolio'
import { SmartImage } from './SmartImage'
import { CoffeeDoodle, GradCapDoodle, StarDoodle } from './Doodles'
import { HobbyDoodle } from './HobbyDoodle'
import { Sketch } from './Sketch'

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

function Chevron({ direction = 'right', className = 'h-4 w-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={direction === 'right' ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} />
    </svg>
  )
}

const pageTransition = { duration: 0.45, ease: [0.22, 1, 0.36, 1] }

const pageVariants = {
  enter: (direction) => ({ opacity: 0, x: direction > 0 ? 80 : -80 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction > 0 ? -80 : 80 }),
}

function HobbyCard({
  hobby,
  layoutId,
  onActivate,
  className = '',
  innerClassName = '',
  frosted = false,
  elevated = false,
  focused = false,
}) {
  const scale = focused ? 1.2 : frosted ? 0.8 : 1

  return (
    <motion.article
      layoutId={layoutId}
      transition={{ layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
      role="button"
      tabIndex={0}
      aria-pressed={elevated}
      aria-label={`Focus the ${hobby.title} hobby`}
      onClick={onActivate}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onActivate()
        }
      }}
      className={`group cursor-pointer outline-none ${className}`}
    >
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`glass relative flex h-full flex-col rounded-2xl p-6 text-center transition-shadow duration-300 group-focus-visible:ring-2 group-focus-visible:ring-primary/45 ${
          elevated
            ? 'border border-primary/45 bg-[#fbf7f1]/95 shadow-xl shadow-primary/20'
            : 'hover:shadow-lg hover:shadow-primary/15'
        } ${innerClassName}`}
      >
        <div className="hobby-doodle mx-auto mb-4 flex h-16 w-16 items-center justify-center text-[#A66E4E] opacity-80 transition-opacity duration-300 group-hover:opacity-100">
          <HobbyDoodle title={hobby.title} />
        </div>
        <h4 className="font-semibold text-heading">{hobby.title}</h4>
        {hobby.link && (
          <a
            href={hobby.link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="mt-2 inline-flex items-center justify-center gap-1 text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-dark hover:decoration-primary"
          >
            {hobby.link.label}
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        )}
        <p className="mt-3 text-sm text-muted">{hobby.description}</p>

        {/* Frosted veil for the smaller cards resting in the background */}
        {frosted && (
          <span
            className="pointer-events-none absolute inset-0 z-10 rounded-2xl bg-[#f6f1e9]/45 backdrop-blur-[2.5px] transition-colors duration-300 group-hover:bg-[#f6f1e9]/20"
            aria-hidden="true"
          />
        )}
      </motion.div>
    </motion.article>
  )
}

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0 })
  const { school, degree, years, experience, career, logo } = portfolioData.education
  const hobbies = portfolioData.hobbies

  const [page, setPage] = useState('education')
  const [direction, setDirection] = useState(1)
  const [focusedHobby, setFocusedHobby] = useState(null)

  const showPage = (next) => {
    if (next === page) return
    setDirection(next === 'hobbies' ? 1 : -1)
    setPage(next)
    setFocusedHobby(null)
  }

  return (
    <motion.section
      id="about"
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative scroll-mt-20 bg-tint-3 w-full border-b border-stone-300/80 py-12 md:py-16"
    >
      {/* Tiny star near the top-right of the section */}
      <span className="absolute top-10 right-10 pointer-events-none" aria-hidden="true">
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

      <div className="px-6 md:px-16 lg:px-24">
        <div className="relative mx-auto max-w-5xl">
          {/* Shared section header */}
          <div className="relative">
            <h2 className="text-center font-serif text-2xl md:text-3xl font-bold text-primary">
              About me
            </h2>
            {/* Wavy underline accent beneath the header */}
            <span className="relative -mt-1 block w-full pointer-events-none" aria-hidden="true">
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
          </div>

          <div className="relative mt-6">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              {page === 'education' ? (
                <motion.div
                  key="education"
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={pageTransition}
                >
                  <div className="relative">
                    {/* Small open-book doodle near the subtitle */}
                    <span className="absolute -top-2 left-0 pointer-events-none" aria-hidden="true">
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
                    {/* Graduation cap doodle near the subtitle */}
                    <span className="absolute -top-1 right-16 hidden md:block pointer-events-none" aria-hidden="true">
                      <GradCapDoodle className="w-10 h-10" />
                    </span>

                    {/* Page-forward control */}
                    <button
                      type="button"
                      onClick={() => showPage('hobbies')}
                      aria-label="Show my hobbies"
                      className="absolute right-0 top-0 z-20 flex h-10 w-10 items-center justify-center rounded-full glass border border-primary/30 text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10 hover:shadow-md hover:shadow-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45"
                    >
                      <Chevron direction="right" />
                    </button>

                    <div className="px-12 text-center">
                      <h3 className="inline-flex items-center gap-2 text-xl md:text-2xl font-bold text-primary">
                        Education and Career
                        <StarDoodle className="w-4 h-4" />
                      </h3>
                      <p className="mt-3 text-muted max-w-xl mx-auto">
                        Where I&rsquo;m learning and leading.
                      </p>
                    </div>

                    <div className="mt-10 grid gap-6 md:grid-cols-2 max-w-5xl mx-auto items-stretch">
                      {/* Education */}
                      <article className="group glass rounded-2xl p-6 md:p-8 flex flex-col items-center text-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg hover:shadow-primary/10">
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
                          className="h-24 w-24 object-contain drop-shadow-[0_6px_10px_rgba(158,84,46,0.18)] transition-transform duration-300 group-hover:scale-105"
                        />
                        <h4 className="font-serif text-lg md:text-xl font-semibold text-heading leading-snug">
                          {school}
                        </h4>
                        <p className="text-sm md:text-base text-muted">
                          <span className="font-medium text-heading">{degree}</span>
                          <span className="ml-2 italic text-primary/80">{years}</span>
                        </p>
                        <p className="text-sm text-muted leading-relaxed">{experience}</p>
                      </article>

                      {/* Career */}
                      <article className="group glass rounded-2xl p-6 md:p-8 flex flex-col items-center text-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg hover:shadow-primary/10">
                        <div className="flex h-24 w-24 items-center justify-center text-[#A66E4E] opacity-70 transition-transform duration-300 group-hover:scale-105">
                          <CompassDoodle />
                        </div>
                        <h4 className="font-serif text-lg md:text-xl font-semibold text-heading">Career</h4>
                        <p className="text-sm text-muted leading-relaxed">{career}</p>
                        <span className="absolute bottom-4 right-5 hidden md:block pointer-events-none" aria-hidden="true">
                          <CoffeeDoodle className="w-8 h-8" />
                        </span>
                      </article>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="hobbies"
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={pageTransition}
                >
                  <div className="relative">
                    {/* Journal sketch kept in the Hobbies background */}
                    <Sketch
                      src="/sketch-3.png"
                      alt="Ink sketch of a black cat beside a lily"
                      className="absolute -top-8 right-0 hidden w-28 -rotate-2 opacity-25 xl:block xl:w-32"
                    />

                    {/* Page-back control */}
                    <button
                      type="button"
                      onClick={() => showPage('education')}
                      aria-label="Back to education and career"
                      className="absolute left-0 top-0 z-20 flex h-10 w-10 items-center justify-center rounded-full glass border border-primary/30 text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10 hover:shadow-md hover:shadow-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45"
                    >
                      <Chevron direction="left" />
                    </button>

                    <div className="px-12 text-center">
                      <h3 className="text-xl md:text-2xl font-bold text-primary">
                        <button
                          type="button"
                          onClick={() => setFocusedHobby(null)}
                          title="Show all hobbies"
                          className="group inline-flex items-center gap-2 rounded-full transition-colors duration-300 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 focus-visible:ring-offset-4 focus-visible:ring-offset-tint-3"
                        >
                          Hobbies
                          <StarDoodle className="w-4 h-4" />
                        </button>
                      </h3>
                      <p className="mt-3 text-muted max-w-xl mx-auto">
                        Things I enjoy doing when I&rsquo;m not building.
                      </p>
                    </div>

                    {focusedHobby === null ? (
                      <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-3">
                        {hobbies.map((hobby, index) => (
                          <HobbyCard
                            key={hobby.title}
                            layoutId={`hobby-${hobby.title}`}
                            hobby={hobby}
                            onActivate={() => setFocusedHobby(index)}
                          />
                        ))}
                      </motion.div>
                    ) : (
                      <div className="relative mx-auto mt-6 flex min-h-[30rem] max-w-4xl items-center justify-center py-28 md:mt-8 md:min-h-[26rem] md:py-10">
                        {focusedHobby > 0 && (
                          <HobbyCard
                            key={hobbies[focusedHobby - 1].title}
                            layoutId={`hobby-${hobbies[focusedHobby - 1].title}`}
                            hobby={hobbies[focusedHobby - 1]}
                            onActivate={() => setFocusedHobby(focusedHobby - 1)}
                            frosted
                            className="absolute left-0 top-0 z-10 w-[58%] max-w-[14rem] md:top-1/2 md:w-[56%] md:max-w-[16rem] md:-translate-y-1/2"
                            innerClassName="origin-top-left md:origin-center"
                          />
                        )}

                        <HobbyCard
                          key={hobbies[focusedHobby].title}
                          layoutId={`hobby-${hobbies[focusedHobby].title}`}
                          hobby={hobbies[focusedHobby]}
                          onActivate={() => setFocusedHobby(focusedHobby)}
                          elevated
                          focused
                          className="relative z-20 w-[88%] max-w-[20.625rem] md:w-[80%]"
                        />

                        {focusedHobby < hobbies.length - 1 && (
                          <HobbyCard
                            key={hobbies[focusedHobby + 1].title}
                            layoutId={`hobby-${hobbies[focusedHobby + 1].title}`}
                            hobby={hobbies[focusedHobby + 1]}
                            onActivate={() => setFocusedHobby(focusedHobby + 1)}
                            frosted
                            className="absolute right-0 top-0 z-10 w-[58%] max-w-[14rem] md:top-1/2 md:w-[56%] md:max-w-[16rem] md:-translate-y-1/2"
                            innerClassName="origin-top-right md:origin-center"
                          />
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
