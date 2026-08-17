import { IProfile, IProject, ISkillCategory, IExperience, IContactMessage, IAnalytics } from '../types.js';

export const initialProfile: IProfile = {
  id: 'profile-main',
  name: 'Badugu Nagamallesh',
  role: 'Staff Full-Stack & Distributed Systems Engineer',
  headline: 'Architecting resilient cloud-native platforms, high-throughput microservices, and modern user experiences.',
  bio: [
    'With over 7 years of full-stack engineering expertise, I bridge the gap between intuitive, high-performance web frontends and rock-solid, scalable backend infrastructures.',
    'Specializing in TypeScript, Node.js, Express, Go, React, and MongoDB/PostgreSQL, I have led architectural migrations reducing latency by 40% and designed event-driven systems processing over 10M events daily.',
    'Passionate about clean MVC design, comprehensive automated testing, type safety, and crafting developer-first RESTful and GraphQL APIs.'
  ],
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  location: 'Nellore, Andhra Pradesh, India (Open to Worldwide Remote)',
  email: 'badugunagamallesh1@gmail.com',
  phone: '+1 (415) 890-4321',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
  twitterUrl: 'https://twitter.com',
  websiteUrl: 'https://badugunagamallesh.dev',
  resumeUrl: '#resume',
  availableForHire: true,
  yearsOfExperience: 7,
  completedProjectsCount: 38,
  satisfiedClientsCount: 24,
  contributionsCount: 1420,
  featuredTags: ['Node.js & Express', 'TypeScript', 'MongoDB & Mongoose', 'React / Next.js', 'Distributed Systems', 'Cloud & Docker']
};

