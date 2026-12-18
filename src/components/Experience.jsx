import Section from './Section'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <Section id="experience" label="Experience">
      {experience.map((job) => (
        <div key={job.role + job.company} className="job">
          <div className="job__period">{job.period}</div>

          <div>
            <h3 className="job__role">{job.role}</h3>
            <p className="job__company">{job.company}</p>
            <ul className="job__points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </Section>
  )
}
