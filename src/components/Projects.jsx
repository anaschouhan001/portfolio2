import { useState } from 'react';
import { filters, links, projects } from '../data.js';
import { Icon, Reveal, Section, Tags } from './ui.jsx';

function ProjectCard({ p }) {
  return (
    <Reveal as="article" className={`project${p.featured ? ' featured' : ''}`}>
      <div className="project-top">
        <span className="project-icon"><Icon name={p.icon} /></span>
        <span className="project-cat">{p.catLabel}</span>
      </div>
      <h3>{p.title}</h3>
      {p.metric && <p className="metric">{p.metric}</p>}
      {p.points
        ? <ul className="bullets">{p.points.map(x => <li key={x}>{x}</li>)}</ul>
        : <p className="desc">{p.desc}</p>}
      <Tags items={p.tags} />
      <div className="project-links">
        {p.live && (
          <a className="live" href={p.live} target="_blank" rel="noopener">
            <Icon name="fa-arrow-up-right-from-square" /> Live Demo
          </a>
        )}
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener"><Icon brand name="fa-github" /> Source Code</a>
        )}
        {!p.github && !p.live && (
          <span className="note"><Icon name="fa-lock" /> Built for a private workflow</span>
        )}
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const shown = filter === 'all' ? projects : projects.filter(p => p.cat === filter);
  const count = id => (id === 'all' ? projects.length : projects.filter(p => p.cat === id).length);

  return (
    <Section
      id="projects" index="03" label="Projects" title="Data Science & AI Projects" wide
      sub="Selected work across generative AI, machine learning, NLP and business analytics."
    >
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(f => (
          <button
            key={f.id}
            className={`chip${filter === f.id ? ' active' : ''}`}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label} <span className="count">{count(f.id)}</span>
          </button>
        ))}
      </div>
      <div className="projects">
        {shown.map(p => <ProjectCard key={p.title} p={p} />)}
      </div>
      <div className="more">
        <a className="btn btn-ghost" href={links.repos} target="_blank" rel="noopener">
          <Icon brand name="fa-github" /> See all repositories on GitHub
        </a>
      </div>
    </Section>
  );
}
