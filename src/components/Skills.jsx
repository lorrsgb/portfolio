import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { portfolioData } from '../data/portfolio'
import { skillIcons } from '../data/skillIcons'
import { HobbyDoodle } from './HobbyDoodle'
import { Sketch } from './Sketch'
import { LightbulbDoodle, StarDoodle } from './Doodles'

export function Skills({ selectedSkill, setSelectedSkill }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0 })
  const { skills } = portfolioData

  return (
    <motion.section
      id="skills"
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative scroll-mt-20 bg-tint-3 px-6 md:px-16 lg:px-24 w-full border-b border-stone-300/80 py-12 md:py-16"
    >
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
      <span className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none" aria-hidden="true">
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

      <h2 className="text-center font-serif text-2xl md:text-3xl font-bold text-primary">
        Skills
      </h2>
      <p className="mt-2 text-center text-sm uppercase tracking-[0.18em] text-muted">
        Tech Stack
      </p>
      <div className="mt-10 space-y-8 text-center">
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
                    onClick={() => setSelectedSkill?.((prev) => (prev === skill ? null : skill))}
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
      </div>

      <div className="relative mt-12 sm:mt-14 text-center">
        {/* Journal sketch kept in the Hobbies background */}
        <Sketch
          src="/sketch-3.png"
          alt="Ink sketch of a black cat beside a lily"
          className="absolute -top-10 right-0 hidden w-28 -rotate-2 opacity-25 xl:block xl:w-32"
        />
        <h3 className="text-xl md:text-2xl font-bold text-primary inline-flex items-center gap-2">
          Hobbies
          <StarDoodle className="w-4 h-4" />
        </h3>
        <p className="mt-3 text-muted max-w-xl mx-auto">
          Things I enjoy doing when I&rsquo;m not building.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {portfolioData.hobbies.map((hobby) => (
            <article
              key={hobby.title}
              className="group glass rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/15"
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
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-dark hover:decoration-primary"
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
                    <path
                      d="M7 17 17 7M8 7h9v9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              )}
              <p className="mt-3 text-sm text-muted">{hobby.description}</p>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
