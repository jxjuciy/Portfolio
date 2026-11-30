import { Layers3 } from 'lucide-react'
import { skills } from '../data/skills.js'
import { SectionContent, SectionHeading } from './Shared.jsx'

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <SectionContent>
        <SectionHeading id="skills-title" icon={Layers3} label="Technical Skills">Skills</SectionHeading>
        <div className="card skills-card">
          <ul className="skills-categories">
            {skills.map(({ category, items }) => (
              <li className="skill-category" key={category}>
                <strong>{category}:</strong> {items.join(', ')}
              </li>
            ))}
          </ul>
        </div>
      </SectionContent>
    </section>
  )
}
