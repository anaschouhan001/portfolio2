import { links, stats } from '../data.js';
import { Icon, Reveal } from './ui.jsx';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow"><span className="dot" /> Open to AI Engineer / Data Scientist / ML Engineer roles</p>
          <h1>Hi, I'm <span className="accent">Mohd Anas</span></h1>
          <p className="role">Data Analyst · Data Scientist · ML &amp; AI Engineer</p>
          <p className="lead">
            I turn large, messy datasets into decisions. From automated KPI reporting to NLP classifiers
            and agentic RAG systems, I build data and AI solutions that are accurate, explainable and
            ready for production.
          </p>
          <div className="cta">
            <a className="btn btn-primary" href="#projects"><Icon name="fa-layer-group" /> View Projects</a>
            <a className="btn btn-ghost" href={links.resume} target="_blank" rel="noopener">
              <Icon name="fa-file-arrow-down" /> Download Resume
            </a>
          </div>
          <div className="socials">
            <a href={links.github} target="_blank" rel="noopener" aria-label="GitHub"><Icon brand name="fa-github" /></a>
            <a href={links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><Icon brand name="fa-linkedin-in" /></a>
            <a href={`mailto:${links.email}`} aria-label="Email"><Icon name="fa-envelope" /></a>
            <span className="loc"><Icon name="fa-location-dot" /> Noida, Uttar Pradesh, India</span>
          </div>
        </div>

        <div className="hero-photo">
          <div className="photo-frame">
            <img src="profile.jpg?v=2" alt="Portrait of Mohd Anas" width="640" height="960" />
          </div>
          <div className="photo-card">
            <Icon name="fa-briefcase" />
            <div><span>Currently</span>MIS Analyst · Rohan Motors Ltd</div>
          </div>
        </div>
      </div>

      <Reveal className="container">
        <dl className="stats">
          {stats.map(s => (
            <div className="stat" key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
