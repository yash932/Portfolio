import Section from './Section'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <Section id="work" label="Selected work">
      <div className="projects__list">
        {projects.map((project, i) => {
          const external = project.link?.startsWith('http')

          return (
            <a
              key={project.title}
              className="project"
              href={project.link}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <span className="project__index">{String(i + 1).padStart(3, '0')}</span>

              <div>
                <h3 className="project__title">{project.title}</h3>
                <p className="project__desc">{project.description}</p>
              </div>

              <div className="project__meta">
                {project.tags.join(' · ')}
                {project.status && (
                  <>
                    <br />
                    <span className="project__status">{project.status}</span>
                  </>
                )}
              </div>

              <span className="project__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          )
        })}
      </div>
    </Section>
  )
}
