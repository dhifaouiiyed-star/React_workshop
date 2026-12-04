// Personal information. Replace every value marked TODO with your own.
export const profile = {
  name: 'DHIFAOUI IYED',
  initials: 'DI', // TODO
  location: 'Gabès, Tunisia', // TODO: change if needed
  headline: 'Software engineering student building backend systems and AI agents.',
  intro:
    'I design APIs and services, experiment with LLM-powered agents, and care about the engineering that makes models usable in real software: evaluation, versioning and deployment.',
  roles: ['Software Engineer', 'AI Engineer', 'Backend Developer', 'MLOps Enthusiast'],
  email: 'dhifaoui.iyed@gmail.com',
  availability: 'Open to internships and collaboration',
  socials: {
    github: 'https://github.com/dhifaouiiyed-star', 
    linkedin: 'https://www.linkedin.com/in/iyed-dhifaoui-780535252/',
  },
  cvUrl: '', // TODO: optional link to your CV (PDF). The button is hidden while empty.
  photo: 'https://avatars.githubusercontent.com/u/237258659?v=4', // TODO: optional portrait, e.g. '/me.jpg' placed in the public folder
}

export const about = {
  paragraphs: [
    'I am a software engineering student who enjoys working where software design meets artificial intelligence. Most of my projects start on the backend: defining services, data models and clear APIs, then building the client on top.',
    'Lately my focus has shifted toward AI engineering: building agents with LangChain and local models served by Ollama, tracing them with LangSmith, and treating prompts and model outputs as versioned, testable artifacts instead of magic strings.',
  ],
  principles: [
    {
      title: 'Design before code',
      text: 'I sketch boundaries, data flow and failure cases first. Good structure makes the rest of the work faster.',
    },
    {
      title: 'Measure, don’t guess',
      text: 'For LLM systems I prefer structured outputs and evaluation sets over manual spot checks.',
    },
    {
      title: 'Ship something usable',
      text: 'A small working system that solves a real problem beats an ambitious prototype nobody can run.',
    },
  ],
  interests: [
    'Backend engineering & system design',
    'AI agents & multi-agent systems',
    'LLM engineering',
    'MLOps',
    'DevOps & cloud infrastructure',
    'Practical software for real users',
  ],
}
