import { motion, MotionConfig, useScroll } from 'motion/react'
import { About } from './components/About'
import { Background } from './components/Background'
import { Contact } from './components/Contact'
import { Crosshair } from './components/Crosshair'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { tools } from './content'
import { unlock } from './game/store'
import { Marquee } from './motion/Marquee'

export default function App() {
  const { scrollYProgress } = useScroll()

  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <Crosshair />
      <Header />
      <motion.div aria-hidden className="fixed inset-x-0 top-16 z-40 h-0.5 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
      <main>
        <Hero />
        <Marquee items={tools} />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <motion.div aria-hidden className="h-px" onViewportEnter={() => unlock('explorer')} />
      </main>
    </MotionConfig>
  )
}
