import type { Project, SkillItem, ServiceItem, ExperienceItem, BlogPost } from '../types';

export const PERSONAL_INFO = {
  name: "Miraz Ahmed",
  role: "Full-Stack Developer & UI/UX Designer",
  secondaryRoles: ["Software Engineer", "Product Designer", "Frontend Architect"],
  studio: "MIRAZ STUDIO",
  studioUrl: "https://mirazstudio.xyz/",
  availability: "Open for Freelance & Full-Time Work",
  isAvailableForHire: true,
  location: "Bangladesh",
  timezone: "GMT+6 (Dhaka Standard Time)",
  email: "mirazahmed0619@gmail.com",
  github: "https://github.com/mirazahmeed",
  linkedin: "https://www.linkedin.com/in/miraz7ahmed/",
  twitter: "https://x.com/mirazahmeed1",
  resumeUrl: "/resume/Miraz-Ahmed-resume.pdf",
  tagline: "I design and build apps and websites that help early-stage companies launch impactful solutions quickly.",
  bio: "By blending thoughtful design with robust architecture, I create scalable, user-focused applications efficiently. With 4+ years of professional experience across modern React, Next.js, Node.js, and WebAssembly ecosystems, I help founders turn bold ideas into high-converting products.",
  metrics: [
    { label: "Years Exp.", value: "4+" },
    { label: "Completed Projects", value: "20+" },
    { label: "Happy Clients", value: "10+" },
    { label: "Components Shipped", value: "100+" }
  ],
  education: {
    degree: "Computer Science (B.Sc)",
    institution: "Premier University",
    years: "2021 – 2024",
    status: "Graduated"
  }
};

