import { useCallback, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Contact } from './components/Contact'
import { PaperPlaneIntro } from './components/PaperPlaneIntro'

export default function App() {
  const [selectedSkill, setSelectedSkill] = useState(null)
  // The intro plane flies across the screen, then hands off to this doodle.
  const [planeLanded, setPlaneLanded] = useState(false)
  const [planeAngle, setPlaneAngle] = useState(-12)
  const handlePlaneLanded = useCallback((angle) => {
    if (typeof angle === 'number') setPlaneAngle(angle)
    setPlaneLanded(true)
  }, [])
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 300, damping: 40 })

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-bg text-heading font-sans">
        <PaperPlaneIntro onLanded={handlePlaneLanded} />
        <Nav />

        <div className="fixed inset-0 z-[-10] pointer-events-none overflow-hidden">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>

        {/* Thin 2px terracotta scroll-progress bar, fixed at the very top */}
        <motion.div className="fixed top-0 left-0 right-0 h-0.5 z-[60] pointer-events-none">
          <div
            className="h-full w-full origin-left rounded-full bg-primary"
            style={{ scaleX: progress }}
          />
        </motion.div>

        <main className="space-y-0">
          <Hero showPlaneDoodle={planeLanded} planeDoodleAngle={planeAngle} />
          <About />
          <Projects selectedSkill={selectedSkill} />
          <Skills selectedSkill={selectedSkill} setSelectedSkill={setSelectedSkill} />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  )
}
