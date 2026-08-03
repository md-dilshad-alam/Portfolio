// ============================================
// PORTFOLIO DATA — Md Dilshad Alam
// ============================================

export const personalInfo = {
  name: "Md Dilshad Alam",
  title: "AI Engineer",
  subtitle: "Generative AI Engineer",
  tagline: "Building production-ready AI applications using FastAPI, LangChain, RAG, LLMs, React, and Next.js.",
  email: "dilshadalam0253@gmail.com",
  phone: "+91 8603117274",
  location: "Patna, Bihar, India",
  linkedin: "https://linkedin.com/in/md-dilshad-alam01",
  github: "https://github.com/md-dilshad-alam",
  resumeUrl: "/resume.pdf",
};

export const aboutData = {
  intro: "I'm an AI Engineer passionate about building intelligent systems that solve real-world problems at scale. I specialize in Generative AI, LLM applications, and full-stack development.",
  bio: "With hands-on internship experience at two companies, I've built end-to-end AI systems — from RAG-powered chatbots to SQL AI Agents and ERP platforms. I bridge the gap between cutting-edge AI research and production-ready software.",
  careerObjective: "Seeking a role as an AI Engineer or Generative AI Engineer where I can architect intelligent applications, work with LLMs, and deliver measurable impact using Python, LangChain, FastAPI, and modern web technologies.",
  education: [
    {
      degree: "Bachelor of Technology — Computer Science & Engineering",
      institution: "Dr. Ambedkar Institute of Technology for Handicapped",
      location: "Kanpur, Uttar Pradesh",
      year: "2021 – 2025",
      grade: "7.5 CGPA",
    },
  ],
  highlights: [
    "Built production-grade RAG systems with LangChain + ChromaDB",
    "Developed NL-to-SQL AI Agent with 90%+ query accuracy",
    "Contributed to ERP platform serving real business workflows",
    "Proficient in 10+ modern tech stack tools",
  ],
  stats: [
    { value: "2+", label: "Internships", description: "Industry experience" },
    { value: "3+", label: "Projects", description: "Production-ready builds" },
    { value: "10+", label: "Technologies", description: "Across AI & web" },
  ],
};

