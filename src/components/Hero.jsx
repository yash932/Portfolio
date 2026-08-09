import { useRef, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data/content'
import { FiArrowDown, FiDownload } from 'react-icons/fi'

// Three.js is by far the heaviest dependency here, so it is split into its own
// chunk — the hero copy paints without waiting on it.
const HeroScene = lazy(() => import('./HeroScene'))

export default function Hero() {
  // The 3D scene measures this block so its shapes never overlap the copy.
  const contentRef = useRef(null)

  return (
    <section id="top" className="hero">
      <div className="hero__canvas">
        <Suspense fallback={null}>
          <HeroScene safeRef={contentRef} />
        </Suspense>
      </div>

      <div className="hero__content" ref={contentRef}>
        <motion.p
          className="hero__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {profile.location} · Available for opportunities
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Hi, I'm <span className="gradient-text">{profile.name}</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {profile.title}
        </motion.h2>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <a href="#projects" className="btn btn--primary">
            View My Work
          </a>
          <a href={profile.resume} download className="btn btn--ghost">
            <FiDownload /> Download Resume
          </a>
        </motion.div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to about section">
        <FiArrowDown />
      </a>
    </section>
  )
}