export const PROJECTS_DATA: Project[] = [
  {
    id: "forgeui",
    title: "ForgeUI : Craft Beautiful Interfaces",
    subtitle: "Modern Component Library & AI-Powered UI Generator",
    description: "Production-ready UI library featuring 100+ accessible components, 12 complete templates, 10 dynamic themes, and a dedicated CLI installer with AI prompt-to-UI synthesis.",
    longDescription: "ForgeUI is a comprehensive design system engineered for high-velocity frontend engineering. Built on Next.js 16 and React 19, it includes automated component generation, comprehensive theme tokens, dark/light transitions, and an integrated CLI tool (`npx forgeui add`) for instant scaffolding.",
    category: "Featured",
    url: "https://forgeui.mirazstudio.xyz/",
    githubUrl: "https://github.com/mirazahmeed",
    techStack: ["Next.js 16", "React 19", "Tailwind CSS v4", "TypeScript", "Framer Motion", "CLI Tooling"],
    highlights: [
      "100+ accessible WCAG-compliant components",
      "12 enterprise application templates & 10 themes",
      "CLI installer: `npx forgeui add <component>`",
      "AI Prompt-to-UI generator engine",
      "Live interactive documentation & playground"
    ],
    featured: true,
    year: "2024",
    icon: "⚡",
    badge: "FEATURED"
  },
  {
    id: "fileforge",
    title: "FileForge: Privacy-First Toolkit",
    subtitle: "Zero-Upload Browser PDF, Image & ZIP Processor",
    description: "Next-gen browser-based privacy suite utilizing WebAssembly and Web Workers for zero-server upload PDF merging, splitting, image compression, and ZIP archiving.",
    longDescription: "Engineered to guarantee 100% data privacy. No user file touches a server; all heavy computation runs in dedicated WebAssembly modules and multithreaded Web Workers directly inside the client browser. Features lightning-fast PDF manipulation, compression algorithms, and instant preview rendering.",
    category: "Tools & WASM",
    url: "https://fileforge.mirazstudio.xyz/",
    githubUrl: "https://github.com/mirazahmeed",
    techStack: ["Next.js 16", "Web Workers", "WebAssembly", "pdf-lib", "pdfjs-dist", "JSZip", "Zustand", "Tailwind CSS v4"],
    highlights: [
      "100% Client-side processing — zero file upload",
      "Multithreaded WebAssembly & Web Workers",
      "PDF merge, split, watermark, compress & page reorder",
      "Image conversion, compression & ZIP bundling",
      "State-driven workflow powered by Zustand"
    ],
    featured: true,
    year: "2024",
    icon: "🛠️",
    badge: "WASM / CLIENT-SIDE"
  },
  {
    id: "roselyra",
    title: "ROSELYRA Fashion",
    subtitle: "High-End E-Commerce Platform & Admin CMS",
    description: "Full-stack luxury e-commerce application equipped with a dynamic slide-out cart drawer, persistent wishlist, Stripe checkout pipeline, and a real-time admin management dashboard.",
    longDescription: "ROSELYRA Fashion delivers a fluid luxury retail experience. Integrates Firebase auth with MongoDB data persistence, automated transactional emails via Nodemailer, Cloudinary media optimization, and seamless Stripe payments.",
    category: "E-Commerce",
    url: "https://roselyra-fashion.vercel.app/",
    githubUrl: "https://github.com/mirazahmeed",
    techStack: ["Next.js 14", "Firebase", "Stripe API", "Tailwind CSS", "MongoDB", "Radix UI", "Framer Motion", "Cloudinary", "Nodemailer"],
    highlights: [
      "Secure Stripe payments with automated webhook verification",
      "Dynamic cart drawer, wishlist & filter engine",
      "Admin CMS dashboard for inventory & order tracking",
      "Optimized media pipeline with Cloudinary",
      "Transactional email receipts via Nodemailer"
    ],
    featured: true,
    year: "2023",
    icon: "👗",
    badge: "FULL-STACK"
  },
  {
    id: "fission",
    title: "Project Fission: Fashion E-Commerce",
    subtitle: "Brand-Driven Responsive Storefront",
    description: "Sleek and responsive fashion storefront built with React and Tailwind CSS, featuring reusable component architecture, instant product filtering, and smooth checkout animations.",
    longDescription: "Focused on conversion-oriented UI and lightweight bundle sizes. Designed with modern micro-interactions, responsive grids, fast load performance, and modular component architecture.",
    category: "E-Commerce",
    url: "https://fission.surge.sh/",
    githubUrl: "https://github.com/mirazahmeed",
    techStack: ["React", "Tailwind CSS", "JavaScript", "Responsive UI Architecture", "Surge Deploy"],
    highlights: [
      "Fast rendering with minimal bundle footprint",
      "Interactive product catalog with instant category filtering",
      "Mobile-first responsive layout with fluid touch drawers"
    ],
    featured: false,
    year: "2023",
    icon: "🛍️",
    badge: "FRONTEND"
  },
  {
    id: "docmeet",
    title: "DocMeet: Doctor Appointment Booking",
    subtitle: "Healthcare Scheduling & Real-Time Availability Platform",
    description: "Doctor discovery platform featuring real-time availability scheduling, medical history tracking, interactive patient charts, and appointment management.",
    longDescription: "DocMeet streamlines doctor-patient interactions with intuitive filtering by specialty, interactive scheduling calendars, REST API backend with Node.js/Express, and MongoDB storage.",
    category: "Full-Stack",
    url: "https://doctors-meet.netlify.app/",
    githubUrl: "https://github.com/mirazahmeed",
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "REST API", "Chart.js", "Netlify"],
    highlights: [
      "Doctor specialty discovery with real-time slot booking",
      "Doctor & patient authentication portals",
      "Interactive health analytics and appointment schedule dashboard",
      "Robust REST API endpoints with JWT authentication"
    ],
    featured: false,
    year: "2022",
    icon: "🩺",
    badge: "FULL-STACK"
  },
  {
    id: "chronicle",
    title: "The Daily Chronicle (Newspaper)",
    subtitle: "Digital Newspaper & Real-Time Content Hub",
    description: "Digital publication portal with category-based article browsing, reader bookmarking, and Firebase authentication.",
    longDescription: "Crafted to emulate modern journalistic layout with clean typography, dynamic editorial sections, breaking news ticker, and responsive reading view.",
    category: "Next.js / React",
    url: "https://the-daily-chronicle-news.web.app/category/0",
    githubUrl: "https://github.com/mirazahmeed",
    techStack: ["React", "Firebase Auth", "Firestore", "Tailwind CSS", "Web App"],
    highlights: [
      "Categorized journalism feeds with real-time Firestore sync",
      "Firebase authentication for personalized reading lists",
      "Optimized reading typography with night-mode friendly contrast"
    ],
    featured: false,
    year: "2022",
    icon: "📰",
    badge: "FIREBASE"
  }
];

