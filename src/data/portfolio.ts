export type ThemeMode = "abyssal" | "daylight" | "bridge";

export type ProjectCategory = "all" | "web" | "ai" | "mobile";

export interface HeroPillar {
  id: string;
  index: string;
  shortLabel: string;
  title: string;
  badge: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  status: string;
  statusTone: "live" | "building" | "shipped";
  image: string;
  imageAlt: string;
  summary: string;
  problem: string;
  approach: string;
  impact: string[];
  stack: string[];
  role: string;
  year: string;
  liveUrl?: string;
  repoUrl?: string;
}

export type DisciplineLens = "all" | "marine" | "web" | "cms" | "mobile";

export interface CapabilityItem {
  name: string;
  detail: string;
  level: number;
  unit: string;
  discipline: Exclude<DisciplineLens, "all">;
}

export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  org: string;
  location: string;
  summary: string;
  highlights: string[];
  tag: string;
}

export interface EducationEntry {
  title: string;
  credential: string;
  detail: string;
  metric: string;
}

export interface VisionEntry {
  code: string;
  title: string;
  description: string;
}

export const PROFILE = {
  name: "Avishek Sarkar",
  shortName: "Avi",
  dob: "December 31, 2001",
  rank: "EN-1 (Electrician 1 · Grade 14)",
  batch: "2019/B",
  entryDate: "July 1, 2019",
  headline: "Bangladesh Navy EN-1 · Marine Electrical Technology · Full-Stack Developer",
  tagline: "Combining Military Discipline, Engineering Knowledge, and Digital Innovation.",
  motto: "Discipline builds character, knowledge builds capability, and innovation builds the future.",
  location: "Sreepur, Magura, Khulna, BD",
  shortLocation: "Magura, Bangladesh",
  coordinates: "23.597° N, 89.384° E",
  timezone: "Asia/Dhaka",
  org: "Bangladesh Navy",
  agency: "DevsAround",
  agencyUrl: "https://devsaround.com",
  agencyDuration: "Jan 2024 – Dec 2025",
  email: "contact@avisheksarkar.com",
  domain: "https://avisheksarkar.com",
  github: "https://github.com/avishek90278",
  heroImage: "/images/pillar-navy.webp",
  bioParagraphs: [
    "I am Avishek Sarkar (Avi) — serving in the Bangladesh Navy since July 2019 (Batch 2019/B), currently holding the rank of EN-1 (Electrician 1, Grade 14, equivalent to Lance Corporal), while advancing my Diploma in Marine Electrical Technology at the Naval Institute of Technology.",
    "Military service taught me operational readiness, calm troubleshooting under pressure, and respect for safety standards — from NBCD and fire fighting to shipboard electrical systems and machinery maintenance.",
    "Outside the watch, I build practical software across the web and mobile stack: Next.js & PWA tools, AI-powered SEO workflows using Groq and You.com APIs, WordPress/Shopify solutions developed through DevsAround (2024–2025), and Kotlin Android games."
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/avishek90278", handle: "@avishek90278" },
    { label: "ExamLense", href: "https://examlense.com/", handle: "examlense.com" },
    { label: "File-trans", href: "https://github.com/avishek90278/File-trans", handle: "P2P PWA" },
    { label: "DevsAround", href: "https://devsaround.com", handle: "devsaround.com" }
  ]
};

