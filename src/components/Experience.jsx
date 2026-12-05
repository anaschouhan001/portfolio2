import { jobs } from '../data.js';
import { Reveal, Section, Tags } from './ui.jsx';

export default function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="Professional Experience" alt>
      <ol className="timeline">
        {jobs.map(j => (
          <Reveal as="li" className="job" key={j.company}>
            <p className="job-meta"><span className="date">{j.date}</span><span>{j.place}</span></p>
            <h3>{j.title} {j.note && <small>{j.note}</small>}</h3>
            <p className="company">{j.company}</p>
            <ul className="bullets">
              {/* Static strings from data.js; <strong> only. */}
              {j.points.map(p => <li key={p} dangerouslySetInnerHTML={{ __html: p }} />)}
            </ul>
            <Tags items={j.tags} />
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
