import { motion } from 'framer-motion'
import { profile, facts, experience } from '../data/content'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function About() {
  return (
    <section id="about" className="section">
      <motion.div
        className="section__header"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <span className="section__eyebrow">About Me</span>
        <h2>Who I am</h2>
      </motion.div>

      <div className="about__grid">
        <motion.div
          className="about__bio"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <p>{profile.bio}</p>

          <div className="about__facts">
            {facts.map((f) => (
              <div key={f.label} className="about__fact">
                <span className="about__fact-value">{f.value}</span>
                <span className="about__fact-label">{f.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="about__experience"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h3>Experience</h3>
          <ul className="timeline">
            {experience.map((job) => (
              <li key={job.role + job.company} className="timeline__item">
                <div className="timeline__dot" />
                <div className="timeline__content">
                  <div className="timeline__top">
                    <h4>{job.role}</h4>
                    <span className="timeline__period">{job.period}</span>
                  </div>
                  <p className="timeline__company">{job.company}</p>
                  <ul className="timeline__points">
                    {job.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
