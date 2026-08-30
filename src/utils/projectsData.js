const projectsData = [
  {
    id: 1,
    title: 'CodeArena',
    number: '01',
    tagline: 'Distributed Online Judge Platform',
    description: 'A scalable, sandboxed online judge platform designed to execute and grade user-submitted code in real-time under strict constraints.',
    tech: ['Java', 'Spring Boot', 'Node.js', 'Express', 'RabbitMQ', 'PostgreSQL', 'Redis', 'Socket.io', 'Docker', 'GPT-4o', 'pgvector'],
    details: [
      'Architected a distributed 7-service system leveraging sandboxed Docker-in-Docker containers for secure code execution.',
      'Built asynchronous code execution queues using RabbitMQ to process user code submissions across 4 programming languages.',
      'Designed a normalized 9-table PostgreSQL database schema and implemented over 30 REST endpoints.',
      'Enforced strict security and resource ceilings (0.5 CPU, 256MB RAM ceilings, network disabled) with a 2-second test-case execution timeout.',
      'Developed real-time leaderboards using Redis Sorted Sets and Socket.io for instant score updates.',
      'Integrated GPT-4o API for automated code reviews and pgvector with a 0.95 cosine similarity threshold for semantic plagiarism detection.'
    ],
    github: 'https://github.com/Mukund1729/CodeArena',
    live: 'https://codearena-oj.onrender.com/',
    primary: true
  },
  {
    id: 2,
    title: 'Site Extension RAG Platform',
    number: '02',
    tagline: 'Browser Extension RAG Assistant',
    description: 'An intelligent browser assistant that uses Retrieval-Augmented Generation (RAG) to allow users to ask context-grounded questions about web content.',
    tech: ['FastAPI', 'LangChain', 'Qdrant', 'BM25', 'RRF', 'LangSmith', 'Docker'],
    details: [
      'Developed a robust RAG pipeline utilizing LangChain Expression Language (LCEL) for website ingestion, parsing, chunking, and Q&A.',
      'Engineered a hybrid retrieval system combining dense vector search (Qdrant) and sparse search (BM25) with Reciprocal Rank Fusion (65/35 weighted scoring).',
      'Evaluated system performance using LangSmith, achieving a 95.6% retrieval hit rate and 100% generation faithfulness.',
      'Packaged the client-side as a Chrome/Edge browser extension and containerized the FastAPI backend with Docker.'
    ],
    github: 'https://github.com/Mukund1729/site-extension-rag',
    live: null,
    primary: true
  },
  {
    id: 3,
    title: 'Secure Banking System',
    number: '03',
    tagline: 'High-Integrity Financial Platform',
    description: 'A secure, robust banking service utilizing strict database transactions and authentication protocols to prevent race conditions and fraud.',
    tech: ['Spring Boot', 'PostgreSQL', 'React', 'JWT', 'BCrypt', 'Docker', 'Supabase'],
    details: [
      'Designed a fully normalized PostgreSQL database schema covering Users, Accounts, Transactions, Loans, and Alerts.',
      'Implemented Spring Boot JPA/Hibernate backend services utilizing SERIALIZABLE transaction isolation for complete ACID guarantees.',
      'Conducted deadlock-safe multithreaded concurrency testing to ensure system integrity under high load, achieving a ~200ms API latency reduction.',
      'Designed an intuitive React frontend secured with JWT authentication and BCrypt password hashing.',
      'Containerized the system using Docker and deployed using Render and Supabase.'
    ],
    github: 'https://github.com/Mukund1729/secure-bank',
    live: 'https://secure-bank123.onrender.com/',
    primary: true
  },
  {
    id: 4,
    title: 'CineShelf',
    number: '04',
    tagline: 'Cinematic Discovery Platform',
    description: 'A movie discovery and management dashboard featuring AI recommendations, JWT authentication, and an administrative panel.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'React', 'Tailwind CSS'],
    github: 'https://github.com/Mukund1729/cineshelf_project',
    live: 'https://cineshelf-project-mjde.vercel.app/',
    primary: false
  },
  {
    id: 5,
    title: 'MeetMind',
    number: '05',
    tagline: 'AI Audio Summarization Platform',
    description: 'A full-stack web application that translates audio URLs into highly accurate transcripts and AI-generated summaries.',
    tech: ['Node.js', 'React', 'Tailwind CSS', 'OpenAI', 'AssemblyAI'],
    github: 'https://github.com/Mukund1729/meetmind',
    live: null,
    primary: false
  },
  {
    id: 6,
    title: 'TerraAlert',
    number: '06',
    tagline: '3D Disaster Visualization Dashboard',
    description: 'An immersive dashboard mapping real-time natural disaster alerts on a interactive 3D globe.',
    tech: ['Three.js', 'R3F', 'React', 'Tailwind CSS'],
    github: 'https://github.com/Mukund1729/terraalert',
    live: 'https://terra-alert-eight.vercel.app/',
    primary: false
  },
  {
    id: 7,
    title: 'NaukriDunga',
    number: '07',
    tagline: 'Job Portal Platform',
    description: 'A job search platform enabling candidate applications, job postings, and interactive employer dashboards with role-based access.',
    tech: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/Mukund1729/naukridunga',
    live: null,
    primary: false
  }
];

export default projectsData;
