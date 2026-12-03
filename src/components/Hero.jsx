import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { portfolioData } from '../data/portfolio'
import { PaperPlane } from './PaperPlane'
import { SmartImage } from './SmartImage'
import { CoffeeDoodle } from './Doodles'

export function Hero({ showPlaneDoodle = false, planeDoodleAngle = -12 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0 })
  const { name, title, tagline, photoUrl, portraitCaption } = portfolioData.hero
  const words = name.split(' ')
  const lastWord = words.pop()

  const [isPortraitHovered, setIsPortraitHovered] = useState(false)

  const portraitX = useMotionValue(0)
  const portraitY = useMotionValue(0)
  const tiltX = useSpring(useTransform(portraitY, (y) => y * 0.02), { stiffness: 40, damping: 15 })
  const tiltY = useSpring(useTransform(portraitX, (x) => -x * 0.02), { stiffness: 40, damping: 15 })
  const captionShift = useSpring(isPortraitHovered ? 12 : 0, { stiffness: 300, damping: 30 })

  return (
    <motion.section
      id="home"
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="scroll-mt-20 bg-tint-1 w-full border-b border-stone-300/80 px-6 md:px-16 lg:px-24 py-14 md:py-24"
    >
      <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
        <div className="relative text-center md:text-left space-y-4">
          {/* Small 4-point sparkle near the top-left of the Hero text */}
          <span className="absolute top-10 left-8 pointer-events-none" aria-hidden="true">
            <svg
              className="w-8 h-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#A66E4E"
              strokeWidth="1.5"
              opacity="0.35"
            >
              <path
                d="M12 2 L14.5 8.5 L21 9.5 L15.5 13.5 L17.5 21 L12 16.5 L6.5 21 L8.5 13.5 L3 9.5 L9.5 8.5 Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          {/* Small 4-point sparkle in the right margin above the heading */}
          <span className="absolute -top-4 -right-4 pointer-events-none" aria-hidden="true">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#A66E4E"
              strokeWidth="1.5"
              opacity="0.35"
            >
              <path
                d="M12 2 L14.2 6 L18.5 6.7 L14.5 8.5 L16 12 L12 9.5 L8 12 L9.5 8.5 L5.5 6.7 L9.8 6 Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          {/* Delicate botanical leaf sprig in the bottom-left margin */}
          <span className="absolute bottom-6 left-4 pointer-events-none" aria-hidden="true">
            <svg
              className="w-8 h-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#A66E4E"
              strokeWidth="1.5"
              opacity="0.35"
            >
              <path
                d="M6 18 C 11 10 18 3 24 5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 15 Q 8 3 14 2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13 15 Q 20 7 22 2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <h1 className="text-[clamp(1.5rem,3.2vw,3rem)] leading-tight font-serif font-normal tracking-tight text-heading">
            <span className="whitespace-nowrap">
              <span className="italic text-[#A66E4E]">Hi</span>
              {', I\'m '}
              {words.length ? (
                <span className="relative inline-block whitespace-nowrap">
                  <svg
                    className="absolute left-0 -top-8 h-7 w-full text-primary/70 pointer-events-none"
                    viewBox="0 0 100 14"
                    preserveAspectRatio="none"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 11 Q 10 2 28 4 Q 46 6 62 3 Q 78 1 99 9"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="6 4"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <span className="relative z-10">{words.join(' ')}</span>
                </span>
              ) : (
                lastWord
              )}
            </span>
            <br />
            <span className="relative z-10">{lastWord}</span>
          </h1>
          <p className="text-muted font-medium text-base md:text-lg">{title}</p>
          <p className="text-muted leading-relaxed max-w-xl">{tagline}</p>
          <span className="absolute bottom-0 right-0 hidden lg:block pointer-events-none" aria-hidden="true">
            <CoffeeDoodle className="w-9 h-9" />
          </span>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <div
            className="relative w-72 h-[24rem] sm:h-[26rem] md:w-80 md:h-[28rem]"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              portraitX.set(e.clientX - rect.left - rect.width / 2)
              portraitY.set(e.clientY - rect.top - rect.height / 2)
            }}
            onMouseEnter={() => setIsPortraitHovered(true)}
            onMouseLeave={() => setIsPortraitHovered(false)}
          >
            {/* Soft warm halo so a transparent cut-out melts into the parchment */}
            <div className="pointer-events-none absolute left-1/2 top-6 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(158,84,46,0.20),rgba(158,84,46,0.07)_55%,transparent_72%)] blur-2xl" />
            {/* Faint hand-drawn ring — decorates without boxing the portrait in */}
            <svg
              className="pointer-events-none absolute left-1/2 top-5 h-60 w-60 -translate-x-1/2 animate-float"
              viewBox="0 0 240 240"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="120"
                cy="120"
                r="112"
                stroke="#A66E4E"
                strokeWidth="1.2"
                strokeDasharray="3 8"
                opacity="0.3"
              />
            </svg>
            {/* Hand-drawn loop/arrow doodle near the portrait */}
            <span className="absolute -right-10 top-1/3 pointer-events-none" aria-hidden="true">
              <svg
                className="w-9 h-9"
                viewBox="0 0 36 36"
                fill="none"
                stroke="#A66E4E"
                strokeWidth="1.5"
                opacity="0.35"
              >
                <path
                  d="M18 3 C 27 5 33 14 29 23 C 25 18 17 14 10 17 C 4 12 2 4 8 9 C 14 3 22 1 18 3 Z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            {/* Paper-plane doodle — the intro flight lands here */}
            <span
              data-plane-doodle
              aria-hidden="true"
              className={`absolute -top-5 right-1 pointer-events-none transition-opacity duration-500 ease-out ${
                showPlaneDoodle ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transform: `rotate(${planeDoodleAngle}deg)` }}
            >
              <PaperPlane variant="doodle" className="h-10 w-10" />
            </span>
            {/* Soft grounding shadow beneath the cut-out */}
            <div className="pointer-events-none absolute bottom-1 left-1/2 h-5 w-44 -translate-x-1/2 rounded-full bg-stone-900/10 blur-md" />
            {/* Portrait (or a themed placeholder until photo.png is added) */}
            <motion.div
              className="relative h-full w-full"
              style={{ rotateX: tiltX, rotateY: tiltY }}
              whileHover={{ scale: 1.03 }}
            >
              <SmartImage
                sources={[
                  photoUrl,
                  '/photo.png',
                  '/photo.jpg',
                  '/photo.jpeg',
                  '/portrait-placeholder.svg',
                ]}
                alt={name}
                draggable={false}
                className="portrait-blend h-full w-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(31,28,24,0.18)]"
              />
            </motion.div>
          </div>
          {/* Italic caption — neatly underneath the portrait, shifts on hover */}
          {portraitCaption && (
            <motion.p
              className="mt-3 max-w-xs text-center text-sm italic text-muted font-serif pointer-events-none"
              style={{ x: captionShift }}
            >
              {portraitCaption}
            </motion.p>
          )}
        </div>
      </div>
    </motion.section>
  )
}
