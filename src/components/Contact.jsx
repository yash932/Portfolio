import { useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data/content'
import ContactForm, { isContactFormEnabled } from './ContactForm'
import { FiMail, FiGithub, FiLinkedin, FiCopy, FiCheck } from 'react-icons/fi'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard unavailable — user can still click the mailto link
    }
  }

  return (
    <section id="contact" className="section section--alt">
      <motion.div
        className="section__header"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <span className="section__eyebrow">Contact</span>
        <h2>Let's build something together</h2>
        <p className="section__subtitle">
          Have a project in mind or just want to say hi? My inbox is open.
        </p>
      </motion.div>

      <motion.div
        className={`contact__layout ${isContactFormEnabled ? 'contact__layout--with-form' : ''}`}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        {isContactFormEnabled && <ContactForm />}

        <div className="contact__grid">
          <a href={`mailto:${profile.email}`} className="contact__card contact__card--primary">
            <FiMail />
            <div>
              <span className="contact__label">Email</span>
              <span className="contact__value">{profile.email}</span>
            </div>
          </a>

          <button onClick={copyEmail} className="contact__card contact__copy">
            {copied ? <FiCheck /> : <FiCopy />}
            <span>{copied ? 'Copied!' : 'Copy email'}</span>
          </button>

          <a href={profile.github} target="_blank" rel="noreferrer" className="contact__card">
            <FiGithub />
            <div>
              <span className="contact__label">GitHub</span>
              <span className="contact__value">github.com/yash932</span>
            </div>
          </a>

          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact__card">
            <FiLinkedin />
            <div>
              <span className="contact__label">LinkedIn</span>
              <span className="contact__value">Yash Pathak</span>
            </div>
          </a>
        </div>
      </motion.div>
    </section>
  )
}
