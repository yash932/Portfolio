import { useState } from 'react'
import { FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function ContactForm() {
  const [state, setState] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setState('sending')
    setError('')

    const data = new FormData(event.target)
    data.append('access_key', ACCESS_KEY)
    data.append('subject', 'New message from your portfolio')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      const result = await res.json()

      if (result.success) {
        setState('sent')
        event.target.reset()
      } else {
        setState('error')
        setError(result.message || 'Something went wrong. Please email me instead.')
      }
    } catch {
      setState('error')
      setError('Could not reach the server. Please email me instead.')
    }
  }

  if (state === 'sent') {
    return (
      <div className="cform cform--sent">
        <FiCheck />
        <h3>Message sent</h3>
        <p>Thanks for reaching out — I'll get back to you soon.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setState('idle')}>
          Send another
        </button>
      </div>
    )
  }

  return (
    <form className="cform" onSubmit={handleSubmit}>
      {/* Honeypot: bots fill this in, humans never see it. */}
      <input type="checkbox" name="botcheck" className="cform__honeypot" tabIndex="-1" autoComplete="off" />

      <div className="cform__row">
        <label className="cform__field">
          <span>Name</span>
          <input type="text" name="name" required placeholder="Your name" />
        </label>

        <label className="cform__field">
          <span>Email</span>
          <input type="email" name="email" required placeholder="you@example.com" />
        </label>
      </div>

      <label className="cform__field">
        <span>Message</span>
        <textarea name="message" rows="5" required placeholder="What would you like to build?" />
      </label>

      {state === 'error' && (
        <p className="cform__error">
          <FiAlertCircle /> {error}
        </p>
      )}

      <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : (
          <>
            Send message <FiSend />
          </>
        )}
      </button>
    </form>
  )
}

export const isContactFormEnabled = Boolean(ACCESS_KEY)
