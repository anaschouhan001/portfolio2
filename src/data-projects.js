const GH = 'https://github.com/anaschouhan001/';

export const projects = [
  {
    title: 'ResearchGPT: Agentic AI Research Platform',
    cat: 'genai', catLabel: 'Generative AI', icon: 'fa-robot', featured: true,
    metric: '8-stage agent pipeline · 13 research sources',
    points: [
      'Engineered an 8-stage LangGraph agent pipeline (planner, research, retrieval, fact-check, writer, report) that autonomously produces fully cited research reports.',
      'Integrated 13 research sources (arXiv, Semantic Scholar, PubMed, CrossRef) behind a pluggable adapter interface.',
      'RAG with ChromaDB, sentence-transformer embeddings and hybrid vector + BM25 retrieval (reciprocal rank fusion), plus per-claim confidence scoring.',
      'Production-grade: 4,200+ lines of Python, REST endpoints, JWT auth, Redis, Celery, Docker and automated tests.'
    ],
    tags: ['Python', 'LangGraph', 'RAG', 'ChromaDB', 'FastAPI', 'Docker', 'Redis'],
    github: GH + 'AI-Researcher', live: ''
  },
  {
    title: 'RAG LangGraph Agent',
    cat: 'genai', catLabel: 'Generative AI · Full Stack', icon: 'fa-diagram-project',
    metric: 'Tool-calling RAG · streamed over SSE',
    desc: 'A LangGraph StateGraph agent on a Groq-hosted LLM that routes each question to FAISS semantic search (Gemini embeddings) or arithmetic tools. A FastAPI backend streams every tool call and result over Server-Sent Events to a React + TypeScript chat UI, with document upload and re-indexing.',
    tags: ['Python', 'LangGraph', 'FAISS', 'FastAPI', 'React', 'TypeScript', 'Groq'],
    github: GH + 'RAG_Agent', live: ''
  },
  {
    title: 'ResearchMind: Multi-Agent Research System',
    cat: 'genai', catLabel: 'Generative AI · Multi-Agent', icon: 'fa-users-gear',
    metric: '4-step pipeline · search, read, write, critique',
    desc: 'Two ReAct agents (Tavily web search and a BeautifulSoup page reader) feed Writer and Critic LCEL chains that draft a structured, sourced report and score it out of 10. Includes automatic Gemini model fallback and a Streamlit UI with a live pipeline stepper and Markdown export.',
    tags: ['Python', 'LangChain', 'LCEL', 'Gemini', 'Tavily', 'Streamlit'],
    github: GH + 'Multi-Agentic-Research-Project', live: ''
  },
  {
    title: 'AI Resume Screening & Classification',
    cat: 'ml', catLabel: 'NLP · Machine Learning', icon: 'fa-file-lines',
    metric: '98% test accuracy',
    desc: 'NLP classifier that routes resumes (PDF, DOCX, TXT) into 5+ job categories. Full pipeline of NLTK preprocessing, TF-IDF vectorization and scikit-learn classification, deployed as a Streamlit app.',
    tags: ['Python', 'scikit-learn', 'NLTK', 'TF-IDF', 'Streamlit'],
    github: GH + 'Resume-Screening-App', live: ''
  },
  {
    title: 'AI-Powered Food Inventory Assistant',
    cat: 'genai', catLabel: 'Generative AI · Automation', icon: 'fa-comments',
    metric: 'Real-time stock queries',
    desc: 'Conversational AI agent that answers live stock questions using LLM tool-calling and prompt engineering, with Google Sheets as a real-time database, orchestrated in n8n.',
    tags: ['n8n', 'Google Gemini API', 'Google Sheets', 'LLM Tool-Calling'],
    github: '', live: ''
  },
  {
    title: 'Book Recommender System',
    cat: 'ml', catLabel: 'Machine Learning', icon: 'fa-book-open',
    metric: 'Personalized recommendations',
    desc: 'Recommendation engine built on user rating data that suggests similar books by title, served through an interactive Streamlit interface.',
    tags: ['Python', 'scikit-learn', 'Pandas', 'Streamlit'],
    github: GH + 'Book-recommender-System', live: ''
  },
  {
    title: 'E-Commerce Sales Dashboard',
    cat: 'analytics', catLabel: 'Analytics & BI', icon: 'fa-chart-pie',
    metric: '10,000+ transactions modeled',
    desc: 'Interactive Power BI dashboard tracking revenue, profit, customer segments and regional growth, with data modeled and transformed in Power Query.',
    tags: ['Power BI', 'Power Query', 'DAX', 'Data Modeling'],
    github: GH + 'E-Commerce-Sales-Data-Dashboard', live: ''
  },
  {
    title: 'Spelling & Grammar Corrector',
    cat: 'genai', catLabel: 'NLP · Web App', icon: 'fa-spell-check',
    metric: 'Transformer-based correction',
    desc: 'A mini "Grammarly": a Flask web app that corrects spelling and grammar using TextBlob and a Hugging Face grammar-correction model, containerized with Docker.',
    tags: ['Python', 'Flask', 'Hugging Face', 'TextBlob', 'Docker'],
    github: GH + 'Spelling-and-Grammer-Corrector', live: ''
  },
  {
    title: 'Diwali Sales Analysis',
    cat: 'analytics', catLabel: 'Analytics · EDA', icon: 'fa-magnifying-glass-chart',
    desc: 'Exploratory data analysis of festive-season sales to identify high-value customer segments by age, gender, state and occupation, and the top-performing product categories.',
    tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'EDA'],
    github: GH + 'Diwali-Sales-Data', live: ''
  },
  {
    title: 'Netflix Content Visualization',
    cat: 'analytics', catLabel: 'Analytics · Visualization', icon: 'fa-film',
    desc: 'Visual analysis of the Netflix titles dataset: movies vs. TV shows, content ratings, release trends, durations and the top producing countries.',
    tags: ['Python', 'Pandas', 'Matplotlib'],
    github: GH + 'Netflx_Data_visualisation', live: ''
  },
  {
    title: 'House Price Prediction',
    cat: 'ml', catLabel: 'Machine Learning', icon: 'fa-house',
    desc: 'Linear regression model that predicts house prices, with data cleaning, feature analysis, visualization and evaluation of model performance.',
    tags: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Regression'],
    github: GH + 'linear_regression_practice.project', live: ''
  },
  {
    title: 'Logistic Regression Classifier',
    cat: 'ml', catLabel: 'Machine Learning', icon: 'fa-chart-line',
    desc: 'Classification model built with scikit-learn, covering data preprocessing, train-test splitting and evaluation with accuracy, confusion matrix, precision, recall and F1-score.',
    tags: ['Python', 'scikit-learn', 'Classification', 'Model Evaluation'],
    github: GH + 'logistic.regression-Practice', live: ''
  },
  {
    title: 'Facial Emotion Detection',
    cat: 'ml', catLabel: 'Computer Vision', icon: 'fa-face-smile',
    desc: 'Real-time facial emotion detection from a webcam feed, using OpenCV Haar-cascade face detection and DeepFace emotion analysis.',
    tags: ['Python', 'OpenCV', 'DeepFace', 'Computer Vision'],
    github: GH + 'Emotion-detection-using-facial-expression', live: ''
  }
];
