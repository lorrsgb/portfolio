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
      className="scroll-mt-20 bg-tint-1 w-full overflow-x-clip border-b border-stone-300/80 px-6 md:px-16 lg:px-24 py-14 md:py-24"
    >
      <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
        <div className="relative text-center md:text-left space-y-4">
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

          {/* Reserves the original vertical rhythm now that the line art is anchored to the name */}
          <div
            className="mx-auto -mb-5 w-[13.3rem] sm:w-[15.2rem] md:mx-0 md:w-[15.2rem] xl:ml-36 xl:w-[16.625rem]"
            style={{ aspectRatio: '1776 / 984' }}
            aria-hidden="true"
          />
          <h1 className="text-[clamp(1.85rem,3.8vw,3.75rem)] max-[389px]:text-[clamp(1.6rem,7.8vw,1.85rem)] leading-tight font-serif font-normal tracking-tight text-heading">
            <span className="relative inline-block">
              <span className="relative inline-block">
                <span className="italic text-[#A66E4E]">Hi</span>,
                <span className="absolute -bottom-1 left-[78%] -translate-x-1/2 pointer-events-none" aria-hidden="true">
                  <svg
                    className="w-7 h-7"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#A66E4E"
                    strokeWidth="1.5"
                    opacity="0.45"
                  >
                    <path
                      d="M12 2 L14.5 8.5 L21 9.5 L15.5 13.5 L17.5 21 L12 16.5 L6.5 21 L8.5 13.5 L3 9.5 L9.5 8.5 Z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </span>
              {' I\'m '}
              {words.length ? (
                <>
                  {words.slice(0, -1).join(' ')}
                  {words.length > 1 ? ' ' : ''}
                  <span className="relative inline-block">
                    {words[words.length - 1]}
                    <img
                      src={`${import.meta.env.BASE_URL}squiggle.png`}
                      alt=""
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      className="pointer-events-none absolute max-w-none select-none"
                      style={{
                        // Half the previous rendered size, anchored so the
                        // heart sits directly above the "i" in the last name.
                        width: '171.7%',
                        left: '-41.4%',
                        bottom: '50%',
                        transform: 'rotate(-6deg)',
                      }}
                    />
                  </span>
                </>
              ) : (
                lastWord
              )}
            </span>
            <br />
            <span>{lastWord}</span>
          </h1>
          <div
            className="flex flex-col items-center gap-1 md:items-start"
            style={{ marginTop: '0.35rem' }}
          >
            <p className="text-muted font-medium text-[1.04rem] md:text-[1.16rem]">{title}</p>
            <p className="text-muted leading-relaxed max-w-2xl text-[0.92rem] md:text-[1.04rem]">
              {tagline}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[#3b2a1f] px-5 py-2.5 text-sm font-semibold text-[#f5f1eb] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2b1d14] hover:shadow-lg hover:shadow-[#3b2a1f]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b2a1f]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-tint-1"
              >
                View my work
                <svg
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#about"
                className="inline-flex items-center rounded-full border border-[#3b2a1f]/80 bg-[#fbf8f3]/90 px-5 py-2.5 text-sm font-semibold text-[#3b2a1f] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg hover:shadow-[#3b2a1f]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b2a1f]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-tint-1"
              >
                About me
              </a>
            </div>
          </div>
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