export const skillsData = [
  {
    category: "Programming",
    icon: "Code2",
    color: "#38BDF8",
    skills: ["Python", "JavaScript", "TypeScript"],
  },
  {
    category: "Frontend",
    icon: "Monitor",
    color: "#818CF8",
    skills: ["React.js", "Next.js", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    icon: "Server",
    color: "#34D399",
    skills: ["FastAPI", "NestJS", "REST APIs", "GraphQL"],
  },
  {
    category: "AI & GenAI",
    icon: "Brain",
    color: "#F472B6",
    skills: ["LangChain", "LangGraph", "Gemini API", "OpenAI API", "RAG", "Vector Databases", "Prompt Engineering"],
  },
  {
    category: "Database",
    icon: "Database",
    color: "#FBBF24",
    skills: ["MySQL", "ChromaDB", "Prisma"],
  },
  {
    category: "Tools & DevOps",
    icon: "Wrench",
    color: "#A78BFA",
    skills: ["Git", "GitHub", "Docker", "Postman", "VS Code"],
  },
];

export const experienceData = [
  {
    id: 1,
    role: "AI Engineering Intern",
    company: "SRV Electricals",
    location: "Mansa, Punjab",
    period: "2024",
    type: "Internship",
    description:
      "Built intelligent AI systems including a RAG-powered chatbot and an NL-to-SQL AI Agent that reduced query turnaround time significantly. Developed scalable REST APIs and implemented semantic search using vector embeddings.",
    achievements: [
      "Architected a RAG chatbot with LangChain + ChromaDB for document-grounded responses",
      "Built an SQL AI Agent converting natural language to precise SQL queries",
      "Developed FastAPI-based REST APIs with clean authentication layers",
      "Implemented semantic search using Google Gemini embeddings + ChromaDB",
    ],
    tech: ["Python", "FastAPI", "LangChain", "Gemini API", "ChromaDB", "React.js"],
    color: "#38BDF8",
  },
  {
    id: 2,
    role: "Software Engineer Intern",
    company: "Appexigo Technologies Pvt. Ltd.",
    location: "Noida, NCR",
    period: "2024",
    type: "Internship",
    description:
      "Collaborated with a cross-functional team to build an enterprise ERP Management System. Developed responsive frontend modules, integrated REST APIs, and designed MySQL database schemas for CRUD operations.",
    achievements: [
      "Built responsive ERP modules in Next.js with clean component architecture",
      "Integrated backend REST APIs with NestJS for seamless data flow",
      "Designed and optimized MySQL schemas for complex business logic",
      "Collaborated using Git for version control in an agile environment",
    ],
    tech: ["Next.js", "NestJS", "MySQL", "REST APIs", "GraphQL", "Prisma"],
    color: "#818CF8",
  },
];

export const projectsData = [
  {
    id: 1,
    title: "AI Chatbot — RAG System",
    subtitle: "Retrieval-Augmented Generation Application",
    description:
      "A production-ready AI Chatbot implementing Retrieval-Augmented Generation (RAG) for context-aware, document-grounded responses. Features real-time streaming, semantic search, and a polished React UI.",
    features: [
      "RAG pipeline with LangChain + ChromaDB",
      "Semantic search via Gemini embeddings",
      "Streaming responses with FastAPI",
      "Document upload & indexing system",
    ],
    tech: ["Python", "FastAPI", "LangChain", "Gemini API", "ChromaDB", "React.js"],
    github: "https://github.com/md-dilshad-alam/AI-Chatbot",
    demo: "https://ai-chatbot-projects.netlify.app/",
    gradient: "linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)",
    glowColor: "rgba(56, 189, 248, 0.3)",
    icon: "Bot",
  },
  {
    id: 2,
    title: "SQL AI Agent",
    subtitle: "Natural Language to SQL Query Engine",
    description:
      "An AI-powered SQL Agent that converts natural language questions into precise SQL queries and retrieves live database results. Built with LangChain agents and a FastAPI backend for seamless REST interaction.",
    features: [
      "NL-to-SQL with LangChain ReAct agent",
      "Multi-table join query generation",
      "Error-correcting SQL retry logic",
      "FastAPI endpoints for API integration",
    ],
    tech: ["Python", "LangChain", "Gemini API", "FastAPI", "MySQL"],
    github: "https://github.com/md-dilshad-alam/SQL-AI-Agent.git",
    demo: null,
    gradient: "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)",
    glowColor: "rgba(129, 140, 248, 0.3)",
    icon: "DatabaseZap",
  },
  {
    id: 3,
    title: "ERP Management System",
    subtitle: "Enterprise Resource Planning Platform",
    description:
      "A full-stack ERP system built collaboratively with a team. Features frontend modules in Next.js, a NestJS backend with GraphQL API, Prisma ORM, and a MySQL database — built for real business workflows.",
    features: [
      "Modular Next.js frontend architecture",
      "GraphQL API with NestJS + Prisma",
      "Role-based access control (RBAC)",
      "MySQL schema for complex ERP flows",
    ],
    tech: ["Next.js", "NestJS", "GraphQL", "Prisma", "MySQL"],
    github: "https://github.com/md-dilshad-alam",
    demo: null,
    gradient: "linear-gradient(135deg, #34D399 0%, #10B981 100%)",
    glowColor: "rgba(52, 211, 153, 0.3)",
    icon: "LayoutDashboard",
  },
];

export const certificationsData = [
  {
    id: 1,
    title: "Machine Learning Specialization",
    issuer: "Coursera — DeepLearning.AI",
    date: "2024",
    icon: "GraduationCap",
    color: "#38BDF8",
    credentialUrl: "#",
    badge: "Verified",
  },
  {
    id: 2,
    title: "IBM AI Engineering Professional",
    issuer: "IBM — Coursera",
    date: "2024",
    icon: "Award",
    color: "#818CF8",
    credentialUrl: "#",
    badge: "Professional",
  },
  {
    id: 3,
    title: "Google Cloud AI & ML",
    issuer: "Google Cloud — Coursera",
    date: "2024",
    icon: "Cloud",
    color: "#34D399",
    credentialUrl: "#",
    badge: "Verified",
  },
  {
    id: 4,
    title: "Microsoft Azure AI Fundamentals",
    issuer: "Microsoft Learn",
    date: "2024",
    icon: "Cpu",
    color: "#FBBF24",
    credentialUrl: "#",
    badge: "AI-900",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
