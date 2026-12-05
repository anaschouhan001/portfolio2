import { skills } from '../data.js';
import { Icon, Reveal, Section, Tags } from './ui.jsx';

export default function Skills() {
  return (
    <Section id="skills" index="04" label="Skills" title="Technical Skills" alt>
      <div className="skill-rows">
        {skills.map(s => (
          <Reveal className="skill-row" key={s.title}>
            <h3><Icon name={s.icon} /> {s.title}</h3>
            <Tags items={s.tags} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
