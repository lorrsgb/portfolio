import { useRef } from 'react'
import { motion, useMotionValue, useInView } from 'framer-motion'
import { SmartImage } from './SmartImage'

export function ProjectCard({ project, selectedSkill, onOpen }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0 })
  const glowX = useMotionValue(0)
  const glowY = useMotionValue(0)

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
      exit={{ opacity: 0, y: 20, transition: { duration: 0.35 } }}
      className={`relative glass group cursor-pointer rounded-2xl p-6 flex flex-col gap-4 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/15 ${
        selectedSkill && project.stack?.includes(selectedSkill)
          ? 'border border-primary/60 shadow-lg shadow-primary/5'
          : ''
      }`}
      onClick={onOpen}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        glowX.set(e.clientX - rect.left - rect.width / 2)
        glowY.set(e.clientY - rect.top - rect.height / 2)
      }}
    >
      {/* Cursor-following warm radial glow on hover */}
      <motion.div
        className="absolute -inset-4 rounded-3xl pointer-events-none opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          x: glowX,
          y: glowY,
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(158, 84, 46, 0.18), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <h3 className="font-serif text-lg font-semibold text-heading leading-snug md:min-h-[3.25rem] text-center">
        {project.title}
      </h3>

      {/* Project screenshot — sits in the top half of the card, under the title */}
      <div className="relative overflow-hidden rounded-xl border border-card-border bg-tint-1">
        <SmartImage
          sources={[
            project.image,
            project.slug && `/${project.slug}.png`,
            project.slug && `/${project.slug}.jpg`,
            project.slug && `/${project.slug}.jpeg`,
            '/project-placeholder.svg',
          ]}
          alt={project.imageAlt || `${project.title} screenshot`}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      {project.subtitle && (
        <p className="font-serif italic text-sm text-primary/80 text-center">{project.subtitle}</p>
      )}

      <div className="mt-auto space-y-4">
        <div className="flex flex-wrap justify-center gap-2">
          {project.stack.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-primary text-xs font-bold uppercase tracking-wide text-white"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-primary hover:text-primary-dark font-semibold text-sm transition-colors"
            >
              {link.label}
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