export const HERO_PILLARS: HeroPillar[] = [
  {
    id: "military",
    index: "01",
    shortLabel: "Military",
    title: "Bangladesh Navy",
    badge: "EN-1 · Batch 2019/B",
    description: "Serving since July 2019 in naval electrical & technical operations with NBCD and damage-control readiness.",
    image: "/images/pillar-navy.webp",
    imageAlt: "Precision titanium and brass naval compass gyroscope sculpture interlaced with sapphire radar prisms",
    specs: ["Rank: EN-1 (Grade 14)", "Prev: Able Seaman", "Since Jul 2019"]
  },
  {
    id: "electrical",
    index: "02",
    shortLabel: "Electrical",
    title: "Marine Electrical",
    badge: "NIT · LEN 'Q' 2026",
    description: "Pursuing a Diploma in Marine Electrical Technology covering power systems, machinery, and maintenance.",
    image: "/images/pillar-electrical.webp",
    imageAlt: "Frosted optical glass transformer coils wrapped in machined copper-brass busbars with glowing cyan traces",
    specs: ["Naval Inst. of Tech", "Power & Machinery", "Started Aug 2026"]
  },
  {
    id: "software",
    index: "03",
    shortLabel: "Software & AI",
    title: "Full-Stack & AI",
    badge: "Next.js · Kotlin · AI",
    description: "Shipping fast web apps, PWAs, AI SEO workflows, WordPress/Shopify builds, and Android games.",
    image: "/images/pillar-software.webp",
    imageAlt: "Stacked translucent sapphire glass monolith layers with ice-cyan neural filaments and brass node cubes",
    specs: ["PWA & REST APIs", "Groq · You.com AI", "Vercel Deploy"]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "file-trans",
    index: "01",
    title: "File-trans",
    subtitle: "Peer-to-Peer Local File Transfer PWA",
    category: "web",
    categoryLabel: "Web / PWA",
    status: "Live · Open Source",
    statusTone: "live",
    image: "/images/project-file-trans.webp",
    imageAlt: "Two frosted obsidian glass slabs beaming ice-cyan optical data packets across abyssal navy",
    summary:
      "A fast peer-to-peer Progressive Web App for direct local file transfers between devices — zero heavy uploads, installable across desktop and mobile.",
    problem:
      "Moving files between phones and laptops quickly often forces users through slow cloud drives, messaging compression, or bulky cable setups.",
    approach:
      "Engineered a clean, installable PWA deployed on Vercel focusing on direct local peer-to-peer transfer simplicity, responsive mobile ergonomics, and zero friction.",
    impact: [
      "Direct peer-to-peer transfer architecture for local devices",
      "Installable Progressive Web App with instant Vercel hosting",
      "Open-source repository available on GitHub"
    ],
    stack: ["Next.js", "PWA", "Web APIs", "Vercel"],
    role: "Creator & Developer",
    year: "Open Source",
    repoUrl: "https://github.com/avishek90278/File-trans"
  },
  {
    id: "seo-pulse-ai",
    index: "02",
    title: "SEO Pulse AI",
    subtitle: "AI-Powered SEO Workflow · Groq & You.com",
    category: "ai",
    categoryLabel: "AI / Automation",
    status: "Active Project",
    statusTone: "live",
    image: "/images/project-social-app.webp",
    imageAlt: "Layered obsidian glass cards displaying cyan signal waveforms and brass indicator nodes",
    summary:
      "An AI-powered SEO intelligence web app combining Next.js with ultra-fast Groq inference and You.com API web search for modern optimization workflows.",
    problem:
      "Manual keyword analysis, SERP checks, and content audits slow down solo builders and small agencies working across multiple client sites.",
    approach:
      "Connected Next.js App Router on Vercel with Groq API for low-latency reasoning and You.com API for real-time search grounding, turning multi-tab research into one workflow.",
    impact: [
      "Fast AI inference pipelines powered by Groq API",
      "Live search-grounded research using You.com API",
      "Built for repeatable technical SEO workflows on Vercel"
    ],
    stack: ["Next.js", "Groq API", "You.com API", "Vercel"],
    role: "Full-Stack Developer",
    year: "AI Web App"
  },
  {
    id: "examlense",
    index: "03",
    title: "ExamLense",
    subtitle: "examlense.com · Web Platform",
    category: "web",
    categoryLabel: "Web Platform",
    status: "Live Website",
    statusTone: "shipped",
    image: "/images/project-examlense.webp",
    imageAlt: "Minimal dark frosted glass display showing abstract analytical waveforms and brass nodes",
    summary:
      "A web-based digital platform focused on examination-related solutions, built with clean responsive implementation and search-ready structure.",
    problem:
      "Exam preparation resources often suffer from cluttered layouts and slow mobile loading, making focused review difficult on phones.",
    approach:
      "Developed and implemented the platform with clean semantic architecture, fast page delivery, responsive mobile usability, and technical SEO foundations.",
    impact: [
      "Live web platform accessible at examlense.com",
      "Mobile-friendly experience tuned for focused study flows",
      "Structured with clean SEO metadata and fast rendering"
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "SEO"],
    role: "Web Developer",
    year: "Live Site",
    liveUrl: "https://examlense.com/"
  },
  {
    id: "devy-seo-ai",
    index: "04",
    title: "Devy SEO AI",
    subtitle: "AI-Powered SEO WordPress Concept",
    category: "ai",
    categoryLabel: "AI / Automation",
    status: "Concept & R&D",
    statusTone: "building",
    image: "/images/project-devy-seo.webp",
    imageAlt: "Frosted optical glass prisms splitting a pale cyan light beam into parallel data pathways",
    summary:
      "An AI-assisted SEO plugin concept designed to bring automated metadata crafting and semantic optimization straight into WordPress editorial workflows.",
    problem:
      "WordPress editors constantly jump between external AI chats and wp-admin fields, creating inconsistent SEO practices across posts.",
    approach:
      "Prototyped a direct REST API and LLM integration pattern tailored for WordPress publishing, enabling structured SEO guidance where writers already work.",
    impact: [
      "Bridges generative AI APIs directly with WordPress",
      "Streamlines metadata, readability, and keyword structure",
      "Informed the production architecture behind SEO Pulse AI"
    ],
    stack: ["WordPress", "REST API", "AI Integration", "Technical SEO"],
    role: "Concept & Architect",
    year: "R&D Concept"
  },
  {
    id: "kotlin-games",
    index: "05",
    title: "Card Game & Tiny Ride",
    subtitle: "Kotlin Android Apps & Indie Games",
    category: "mobile",
    categoryLabel: "Mobile / Kotlin",
    status: "Mobile Dev",
    statusTone: "shipped",
    image: "/images/project-kotlin-games.webp",
    imageAlt: "Fanned chamfered dark glass geometric cards beside a precision titanium gyroscopic wheel",
    summary:
      "Native Android game and app experiments developed with Kotlin — exploring mobile interaction timing, game state loops, and lightweight UI design.",
    problem:
      "Web skills alone don't teach native mobile lifecycle control, touch-frame responsiveness, or compact on-device game loops.",
    approach:
      "Built Kotlin Card Game and Tiny Ride natively to sharpen Android architecture, responsive game feel, and clean state transitions.",
    impact: [
      "Native Kotlin game logic and mobile state management",
      "Focused on crisp touch feedback and lightweight builds",
      "Hands-on bridge from web interfaces to Android development"
    ],
    stack: ["Kotlin", "Android", "Game Loops", "UI/UX"],
    role: "Indie Developer",
    year: "Mobile Projects"
  },
  {
    id: "devsaround-work",
    index: "06",
    title: "DevsAround Builds",
    subtitle: "Founder · Client Web & E-Commerce (2024–2025)",
    category: "web",
    categoryLabel: "Web / Agency",
    status: "2024 – 2025",
    statusTone: "shipped",
    image: "/images/project-nextjs-ssr.webp",
    imageAlt: "Precision stacked translucent sapphire glass planes hovering over dark abyssal water",
    summary:
      "Digital development initiative delivering WordPress, WooCommerce, Shopify, Wix, and full-stack web solutions with technical SEO for real clients.",
    problem:
      "Small businesses needed reliable modern websites and storefronts without managing separate designers, developers, and SEO freelancers.",
    approach:
      "Founded and operated DevsAround (devsaround.com) from January 2024 to December 2025 — overseeing client builds, e-commerce setups, and site optimization.",
    impact: [
      "End-to-end delivery across WordPress, Shopify & WooCommerce",
      "Full lifecycle: client acquisition, build, launch & SEO",
      "Built repeatable deployment workflows on Vercel & GitHub"
    ],
    stack: ["WordPress", "Shopify", "WooCommerce", "Next.js"],
    role: "Founder & Developer",
    year: "Jan 2024 – Dec 2025",
    liveUrl: "https://devsaround.com"
  }
];

