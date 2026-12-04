// Projects shown in the portfolio.
//
// LINKS: every project has a `github` and a `demo` field. They are empty on purpose:
// paste your repository URL into `github` and your deployment URL into `demo`.
// While a field is empty, its button is shown as "not available yet" and is not clickable.

export const featuredProjects = [
  {
    id: 'safaritn',
    title: 'tuniways',
    tagline: 'Travel platform for Tunisia',
    description:
      'A Tunisia-focused travel platform. The backend is split into Spring Boot microservices, the client is a Flutter app, and an AI component helps travelers plan their itinerary.',
    details: [
      'Backend organized as Spring Boot microservices.',
      'Cross-platform mobile client built with Flutter.',
      'AI-powered itinerary planning.',
    ],
    tech: ['Spring Boot', 'Microservices', 'Java', 'Flutter', 'Dart', 'AI'],
    image: '/covers/safaritn.svg',
    featured: true,
    github: 'https://github.com/dhifaouiiyed-star/tuniways.git', // TODO: repository URL
    demo: '', // TODO: deployment URL
  },
  {
    id: 'research-agent',
    title: 'Research Agent',
    tagline: 'AI research agent with local LLMs',
    description:
      'An AI agent that helps with research tasks. It runs local models through Ollama, is orchestrated with LangChain, traced with LangSmith and exposed through a FastAPI service.',
    details: [
      'Local LLM inference with Ollama.',
      'Agent orchestration with LangChain.',
      'Tracing and debugging with LangSmith.',
      'HTTP API built with FastAPI.',
    ],
    tech: ['Python', 'LangChain', 'LangSmith', 'Ollama', 'FastAPI'],
    image: '/covers/research-agent.svg',
    featured: true,
    github: 'https://github.com/dhifaouiiyed-star/searching_agent.git', // TODO
    demo: '', // TODO
  },
  {
    id: 'regression-detection',
    title: 'Model Regression Detection System',
    tagline: 'LLM classification you can evaluate',
    description:
      'An LLM-based classification system designed around evaluation: prompts are versioned, model outputs are structured, and the architecture makes it possible to compare versions and spot regressions.',
    details: [
      'Versioned prompts.',
      'Structured, schema-based outputs.',
      'Evaluation-oriented architecture.',
    ],
    tech: ['Python', 'LLMs', 'Prompt versioning', 'Structured outputs', 'Evaluation'],
    image: '/covers/regression-detection.svg',
    featured: true,
    github: 'https://github.com/dhifaouiiyed-star/Model_Regression_Detection_system.git', // TODO
    demo: '', // TODO
  },
  {
    id: 'money-tracker',
    title: 'Flutter Money Tracker',
    tagline: 'Mobile expense tracking',
    description: 'A mobile application for tracking personal expenses, built with Flutter.',
    details: ['Record and review personal expenses.', 'Cross-platform Flutter app.'],
    tech: ['Flutter', 'Dart', 'Mobile'],
    image: '/covers/money-tracker.svg',
    featured: false,
    github: '', // TODO
    demo: '', // TODO
  },
  {
    id: 'fruit-classification',
    title: 'Fruit Classification',
    tagline: 'Fresh or rotten? A deep-learning classifier',
    description:
      'A deep-learning image classification project that distinguishes fresh fruits from rotten ones.',
    details: ['Image classification with a deep neural network.', 'Fresh vs. rotten fruit categories.'],
    tech: ['Python', 'Deep learning', 'Computer vision'],
    image: '/covers/fruit-classification.svg',
    featured: false,
    github: '', // TODO
    demo: '', // TODO
  },
  {
    id: 'course-platform',
    title: 'Laravel Online Course Platform',
    tagline: 'Selling courses online',
    description: 'A web platform for publishing and selling online courses, built with Laravel.',
    details: ['Course catalog and course pages.', 'Built on the Laravel framework.'],
    tech: ['Laravel', 'PHP', 'MySQL'],
    image: '/covers/course-platform.svg',
    featured: false,
    github: '', // TODO
    demo: '', // TODO
  },
]

// React applications built during the "Projet d'Application de Nouvelles Technologies" module.
export const reactProjects = [
  {
    id: 'fifa-app',
    title: 'FIFA App',
    label: 'Components & Props',
    description:
      'Reusable PlayerCard and MatchCard components fed through props and rendered with map(), organized into players, matches and teams sections.',
    tech: ['React', 'Props', 'Tailwind CSS'],
    image: '/screens/fifa-app.jpg',
    github: 'https://github.com/dhifaouiiyed-star/React_workshop/tree/main/fifa-app', // TODO
    demo: 'https://react-workshop-csmx.vercel.app/', // TODO
  },
  {
    id: 'food-app',
    title: 'Food App',
    label: 'State',
    description:
      'A food ordering menu with category filters, a per-product like button and a light/dark theme, all driven by useState.',
    tech: ['React', 'useState', 'Tailwind CSS'],
    image: '/screens/food-app.jpg',
    github: 'https://github.com/dhifaouiiyed-star/React_workshop/tree/main/food-app', // TODO
    demo: 'https://food-app-rouge-gamma.vercel.app/', // TODO
  },
  {
    id: 'destinations-app',
    title: 'Travel Destinations',
    label: 'Hooks & React Router',
    description:
      'Destinations with combined title search and rating filter, an add form in a modal, and routed detail pages using useParams and useNavigate.',
    tech: ['React', 'React Router 6', 'Hooks', 'Tailwind CSS'],
    image: '/screens/destinations-app.jpg',
    github: 'https://github.com/dhifaouiiyed-star/React_workshop/tree/main/destinations-app', // TODO
    demo: 'https://react-workshop-6qj3.vercel.app/', // TODO
  },
  {
    id: 'game-app',
    title: 'Game Library',
    label: 'Redux Toolkit',
    description:
      'A video game collection manager. A Redux Toolkit slice handles adding, editing and deleting games through useSelector and useDispatch.',
    tech: ['React', 'Redux Toolkit', 'Tailwind CSS'],
    image: '/screens/game-app.jpg',
    github: 'https://github.com/dhifaouiiyed-star/React_workshop/tree/main/game-app', // TODO
    demo: 'https://game-app-lovat-pi.vercel.app/', // TODO
  },
  {
    id: 'contactbook-app',
    title: 'ContactBook',
    label: 'API consumption',
    description:
      'A contact directory fetched from the JSONPlaceholder API with Axios in useEffect, with loading and error states, search by name and a contact count.',
    tech: ['React', 'Axios', 'REST API', 'Tailwind CSS'],
    image: '/screens/contactbook-app.jpg',
    github: 'https://github.com/dhifaouiiyed-star/React_workshop/tree/main/contactBook-app', // TODO
    demo: 'https://react-workshop-rust.vercel.app/', // TODO
  },
  {
    id: 'store-app',
    title: 'myStore',
    label: 'React-Bootstrap',
    description:
      'An online store front with a hero carousel, product cards and a cart counter, built with React-Bootstrap components.',
    tech: ['React', 'React-Bootstrap'],
    image: '/screens/store-app.jpg',
    github: 'https://github.com/dhifaouiiyed-star/React_workshop/tree/main/store-app', // TODO
    demo: 'https://reactstorelandingpage.vercel.app/', // TODO
  },
]
