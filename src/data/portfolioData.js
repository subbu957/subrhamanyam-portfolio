// ─────────────────────────────────────────────────────────────
// Subrahmanyam (B.V.S.) Bhattaram — Editorial Portfolio Data
// Grounded strictly in verified resume and user-provided details.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Subrahmanyam Bhattaram',
  fullName: 'Subrahmanyam (B.V.S.) Bhattaram',
  monogram: 'SB',
  role: 'AI Engineer & Full-Stack Developer',
  headline: 'Building Intelligent Experiences Through Technology.',
  availability: 'Open to AI/ML & Full-Stack Internships',
  location: 'Nellore, Andhra Pradesh, India',
  phone: '+91 95732 89916',
  email: 'subbubhattaram@gmail.com',
  github: 'https://github.com/subbu957',
  githubUser: 'github.com/subbu957',
  linkedin: 'https://www.linkedin.com/in/subrhamanyam-bhattaram-658656303',
  linkedinLabel: 'linkedin.com/in/subrhamanyam-bhattaram',
  photo: '/assets/profile.jpg',
  resumeUrl: '/assets/resume.pdf',
  resumeHtmlUrl: '/resume.html',
  heroIntro:
    'I am Subrahmanyam Bhattaram, a B.Tech AI & ML undergraduate (Class of 2027) building machine learning models, generative AI workflows, and responsive full-stack web applications.',
  aboutParagraphs: [
    'I am a B.Tech student specializing in Artificial Intelligence & Machine Learning at Narayana Engineering College (Autonomous), Nellore, graduating in 2027. My work sits at the intersection of AI engineering, machine learning research, and full-stack web development.',
    'From classifying medical ultrasound images with Vision Transformers and Neural Architecture Search to building responsive web applications deployed on Vercel, I focus on turning core AI concepts into clean, practical software.',
    'Alongside my degree, I have interned in Machine Learning at Codeveda Technologies and Python Development at Codec Technologies, and earned certifications including Introduction to Prompt Engineering from IBM via edX.'
  ],
  focusAreas: [
    { label: '01 / Focus', value: 'AI Engineering & ML' },
    { label: '02 / Craft', value: 'Full-Stack Web Development' },
    { label: '03 / Academic', value: 'B.Tech AI & ML — Expected 2027' },
    { label: '04 / Location', value: 'Nellore, India' },
  ],
  languages: ['Telugu', 'English (Fluent)', 'Hindi'],
}

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const projects = [
  {
    index: '01',
    title: 'AI Email Management Agent',
    category: 'Generative AI · Automation',
    year: '2025',
    image: '/assets/project-email-agent.jpg',
    imageAlt: 'Editorial illustration of an AI Email Management Agent organizing layered messages',
    description:
      'An AI-powered workflow project designed to assist with email management using generative AI, LLM prompting, and API-driven automation.',
    stack: ['Python', 'Generative AI', 'LLMs', 'APIs'],
    github: 'https://github.com/subbu957',
    demo: null,
  },
  {
    index: '02',
    title: 'Thyroid Cancer Detection',
    subtitle: 'Multi-Scale ViT with Neural Architecture Search',
    category: 'AI / Machine Learning · Research',
    year: 'Team of 3',
    image: '/assets/project-thyroid-vit.jpg',
    imageAlt: 'Editorial scientific illustration representing a multi-scale Vision Transformer for ultrasound analysis',
    description:
      'Classified thyroid nodules as benign or malignant from ultrasound images using a multi-scale Vision Transformer, applying Neural Architecture Search to select the model architecture.',
    stack: ['Python', 'TensorFlow', 'Vision Transformers', 'Neural Architecture Search', 'NumPy', 'Pandas'],
    github: 'https://github.com/subbu957',
    demo: null,
  },
  {
    index: '03',
    title: 'Student SGPA & CGPA Calculator',
    category: 'Full-Stack Web · Deployed on Vercel',
    year: '2025',
    image: '/assets/project-sgpa-calculator.jpg',
    imageAlt: 'Editorial illustration of a modern responsive Student SGPA and CGPA Calculator web interface',
    description:
      'Built and deployed on Vercel a responsive calculator in HTML5, CSS3, and JavaScript, featuring DOM event handling, flexbox layout, and semantic HTML tested across Chrome, Firefox, and Edge.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Vercel'],
    github: 'https://github.com/subbu957',
    demo: 'https://b-tech-student-calculator.vercel.app',
  },
]

export const skillGroups = [
  {
    number: '01',
    title: 'AI & Machine Learning',
    description: 'Model development, generative AI workflows, and prompt design.',
    items: ['Machine Learning', 'Generative AI', 'LLMs', 'TensorFlow', 'Vision Transformers', 'Neural Architecture Search', 'Prompt Engineering (IBM Certified)'],
  },
  {
    number: '02',
    title: 'Languages & Data',
    description: 'Core programming, scripting, and analytical data tools.',
    items: ['Python', 'JavaScript', 'SQL', 'C#', 'NumPy', 'Pandas', 'MySQL', 'MongoDB Atlas'],
  },
  {
    number: '03',
    title: 'Web, APIs & Tooling',
    description: 'Responsive interfaces, API integration, and shipping software.',
    items: ['HTML', 'CSS', 'Responsive Web Development', 'APIs', 'Bootstrap', 'ASP.NET Core', 'React.js (Exploring)', 'Git & GitHub', 'Vercel'],
  },
]

export const experience = [
  {
    index: '01',
    role: 'Python Developer Intern',
    company: 'Codec Technologies',
    period: 'Summer 2025',
    description:
      'Completed a Python development internship focused on writing clean Python code and building practical software components.',
    tags: ['Python', 'Software Development'],
  },
  {
    index: '02',
    role: 'Machine Learning Intern',
    company: 'Codeveda Technologies',
    period: 'Internship',
    description:
      'Worked on machine learning workflows using Python and data analysis libraries including NumPy, Pandas, and TensorFlow.',
    tags: ['Machine Learning', 'Python', 'TensorFlow'],
  },
]

export const education = [
  {
    institution: 'Narayana Engineering College (Autonomous)',
    location: 'Nellore, Andhra Pradesh',
    degree: 'B.Tech — Artificial Intelligence & Machine Learning',
    period: '2023 – 2027 (Expected)',
    coursework:
      'Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, Software Engineering, Web Technologies',
    primary: true,
  },
  {
    institution: 'Narayana Junior College',
    location: 'Nellore, Andhra Pradesh',
    degree: 'Intermediate (MPC) — 86.4%',
    period: '2021 – 2023',
    primary: false,
  },
  {
    institution: 'Ratnam High School',
    location: 'Nellore, Andhra Pradesh',
    degree: 'Secondary School Certificate (SSC, Class 6–10) — 599 Marks',
    period: 'Completed 2020',
    primary: false,
  },
]

export const certifications = [
  { name: 'Introduction to Prompt Engineering', issuer: 'IBM via edX', year: '2024' },
  { name: 'YUVA AI Program', issuer: 'YUVA', year: '2025' },
  { name: 'Quantum Fundamentals Program', issuer: 'Qubitech, WISER & Amravati Quantum Valley', year: '2025' },
]

export const activities = [
  'Participated in Agentathon 2025 (GDG Hyderabad), a large agentic-AI hackathon.',
  'Published technical posts on LinkedIn about web and AI technologies.',
]