export const initialProjects: IProject[] = [
  {
    id: 'proj-1',
    title: 'CloudMesh Event Stream Engine',
    slug: 'cloudmesh-event-stream',
    tagline: 'High-throughput event aggregation & analytics broker built with Node.js, Redis, and MongoDB',
    description: 'A distributed message broker and time-series telemetry platform supporting 50,000+ websocket connections with sub-10ms delivery guarantees.',
    longDescription: 'Designed and deployed an event orchestration engine for distributed IoT fleets. Features automatic failover clustering, MongoDB sharded storage for historical telemetry, and a sleek real-time monitoring dashboard with live throughput graphing.',
    category: 'Full-Stack',
    thumbnailUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://cloudmesh-demo.example.com',
    githubUrl: 'https://github.com/example/cloudmesh-engine',
    apiDocsUrl: '/api-explorer?project=cloudmesh',
    technologies: ['Node.js', 'Express', 'TypeScript', 'MongoDB', 'Redis Streams', 'React', 'Tailwind CSS', 'Docker'],
    architectureNotes: 'Layered MVC with repository pattern, Redis pub/sub for broadcast clusters, and MongoDB aggregation pipelines for windowed aggregations.',
    keyFeatures: [
      'Real-time ingestion pipeline processing up to 25k writes/sec',
      'Compound indexing & TTL collections in MongoDB for automated data retention',
      'Dynamic alerting webhooks with exponential backoff retries',
      'Interactive visual dashboard with live websocket telemetry charts'
    ],
    metrics: [
      { label: 'Ingestion Latency', value: '4.2 ms' },
      { label: 'Uptime SLA', value: '99.98%' },
      { label: 'Daily Events', value: '18.4M' }
    ],
    featured: true,
    order: 1,
    createdAt: '2025-11-10T00:00:00.000Z'
  },
  {
    id: 'proj-2',
    title: 'OmniStore Distributed E-Commerce Backend',
    slug: 'omnistore-backend-api',
    tagline: 'Enterprise multi-tenant marketplace platform with ACID transaction consistency & Stripe webhooks',
    description: 'A production-grade REST & GraphQL service powering multi-currency checkouts, inventory reservation locking, and automated invoice generation.',
    longDescription: 'Engineered an enterprise commerce backend implementing MongoDB two-phase commits and distributed locks to prevent race conditions during flash-sales. Features JWT + RBAC authentication, Stripe webhook idempotency, and automated PDF receipt generation.',
    category: 'Backend',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556742049-0a67e5572263?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://omnistore-api.example.com',
    githubUrl: 'https://github.com/example/omnistore-api',
    apiDocsUrl: '/api-explorer?project=omnistore',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Stripe API', 'JWT & OAuth2', 'Jest', 'Swagger / OpenAPI'],
    architectureNotes: 'Clean architecture with Domain Driven Design (DDD), separate query/command handlers, and strict validation middleware with Zod.',
    keyFeatures: [
      'Pessimistic inventory locking preventing over-selling during peak traffic',
      'Idempotent webhook pipeline for payment status reconciliations',
      'Automated OpenAPI 3.0 specification generation & interactive sandbox',
      'Full test coverage across 140+ unit and integration test suites'
    ],
    metrics: [
      { label: 'Payment Success Rate', value: '99.94%' },
      { label: 'Checkout Duration', value: '1.1s' },
      { label: 'Test Coverage', value: '94%' }
    ],
    featured: true,
    order: 2,
    createdAt: '2025-08-15T00:00:00.000Z'
  },
  {
    id: 'proj-3',
    title: 'DevPulse CI/CD Deployment Orchestrator',
    slug: 'devpulse-orchestrator',
    tagline: 'Automated container build pipeline, preview environment generator, and rollback manager',
    description: 'A developer productivity platform that automates ephemeral staging environments from GitHub pull requests with instant DNS routing.',
    longDescription: 'Created a developer platform that spins up isolated Docker containers for every pull request, runs migration checks, and reports bundle metrics directly into GitHub PR comments.',
    category: 'Cloud & DevOps',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://devpulse.example.com',
    githubUrl: 'https://github.com/example/devpulse-orchestrator',
    apiDocsUrl: '/api-explorer?project=devpulse',
    technologies: ['TypeScript', 'Node.js', 'Docker Engine API', 'Nginx Reverse Proxy', 'MongoDB', 'GitHub Webhooks', 'React'],
    architectureNotes: 'Event-driven job queue processing container lifecycles with dynamic Nginx upstream reloading and SSL cert provisioning.',
    keyFeatures: [
      'Instant preview environment provisioning in under 20 seconds',
      'Live container log streaming using Server-Sent Events (SSE)',
      'Automated branch cleanup and volume reclamation policies',
      'Granular team permission matrices and audit logs'
    ],
    metrics: [
      { label: 'Build Spin-up Time', value: '14.8s' },
      { label: 'Developer Hours Saved', value: '120h/mo' }
    ],
    featured: true,
    order: 3,
    createdAt: '2025-05-20T00:00:00.000Z'
  },
  {
    id: 'proj-4',
    title: 'Nexus Data Studio & Query Visualizer',
    slug: 'nexus-data-studio',
    tagline: 'Interactive SQL & NoSQL query builder with schema relational mapping and real-time query explain plans',
    description: 'A modern developer desktop & web tool for exploring MongoDB collections, optimizing aggregation pipelines, and visually exploring relational documents.',
    longDescription: 'Built with React, WebGL canvas renderers, and an Express proxy layer. Visualizes execution plans with node-by-node cost heatmaps, index usage suggestions, and instant query formatting.',
    category: 'Frontend',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://nexus-studio.example.com',
    githubUrl: 'https://github.com/example/nexus-data-studio',
    apiDocsUrl: '/api-explorer?project=nexus',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'D3.js', 'Express.js', 'Monaco Editor', 'MongoDB Driver'],
    architectureNotes: 'Client-side Monaco code editor paired with AST parsing, backed by an isolated Express sandbox executing dry-run queries.',
    keyFeatures: [
      'Visual MongoDB aggregation builder with step-by-step stage inspection',
      'Index recommendation engine scanning collection query patterns',
      'Export results directly into JSON, CSV, or formatted Markdown',
      'Dark/Light canvas mode with keyboard shortcut navigation'
    ],
    metrics: [
      { label: 'Query Tuning Speed', value: '3x faster' },
      { label: 'Active Developers', value: '12,500+' }
    ],
    featured: false,
    order: 4,
    createdAt: '2025-02-10T00:00:00.000Z'
  },
  {
    id: 'proj-5',
    title: 'NeuralSearch Vector Engine & Knowledge Base',
    slug: 'neuralsearch-vector-engine',
    tagline: 'Hybrid semantic and keyword document search engine with RAG retrieval pipelines and embeddings cache',
    description: 'A lightning-fast document semantic search service blending BM25 lexical ranking with vector similarity embeddings for enterprise docs.',
    longDescription: 'Implemented a semantic search microservice leveraging Node.js streams for PDF/Markdown chunking, vector cosine distance queries, and MongoDB metadata stores with LRU caching.',
    category: 'AI & Data',
    thumbnailUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://neuralsearch.example.com',
    githubUrl: 'https://github.com/example/neuralsearch-engine',
    apiDocsUrl: '/api-explorer?project=neuralsearch',
    technologies: ['Node.js', 'Express', 'MongoDB Atlas Vector Search', 'TypeScript', 'Embeddings API', 'React'],
    architectureNotes: 'Chunking worker queues, dual-pass reranking algorithm, and sub-millisecond cache hits using in-memory inverted indices.',
    keyFeatures: [
      'Sub-50ms hybrid vector + keyword query evaluation',
      'Automated semantic document chunking & token counting',
      'Configurable relevance weights (semantic vs exact phrase)',
      'Clean RESTful ingestion API with webhook completion alerts'
    ],
    metrics: [
      { label: 'Search Latency', value: '38 ms' },
      { label: 'Precision @ 5', value: '92.4%' }
    ],
    featured: true,
    order: 5,
    createdAt: '2024-11-05T00:00:00.000Z'
  },
  {
    id: 'proj-6',
    title: 'AuthGuard Zero-Trust Identity Gateway',
    slug: 'authguard-identity-gateway',
    tagline: 'OAuth2 / OIDC compliant authentication service with WebAuthn biometrics and rate-limited token refresh',
    description: 'An open-source identity and session service featuring passwordless passkeys, device fingerprinting, and granular audit trail logging.',
    longDescription: 'Engineered a secure authentication server following NIST SP 800-63B standards. Implements cryptographic token rotation, brute-force mitigation via Redis sliding windows, and MongoDB audit collections.',
    category: 'Backend',
    thumbnailUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://authguard.example.com',
    githubUrl: 'https://github.com/example/authguard-gateway',
    apiDocsUrl: '/api-explorer?project=authguard',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'WebAuthn', 'Argon2id', 'Redis', 'Docker'],
    architectureNotes: 'Stateless JWT issuance with encrypted refresh token rotation, strict CORS/CSP headers, and automated security audit logs.',
    keyFeatures: [
      'FIDO2 / WebAuthn passwordless biometric login support',
      'Sliding-window IP and account rate limiting middleware',
      'Real-time suspicious login detection & geo-velocity checks',
      'One-click SAML and social provider single sign-on (SSO)'
    ],
    metrics: [
      { label: 'Auth Handshake Time', value: '22 ms' },
      { label: 'Vulnerabilities', value: '0 Critical' }
    ],
    featured: false,
    order: 6,
    createdAt: '2024-07-22T00:00:00.000Z'
  }
];

