import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { portfolioData } from '../data/portfolio'
import { skillIcons } from '../data/skillIcons'
import { Sketch } from './Sketch'
import { LightbulbDoodle, StarDoodle } from './Doodles'

// The three slices of the semicircle wheel. Frontend sits on the left,
// Backend at the crest, and Tools on the right.
const WHEEL_SECTORS = {
  Frontend: {
    path: 'M200 200 L22 200 A178 178 0 0 1 111 45.8 Z',
    label: { x: 100, y: 144 },
  },
  Backend: {
    path: 'M200 200 L111 45.8 A178 178 0 0 1 289 45.8 Z',
    label: { x: 200, y: 90 },
  },
  Tools: {
    path: 'M200 200 L289 45.8 A178 178 0 0 1 378 200 Z',
    label: { x: 300, y: 144 },
  },
}

const fadeTransition = { duration: 0.32, ease: [0.22, 1, 0.36, 1] }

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

export function Skills({ selectedSkill, setSelectedSkill }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0 })
  const { skills } = portfolioData

  // 'wheel' is the default map-style entry point, 'map' is a single
  // category constellation, and 'summary' is the original pill list.
  const [view, setView] = useState('wheel')
  const [activeCategory, setActiveCategory] = useState(null)
  const [hoveredCategory, setHoveredCategory] = useState(null)

  const activeGroup = skills.find((group) => group.group === activeCategory)
  // The map layer stays mounted (hidden) so every view keeps the section the
  // same height. When closed, it previews the first category.
  const displayGroup = activeGroup ?? skills[0]
  const displaySkills = displayGroup?.skills ?? []

  const openCategory = (category) => {
    setActiveCategory(category)
    setView('map')
    setHoveredCategory(null)
  }

  const backToWheel = () => {
    setView('wheel')
    setActiveCategory(null)
  }

  const handleTechStack = () => {
    if (view === 'map') {
      backToWheel()
      return
    }
    if (view === 'summary') {
      setView('wheel')
      return
    }
    setView('summary')
  }

  const toggleSkill = (skill) => {
    setSelectedSkill?.((prev) => (prev === skill ? null : skill))
  }

  return (
    <motion.section
      id="skills"
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative scroll-mt-20 bg-tint-3 w-full border-b border-stone-300/80"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-6 py-12 md:px-16 md:py-16 lg:px-24 2xl:py-20">
      {/* Journal sketches kept strictly in the section background */}
      <Sketch
        src="/sketch-1.png"
        alt="Pencil sketch of an elf with flowers in her hair"
        className="absolute left-4 top-[12%] hidden w-36 -rotate-3 opacity-30 xl:left-8 xl:block xl:w-40"
      />
      {/* Asterisk cluster doodle near the top-left of the section */}
      <span className="absolute top-10 left-8 pointer-events-none" aria-hidden="true">
        <svg
          className="w-10 h-10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#A66E4E"
          strokeWidth="1.5"
          opacity="0.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3 L12.9 7.6" />
          <path d="M17.4 10.2 L19.2 15.8" />
          <path d="M17.4 12.8 L19.2 8.2" />
          <path d="M12 17 L11.1 12.4" />
          <path d="M6.6 10.2 L4.8 4.8" />
          <path d="M6.6 15.8 L4.8 21.2" />
        </svg>
      </span>
      {/* Lightbulb doodle near the header */}
      <span className="absolute top-10 left-28 hidden md:block pointer-events-none" aria-hidden="true">
        <LightbulbDoodle className="w-9 h-9" />
      </span>
      {/* Dotted spiral doodle near the top-right of the section */}
      <span className="absolute top-10 right-14 pointer-events-none" aria-hidden="true">
        <svg
          className="w-16 h-10"
          viewBox="0 0 64 40"
          fill="none"
          stroke="#A66E4E"
          strokeWidth="1.5"
          opacity="0.35"
        >
          <path
            d="M32 2 C 40 8 46 16 42 24 C 38 20 30 18 22 21 C 14 16 8 10 12 4 C 18 12 26 14 32 2 Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="26" cy="30" r="1.2" />
          <circle cx="38" cy="32" r="1.2" />
        </svg>
      </span>
      {/* Fountain-pen / pencil sketch icon doodle near the bottom center */}
      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-none" aria-hidden="true">
        <svg
          className="w-9 h-9"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#A66E4E"
          strokeWidth="1.5"
          opacity="0.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 18 L3 6 L22 2 L26 15 L14 17 Z" />
          <path d="M10 10 L16 4" />
        </svg>
      </span>

      <h2 className="text-center font-serif text-2xl md:text-3xl 2xl:text-[2.125rem] 2xl:leading-tight font-bold text-primary">
        Skills
      </h2>
      <button
        type="button"
        onClick={handleTechStack}
        aria-label="Switch between the tech stack summary and the skill categories"
        title={
          view === 'summary'
            ? 'Show the skill categories'
            : view === 'map'
              ? 'Back to the skill categories'
              : 'Show the full tech stack'
        }
        className="group mx-auto mt-2 flex items-center justify-center gap-1.5 rounded-full px-3 py-1 text-sm uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        <span className="relative">
          Tech Stack
          <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-primary/60 transition-transform duration-300 group-hover:scale-x-100" />
        </span>
        <svg
          className={`h-3 w-3 transition-transform duration-300 ${
            view === 'summary' ? 'rotate-180' : ''
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div className="grid">
        <motion.div
          animate={view === 'wheel' ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
          transition={fadeTransition}
          aria-hidden={view !== 'wheel'}
          inert={view !== 'wheel'}
          className={`col-start-1 row-start-1 relative ${view === 'wheel' ? '' : 'pointer-events-none'}`}
        >
            <div className="absolute left-1/2 top-1/2 flex w-[min(92vw,880px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center">
            <div className="relative w-full" style={{ perspective: '1600px' }}>
              {/* Soft grounding shadow */}
              <div
                className="pointer-events-none absolute inset-x-14 bottom-1 h-10 rounded-[50%] bg-[#7a4a2c]/20 blur-2xl"
                aria-hidden="true"
              />

              <div
                className="relative origin-bottom"
                style={{
                  transform: 'rotateX(18deg)',
                  transformStyle: 'preserve-3d',
                  filter: 'drop-shadow(0 22px 26px rgba(75, 47, 30, 0.22))',
                }}
              >
                <svg
                  viewBox="0 0 400 220"
                  className="w-full overflow-visible"
                  role="group"
                  aria-label="Skill categories wheel"
                >
                  <defs>
                    <radialGradient id="wheelFace" cx="50%" cy="92%" r="85%">
                      <stop offset="0%" stopColor="#fffdf9" stopOpacity="0.98" />
                      <stop offset="58%" stopColor="#f1e6d8" stopOpacity="0.92" />
                      <stop offset="100%" stopColor="#d8c0a6" stopOpacity="0.82" />
                    </radialGradient>
                    <linearGradient id="wheelIdle" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fffdf9" stopOpacity="0.78" />
                      <stop offset="100%" stopColor="#e8d9c7" stopOpacity="0.32" />
                    </linearGradient>
                    <linearGradient id="wheelActive" x1="0" y1="0" x2="0.2" y2="1">
                      <stop offset="0%" stopColor="#d4966f" stopOpacity="0.5" />
                      <stop offset="55%" stopColor="#b56c43" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#9e542e" stopOpacity="0.62" />
                    </linearGradient>
                    <linearGradient id="wheelRim" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f7e9d9" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#b9835f" stopOpacity="0.6" />
                    </linearGradient>
                  </defs>

                  {/* Extruded back edge for physical depth */}
                  <g transform="translate(0 14)" opacity="0.42" aria-hidden="true">
                    <path d="M200 200 L22 200 A178 178 0 0 1 378 200 Z" fill="#83553a" />
                  </g>

                  {/* Wheel face and quiet drafting marks */}
                  <path
                    d="M200 200 L22 200 A178 178 0 0 1 378 200 Z"
                    fill="url(#wheelFace)"
                    stroke="none"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="120"
                    fill="none"
                    stroke="#A66E4E"
                    strokeWidth="1"
                    strokeDasharray="2 7"
                    opacity="0.2"
                  />

                  {skills.map((group) => {
                    const sector = WHEEL_SECTORS[group.group]
                    if (!sector) return null
                    const isActive = hoveredCategory === group.group
                    const isDimmed = hoveredCategory !== null && !isActive

                    return (
                      <g
                        key={group.group}
                        role="button"
                        tabIndex={0}
                        aria-label={`Explore ${group.group} skills`}
                        onClick={() => openCategory(group.group)}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault()
                            openCategory(group.group)
                          }
                        }}
                        onMouseEnter={() => setHoveredCategory(group.group)}
                        onMouseLeave={() => setHoveredCategory(null)}
                        onFocus={() => setHoveredCategory(group.group)}
                        onBlur={() => setHoveredCategory(null)}
                        className="cursor-pointer outline-none"
                        style={{
                          opacity: isDimmed ? 0.4 : 1,
                          filter: isDimmed ? 'blur(1.6px)' : 'none',
                          transition: 'opacity 300ms ease, filter 300ms ease',
                        }}
                      >
                        <path
                          d={sector.path}
                          fill={isActive ? 'url(#wheelActive)' : 'url(#wheelIdle)'}
                          stroke={isActive ? '#9e542e' : 'rgba(166,110,78,0.4)'}
                          strokeWidth={isActive ? 2.2 : 1.3}
                          strokeLinejoin="round"
                          style={{ transition: 'fill 300ms ease, stroke 300ms ease' }}
                        />
                        <text
                          x={sector.label.x}
                          y={sector.label.y}
                          textAnchor="middle"
                          fill={isActive ? '#8a4525' : '#575048'}
                          fontFamily="'League Spartan', 'Space Grotesk', ui-sans-serif, sans-serif"
                          fontSize="15"
                          fontWeight="700"
                          letterSpacing="1.2"
                          style={{ transition: 'fill 300ms ease' }}
                        >
                          {group.group.toUpperCase()}
                        </text>
                      </g>
                    )
                  })}

                  {/* Crisp rim and a soft glass highlight over the slices */}
                  <path
                    d="M22 200 A178 178 0 0 1 378 200"
                    fill="none"
                    stroke="url(#wheelRim)"
                    strokeWidth="2"
                    opacity="0.8"
                    className="pointer-events-none"
                  />
                  <path
                    d="M62 161 A142 142 0 0 1 338 161"
                    fill="none"
                    stroke="rgba(255,255,255,0.65)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    opacity="0.45"
                    className="pointer-events-none"
                  />
                  <line
                    x1="22"
                    y1="200"
                    x2="378"
                    y2="200"
                    stroke="#A66E4E"
                    strokeWidth="1.2"
                    opacity="0.35"
                    className="pointer-events-none"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="11"
                    fill="#f5f1eb"
                    stroke="#A66E4E"
                    strokeWidth="1.2"
                    opacity="0.9"
                    className="pointer-events-none"
                  />
                  <path
                    d="M200 191 l2.2 6.8 6.8 2.2 -6.8 2.2 -2.2 6.8 -2.2 -6.8 -6.8 -2.2 6.8 -2.2z"
                    fill="#9e542e"
                    opacity="0.55"
                    className="pointer-events-none"
                  />
                </svg>
              </div>
            </div>

            <p className="mt-6 text-center text-base md:text-lg font-bold uppercase tracking-[0.24em] text-muted/90 font-['League_Spartan']">
              Explore my Skills
            </p>
            </div>
        </motion.div>

        <motion.div
          animate={view === 'map' ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={fadeTransition}
          aria-hidden={view !== 'map'}
          inert={view !== 'map'}
          className={`col-start-1 row-start-1 ${view === 'map' ? '' : 'pointer-events-none'}`}
        >
            <div className="mx-auto mt-6 flex max-w-[540px] items-center justify-between gap-3">
              <button
                type="button"
                onClick={backToWheel}
                aria-label="Back to skill categories"
                className="flex h-9 w-9 items-center justify-center rounded-full glass border border-primary/30 text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45"
              >
                <Chevron direction="left" />
              </button>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">
                {displayGroup.group === 'Tools' ? 'Tools and Software' : `${displayGroup.group} Skills`}
              </p>
              <span className="h-9 w-9" aria-hidden="true" />
            </div>

            <div className="relative mx-auto mt-3 aspect-square w-full max-w-[540px]">
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="35"
                  fill="none"
                  stroke="#A66E4E"
                  strokeOpacity="0.16"
                  strokeDasharray="0.6 2.6"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                {displaySkills.map((skill, index) => {
                  const angle = (-90 + (360 / displaySkills.length) * index) * (Math.PI / 180)
                  const x = 50 + 35 * Math.cos(angle)
                  const y = 50 + 35 * Math.sin(angle)

                  return (
                    <line
                      key={skill}
                      x1="50"
                      y1="50"
                      x2={x}
                      y2={y}
                      stroke="#A66E4E"
                      strokeOpacity="0.28"
                      strokeDasharray="2 3"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  )
                })}
              </svg>

              {/* Category hub at the center of the constellation */}
              <div className="absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full glass border border-primary/35 text-center shadow-lg shadow-primary/10 md:h-28 md:w-28">
                <StarDoodle className="absolute top-3 h-4 w-4 md:top-4" />
                <span className="px-3 font-serif text-base font-bold leading-tight text-primary md:text-lg">
                  {displayGroup.group}
                </span>
              </div>

              {displaySkills.map((skill, index) => {
                const angle = (-90 + (360 / displaySkills.length) * index) * (Math.PI / 180)
                const x = 50 + 35 * Math.cos(angle)
                const y = 50 + 35 * Math.sin(angle)
                const isSelected = selectedSkill === skill

                return (
                  <div
                    key={skill}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: 0.06 + index * 0.045,
                        duration: 0.35,
                        ease: 'easeOut',
                      }}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full glass px-3 py-1.5 text-[11px] text-muted transition-colors duration-300 md:px-4 md:py-2 md:text-sm ${
                        isSelected
                          ? 'border border-primary/50 bg-primary/10 font-semibold text-primary'
                          : 'hover:border-primary/40 hover:shadow-lg hover:shadow-primary/15'
                      }`}
                    >
                      {skillIcons[skill] && (
                        <span className="text-primary/80" aria-hidden="true">
                          {skillIcons[skill]}
                        </span>
                      )}
                      <span>{skill}</span>
                    </motion.button>
                  </div>
                )
              })}
            </div>

            <p className="mt-4 text-center text-xs text-muted/80">
              Click a skill to highlight the projects that use it.
            </p>
          </motion.div>

        <motion.div
          animate={view === 'summary' ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
          transition={fadeTransition}
          aria-hidden={view !== 'summary'}
          inert={view !== 'summary'}
          className={`col-start-1 row-start-1 mt-10 space-y-8 text-center ${view === 'summary' ? '' : 'pointer-events-none'}`}
        >
            {skills.map((group) => (
              <div key={group.group}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">
                  {group.group}
                </h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {group.skills.map((skill) => {
                    const isSelected = selectedSkill === skill
                    return (
                      <span
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass cursor-pointer text-sm text-muted transition-all duration-300 ${
                          isSelected
                            ? 'bg-primary/10 border border-primary/40 font-semibold text-primary'
                            : 'hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/15 hover:border-primary/40'
                        }`}
                      >
                        {skillIcons[skill] && (
                          <span className="text-primary/80" aria-hidden="true">
                            {skillIcons[skill]}
                          </span>
                        )}
                        <span>{skill}</span>
                      </span>
                    )
                  })}
                </div>
              </div>
            ))}
          </motion.div>
      </div>
      </div>
    </motion.section>
  )
}