export const SKILLS_DATA: SkillItem[] = [
  // Frontend
  { name: "JavaScript (ES6+)", level: 95, category: "Frontend", description: "Async/Await, Closures, DOM, Prototypes, Modern Spec" },
  { name: "HTML5 / CSS3", level: 95, category: "Frontend", description: "Semantic markup, Accessibility (a11y), Flexbox/Grid, Animations" },
  { name: "React", level: 92, category: "Frontend", description: "Hooks, Context, Custom Hooks, State Architecture, Server Components" },
  { name: "Tailwind CSS (v3 / v4)", level: 90, category: "Frontend", description: "Utility-first design, Custom plugins, Modern v4 engine" },
  { name: "Next.js (14, 16)", level: 85, category: "Frontend", description: "App Router, SSR, SSG, Server Actions, Route Handlers" },
  { name: "TypeScript", level: 80, category: "Frontend", description: "Generics, Strict Type Safety, Interfaces, Utility Types" },
  { name: "Framer Motion", level: 78, category: "Frontend", description: "Micro-interactions, Layout animations, Drag & Gestures" },
  { name: "Vite / Radix UI", level: 88, category: "Frontend", description: "Fast tooling, Headless accessible UI primitives" },

  // Backend & DB
  { name: "REST API Design", level: 88, category: "Backend & DB", description: "Endpoints architecture, Error handling, Rate limiting" },
  { name: "Node.js", level: 85, category: "Backend & DB", description: "Event loop, Async streams, CLI tools, File I/O" },
  { name: "Express.js", level: 82, category: "Backend & DB", description: "Middleware, Auth pipelines, Router controllers" },
  { name: "MongoDB / Mongoose", level: 80, category: "Backend & DB", description: "Aggregation pipelines, Schema design, Indexing" },
  { name: "Firebase (Auth / Firestore)", level: 75, category: "Backend & DB", description: "Realtime DB, Cloud Storage, Security Rules" },

  // Tools & Cloud
  { name: "VS Code & Tooling", level: 95, category: "Tools & Cloud", description: "Advanced productivity, Debugger, Linters" },
  { name: "Git & GitHub", level: 90, category: "Tools & Cloud", description: "Branching strategies, CI/CD Actions, PR workflows" },
  { name: "Vercel / Netlify", level: 88, category: "Tools & Cloud", description: "Edge functions, Preview deployments, DNS management" },
  { name: "Figma & Adobe XD", level: 82, category: "Tools & Cloud", description: "Design systems, Wireframing, Pixel-perfect handoffs" },
  { name: "Web Workers & WASM", level: 78, category: "Tools & Cloud", description: "Client-side multithreading, In-browser file compilation" },
  { name: "Zustand & State Mgmt", level: 85, category: "Tools & Cloud", description: "Minimalist reactive stores, Middleware slices" }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Responsive, accessible, pixel-perfect, and high-performance user interfaces crafted with modern React, Next.js, and Tailwind CSS.",
    features: ["Responsive across all screen sizes", "WCAG 2.1 Accessibility compliance", "Smooth micro-animations & interactivity", "Fast Core Web Vitals score"],
    icon: "💻",
    badge: "CORE STRENGTH"
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Development",
    description: "End-to-end web applications with robust backend APIs, secure database models, authentication, and payment gateways.",
    features: ["Node.js & Express REST APIs", "MongoDB / Firebase database architecture", "JWT & OAuth authentication", "Stripe checkout integrations"],
    icon: "⚙️",
    badge: "END-TO-END"
  },
  {
    id: "uiux",
    title: "UI / UX Implementation",
    description: "Translating complex Figma and Adobe XD design mockups into flawless, production-ready interactive code with zero visual compromises.",
    features: ["Pixel-perfect design translation", "Interactive component libraries", "Design token synchronization", "Dark/Light mode themes"],
    icon: "🎨",
    badge: "DESIGN + CODE"
  },
  {
    id: "performance",
    title: "Performance Optimization",
    description: "Deep audit and refactoring to accelerate page load speeds, reduce bundle size, eliminate rendering bottlenecks, and optimize assets.",
    features: ["Sub-second initial page loads", "Web Workers offloading", "Image & font optimization", "Code-splitting & lazy loading"],
    icon: "🚀",
    badge: "HIGH SPEED"
  },
  {
    id: "security",
    title: "Web Security Defenses",
    description: "Hardening web applications against common vulnerabilities like XSS, CSRF, insecure headers, and broken access controls.",
    features: ["Input sanitization & validation", "CORS & CSP configuration", "Secure cookies & token storage", "Rate limiting on API routes"],
    icon: "🔐",
    badge: "SECURE"
  },
  {
    id: "deployment",
    title: "Deployment & CI/CD Hosting",
    description: "Setting up seamless production build pipelines, automated deployments, custom domain routing, and staging environments.",
    features: ["Vercel & Netlify CI/CD setup", "GitHub Actions workflows", "Custom domain & SSL configuration", "Zero-downtime rollouts"],
    icon: "🌍",
    badge: "DEVOPS READY"
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "freelance",
    role: "Freelance Full-Stack Developer",
    company: "Independent Client Engagements",
    period: "July 2020 – Present",
    type: "Freelance",
    location: "Remote",
    description: [
      "Engineered custom production web applications for global founders using React, Next.js, Node.js, and MongoDB.",
      "Delivered high-converting landing pages, SaaS dashboards, and automated tool suites with high client satisfaction.",
      "Collaborated closely with stakeholders from idea validation to production deployment."
    ],
    skills: ["React", "Next.js", "Node.js", "MongoDB", "Stripe API", "Tailwind CSS"]
  },
  {
    id: "studio",
    role: "Founder & Lead Engineer",
    company: "MIRAZ STUDIO",
    period: "Recent – Present",
    type: "Studio",
    location: "Global / Remote",
    description: [
      "Helping early-stage startups and creators launch impactful web solutions quickly and scalably.",
      "Built and launched flagship products including ForgeUI (100+ components) and FileForge (WASM privacy toolkit).",
      "Focused on blending thoughtful, human-centric design with scalable modern cloud architecture."
    ],
    skills: ["Product Strategy", "Design Systems", "WebAssembly", "TypeScript", "Next.js 16"]
  },
  {
    id: "self-projects",
    role: "Frontend Developer & Open Source",
    company: "Self-Initiated Projects & Open Source",
    period: "March 2018 – Present",
    type: "Self Projects",
    location: "Remote",
    description: [
      "Designed and shipped 20+ responsive web projects with a focus on speed, micro-interactions, and visual clarity.",
      "Experimented with Web Workers, WebAssembly, canvas graphics, and state management paradigms."
    ],
    skills: ["JavaScript", "React", "CSS Modules", "Tailwind CSS", "Web Workers"]
  },
  {
    id: "university",
    role: "B.Sc in Computer Science & Engineering",
    company: "Premier University",
    period: "2021 – 2024",
    type: "Education",
    location: "Chittagong, Bangladesh",
    description: [
      "Studied Computer Science fundamentals: Data Structures, Algorithms, Database Systems, Software Engineering, and Computer Networks.",
      "Applied theoretical concepts directly into production-grade applications during university tenure."
    ],
    skills: ["Algorithms", "Data Structures", "OOP", "DBMS", "Computer Networks"]
  }
];

