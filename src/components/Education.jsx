import { education } from '../data.js';
import { Icon, Reveal, Section } from './ui.jsx';

export default function Education() {
  return (
    <Section id="education" index="05" label="Education" title="Education & Certifications">
      <div className="edu-list">
        {education.map(e => (
          <Reveal className="edu" key={e.title}>
            <span className="edu-icon"><Icon name={e.icon} /></span>
            <div>
              <h3>{e.title}</h3>
              <p>{e.org}</p>
            </div>
            <span className="badge">{e.badge}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
