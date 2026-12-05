export { projects } from './data-projects.js';

export const links = {
  github: 'https://github.com/anaschouhan001',
  repos: 'https://github.com/anaschouhan001?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/mohd-anas-bb8191322/',
  email: 'chouhananas7@gmail.com',
  phone: '+917055813193',
  phoneLabel: '+91 70558 13193',
  resume: 'Mohd-Anas-Resume.pdf',
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: '1+ yr', label: 'Industry experience in analytics' },
  { value: '98%', label: 'Test accuracy on NLP classifier' },
  { value: '35%', label: 'Faster reporting turnaround' },
  { value: '50K+', label: 'Records analyzed per dataset' },
];

export const facts = [
  { icon: 'fa-briefcase', label: 'Current role', value: 'MIS Analyst · Rohan Motors Ltd' },
  { icon: 'fa-graduation-cap', label: 'Education', value: 'MCA (pursuing) · BCA 2025' },
  { icon: 'fa-location-dot', label: 'Location', value: 'Noida, UP, India' },
  { icon: 'fa-bullseye', label: 'Focus', value: 'Data Science · ML · GenAI / RAG' },
];

/* Bullet text may contain <strong> for emphasis. */
export const jobs = [
  {
    date: 'Oct 2025 – Present',
    place: 'Noida, India',
    title: 'MIS Analyst',
    note: '(Data Analytics & Reporting)',
    company: 'Rohan Motors Ltd',
    points: [
      'Design and maintain the end-to-end MIS reporting architecture, delivering weekly and monthly KPI dashboards used by senior management for executive decision-making.',
      'Automated recurring reporting workflows with SQL and Advanced Excel (Power Query, Power Pivot, XLOOKUP), <strong>cutting manual turnaround time by 35%</strong>.',
      'Built data validation and cleaning routines across multi-source datasets, <strong>sustaining 99% accuracy</strong> on figures reported to leadership, and consolidated high-volume sales data into repeatable templates.',
    ],
    tags: ['SQL', 'Power Query', 'Power Pivot', 'KPI Reporting', 'Data Validation'],
  },
  {
    date: 'Nov 2024 – Apr 2025',
    place: 'Remote',
    title: 'Data Analytics Intern',
    company: 'Internship Studio',
    points: [
      'Processed and analyzed <strong>50,000+ raw records</strong> in Python (Pandas, NumPy), using exploratory data analysis to surface sales trends and customer behavior patterns.',
      'Optimized SQL extraction queries with targeted joins, <strong>cutting data retrieval time by 30%</strong>.',
      'Delivered automated Power BI dashboards and MIS reports that standardized performance tracking across business units.',
    ],
    tags: ['Python', 'Pandas', 'EDA', 'SQL', 'Power BI'],
  },
];

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'genai', label: 'Generative AI' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'analytics', label: 'Analytics & BI' },
];

export const skills = [
  {
    icon: 'fa-robot', title: 'Generative AI & LLMs',
    tags: ['RAG', 'LangGraph Agents', 'LangChain / LCEL', 'ReAct Agents', 'Multi-Agent Systems', 'Prompt Engineering', 'LLM Tool-Calling', 'FAISS', 'ChromaDB', 'Sentence-Transformers', 'Hugging Face', 'Gemini', 'Groq', 'OpenRouter', 'Ollama'],
  },
  {
    icon: 'fa-brain', title: 'Machine Learning & NLP',
    tags: ['scikit-learn', 'Classification', 'Regression', 'Clustering', 'Recommender Systems', 'Feature Engineering', 'Cross-Validation', 'Model Deployment', 'NLTK', 'TF-IDF', 'Semantic Search'],
  },
  {
    icon: 'fa-code', title: 'Programming & Databases',
    tags: ['Python', 'SQL', 'MySQL', 'JavaScript / TypeScript', 'React', 'Git', 'GitHub', 'Jupyter'],
  },
  {
    icon: 'fa-chart-column', title: 'Analysis & Visualization',
    tags: ['Pandas', 'NumPy', 'Matplotlib', 'EDA', 'Data Cleaning', 'Statistics', 'KPI Reporting', 'Power BI', 'Apache Superset', 'Advanced Excel'],
  },
  {
    icon: 'fa-server', title: 'Data Engineering & Deployment',
    tags: ['ETL Pipelines', 'REST APIs', 'FastAPI', 'SSE Streaming', 'Flask', 'Streamlit', 'Docker', 'n8n Automation', 'Google Apps Script'],
  },
];

export const education = [
  { icon: 'fa-graduation-cap', title: 'Master of Computer Applications (MCA)', org: 'Glocal University, Uttar Pradesh', badge: 'Pursuing · 2027' },
  { icon: 'fa-building-columns', title: 'Bachelor of Computer Applications (BCA)', org: 'IIMT University, Meerut', badge: '2025' },
  { icon: 'fa-certificate', title: 'Data Analytics Certification Course', org: 'IT Meerut', badge: 'Oct 2024' },
];