export const BLOG_POSTS_DATA: BlogPost[] = [
  {
    id: "ai-automation-n8n",
    title: "AI Automation with n8n: Smarter Workflows, Better Decisions",
    excerpt: "How modern teams can connect AI language models with automated event pipelines to eliminate repetitive operational work and supercharge decision-making.",
    category: "AI & Automation",
    readTime: "4 min read",
    date: "Aug 2024",
    published: true,
    tags: ["AI", "n8n", "Automation", "Workflows", "Productivity"],
    content: `
# AI Automation with n8n: Smarter Workflows, Better Decisions

Automation has evolved beyond simple trigger-and-action rules. With the rise of large language models (LLMs) and intelligent APIs, modern automation platforms like **n8n** allow engineers and product teams to create adaptive, cognitive workflows that can analyze data, make contextual decisions, and route tasks intelligently.

---

### 1. The Bottleneck of Traditional Automation
Traditional automation tools like Zapier or Make excel at static data pipes (e.g. *When Form Submitted -> Send Email*). However, real-world business logic often requires:
- Sentiment and urgency classification
- Summarizing multi-page customer feedback
- Extracting structured JSON from unstructured emails
- Dynamic branch routing based on intent

Writing custom backend microservices for every single workflow creates maintenance overhead and technical debt.

---

### 2. Enter n8n + AI Nodes
n8n is a fair-code, self-hostable workflow automation tool with first-class support for AI agents, vector stores, and custom JavaScript execution.

#### Key Architectural Strengths:
1. **Self-Hosted Privacy:** Run n8n within your own VPC or Docker container, keeping proprietary data secure.
2. **Native LangChain Integration:** Chain OpenAI, Anthropic Claude, or local Ollama models into visual workflow graphs.
3. **Advanced Flow Logic:** Branching, error triggers, loops, and parallel executions with granular control.

---

### 3. Practical Use Case: Autonomous Lead Scoring & Response
Here is a sample architecture we deployed:
\`\`\`
[Inbound Form / Email] 
       ↓
[n8n Webhook Listener] 
       ↓
[AI Agent: Anthropic / OpenAI] 
  → Analyzes company size, budget, urgency
  → Extracts clean structured JSON
       ↓
[Condition Router]
  ├── High Priority: Post to Slack VIP channel + Draft Personalized Calendar Invite
  └── General Inquiry: Send tailored knowledge-base reply + Log to CRM
\`\`\`

### 4. Key Takeaways
- **Start with High-Friction Tasks:** Focus on workflows where humans currently spend time reading and categorizing text.
- **Always Include Fallbacks:** AI can hallucinate; ensure critical paths have human-in-the-loop review nodes.
- **Measure Time Saved:** Track the hours reclaimed by your team to prove tangible ROI.

*Embracing AI automation isn't about replacing human creativity—it's about removing the mundane so teams can focus on shipping high-impact products.*
    `
  },
  {
    id: "building-scalable-react",
    title: "Building Scalable React Apps with Clean Architecture",
    excerpt: "Best practices for folder organization, custom hooks isolation, state modularity, and component reusability in large-scale React codebases.",
    category: "Frontend Architecture",
    readTime: "6 min read",
    date: "July 2024",
    published: true,
    tags: ["React", "Architecture", "Clean Code", "TypeScript"],
    content: `
# Building Scalable React Apps with Clean Architecture

As React codebases grow, maintaining agility without getting tangled in spaghetti state requires intentional structure.

### 1. Feature-Driven Directory Structure
Organize your components and hooks by business domain rather than generic file types. Grouping domain components, state hooks, and API services together simplifies feature deprecation and expansion.

### 2. The Container / Presentational Separation (Updated for Hooks)
Separate complex business and data fetching logic from presentation components. Keep pure UI components dumb, testable, and reusable.
    `
  },
  {
    id: "tailwind-migration",
    title: "Why I Switched from CSS Modules to Tailwind CSS",
    excerpt: "A deep dive into developer velocity, design tokens consistency, and zero-runtime performance benefits that changed my frontend workflow.",
    category: "CSS & Styling",
    readTime: "5 min read",
    date: "June 2024",
    published: true,
    tags: ["CSS", "Tailwind CSS", "Web Dev", "Performance"],
    content: `
# Why I Switched from CSS Modules to Tailwind CSS

After building dozens of production projects with CSS Modules and Styled Components, adopting Tailwind CSS increased my delivery speed tenfold without compromising design quality.
    `
  }
];

export const AVAILABLE_THEMES = [
  { id: 'win31', name: 'Windows 3.1 Teal', bg: '#008080', titleColor: '#000080', desc: 'Authentic 1992 Teal Desktop' },
  { id: 'win95', name: 'Windows 95 Platinum', bg: '#008080', titleColor: '#000080', desc: 'Classic 90s Gray & 3D Bevels' },
  { id: 'vaporwave', name: 'Vaporwave Sunset', bg: '#1c053a', titleColor: '#ff007f', desc: 'Neon Magenta, Cyan & Synth' },
  { id: 'dos', name: 'MS-DOS Matrix CRT', bg: '#030d05', titleColor: '#00ff66', desc: 'Phosphor Green Terminal' },
  { id: 'cyberpunk', name: 'Cyber Midnight', bg: '#0d1117', titleColor: '#1f6feb', desc: 'Modern Dark Retro Blend' }
] as const;
