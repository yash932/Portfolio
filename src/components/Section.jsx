import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

/**
 * The editorial two-column scaffold: a sticky label on the left, content on
 * the right. Every section on the page uses it, which is what keeps the
 * vertical rhythm consistent.
 */
export default function Section({ id, label, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap section__grid">
        <div className="section__label">{label}</div>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