export const initialSkills: ISkillCategory[] = [
  {
    id: 'cat-backend',
    name: 'Backend & APIs',
    iconName: 'Server',
    description: 'Designing scalable microservices, REST & GraphQL endpoints, and high-performance server architectures.',
    skills: [
      { name: 'Node.js & Express.js', level: 95, experienceYears: 7, badge: 'Core Stack' },
      { name: 'TypeScript', level: 95, experienceYears: 6, badge: 'Proficient' },
      { name: 'RESTful API Design', level: 98, experienceYears: 7, badge: 'Expert' },
      { name: 'GraphQL & WebSockets', level: 88, experienceYears: 5 },
      { name: 'Microservices & Clean Architecture', level: 90, experienceYears: 5, badge: 'Design Pattern' },
      { name: 'Go (Golang)', level: 78, experienceYears: 3 }
    ]
  },
  {
    id: 'cat-db',
    name: 'Databases & Storage',
    iconName: 'Database',
    description: 'Data modeling, schema design, indexing, caching, and transaction management across SQL and NoSQL engines.',
    skills: [
      { name: 'MongoDB & Mongoose ODM', level: 94, experienceYears: 6, badge: 'Primary DB' },
      { name: 'Aggregation Pipelines & Indexing', level: 92, experienceYears: 6, badge: 'Optimization' },
      { name: 'Redis (Caching & Streams)', level: 88, experienceYears: 5 },
      { name: 'PostgreSQL & SQL', level: 86, experienceYears: 5 },
      { name: 'Vector Databases & Similarity Search', level: 82, experienceYears: 2 }
    ]
  },
  {
    id: 'cat-frontend',
    name: 'Frontend & UI Engineering',
    iconName: 'Layout',
    description: 'Building accessible, mobile-first, and blazing fast interactive user interfaces with modern React paradigms.',
    skills: [
      { name: 'React 19 & Next.js', level: 93, experienceYears: 6, badge: 'Modern React' },
      { name: 'HTML5 & Semantic Web', level: 98, experienceYears: 7, badge: 'A11y Standards' },
      { name: 'CSS3, Tailwind CSS & Motion', level: 94, experienceYears: 6 },
      { name: 'State Management (Zustand, Redux)', level: 90, experienceYears: 5 },
      { name: 'Responsive & Mobile-First Design', level: 96, experienceYears: 7, badge: 'Pixel Perfect' }
    ]
  },
  {
    id: 'cat-devops',
    name: 'Cloud, DevOps & Tooling',
    iconName: 'Cloud',
    description: 'Containerization, CI/CD orchestration, monitoring, and automated deployment pipelines.',
    skills: [
      { name: 'Docker & Containerization', level: 90, experienceYears: 5, badge: 'Infrastructure' },
      { name: 'CI/CD (GitHub Actions, GitLab CI)', level: 88, experienceYears: 5 },
      { name: 'Cloud Deployments (GCP, AWS, Vercel)', level: 86, experienceYears: 5 },
      { name: 'Nginx, Reverse Proxies & SSL', level: 84, experienceYears: 4 },
      { name: 'Testing (Jest, Supertest, Vitest)', level: 92, experienceYears: 6, badge: 'TDD' }
    ]
  }
];

