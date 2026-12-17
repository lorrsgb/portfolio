import { AnimatePresence, motion } from 'framer-motion'

export function ProjectModal({ project, onClose }) {
  if (!project) return null

  const close = () => onClose()

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={close}
        className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8 sm:px-6 bg-black/40 backdrop-blur-2xl"
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="glass rounded-2xl p-6 sm:p-8 md:p-10 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-heading">
                {project.title}
              </h3>
              {project.subtitle && (
                <p className="font-serif italic text-sm text-primary/80 mt-1">{project.subtitle}</p>
              )}
            </div>
            <button
              onClick={close}
              className="text-muted hover:text-heading text-3xl leading-none"
              aria-label="Close"
            >
              &times;
            </button>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-primary mb-2">
              Description
            </h4>
            <p className="text-sm text-muted leading-relaxed">{project.description}</p>
          </div>

          {project.role && (
            <div>
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-primary mb-2">
                Role
              </h4>
              <p className="text-sm text-muted">{project.role}</p>
            </div>
          )}

          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-primary mb-2">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack?.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs font-semibold text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {project.links?.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-dark font-semibold text-sm underline underline-offset-2"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