export const CAPABILITIES: CapabilityItem[] = [
  { name: "Marine Electrical Technology", detail: "Shipboard electrical systems, machinery & power maintenance", level: 88, unit: "PWR", discipline: "marine" },
  { name: "Naval Ops & Troubleshooting", detail: "Structured EN-1 readiness, diagnostics & team coordination", level: 92, unit: "OPS", discipline: "marine" },
  { name: "NBCD & Damage Control", detail: "Nuclear, Biological, Chemical defense & fire fighting trained", level: 90, unit: "SAFE", discipline: "marine" },
  { name: "Next.js & React", detail: "App Router, SSR performance, Vercel deploys & modern UI", level: 82, unit: "SSR", discipline: "web" },
  { name: "HTML5, CSS3 & UI/UX", detail: "Semantic layouts, design systems, motion & PWAs", level: 93, unit: "DOM", discipline: "web" },
  { name: "REST APIs, Supabase & Firebase", detail: "Backend integration, auth, cloud data & GitHub workflows", level: 78, unit: "API", discipline: "web" },
  { name: "Technical SEO", detail: "Search optimization, speed tuning & AI SEO automation", level: 88, unit: "IDX", discipline: "web" },
  { name: "WordPress & Headless WP", detail: "Elementor, WooCommerce, Strapi CMS & custom setups", level: 90, unit: "CMS", discipline: "cms" },
  { name: "Shopify & Wix", detail: "E-commerce storefronts, product architecture & client sites", level: 85, unit: "ECOM", discipline: "cms" },
  { name: "Kotlin (Android & Games)", detail: "Card Game, Tiny Ride & mobile interaction architecture", level: 72, unit: "AND", discipline: "mobile" },
  { name: "AI API Integration", detail: "Groq API, You.com API, prompt engineering & AI workflows", level: 84, unit: "AI", discipline: "mobile" }
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: "navy",
    period: "Jul 2019 – Present",
    role: "EN-1 (Electrician 1) · Batch 2019/B",
    org: "Bangladesh Navy",
    location: "Bangladesh",
    summary: "Serving in naval electrical and technical operations — promoted from Able Seaman (AB, Grade 16) to EN-1 (Grade 14, equivalent to Lance Corporal).",
    highlights: [
      "Continuous active naval service since 1 July 2019",
      "Technical exposure to naval electrical systems and marine machinery",
      "Certified in NBCD, Fire Fighting & Damage Control, and Disaster Management",
      "Disciplined teamwork and calm execution under demanding schedules"
    ],
    tag: "MILITARY · NAVY"
  },
  {
    id: "nit",
    period: "Aug 2026 – Ongoing",
    role: "Diploma in Marine Electrical Technology",
    org: "Naval Institute of Technology (NIT)",
    location: "Batch LEN 'Q' 2026",
    summary: "Formal engineering diploma deepening knowledge across marine power systems, electrical machinery, electronics, and maintenance engineering.",
    highlights: [
      "Specialized curriculum in Marine Electrical Technology",
      "Studying electrical machinery, power systems & maintenance concepts",
      "Strengthening analytical theory alongside practical naval service",
      "Building a long-term multidisciplinary engineering foundation"
    ],
    tag: "EDUCATION"
  },
  {
    id: "devsaround",
    period: "Jan 2024 – Dec 2025",
    role: "Founder & Full-Stack Web Developer",
    org: "DevsAround (devsaround.com)",
    location: "Digital Studio",
    summary: "Founded and ran a web development initiative delivering client websites, e-commerce storefronts, and SEO-driven digital solutions.",
    highlights: [
      "Built WordPress, Headless WP, Elementor, WooCommerce & Shopify sites",
      "Shipped modern web apps using Next.js, REST APIs, and Vercel",
      "Managed client communication, project scoping & technical SEO",
      "Explored AI-assisted workflows to accelerate web delivery"
    ],
    tag: "WEB · FOUNDER"
  }
];