export const initialExperiences: IExperience[] = [
  {
    id: 'exp-1',
    role: 'Senior Staff Full-Stack Engineer',
    company: 'Apex Cloud Systems',
    companyUrl: 'https://example.com',
    location: 'Nellore, Andhra Pradesh, India',
    locationType: 'Hybrid',
    startDate: '2023-03',
    endDate: 'Present',
    current: true,
    type: 'Work',
    description: 'Leading the core platform architecture team building enterprise telemetry and API gateway microservices.',
    achievements: [
      'Spearheaded the migration of a legacy monolithic API to Node.js / Express microservices with MongoDB sharding, cutting p99 latency by 44%.',
      'Designed a multi-tenant event pipeline ingesting 15M+ metrics daily with zero downtime during peak seasonal traffic.',
      'Mentored 12 junior and mid-level engineers across frontend, backend, and DevOps best practices.'
    ],
    skillsUsed: ['Node.js', 'Express', 'TypeScript', 'MongoDB', 'Docker', 'React', 'Redis'],
    order: 1
  },
  {
    id: 'exp-2',
    role: 'Lead Full-Stack Developer',
    company: 'Veloce Digital Labs',
    companyUrl: 'https://example.com',
    location: 'Austin, TX',
    locationType: 'Remote',
    startDate: '2020-08',
    endDate: '2023-02',
    current: false,
    type: 'Work',
    description: 'Architected high-growth SaaS web applications from zero to scale with rapid iteration cycles.',
    achievements: [
      'Built a complete e-commerce and subscription billing platform integrating Stripe webhooks, MongoDB transactions, and React dashboards.',
      'Authored standardized REST API conventions and reusable Express middleware adopted across 5 engineering squads.',
      'Maintained 95%+ unit test coverage and instituted automated CI/CD deployment pipelines.'
    ],
    skillsUsed: ['Express.js', 'MongoDB', 'Mongoose', 'React', 'Tailwind CSS', 'Jest', 'AWS'],
    order: 2
  },
  {
    id: 'exp-3',
    role: 'Full-Stack Software Engineer',
    company: 'Cognitive Web Solutions',
    companyUrl: 'https://example.com',
    location: 'Seattle, WA',
    locationType: 'On-site',
    startDate: '2018-06',
    endDate: '2020-07',
    current: false,
    type: 'Work',
    description: 'Developed responsive client portals, data visualizers, and internal RESTful API services.',
    achievements: [
      'Constructed client dashboards utilizing React, D3.js, and Express REST APIs with real-time websocket updates.',
      'Optimized MongoDB query performance with compound indexing, decreasing database CPU load by 35%.'
    ],
    skillsUsed: ['JavaScript / ES6', 'Node.js', 'Express', 'MongoDB', 'HTML5/CSS3', 'Git'],
    order: 3
  },
  {
    id: 'exp-edu-1',
    role: 'B.S. in Computer Science & Engineering',
    company: 'University of California, Berkeley',
    companyUrl: 'https://berkeley.edu',
    location: 'Berkeley, CA',
    locationType: 'On-site',
    startDate: '2014-09',
    endDate: '2018-05',
    current: false,
    type: 'Education',
    description: 'Graduated with Honors. Core coursework: Distributed Systems, Database Management Systems, Data Structures & Algorithms, Computer Networks.',
    achievements: [
      'Dean’s Honors List (4 consecutive semesters)',
      'Lead Developer for the Open Source Hackathon Student Chapter'
    ],
    skillsUsed: ['Algorithms', 'Data Structures', 'C/C++', 'Operating Systems', 'Database Systems'],
    order: 4
  }
];

