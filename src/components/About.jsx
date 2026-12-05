import { facts } from '../data.js';
import { Icon, Reveal, Section } from './ui.jsx';

export default function About() {
  return (
    <Section id="about" index="01" label="About" title="Professional Summary">
      <Reveal className="prose">
        <p>
          I'm a Data Scientist and Machine Learning Engineer with <strong>1+ year of experience</strong> building
          analytics systems on large, unstructured datasets. Currently an <strong>MIS Analyst at Rohan Motors Ltd</strong>,
          I design the KPI reporting architecture that senior management uses for weekly and monthly decisions.
        </p>
        <p>
          On the ML side, I trained an NLP text-classification model to <strong>98% test accuracy</strong>, built a
          recommender system, and engineered <strong>ResearchGPT</strong>, an end-to-end agentic RAG platform with an
          8-stage LangGraph pipeline, hybrid retrieval and per-claim fact verification. More recently I built{' '}
          <strong>ResearchMind</strong>, a multi-agent web research system, and a tool-calling{' '}
          <strong>RAG LangGraph agent</strong> with a FastAPI streaming backend and a React UI.
        </p>
        <p>
          I'm pursuing an MCA at Glocal University (2027) and looking for roles where I can ship data products
          and ML systems that move real business metrics.
        </p>
      </Reveal>
      <Reveal as="ul" className="facts">
        {facts.map(f => (
          <li key={f.label}>
            <Icon name={f.icon} />
            <div><span>{f.label}</span>{f.value}</div>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