export const EDUCATION: EducationEntry[] = [
  {
    title: "Diploma in Marine Electrical Tech",
    credential: "Naval Institute of Technology (NIT)",
    detail: "Batch LEN 'Q' 2026 — started August 2026 alongside active naval duty.",
    metric: "ONGOING"
  },
  {
    title: "Secondary School Certificate (SSC)",
    credential: "Pancha Polli Secondary High School",
    detail: "Science stream foundation completed in 2018.",
    metric: "GPA 3.78 · 2018"
  },
  {
    title: "Full Stack Web Developer",
    credential: "Udemy Certification",
    detail: "Structured training across frontend, backend, APIs, and deployment workflows.",
    metric: "CERTIFIED"
  },
  {
    title: "Naval Safety & Operations",
    credential: "Bangladesh Navy",
    detail: "NBCD, Fire Fighting & Damage Control, and Disaster Management training.",
    metric: "3 CERTS"
  }
];

export const VISION: VisionEntry[] = [
  {
    code: "01",
    title: "Electrical Engineering Depth",
    description: "Complete my NIT diploma and pursue higher studies uniting marine power and modern automation."
  },
  {
    code: "02",
    title: "Practical AI & Software",
    description: "Keep building focused, useful tools like File-trans and SEO Pulse AI powered by fast modern APIs."
  },
  {
    code: "03",
    title: "Hardware × Software Bridge",
    description: "Combine real-world physical electrical troubleshooting with clean full-stack architecture."
  },
  {
    code: "04",
    title: "Lifelong Discipline",
    description: "“Discipline builds character, knowledge builds capability, and innovation builds the future.”"
  }
];

