import { motion } from 'framer-motion'
import { projects, profile } from '../data/content'
import { FiExternalLink, FiCode, FiFilm } from 'react-icons/fi'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <motion.div
        className="section__header"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <span className="section__eyebrow">Projects</span>
        <h2>Things I've built</h2>
      </motion.div>

      <div className="projects__grid">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="projects__card"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ delay: i * 0.1 }}
          >
            <div className="projects__card-icon">{p.kind === 'game' ? <FiFilm /> : <FiCode />}</div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="projects__tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <span className="projects__link">
              {p.linkLabel ?? 'View Project'} <FiExternalLink />
            </span>
          </motion.a>
        ))}
      </div>

      <motion.p
        className="projects__more"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        More game projects and demos in my{' '}
        <a href={profile.gamePortfolio} target="_blank" rel="noreferrer">
          full game portfolio →
        </a>
      </motion.p>
    </section>
  )
}