export const initialMessages: IContactMessage[] = [
  {
    id: 'msg-sample-1',
    name: 'Sarah Chen',
    email: 'sarah.chen@techventures.io',
    subject: 'Staff Full-Stack Role at TechVentures',
    message: 'Hi Nagamallesh! We were really impressed by your CloudMesh project and your work on high-throughput Node.js architectures. We would love to discuss a Staff Engineer opportunity on our platform team.',
    budget: '$180k - $240k',
    timeline: 'Immediate / Next Month',
    serviceInterest: 'Full-time Staff Role',
    read: false,
    replied: false,
    createdAt: '2026-08-15T14:32:00.000Z',
    ipAddress: '192.168.1.1',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'
  },
  {
    id: 'msg-sample-2',
    name: 'David Miller',
    email: 'david@hypergrowth.co',
    subject: 'Consulting: Backend Migration & Performance Tuning',
    message: 'Hello Nagamallesh, our SaaS startup is looking for an expert to audit our Express & MongoDB aggregation queries before our series A launch. Looking forward to connecting!',
    budget: '$5,000 - $10,000',
    timeline: 'Within 2 weeks',
    serviceInterest: 'Architecture Consulting',
    read: true,
    replied: true,
    createdAt: '2026-08-14T09:15:00.000Z',
    ipAddress: '10.0.0.4',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
  }
];

export const initialAnalytics: IAnalytics = {
  views: 3480,
  resumeDownloads: 245,
  projectClicks: {
    'proj-1': 890,
    'proj-2': 710,
    'proj-3': 540,
    'proj-4': 430,
    'proj-5': 620,
    'proj-6': 290
  },
  contactSubmissions: 48,
  apiCalls: 1284,
  lastUpdated: new Date().toISOString()
};
