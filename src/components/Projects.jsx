import { motion } from 'framer-motion'
import { projects, profile } from '../data/content'
import { FiArrowUpRight } from 'react-icons/fi'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

function ProjectCard({ project, index, featured }) {
  const { title, description, tags, link, linkLabel, kind, accent, status } = project

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noreferrer"
      className={`pcard ${featured ? 'pcard--featured' : ''}`}
      style={{ '--card-accent': accent }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={fadeUp}
      transition={{ delay: (index % 3) * 0.08 }}
    >
      <div className="pcard__art">
        <span className="pcard__index">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="pcard__body">
        <div className="pcard__meta">
          <span className="pcard__kind">{kind}</span>
          {status && <span className="pcard__status">{status}</span>}
        </div>

        <h3>{title}</h3>
        <p>{description}</p>

        <div className="pcard__tags">
          {tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        <span className="pcard__cta">
          {linkLabel ?? 'View Project'} <FiArrowUpRight />
        </span>
      </div>
    </motion.a>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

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
        <p className="section__subtitle">
          Shipped games and applications across Unity, Unreal Engine, and the web.
        </p>
      </motion.div>

      {featured.length > 0 && (
        <div className="projects__featured">
          {featured.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} featured />
          ))}
        </div>
      )}

      <div className="projects__rest">
        {rest.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={featured.length + i} />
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