export interface RadarBlip {
  id: string;
  label: string;
  sublabel: string;
  angleDeg: number;
  radius: number;
  kind: "project" | "skill" | "role";
  projectId?: string;
}

export const RADAR_BLIPS: RadarBlip[] = [
  { id: "b-file", label: "File-trans", sublabel: "P2P PWA · Vercel", angleDeg: 38, radius: 0.56, kind: "project", projectId: "file-trans" },
  { id: "b-pulse", label: "SEO Pulse AI", sublabel: "Groq × You.com", angleDeg: 112, radius: 0.72, kind: "project", projectId: "seo-pulse-ai" },
  { id: "b-exam", label: "ExamLense", sublabel: "examlense.com", angleDeg: 196, radius: 0.62, kind: "project", projectId: "examlense" },
  { id: "b-kotlin", label: "Kotlin Games", sublabel: "Card Game & Tiny Ride", angleDeg: 288, radius: 0.52, kind: "project", projectId: "kotlin-games" },
  { id: "b-navy", label: "Bangladesh Navy", sublabel: "EN-1 · Batch 2019/B", angleDeg: 14, radius: 0.34, kind: "role" },
  { id: "b-nit", label: "NIT Diploma", sublabel: "Marine Electrical · 2026", angleDeg: 158, radius: 0.42, kind: "role" },
  { id: "b-hifi", label: "DIY Hi-Fi", sublabel: "Lossless Audio", angleDeg: 246, radius: 0.80, kind: "skill" },
  { id: "b-moto", label: "Moto Touring", sublabel: "Travel & 4K HDR", angleDeg: 342, radius: 0.82, kind: "skill" }
];
