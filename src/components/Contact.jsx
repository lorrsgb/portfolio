import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { portfolioData } from '../data/portfolio'
import { PaperPlane } from './PaperPlane'
import { CoffeeDoodle } from './Doodles'

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0 })
  const [copied, setCopied] = useState(false)
  const { email, buttonLabel, buttonLabelCopied } = portfolioData.contact
  const social = portfolioData.social

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.section
      id="contact"
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative scroll-mt-20 bg-tint-4 w-full border-b border-stone-300/80"
    >
      <div className="mx-auto w-full max-w-[1440px] py-12 md:py-16 2xl:py-20">
      <div className="relative mx-auto max-w-4xl px-6 md:px-16 lg:px-24 space-y-6">
        <div className="relative">
          <h2 className="font-serif text-2xl md:text-3xl 2xl:text-[2.125rem] 2xl:leading-tight font-bold text-primary">Contact</h2>
          <svg
            className="absolute -bottom-2 left-0 w-28 h-4 text-primary pointer-events-none"
            viewBox="0 0 110 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M1 7 Q 10 1 22 6 Q 34 9 42 2 Q 52 0 62 8 Q 74 10 84 2 Q 96 1 107 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {/* Coffee doodle near the header */}
        <span className="absolute top-0 right-6 md:right-12 hidden md:block pointer-events-none" aria-hidden="true">
          <CoffeeDoodle className="w-9 h-9" />
        </span>
        <p className="mt-3 text-muted max-w-xl">
          I&rsquo;m always happy to chat about new projects, ideas, or just to say hello.
        </p>

        {/* Primary "Contact me" CTA */}
        <div className="relative mt-8">
          {/* Tiny paper-plane doodle near the CTA */}
          <span className="absolute top-3 -left-10 pointer-events-none" aria-hidden="true">
            <PaperPlane variant="doodle" className="h-5 w-5" />
          </span>

          <a
            href={`mailto:${email}`}
            className="relative inline-block font-serif text-lg md:text-xl font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            Contact me
          </a>
        </div>

        {/* Envelope line sketch near the email box */}
        <span className="absolute -top-4 -left-6 pointer-events-none" aria-hidden="true">
          <svg
            className="w-8 h-6"
            viewBox="0 0 24 16"
            fill="none"
            stroke="#A66E4E"
            strokeWidth="1.5"
            opacity="0.35"
          >
            <path d="M2 5 L11 11 L22 5" />
            <path d="M2 5.5 L2 3.5 L10 8.5" />
          </svg>
        </span>

        <div className="glass max-w-md rounded-xl px-5 py-4">
          <a
            href={`mailto:${email}`}
            className="break-words font-sans text-base text-primary hover:text-primary-dark transition-colors sm:text-lg"
          >
            {email}
          </a>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="px-4 py-2 rounded-full bg-primary text-white text-sm font-semibold active:scale-95 hover:bg-primary-dark transition-colors transition-transform"
        >
          {copied ? buttonLabelCopied : buttonLabel}
        </button>

        {/* Curved arrow pointing toward the social links */}
        <span className="absolute bottom-4 right-16 pointer-events-none" aria-hidden="true">
          <svg
            className="w-14 h-5"
            viewBox="0 0 56 14"
            fill="none"
            stroke="#A66E4E"
            strokeWidth="1.5"
            opacity="0.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 11 Q 24 2 46 12" />
            <path d="M42 12 L47 9 L48 12 L46 15" />
          </svg>
        </span>

        {/* Social media icon buttons — warm glass with terracotta logos */}
        <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
          {social.map((item) => (
            <motion.a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full glass border border-[#D6C5B3]/70 text-[#9E542E] transition-colors duration-200 hover:border-[#9E542E] hover:bg-[#9E542E] hover:text-[#F5F1EB] hover:shadow-lg hover:shadow-primary/20"
            >
              {item.icon}
            </motion.a>
          ))}
        </div>

        <p className="pt-2 pb-1 text-center text-xs md:text-sm text-muted/80">
          © 2026 Sophia Lorraine Banting. Built with purpose.
        </p>
      </div>
      </div>
    </motion.section>
  )
}
