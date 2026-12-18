import { useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data/content'
import ContactForm, { isContactFormEnabled } from './ContactForm'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable — the mailto button still works.
    }
  }

  return (
    <section id="contact" className="contact">
      <motion.div
        className="wrap"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <h2 className="contact__headline">
          Let's build
          <br />
          something <em>worth playing</em>
        </h2>

        <p className="contact__note">
          Open to game development and full-stack roles. The fastest way to reach me
          is email.
        </p>

        {isContactFormEnabled && <ContactForm />}

        <div className="contact__actions">
          <a href={`mailto:${profile.email}`} className="btn btn--primary">
            {profile.email}
          </a>
          <button type="button" className="btn" onClick={copyEmail}>
            {copied ? 'Copied' : 'Copy email'}
          </button>
        </div>

        {/* Reserved height so the layout doesn't shift when this appears. */}
        <p className="contact__copied" aria-live="polite">
          {copied ? 'Email copied to clipboard' : ''}
        </p>

        <div className="contact__social">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://sand-box-games.itch.io" target="_blank" rel="noreferrer">
            itch.io
          </a>
        </div>
      </motion.div>
    </section>
  )
}
