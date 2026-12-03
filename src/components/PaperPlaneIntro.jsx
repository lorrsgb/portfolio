import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { PaperPlane } from './PaperPlane'

const PLANE_SIZE = 64
const FLIGHT_SECONDS = 2.6
const SEGMENT_SAMPLES = 10
// 64px * 0.625 = 40px, matching the hero doodle (h-10 w-10) at touchdown.
const START_SCALE = 1.2
const LANDING_SCALE = 0.625
// Wait for the hero's own entrance animation before measuring its doodle.
const MIN_START_DELAY = 600

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

// Sample a uniform Catmull-Rom spline so the plane glides along a smooth
// curve instead of visibly turning at every keyframe.
function sampleSpline(points, samplesPerSegment) {
  const first = points[0]
  const last = points[points.length - 1]
  const padded = [
    { x: 2 * first.x - points[1].x, y: 2 * first.y - points[1].y },
    ...points,
    {
      x: 2 * last.x - points[points.length - 2].x,
      y: 2 * last.y - points[points.length - 2].y,
    },
  ]

  const sampled = []

  for (let i = 0; i < padded.length - 3; i++) {
    const p0 = padded[i]
    const p1 = padded[i + 1]
    const p2 = padded[i + 2]
    const p3 = padded[i + 3]

    for (let j = 0; j < samplesPerSegment; j++) {
      const t = j / samplesPerSegment
      const t2 = t * t
      const t3 = t2 * t

      sampled.push({
        x:
          0.5 *
          (2 * p1.x +
            (-p0.x + p2.x) * t +
            (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
            (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
        y:
          0.5 *
          (2 * p1.y +
            (-p0.y + p2.y) * t +
            (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
            (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
      })
    }
  }

  sampled.push({ ...last })
  return sampled
}

export function PaperPlaneIntro({ onLanded }) {
  const prefersReducedMotion = useReducedMotion()
  const [flight, setFlight] = useState(null)
  const [phase, setPhase] = useState('waiting') // waiting | flying | landing | done
  const timers = useRef([])

  useEffect(() => {
    if (prefersReducedMotion) {
      onLanded?.()
      setPhase('done')
      return
    }

    let cancelled = false
    const mountedAt = performance.now()

    const start = () => {
      if (cancelled) return

      const target = document.querySelector('[data-plane-doodle]')
      if (!target) {
        onLanded?.()
        setPhase('done')
        return
      }

      const rect = target.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const w = window.innerWidth
      const h = window.innerHeight

      // Aim from a point high on the left so the plane lands along a natural
      // glide direction; the hero doodle is rotated to the same angle.
      const aim = { x: w * 0.26, y: h * 0.18 }
      const landingAngle = clamp(
        (Math.atan2(cy - aim.y, cx - aim.x) * 180) / Math.PI,
        -16,
        38
      )
      const landingRad = (landingAngle * Math.PI) / 180
      const approachDistance = clamp(w * 0.3, 140, 420)
      const approach = {
        x: cx - Math.cos(landingRad) * approachDistance,
        y: cy - Math.sin(landingRad) * approachDistance,
      }

      const points = sampleSpline(
        [
          { x: -PLANE_SIZE * 1.7, y: h * 0.76 },
          approach,
          { x: cx, y: cy },
        ],
        SEGMENT_SAMPLES
      )

      const count = points.length
      const x = []
      const y = []
      const rotate = []
      const scale = []
      const times = []

      for (let i = 0; i < count; i++) {
        const point = points[i]
        x.push(point.x - PLANE_SIZE / 2)
        y.push(point.y - PLANE_SIZE / 2)

        const from = points[Math.max(i - 1, 0)]
        const to = points[Math.min(i + 1, count - 1)]
        rotate.push((Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI)

        const progress = i / (count - 1)
        scale.push(START_SCALE - (START_SCALE - LANDING_SCALE) * Math.pow(progress, 2.2))
        times.push(Math.pow(progress, 1.35))
      }

      // Ease the last few headings into the doodle's angle so the sampled
      // chord never snaps right before touchdown.
      const blendFrom = Math.max(0, count - 4)
      for (let i = blendFrom; i < count; i++) {
        const k = (i - blendFrom) / (count - 1 - blendFrom)
        rotate[i] = rotate[i] * (1 - k) + landingAngle * k
      }

      // Final pose must match the static doodle exactly.
      rotate[count - 1] = landingAngle
      scale[count - 1] = LANDING_SCALE
      times[count - 1] = 1

      setFlight({ x, y, rotate, scale, times, landingAngle })
      setPhase('flying')
    }

    const schedule = async () => {
      const fontsReady = document.fonts?.ready ?? Promise.resolve()
      const fontTimeout = new Promise((resolve) => setTimeout(resolve, 700))
      try {
        await Promise.race([fontsReady, fontTimeout])
      } catch {
        // A font failure should never block the intro.
      }
      if (cancelled) return

      const elapsed = performance.now() - mountedAt
      timers.current.push(setTimeout(start, Math.max(0, MIN_START_DELAY - elapsed)))
    }

    schedule()

    return () => {
      cancelled = true
      timers.current.forEach(clearTimeout)
      timers.current = []
    }
  }, [onLanded, prefersReducedMotion])

  const finishFlight = () => {
    if (phase !== 'flying') return
    onLanded?.(flight?.landingAngle)
    setPhase('landing')
    timers.current.push(setTimeout(() => setPhase('done'), 600))
  }

  if (!flight || phase === 'waiting' || phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[70] overflow-hidden transition-opacity duration-500 ease-out ${
        phase === 'landing' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <motion.div
        className="absolute left-0 top-0 will-change-transform"
        style={{ width: PLANE_SIZE, height: PLANE_SIZE }}
        initial={{
          x: flight.x[0],
          y: flight.y[0],
          rotate: flight.rotate[0],
          scale: flight.scale[0],
        }}
        animate={{
          x: flight.x,
          y: flight.y,
          rotate: flight.rotate,
          scale: flight.scale,
        }}
        transition={{ duration: FLIGHT_SECONDS, times: flight.times, ease: 'linear' }}
        onAnimationComplete={finishFlight}
      >
        <PaperPlane
          variant="flight"
          className="h-full w-full drop-shadow-[0_6px_10px_rgba(158,84,46,0.22)]"
        />
      </motion.div>
    </div>
  )
}
