import { motion } from 'framer-motion'
import { skillGroups } from '../data/content'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <motion.div
        className="section__header"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <span className="section__eyebrow">Skills</span>
        <h2>What I work with</h2>
        <p className="section__subtitle">
          Split by how deep I go — what I build with daily, and what I've shipped with on
          specific projects.
        </p>
      </motion.div>

      <div className="skills__grid">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.category}
            className="skills__card"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ delay: i * 0.1 }}
          >
            <h3>{group.category}</h3>

            <p className="skills__label">Core</p>
            <div className="skills__tags">
              {group.core.map((s) => (
                <span key={s} className="skills__tag skills__tag--core">
                  {s}
                </span>
              ))}
            </div>

            <p className="skills__label">Working knowledge</p>
            <div className="skills__tags">
              {group.working.map((s) => (
                <span key={s} className="skills__tag">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
