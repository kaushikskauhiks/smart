/**
 * Central Portfolio Data Configuration
 * ------------------------------------
 * Update your personal details, skills, projects, education,
 * achievements, and contact links here without editing component code.
 */

export const personalInfo = {
  name: 'Kaushik S',
  initials: 'KS',
  role: 'First-Year Artificial Intelligence and Machine Learning (AIML) Student',
  title: 'Aspiring AI & Machine Learning Developer',
  location: 'India',
  availability: 'Open to learning, collaborations & student hackathons',
  heroIntro:
    'Driven by curiosity for intelligent systems and modern software, I am building a strong foundation in code, data, and AI to turn bold ideas into real-world solutions.',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const aboutData = {
  bio: 'I am a first-year AIML student passionate about Artificial Intelligence, Machine Learning and software development. I enjoy learning new technologies, building innovative projects and solving real-world problems through programming.',
  highlights: [
    {
      label: 'Current Focus',
      value: 'AIML Foundations & Python',
      icon: 'Brain',
    },
    {
      label: 'Academic Year',
      value: 'First-Year Undergraduate',
      icon: 'GraduationCap',
    },
    {
      label: 'Location',
      value: 'India',
      icon: 'MapPin',
    },
    {
      label: 'Mindset',
      value: 'Build, Learn & Iterate',
      icon: 'Sparkles',
    },
  ],
};

/**
 * Skills Configuration
 * --------------------
 * To add a new skill, copy any object below and adjust:
 * - name: Display title
 * - category: 'Languages' | 'Web' | 'AI & Core'
 * - stage: Honest current learning stage (avoid inflated percentages)
 * - levelDots: Number from 1 to 5 indicating current familiarity
 * - icon: Lucide icon key mapped in Skills.jsx
 * - summary: Brief note on what you are learning or building with it
 */
export const skillsData = [
  {
    id: 'c-programming',
    name: 'C Programming',
    category: 'Languages',
    stage: 'Core Foundation',
    levelDots: 3,
    icon: 'Terminal',
    summary: 'Structured programming, pointers, memory basics, and algorithmic thinking.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    stage: 'Building Projects',
    levelDots: 3,
    icon: 'Code2',
    summary: 'Scripting, backend logic, data handling, and prototyping ML workflows.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web',
    stage: 'Core Foundation',
    levelDots: 3,
    icon: 'FileCode2',
    summary: 'Semantic markup, accessible document structure, and SEO-friendly pages.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web',
    stage: 'Building Projects',
    levelDots: 3,
    icon: 'Palette',
    summary: 'Responsive layouts with Flexbox & Grid, dark UI themes, and transitions.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web',
    stage: 'Active Practice',
    levelDots: 2,
    icon: 'Braces',
    summary: 'Interactive DOM logic, modern ES6+ features, and React fundamentals.',
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    category: 'AI & Core',
    stage: 'Exploring & Learning',
    levelDots: 2,
    icon: 'Cpu',
    summary: 'Understanding intelligent agents, search concepts, and AI applications.',
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'AI & Core',
    stage: 'Exploring & Learning',
    levelDots: 2,
    icon: 'Network',
    summary: 'Studying math foundations, supervised learning basics, and data pipelines.',
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    category: 'AI & Core',
    stage: 'Daily Practice',
    levelDots: 3,
    icon: 'Lightbulb',
    summary: 'Breaking down real-world challenges into clean, logical code steps.',
  },
];

/**
 * Projects Configuration
 * ----------------------
 * Replace `githubUrl: null` with your real repository URL once published
 * (for example: 'https://github.com/your-username/your-repo').
 */
export const projectsData = [
  {
    id: 'smart-bus-tracking',
    title: 'Smart Bus Tracking System',
    category: 'Featured Build',
    status: 'Prototype',
    visualType: 'bus-tracker',
    description:
      'A real-time-style bus tracking solution using simulated GPS data, Python and interactive maps.',
    tags: ['Python', 'Simulated GPS', 'Interactive Maps', 'HTML/CSS/JS'],
    githubUrl: null,
    demoUrl: 'https://smart-bus-tracking-system-4t7o.onrender.com',
    isFutureSlot: false,
  },
  {
    id: 'ai-ml-projects',
    title: 'AI/ML Projects',
    category: 'Artificial Intelligence & ML',
    status: 'Upcoming Space',
    visualType: 'ai-neural',
    description:
      'Space for future artificial intelligence and machine learning projects — including predictive models, computer vision experiments, and data-driven notebooks.',
    tags: ['Python', 'Machine Learning', 'Data Science', 'AI Concepts'],
    githubUrl: null,
    demoUrl: null,
    isFutureSlot: true,
  },
  {
    id: 'web-dev-projects',
    title: 'Web Development Projects',
    category: 'Frontend & Full-Stack',
    status: 'Upcoming Space',
    visualType: 'web-ui',
    description:
      'Space for future website projects — responsive web applications, interactive UI experiments, and developer tools built with React and modern web standards.',
    tags: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    githubUrl: null,
    demoUrl: null,
    isFutureSlot: true,
  },
];

export const educationData = [
  {
    id: 'btech-aiml',
    degree: 'Artificial Intelligence and Machine Learning (AIML)',
    yearLabel: 'First-Year Student',
    institution: 'KPR Institute of Engineering and Technology',
    institutionPlaceholder: false,
    graduationYear: '[Expected Graduation Year, e.g., 2030]',
    graduationPlaceholder: true,
    location: 'India',
    description:
      'Building core engineering, programming, and mathematical foundations in Artificial Intelligence, Machine Learning, and software development.',
    focusAreas: [
      'Programming Fundamentals (C & Python)',
      'Mathematics for Machine Learning',
      'Web Technologies & Problem Solving',
    ],
  },
];

/**
 * Achievements & Activities Placeholders
 * --------------------------------------
 * Replace each placeholder item with your real hackathons,
 * certifications, workshops, and milestones as you earn them.
 */
export const achievementsData = [
  {
    id: 'puthulir-volunteer-certificate',
    category: 'Volunteering & Leadership',
    title: 'Student Coordinator — PUTHULIR 3.0',
    date: '28 Nov 2026',
    issuer: 'CIIED & IIC · KPR Institute of Engineering and Technology',
    certificateNo: 'KPRIET/PT-10',
    description:
      'Awarded a Certificate of Appreciation for serving as a Student Coordinator for PUTHULIR 3.0, organised by the Centre for Innovation, Incubation, and Entrepreneurship Cell (CIIED).',
    fileUrl: '/certificates/puthulir-3-0.jpg',
    fileType: 'image',
    isPlaceholder: false,
    icon: 'HeartHandshake',
  },
  {
    id: 'hackerrank-code-sprint',
    category: 'Certifications & Coding Events',
    title: 'CODE SPRINT — Freshers Edition 2026',
    date: '24 Nov 2026',
    issuer: 'HackerRank Campus Crew · KPR Institute of Engineering and Technology',
    badgeTag: 'HackerRank Campus Crew',
    description:
      'Awarded a Certificate of Participation in recognition of participating in CODE SPRINT — [Freshers Edition 2026], organized by HackerRank Campus Crew, KPRIET.',
    fileUrl: '/certificates/hackerrank-code-sprint-2026.pdf',
    fileType: 'pdf',
    isPlaceholder: false,
    icon: 'Award',
  },
  {
    id: 'workshops',
    category: 'Workshops & Webinars',
    title: 'Agentic AI Webinar',
    date: '16 Nov 2026',
    issuer: 'Brand Monk Academy · NSDC',
    badgeTag: 'Participation',
    certificateNo: 'SMAPARMQ07619683',
    description:
      'Participated in the Agentic AI Webinar hosted by Brand Monk Academy in association with NSDC, exploring autonomous AI agents and modern workflows.',
    fileUrl: '/certificates/agentic-ai-webinar-2026.pdf',
    fileType: 'pdf',
    isPlaceholder: false,
    icon: 'Compass',
  },
  {
    id: 'srishti-2k26',
    category: 'Technical Symposium',
    title: 'SRiSHTi 2K26 — National Level Technical Symposium',
    date: '10–11 Oct 2026',
    issuer: 'IEEE Students Chapter 12951 · PSG College of Technology',
    badgeTag: 'Participation',
    description:
      'Awarded a Certificate of Participation for taking part in SRiSHTi 2K26, a National Level Technical Symposium hosted at PSG College of Technology.',
    fileUrl: '/certificates/srishti-2k26.pdf',
    fileType: 'pdf',
    isPlaceholder: false,
    icon: 'Star',
  },
  {
    id: 'hackathons',
    category: 'Hackathons',
    title: 'FUSION 2026 — 24-Hours Hardware Hackathon',
    date: '04–05 Dec 2026',
    issuer: 'Dept. of First Year Engineering & IIC · KPR Institute of Engineering and Technology',
    badgeTag: 'Theme 8 · Industrial Automation & Robotics',
    description:
      'Awarded a Certificate of Participation for participating in FUSION 2026 – 24-Hours Hardware Hackathon under Theme 8 (Industrial Automation and Robotics).',
    fileUrl: '/certificates/fusion-2026-hackathon.pdf',
    fileType: 'pdf',
    isPlaceholder: false,
    icon: 'Trophy',
  },
];

/**
 * Contact & Social Placeholders
 * -----------------------------
 * Update `value` and `href` with your real links when ready.
 */
export const contactData = {
  email: {
    label: 'Email',
    displayValue: 'kaushikskauhiks@gmail.com',
    rawValue: 'kaushikskauhiks@gmail.com',
    href: 'mailto:kaushikskauhiks@gmail.com',
    isPlaceholder: false,
  },
  linkedin: {
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/kaushik-s-43b221430',
    href: 'https://www.linkedin.com/in/kaushik-s-43b221430/',
    isPlaceholder: false,
  },
  github: {
    label: 'GitHub',
    displayValue: 'github.com/kaushikskauhiks',
    href: 'https://github.com/kaushikskauhiks',
    isPlaceholder: false,
  },
};
