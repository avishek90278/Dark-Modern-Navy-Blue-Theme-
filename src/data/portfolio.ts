export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  details: string;
  stack: string[];
  url?: string;
  linkLabel?: string;
}

export const PROFILE = {
  name: "Avishek Sarkar",
  shortName: "Avi",
  role: "Bangladesh Navy EN-1 · Marine Electrical · Full-Stack Developer",
  location: "Sreepur, Magura, Khulna, Bangladesh",
  email: "contact@avisheksarkar.com",
  github: "https://github.com/avishek90278",
  motto:
    "Discipline builds character, knowledge builds capability, and innovation builds the future.",
  bio: [
    "Serving in the Bangladesh Navy since July 2019 (Batch 2019/B) as EN-1 (Electrician 1, Grade 14 — previously Able Seaman, AB), while pursuing a Diploma in Marine Electrical Technology at the Naval Institute of Technology.",
    "Outside naval duty, I design and ship practical web software, PWAs, AI SEO tools, e-commerce platforms, and native Kotlin Android games — focused on clean execution over noise.",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/avishek90278" },
    { label: "File-trans", href: "https://github.com/avishek90278/File-trans" },
    { label: "ExamLense", href: "https://examlense.com/" },
    { label: "DevsAround", href: "https://devsaround.com" },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "file-trans",
    index: "01",
    title: "File-trans",
    category: "PWA · Open Source",
    status: "Live",
    summary: "Peer-to-peer Progressive Web App for fast local file transfers.",
    details:
      "Direct device-to-device transfers with no bloated cloud uploads. Built to install cleanly on phones and desktops and hosted on Vercel.",
    stack: ["Next.js", "PWA", "Web APIs", "Vercel"],
    url: "https://github.com/avishek90278/File-trans",
    linkLabel: "View on GitHub",
  },
  {
    id: "seo-pulse-ai",
    index: "02",
    title: "SEO Pulse AI",
    category: "AI · Next.js",
    status: "Active",
    summary: "AI-powered SEO intelligence workflow using Groq and You.com APIs.",
    details:
      "Combines Next.js App Router with low-latency Groq inference and live You.com search grounding to accelerate keyword and content audits.",
    stack: ["Next.js", "Groq API", "You.com API", "Vercel"],
  },
  {
    id: "examlense",
    index: "03",
    title: "ExamLense",
    category: "Web Platform",
    status: "Live",
    summary: "Focused web platform built for examination solutions.",
    details:
      "Engineered for crisp mobile readability, fast load performance, and clean semantic SEO structure.",
    stack: ["HTML5", "CSS3", "JavaScript", "SEO"],
    url: "https://examlense.com/",
    linkLabel: "Visit examlense.com",
  },
  {
    id: "devy-seo-ai",
    index: "04",
    title: "Devy SEO AI",
    category: "WordPress · AI",
    status: "Concept",
    summary: "AI-assisted SEO optimization concept for WordPress workflows.",
    details:
      "Designed to integrate generative metadata drafting and semantic analysis straight inside wp-admin via REST APIs.",
    stack: ["WordPress", "REST API", "AI Integration", "SEO"],
  },
  {
    id: "kotlin-games",
    index: "05",
    title: "Card Game & Tiny Ride",
    category: "Android · Kotlin",
    status: "Mobile",
    summary: "Native Android apps and indie games crafted in Kotlin.",
    details:
      "Explores responsive touch feel, lightweight state management, and native mobile game loops.",
    stack: ["Kotlin", "Android", "Game Dev", "UI/UX"],
  },
  {
    id: "devsaround",
    index: "06",
    title: "DevsAround",
    category: "Agency · Founder",
    status: "2024–2025",
    summary: "Web development studio delivering client sites, stores, and SEO.",
    details:
      "Founded and operated devsaround.com from January 2024 to December 2025 — shipping WordPress, Headless WP, WooCommerce, Shopify, and Next.js builds.",
    stack: ["WordPress", "Shopify", "WooCommerce", "Next.js"],
    url: "https://devsaround.com",
    linkLabel: "Visit devsaround.com",
  },
];

export const LEDGER = [
  {
    period: "2019 — Present",
    title: "EN-1 (Electrician 1) · Bangladesh Navy",
    meta: "Batch 2019/B · Grade 14 (prev. Able Seaman) · Naval Electrical & Technical Operations",
  },
  {
    period: "2026 — Ongoing",
    title: "Diploma in Marine Electrical Technology",
    meta: "Naval Institute of Technology (NIT) · Batch LEN 'Q' 2026 · Started August 2026",
  },
  {
    period: "2024 — 2025",
    title: "Founder & Full-Stack Web Developer · DevsAround",
    meta: "devsaround.com · Client websites, e-commerce storefronts & technical SEO",
  },
  {
    period: "2018",
    title: "Secondary School Certificate (SSC · Science)",
    meta: "Pancha Polli Secondary High School · GPA 3.78",
  },
  {
    period: "Certifications",
    title: "Technical & Naval Safety Training",
    meta: "Full-Stack Web Developer (Udemy) · NBCD · Fire Fighting & Damage Control · Disaster Management",
  },
];

export const STACK_LINE =
  "HTML5 · CSS3 · JavaScript · React · Next.js · PWA · WordPress · Headless WP · WooCommerce · Elementor · Shopify · Wix · Strapi · REST APIs · Supabase · Firebase · Kotlin · Groq AI · You.com API · SEO · Vercel · GitHub";

export const OFF_DUTY_LINE =
  "DIY Hi-Fi & Lossless Audio · PUBG Mobile · Motorcycle Touring & Travel · 4K HDR Cinema & MCU · Badminton · FunnyGoatz · Bengali & English";
