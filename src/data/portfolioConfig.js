/**
 * Single Source of Truth for Gautam Verma's Portfolio ("Systems That Move").
 * Update personal links, project details, avatar image, or resume content here.
 */

export const portfolioConfig = {
  brand: {
    monogram: 'GV',
    tagline: 'Systems That Move',
    edition: 'FOLIO // 2026',
  },

  profile: {
    name: 'Gautam Verma',
    title: 'Software Engineer | Full-Stack Developer',
    status: 'Open to Opportunities',
    isAvailable: true,
    location: 'Indore, India',
    timezone: 'Asia/Kolkata',
    timezoneLabel: 'IST',
    // Swap to '/images/avatar.webp' if using a local file inside public/images/
    avatarUrl: 'https://i.postimg.cc/sxK4fRL9/Gemini-Generated-Image-ks48fbks48fbks48.png',
    avatarAlt: 'Gautam Verma — Software Engineer Portrait',
    headline:
      'Software Engineering Graduate passionate about building scalable web applications, backend systems, and AI-powered solutions.',
    coreStack: ['Java', 'Spring Boot', 'Python', 'Django', 'React'],
    resumePdfPath: '/Gautam_Verma_Resume.pdf',
    resumeFileName: 'Gautam_Verma_Resume.pdf',
  },

  links: {
    github: {
      label: 'GitHub',
      handle: '@gautam1432002',
      url: 'https://github.com/gautam1432002',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'in/gautam-verma',
      url: 'https://www.linkedin.com/in/gautam-verma-dev',
    },
    geeksforgeeks: {
      label: 'GeeksforGeeks',
      handle: '150+ Java Solved',
      url: 'https://www.geeksforgeeks.org/user/gautam_verma/',
    },
    hackerrank: {
      label: 'HackerRank',
      handle: '30+ MySQL Solved',
      url: 'https://www.hackerrank.com/profile/gautam_verma',
    },
    email: {
      label: 'Email',
      address: 'gautam.verma.dev@gmail.com',
      mailto: 'mailto:gautam.verma.dev@gmail.com',
    },
  },

  manifesto: {
    eyebrow: '01 // ENGINEERING PHILOSOPHY',
    headline: 'Code should feel inevitable.',
    paragraphs: [
      'I engineer backend services and full-stack interfaces where relational precision meets kinetic craft. From high-throughput Java REST APIs and transactional MySQL schemas to Django engines and reactive WebGL surfaces, every layer is built to stay predictable under load and effortless to use.',
      'Whether verifying thousands of event credentials in real time or inspecting manipulated media frame by frame, I obsess over clean architecture, observable pipelines, and interfaces that move with purpose.',
    ],
  },

  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Swami Vivekanand College of Engineering (SVCE), Indore',
    graduation: 'Graduated 2026',
    cgpa: '7.51',
    highlights: [
      'Core Coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, Object-Oriented Engineering',
      'Placement Coordinator — Led campus recruitment coordination & technical symposium execution',
    ],
  },

  experience: [
    {
      id: 'exp-systemic',
      role: 'Backend Developer Intern',
      organization: 'Systemic Altruism',
      period: 'Internship',
      location: 'Remote',
      stack: ['Java', 'JDBC', 'MySQL', 'REST APIs'],
      summary:
        'Designed and implemented modular Java backend endpoints with parameterized JDBC persistence and normalized MySQL schemas for reliable CRUD workflows.',
      bullets: [
        'Built structured REST API handlers in Java backed by JDBC connection management and transaction-safe MySQL queries.',
        'Optimized relational table indexing and request validation to reduce query overhead and improve API response consistency.',
      ],
    },
    {
      id: 'exp-octanet',
      role: 'Java Web Developer Intern',
      organization: 'OctaNet Software Services',
      period: 'Internship',
      location: 'Remote',
      stack: ['Java', 'HTML5', 'CSS3', 'Web Architecture'],
      summary:
        'Developed responsive web modules and Java application logic combining clean semantic HTML5/CSS3 layouts with structured server-side workflows.',
      bullets: [
        'Engineered interactive web components and responsive layouts using semantic HTML5 and modern CSS3.',
        'Implemented core Java business logic modules following clean OOP separation and maintainable code conventions.',
      ],
    },
    {
      id: 'exp-svce',
      role: 'Placement Coordinator',
      organization: 'SVCE Indore',
      period: 'Leadership',
      location: 'Indore, India',
      stack: ['Leadership', 'Campus Drives', 'Event Ops'],
      summary:
        'Bridged industry recruiters and graduating engineering cohorts by orchestrating campus recruitment drives, technical workshops, and institutional events.',
      bullets: [
        'Coordinated end-to-end campus recruitment drives between visiting engineering teams and 200+ students.',
        'Organized technical events, coding readiness sessions, and cross-department logistics with faculty leadership.',
      ],
    },
  ],

  achievements: {
    stats: [
      {
        id: 'stat-cgpa',
        value: 7.51,
        decimals: 2,
        suffix: '',
        label: 'B.Tech CSE CGPA',
        sublabel: 'SVCE Indore • Class of 2026',
      },
      {
        id: 'stat-gfg',
        value: 150,
        decimals: 0,
        suffix: '+',
        label: 'GeeksforGeeks Problems',
        sublabel: 'Java & Data Structures',
      },
      {
        id: 'stat-hr',
        value: 30,
        decimals: 0,
        suffix: '+',
        label: 'HackerRank Challenges',
        sublabel: 'MySQL & Relational Queries',
      },
    ],
    badges: [
      {
        title: 'Hackathon Winner & Finalist',
        detail: 'Recognized across AI/Cybersecurity & Full-Stack Web Development sprints for building verifiable digital media and event systems.',
        tag: 'AI / CyberSec & Web',
      },
      {
        title: 'Full-Stack Production Delivery',
        detail: 'Shipped end-to-end systems spanning Django REST, PostgreSQL, Java Servlets/JDBC, and React SPAs.',
        tag: 'End-to-End Architecture',
      },
    ],
  },

  skills: [
    {
      id: 'skill-backend',
      code: '01',
      title: 'Backend Engineering',
      accent: '#6366F1',
      description: 'RESTful API architecture, MVC layering, authentication, and business logic isolation.',
      items: ['Java', 'Spring Boot', 'Python', 'Django', 'Django REST Framework', 'JSP & Servlets'],
    },
    {
      id: 'skill-frontend',
      code: '02',
      title: 'Frontend & Creative Web',
      accent: '#10B981',
      description: 'Component-driven SPAs paired with GPU-accelerated shaders and kinetic choreography.',
      items: ['React.js', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'Three.js / WebGL', 'GSAP'],
    },
    {
      id: 'skill-data',
      code: '03',
      title: 'Databases & Persistence',
      accent: '#38BDF8',
      description: 'Normalized relational modeling, JDBC pipelines, query tuning, and integrity constraints.',
      items: ['PostgreSQL', 'MySQL', 'JDBC', 'ORM Modeling', 'SQL Indexing', 'Schema Design'],
    },
    {
      id: 'skill-ai',
      code: '04',
      title: 'AI & Verification Systems',
      accent: '#F59E0B',
      description: 'Applied machine learning pipelines for media authenticity and cryptographic verification.',
      items: ['Deepfake Detection', 'Python ML Workflows', 'QR Verification', 'Dynamic PDF Generation'],
    },
    {
      id: 'skill-cs',
      code: '05',
      title: 'CS Fundamentals',
      accent: '#EC4899',
      description: 'Algorithmic problem solving and core systems fluency verified on competitive platforms.',
      items: ['Data Structures', 'Algorithms', 'OOP Design', 'DBMS', 'Operating Systems', 'Computer Networks'],
    },
    {
      id: 'skill-tools',
      code: '06',
      title: 'Tooling & Delivery',
      accent: '#A855F7',
      description: 'Version control, local-to-cloud workflows, automated builds, and collaborative ops.',
      items: ['Git & GitHub', 'Vite', 'Postman', 'Linux / CLI', 'VS Code', 'REST Testing'],
    },
  ],

  targetRoles: {
    rowOne: [
      'Software Engineer',
      'Full-Stack Developer',
      'Java Backend Engineer',
      'Python / Django Developer',
      'React Frontend Engineer',
      'API Systems Architect',
    ],
    rowTwo: [
      'Spring Boot Developer',
      'Product Engineer',
      'Creative WebGL Technologist',
      'AI Systems Builder',
      'Database-Driven Developer',
      'Associate SDE',
    ],
  },

  projects: [
    {
      id: 'taarunyam-2026',
      index: '01',
      title: 'TAARUNYAM 2026',
      subtitle: 'Campus TechFest & QR Certificate Engine',
      category: 'Full-Stack',
      year: '2026',
      status: 'Flagship Production Build',
      accent: '#6366F1',
      secondaryAccent: '#10B981',
      stack: ['React', 'Django', 'DRF', 'PostgreSQL', 'QR Verification', 'Dynamic PDF'],
      summary:
        'Complete event management platform featuring an operations admin dashboard, attendee registration flows, dynamic PDF certificate generation, and tamper-evident QR verification.',
      architecture: [
        { step: '01', label: 'Client Portal', detail: 'React SPA for registrations & real-time event schedules' },
        { step: '02', label: 'API Gateway', detail: 'Django REST Framework enforcing role & token validation' },
        { step: '03', label: 'Data Layer', detail: 'PostgreSQL relational records for participants & audit logs' },
        { step: '04', label: 'Cert & QR Engine', detail: 'Dynamic PDF renderer + signed QR verification lookup' },
      ],
      caseStudy: {
        problem:
          'Large-scale college festivals struggle with fragmented registration spreadsheets, manual certificate printing delays, and easily forged participation credentials.',
        solution:
          'Engineered a unified React + Django REST platform backed by PostgreSQL that automates participant onboarding, centralizes organizer approvals in an admin dashboard, and generates personalized PDF certificates embedded with unique QR verification hashes.',
        impact:
          'Eliminated manual certificate distribution overhead and enabled instant browser-based authenticity checks via QR scan.',
        metrics: [
          { label: 'Architecture', value: 'React + DRF' },
          { label: 'Verification', value: 'Signed QR + PDF' },
          { label: 'Database', value: 'PostgreSQL' },
        ],
      },
      repoUrl: 'https://github.com/gautam1432002',
      demoUrl: '#studio',
      // Optional screenshotUrl: '/images/projects/taarunyam.webp'
      screenshotUrl: null,
    },
    {
      id: 'taskflow',
      index: '02',
      title: 'TaskFlow',
      subtitle: 'Student Productivity & Progress Analytics SPA',
      category: 'Full-Stack',
      year: '2025',
      status: 'Full-Stack SPA',
      accent: '#10B981',
      secondaryAccent: '#38BDF8',
      stack: ['React', 'Django REST Framework', 'PostgreSQL', 'REST API'],
      summary:
        'Student productivity and task management SPA built with React, Django REST Framework, and PostgreSQL, delivering structured deadline tracking and live progress analytics.',
      architecture: [
        { step: '01', label: 'Reactive UI', detail: 'React SPA with optimistic status filters & task boards' },
        { step: '02', label: 'REST Endpoints', detail: 'DRF serializers & permission-scoped task CRUD APIs' },
        { step: '03', label: 'Persistence', detail: 'PostgreSQL tracking task states, priorities & timestamps' },
        { step: '04', label: 'Analytics Engine', detail: 'Completion velocity & workload breakdown metrics' },
      ],
      caseStudy: {
        problem:
          'Students juggling coursework, coding prep, and placement timelines lack lightweight tools that pair fast task capture with clear completion analytics.',
        solution:
          'Built a decoupled SPA integrating a responsive React workspace with a Django REST Framework backend and PostgreSQL storage, surfacing completion ratios and priority bottlenecks in real time.',
        impact:
          'Delivered sub-second task state updates with clean API separation ready for mobile or multi-tenant expansion.',
        metrics: [
          { label: 'Frontend', value: 'React SPA' },
          { label: 'API Layer', value: 'DRF + JSON' },
          { label: 'Storage', value: 'PostgreSQL' },
        ],
      },
      repoUrl: 'https://github.com/gautam1432002',
      demoUrl: '#studio',
      screenshotUrl: null,
    },
    {
      id: 'sentinel-ai',
      index: '03',
      title: 'SentinelAI',
      subtitle: 'Manipulated Media & Deepfake Verification',
      category: 'AI & Security',
      year: '2025',
      status: 'Hackathon Winner / Finalist',
      accent: '#F59E0B',
      secondaryAccent: '#6366F1',
      stack: ['Python', 'AI / Deepfake Detection', 'React', 'Media Forensics'],
      summary:
        'Hackathon-winning AI & cybersecurity system built to detect manipulated synthetic media and provide transparent digital content authenticity verification.',
      architecture: [
        { step: '01', label: 'Media Ingestion', detail: 'React upload pipeline for suspect image/video frames' },
        { step: '02', label: 'Pre-Processing', detail: 'Python frame extraction & facial region normalization' },
        { step: '03', label: 'Inference Core', detail: 'Deepfake artifact classification & confidence scoring' },
        { step: '04', label: 'Trust Report', detail: 'Interactive authenticity verdict & anomaly telemetry' },
      ],
      caseStudy: {
        problem:
          'Rapid advances in generative synthesis make synthetic faces and manipulated clips nearly indistinguishable to everyday reviewers, creating urgent trust gaps.',
        solution:
          'Developed SentinelAI during competitive hackathon sprints: a Python forensic inference pipeline coupled with a React inspection interface that scores manipulation probability and highlights suspect artifacts.',
        impact:
          'Earned Winner & Finalist recognition in AI/Cybersecurity & Web Development hackathons for practical media verification UX.',
        metrics: [
          { label: 'Recognition', value: 'Hackathon Award' },
          { label: 'Core Engine', value: 'Python AI' },
          { label: 'Interface', value: 'React Telemetry' },
        ],
      },
      repoUrl: 'https://github.com/gautam1432002',
      demoUrl: '#studio',
      screenshotUrl: null,
    },
    {
      id: 'event-management-java',
      index: '04',
      title: 'Event Management App',
      subtitle: 'Structured Java MVC Web System',
      category: 'Java Backend',
      year: '2025',
      status: 'Enterprise MVC Architecture',
      accent: '#38BDF8',
      secondaryAccent: '#6366F1',
      stack: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL'],
      summary:
        'Structured Model-View-Controller Java web application built on JSP, Servlets, and JDBC with normalized MySQL connectivity for event scheduling and attendee management.',
      architecture: [
        { step: '01', label: 'JSP View Layer', detail: 'Server-rendered dynamic templates for organizers & guests' },
        { step: '02', label: 'Servlet Controller', detail: 'HTTP routing, session guards & request validation' },
        { step: '03', label: 'DAO / JDBC', detail: 'PreparedStatement data access objects preventing SQLi' },
        { step: '04', label: 'MySQL Schema', detail: 'Normalized tables with foreign-key event integrity' },
      ],
      caseStudy: {
        problem:
          'Legacy servlet tutorials often tangle SQL queries directly inside presentation markup, making maintenance and security auditing error-prone.',
        solution:
          'Architected a strict MVC separation using Servlets as front controllers, JSP for views, and dedicated DAO classes executing parameterized JDBC statements against MySQL.',
        impact:
          'Demonstrated clean enterprise Java layering, SQL injection resilience, and deterministic relational state management.',
        metrics: [
          { label: 'Pattern', value: 'Java MVC' },
          { label: 'Persistence', value: 'JDBC + MySQL' },
          { label: 'Security', value: 'PreparedStmt' },
        ],
      },
      repoUrl: 'https://github.com/gautam1432002',
      demoUrl: '#studio',
      screenshotUrl: null,
    },
  ],

  navSections: [
    { id: 'hero', index: '01', label: 'Stage', subtitle: 'Interactive 3D Overview' },
    { id: 'manifesto', index: '02', label: 'Philosophy', subtitle: 'Engineering Manifesto' },
    { id: 'studio', index: '03', label: 'Studio', subtitle: '3D Project Workstation' },
    { id: 'skills', index: '04', label: 'Arsenal', subtitle: 'Technical Stack & Roles' },
    { id: 'track-record', index: '05', label: 'Track Record', subtitle: 'Experience & Education' },
    { id: 'contact', index: '06', label: 'Connect', subtitle: 'Inquiries & Live IST' },
  ],
};
