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
    location: 'Indore, MP, India',
    shortLocation: 'Indore',
    timezone: 'Asia/Kolkata',
    timezoneLabel: 'IST',
    // Swap to '/images/avatar.webp' if using a local file inside public/images/
    avatarUrl: 'https://i.postimg.cc/sxK4fRL9/Gemini-Generated-Image-ks48fbks48fbks48.png',
    avatarAlt: 'Gautam Verma — Software Engineer Portrait',
    headline:
      'Software Engineering Graduate passionate about building scalable web applications, backend systems, and AI-powered solutions.',
    coreStack: ['Java', 'Spring Boot', 'Python', 'Django', 'React'],
    tickerRoles: [
      { label: 'Java & Spring Boot', color: '#22D3EE' },
      { label: 'Python & Django', color: '#34D399' },
      { label: 'Full-Stack React', color: '#A5B4FC' },
      { label: 'REST API Systems', color: '#22D3EE' },
      { label: 'AI-Powered Apps', color: '#34D399' },
    ],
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
      handle: 'in/gautamverma114',
      url: 'https://www.linkedin.com/in/gautamverma114',
    },
    geeksforgeeks: {
      label: 'GeeksforGeeks',
      handle: '150+ Java DSA',
      url: 'https://www.geeksforgeeks.org/',
    },
    hackerrank: {
      label: 'HackerRank',
      handle: '30+ MySQL',
      url: 'https://www.hackerrank.com/',
    },
    email: {
      label: 'Email',
      address: 'vermagautam637@gmail.com',
      mailto: 'mailto:vermagautam637@gmail.com',
    },
  },

  manifesto: {
    eyebrow: '01 / ABOUT ME',
    text: "I'm Gautam Verma, a Software Engineering graduate specializing in Computer Science and Engineering. I enjoy building practical software solutions using Java, Spring Boot, Python, Django, and modern frontend technologies. My interests include backend development, full-stack engineering, REST API development, database management, and AI-integrated applications. I believe in continuous learning, solving real-world problems, and turning ideas into functional products.",
    pills: [
      { label: "B.Tech CSE '26 · 7.51 CGPA", dot: '#5B6BFF' },
      { label: '1st Place · Snowhack 2026 & Athena', dot: '#10B981' },
      { label: '150+ GFG Java · 30+ MySQL', dot: '#22D3EE' },
    ],
  },

  education: {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Swami Vivekanand College of Engineering (SVCE), Indore · RGPV',
    graduation: 'Graduation 2026',
    cgpa: '7.51 / 10',
  },

  experience: [
    {
      id: 'exp-svce',
      role: 'Placement Coordinator',
      organization: 'SVCE Indore',
      period: '2025 – 2026',
      accent: '#10B981',
      stack: ['Leadership', 'Campus Drives', 'Event Ops'],
      summary:
        'Coordinated campus placement drives, bridged students and recruiters, and organized recruitment & technical events.',
    },
    {
      id: 'exp-systemic',
      role: 'Backend Developer Intern',
      organization: 'Systemic Altruism',
      period: 'Jan 2025 – May 2025',
      accent: '#5B6BFF',
      stack: ['Java', 'JDBC', 'MySQL', 'REST APIs'],
      summary:
        'Built and maintained production RESTful APIs with Java, JDBC, and MySQL with reliable schema access.',
    },
    {
      id: 'exp-octanet',
      role: 'Java Web Developer Intern',
      organization: 'OctaNet Software Services',
      period: 'Oct 2023 – Nov 2023',
      accent: '#22D3EE',
      stack: ['Java', 'HTML5', 'CSS3'],
      summary:
        'Developed server-side web modules and responsive interfaces using Core Java, HTML5, and CSS3.',
    },
  ],

  achievements: {
    stats: [
      {
        id: 'stat-cgpa',
        value: 7.51,
        decimals: 2,
        suffix: '',
        tag: 'B.Tech CSE',
        label: 'CGPA · SVCE Indore (2026)',
        color: '#FFFFFF',
        featured: false,
      },
      {
        id: 'stat-gfg',
        value: 150,
        decimals: 0,
        suffix: '+',
        tag: 'GeeksforGeeks',
        label: 'Java Problems Solved',
        color: '#818CF8',
        featured: false,
      },
      {
        id: 'stat-hr',
        value: 30,
        decimals: 0,
        suffix: '+',
        tag: 'HackerRank',
        label: 'MySQL Problems Solved',
        color: '#22D3EE',
        featured: false,
      },
      {
        id: 'stat-hack',
        value: 2,
        decimals: 0,
        suffix: 'x',
        tag: 'Competitions',
        label: '1st Place · Snowhack & Athena',
        color: '#FFFFFF',
        featured: true,
      },
    ],
    honors: [
      {
        badge: '1',
        badgeBg: 'rgba(16, 185, 129, 0.2)',
        badgeColor: '#34D399',
        title: '1st Place — Snowhack 2026 Regional Hackathon',
        detail: 'Built SentinelAI deepfake & media verification platform.',
      },
      {
        badge: '1',
        badgeBg: 'rgba(34, 211, 238, 0.2)',
        badgeColor: '#22D3EE',
        title: '1st Place — Athena Tech Event (Web Development)',
        detail: 'Awarded top finish for full-stack UI and architecture delivery.',
      },
      {
        badge: '★',
        badgeBg: 'rgba(91, 107, 255, 0.25)',
        badgeColor: '#A5B4FC',
        title: 'AWS DevOps Basics & Active DSA Practice',
        detail: '150+ GeeksforGeeks Java problems & 30+ HackerRank MySQL problems.',
      },
    ],
  },

  skills: [
    {
      id: 'skill-lang',
      idx: '01',
      title: 'Languages',
      accent: '#5B6BFF',
      items: ['Java', 'Python', 'JavaScript', 'SQL'],
    },
    {
      id: 'skill-backend',
      idx: '02',
      title: 'Backend',
      accent: '#22D3EE',
      items: ['Spring Boot', 'Django', 'REST APIs', 'DRF'],
    },
    {
      id: 'skill-frontend',
      idx: '03',
      title: 'Frontend',
      accent: '#10B981',
      items: ['React.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      id: 'skill-db',
      idx: '04',
      title: 'Databases',
      accent: '#5B6BFF',
      items: ['MySQL', 'PostgreSQL', 'SQLite'],
    },
    {
      id: 'skill-java',
      idx: '05',
      title: 'Java Ecosystem',
      accent: '#22D3EE',
      items: ['JDBC', 'JSP', 'Servlets', 'Hibernate'],
    },
    {
      id: 'skill-tools',
      idx: '06',
      title: 'Tools & AI',
      accent: '#10B981',
      items: ['Git', 'GitHub', 'VS Code', 'Postman', 'API Integration', 'AI Chatbots', 'AWS DevOps Basics'],
    },
  ],

  targetRoles: {
    rowOne: [
      { label: 'Backend Software Engineering', variant: 'light', dot: '#5B6BFF' },
      { label: 'Java & Spring Boot', variant: 'dark', dot: '#22D3EE' },
      { label: 'Python & Django', variant: 'light', dot: '#10B981' },
    ],
    rowTwo: [
      { label: 'Full-Stack Engineering', variant: 'indigo', dot: '#111113' },
      { label: 'REST APIs', variant: 'light', dot: '#5B6BFF' },
      { label: 'AI-Integrated Apps', variant: 'dark-emerald', dot: '#22D3EE' },
    ],
  },

  projects: [
    {
      id: 'taarunyam-2026',
      num: '01',
      title: 'TAARUNYAM 2026',
      subtitle: 'Event Management Platform',
      category: 'Full-Stack',
      year: '2026',
      accent: '#5B6BFF',
      uiStyle: 'taarunyam',
      summary:
        'Admin dashboard, event registration, automated PDF certificate generation, and QR verification for seamless campus tech fests.',
      problem:
        'Large campus tech events faced manual registration bottlenecks, slow gate check-ins, and delayed certificate issuance.',
      stack: ['React', 'Django', 'DRF', 'PostgreSQL', 'QR Verification'],
      pipeline: ['React UI', 'Django REST API', 'PostgreSQL', 'QR & PDF Engine'],
      features: [
        'Role-based admin dashboard for live schedules and attendee management.',
        'Automated PDF certificate generation paired with email dispatch.',
        'Real-time QR code pass verification for rapid gate check-ins.',
      ],
      repoUrl: 'https://github.com/gautam1432002',
      screenshotUrl: null,
    },
    {
      id: 'taskflow',
      num: '02',
      title: 'TaskFlow',
      subtitle: 'Student Productivity Platform',
      category: 'Full-Stack',
      year: '2025',
      accent: '#10B981',
      uiStyle: 'taskflow',
      summary:
        'Task pipelines, Google OAuth authentication, deadline progress tracking, and productivity analytics tailored for students.',
      problem:
        'Students manage assignments, projects, and placement prep across disconnected tools without clear sprint progress.',
      stack: ['React', 'Django REST Framework', 'PostgreSQL', 'Google OAuth'],
      pipeline: ['React SPA', 'Google OAuth2', 'DRF API', 'PostgreSQL'],
      features: [
        'Streamlined task pipelines with priority tagging and status boards.',
        'Secure Google OAuth sign-in and persistent user workspaces.',
        'Deadline progress tracking with visual completion analytics.',
      ],
      repoUrl: 'https://github.com/gautam1432002',
      screenshotUrl: null,
    },
    {
      id: 'sentinel-ai',
      num: '03',
      title: 'SentinelAI',
      subtitle: 'Deepfake & Manipulated Media Detection',
      category: 'AI & Security',
      year: '2026',
      accent: '#22D3EE',
      uiStyle: 'sentinel',
      summary:
        '1st Place Snowhack 2026 hackathon project verifying digital authenticity across images and video with AI/ML pipelines.',
      problem:
        'Synthetically manipulated images and videos undermine digital trust and evade manual visual inspection.',
      stack: ['Python', 'AI / ML', 'Flask', 'React'],
      pipeline: ['Media Upload', 'Flask Inference API', 'AI/ML Model', 'Authenticity Score'],
      features: [
        '1st Place winner at Snowhack 2026 Regional Hackathon.',
        'Analyzes visual artifacts and frame consistency across images and video.',
        'Clear confidence scoring dashboard built with React and Flask.',
      ],
      repoUrl: 'https://github.com/gautam1432002',
      screenshotUrl: null,
    },
    {
      id: 'java-mvc-events',
      num: '04',
      title: 'Event Management App',
      subtitle: 'Enterprise MVC Web App',
      category: 'Java Backend',
      year: '2025',
      accent: '#EC4899',
      uiStyle: 'javamvc',
      summary:
        'Layered Java MVC architecture featuring role-based event scheduling, clean servlet controllers, and relational MySQL persistence.',
      problem:
        'Monolithic web scripts mix UI markup with raw SQL, creating fragile maintenance and scaling issues.',
      stack: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL'],
      pipeline: ['JSP Views', 'Servlet Controllers', 'DAO / JDBC', 'MySQL'],
      features: [
        'Strict MVC separation of presentation, business rules, and JDBC persistence.',
        'Role-based scheduling and attendee workflow management.',
        'Parameterized SQL queries ensuring data integrity in MySQL.',
      ],
      repoUrl: 'https://github.com/gautam1432002',
      screenshotUrl: null,
    },
    {
      id: 'phishguard',
      num: '05',
      title: 'PhishGuard',
      subtitle: 'Multi-Vector Threat Scanner',
      category: 'AI & Security',
      year: '2025',
      accent: '#F59E0B',
      uiStyle: 'phishguard',
      summary:
        'Real-time threat scanning platform inspecting suspicious URLs, emails, images, and videos for phishing and social engineering.',
      problem:
        'Modern phishing campaigns combine deceptive URLs, spoofed emails, and manipulated media across multiple channels.',
      stack: ['React', 'Vite', 'Flask', 'AI'],
      pipeline: ['URL / Media Input', 'Flask Scanner', 'AI Heuristics', 'Threat Report'],
      features: [
        'Unified scanning interface for URLs, email headers, images, and video.',
        'Instant risk breakdown with actionable security verdicts.',
        'Lightweight Vite + React frontend paired with a Flask REST API.',
      ],
      repoUrl: 'https://github.com/gautam1432002',
      screenshotUrl: null,
    },
    {
      id: 'nexus-dashboard',
      num: '06',
      title: 'Nexus Dashboard',
      subtitle: 'Space & Telemetry Explorer',
      category: 'Full-Stack',
      year: '2025',
      accent: '#818CF8',
      uiStyle: 'nexus',
      summary:
        'Glassmorphic space & planetary telemetry dashboard integrating live NASA APOD, ISS orbital coordinates, and Open-Meteo AQI feeds.',
      problem:
        'Live space and environmental telemetry sits fragmented across specialized scientific APIs.',
      stack: ['Flutter', 'REST APIs', 'Glassmorphism', 'NASA & ISS Feeds'],
      pipeline: ['NASA / ISS / Meteo APIs', 'Async Client', 'Glassmorphic UI'],
      features: [
        'Live International Space Station orbital tracking and velocity readouts.',
        'Daily NASA Astronomy Picture of the Day feed integration.',
        'Real-time localized weather and AQI monitoring via Open-Meteo.',
      ],
      repoUrl: 'https://github.com/gautam1432002',
      screenshotUrl: null,
    },
  ],

  navSections: [
    { id: 'top', num: '00', label: 'Home' },
    { id: 'about', num: '01', label: 'About' },
    { id: 'studio', num: '02', label: 'Project Studio', badge: '6 Builds' },
    { id: 'skills', num: '03', label: 'Technical Arsenal' },
    { id: 'track-record', num: '04', label: 'Track Record' },
    { id: 'contact', num: '05', label: 'Contact', accentHover: '#10B981' },
  ],
};
