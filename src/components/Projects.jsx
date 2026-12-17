import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { portfolioData } from '../data/portfolio'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'
import { Sketch } from './Sketch'
import { MagnifierDoodle } from './Doodles'

export function Projects({ selectedSkill = null }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0 })
  const [activeProject, setActiveProject] = useState(null)

  const { projects } = portfolioData

  return (
    <motion.section
      id="projects"
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative scroll-mt-20 bg-tint-2 w-full border-b border-stone-300/80"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-6 py-12 md:px-16 md:py-16 lg:px-24 2xl:py-20">
      {/* Journal sketch kept in the section background */}
      <Sketch
        src="/sketch-2.png"
        alt="Pencil sketch of an archer drawing a bow"
        className="absolute right-1 top-1/2 hidden w-24 -translate-y-1/2 rotate-2 opacity-40 lg:block xl:right-8 xl:w-40"
      />
      {/* Subtle botanical leaf sprig doodle near the header */}
      <span className="absolute top-10 left-28 pointer-events-none" aria-hidden="true">
        <svg
          className="w-12 h-8"
          viewBox="0 0 48 30"
          fill="none"
          stroke="#A66E4E"
          strokeWidth="1.5"
          opacity="0.35"
        >
          <path d="M4 22 Q 16 6 26 1 L 36 8 Q 10 16 4 22 Z" strokeLinejoin="round" />
        </svg>
      </span>
      {/* Delicate corner flourishes at the top-left of the section */}
      <span className="absolute top-6 left-8 pointer-events-none" aria-hidden="true">
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#A66E4E"
          strokeWidth="1.5"
          opacity="0.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 20 L6 8 L14 8" />
        </svg>
      </span>
      {/* Corner flourish at the top-right */}
      <span className="absolute top-6 right-8 pointer-events-none" aria-hidden="true">
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#A66E4E"
          strokeWidth="1.5"
          opacity="0.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 20 L18 8 L10 8" />
        </svg>
      </span>
      {/* Two small decorative stars near the header */}
      <span className="absolute top-12 right-16 pointer-events-none" aria-hidden="true">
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
      <span className="absolute top-12 left-24 pointer-events-none" aria-hidden="true">
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#A66E4E"
          strokeWidth="1.5"
          opacity="0.35"
          strokeLinejoin="round"
        >
          <path d="M12 6 L13.4 9.6 L17 10.2 L13.6 11.9 L15 15.8 L12 13.3 L9 15.8 L10.4 11.9 L7 10.2 L10.6 9.6 Z" />
        </svg>
      </span>
      {/* Magnifying glass doodle near the header */}
      <span className="absolute top-10 right-24 hidden md:block pointer-events-none" aria-hidden="true">
        <MagnifierDoodle className="w-9 h-9" />
      </span>

      <div className="space-y-6">
        <h2 className="text-center font-serif text-2xl md:text-3xl 2xl:text-[2.125rem] 2xl:leading-tight font-bold text-primary">
          Project Gallery
        </h2>
        <p className="mt-3 text-center text-muted max-w-xl mx-auto">
          A selection of things I&rsquo;ve built. Try the live links to see them in action.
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

        {/* Project cards — all projects in the grid */}
        <AnimatePresence mode="popLayout">
          <div className="mt-10 grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                selectedSkill={selectedSkill}
                onOpen={() => setActiveProject(project)}
              />
            ))}
          </div>
        </AnimatePresence>
      </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </motion.section>
  )
}
