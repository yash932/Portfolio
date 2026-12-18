import Section from './Section'
import { skillGroups } from '../data/content'

function Tier({ label, items, core }) {
  if (!items?.length) return null

  return (
    <div className="skills__tier">
      <span className="skills__tier-label">{label}</span>
      <div className="skills__list">
        {items.map((item) => (
          <span key={item} className={`skills__item ${core ? 'skills__item--core' : ''}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <Section id="skills" label="Skills">
      {skillGroups.map((group) => (
        <div key={group.category} className="skills__group">
          <h3>{group.category}</h3>
          <Tier label="Core" items={group.core} core />
          <Tier label="Working" items={group.working} />
        </div>
      ))}
    </Section>
  )
}
