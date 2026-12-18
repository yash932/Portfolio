import Section from './Section'
import { projects } from '../data/content'

/**
 * Selected work, as an expanding dossier.
 *
 * Closed, each project is a single typographic row, so the whole body of work
 * reads in one screen. Opened, the row becomes a case study in place.
 *
 * Built on native <details>/<summary> rather than a custom disclosure: it is
 * keyboard-operable and announced correctly by screen readers with no ARIA of
 * our own. The shared `name` makes the group exclusive — opening one row
 * closes the last. Browsers without `name` support simply allow several open
 * at once, which is a fine degradation.
 */
export default function Projects() {
  return (
    <Section id="work" label="Selected work">
      <div className="dossier">
        {projects.map((project, i) => {
          const external = project.link?.startsWith('http')

          return (
            // Only the first row starts open, so the section has something
            // visible without a click but still fits on a screen.
            <details className="file" name="work" open={i === 0} key={project.title}>
              <summary className="file__row">
                <span className="file__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="file__name">{project.title}</span>
                <span className="file__tags">{project.tags.join(' · ')}</span>
                <span className="file__sign" aria-hidden="true" />
              </summary>

              <div className="file__body">
                {project.image ? (
                  <img
                    className="file__shot file__shot--img"
                    src={project.image}
                    alt={`${project.title} — ${project.shotTag.toLowerCase()}`}
                    loading="lazy"
                  />
                ) : (
                  <div className="shot file__shot">
                    <span className="shot__tag">{project.shotTag}</span>
                  </div>
                )}

                <div>
                  <p className="file__lead">{project.description}</p>

                  <ul className="file__points">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <dl className="file__meta">
                    {project.meta.map(({ label, value }) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="file__actions">
                    <a
                      className="btn"
                      href={project.link}
                      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      {project.cta} ↗
                    </a>
                  </div>
                </div>
              </div>
            </details>
          )
        })}
      </div>
    </Section>
  )
}
