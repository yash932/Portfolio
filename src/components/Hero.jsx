import { motion } from 'framer-motion'
import { profile } from '../data/content'
import { FiDownload } from 'react-icons/fi'

const rise = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <motion.p className="hero__eyebrow" {...rise(0)}>
          {profile.location} — Available for opportunities
        </motion.p>

        <motion.h1 {...rise(0.08)}>
          Web apps that scale,
          <br />
          games that <em>feel alive</em>
        </motion.h1>

        <div className="hero__foot">
          <motion.p className="hero__lede" {...rise(0.16)}>
            Full-stack web and game developer with 1.5+ years shipping 3D games and
            production web applications — Unreal Engine and Unity on one side, React
            and Node.js on the other.
          </motion.p>

          <motion.div className="hero__cta" {...rise(0.24)}>
            <a href="#work" className="btn btn--primary">
              Selected work
            </a>
            <a href={profile.resume} download className="btn">
              <FiDownload /> Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
