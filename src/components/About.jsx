import Section from './Section'
import { profile, facts } from '../data/content'

export default function About() {
  return (
    <Section id="about" label="About">
      <p className="about__lead">
        I build on both sides of the screen — the systems that keep an application
        upright, and the moment-to-moment feel that makes a game worth playing.
      </p>

      <p className="about__body">{profile.bio}</p>

      <div className="about__facts">
        {facts.map((f) => (
          <div key={f.label}>
            <span className="about__fact-label">{f.label}</span>
            <span className="about__fact-value">{f.value}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}
