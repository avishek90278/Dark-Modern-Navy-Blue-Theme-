export type WorkFilter = "all" | "web" | "ai" | "mobile";
export type AccentMood = "ice" | "brass" | "crimson";

export const PORTRAIT_NOTES = [
  "Bangladesh Navy · EN-1",
  "Sreepur, Magura · BD",
  "Marine Electrical × Web",
];

export const MARQUEE_ITEMS = [
  "Bangladesh Navy · EN-1",
  "Marine Electrical Technology",
  "Next.js & React",
  "Progressive Web Apps",
  "Groq & You.com AI",
  "Kotlin Android",
  "WordPress & Shopify",
  "Vercel Edge",
];

export interface Project {
  id: string;
  index: string;
  title: string;
  category: Exclude<WorkFilter, "all">;
  categoryLabel: string;
  status: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  approach: string;
  stack: string[];
  url?: string;
  linkLabel?: string;
}

export const PROFILE = {
  name: "Avishek Sarkar",
  shortName: "Avi",
  org: "Bangladesh Navy",
  rank: "EN-1 (Electrician 1 · Grade 14)",
  batch: "2019/B",
  entry: "July 2019",
  location: "Sreepur, Magura, Khulna, BD",
  timezone: "Asia/Dhaka",
  email: "contact@avisheksarkar.com",
  portrait: "/images/avishek-portrait.webp",
  motto:
    "Discipline builds character, knowledge builds capability, and innovation builds the future.",
  bio: [
    "I am Avishek Sarkar (Avi) — serving in the Bangladesh Navy since July 2019 (Batch 2019/B) as EN-1 (Electrician 1, Grade 14; previously Able Seaman, AB), while studying Marine Electrical Technology at the Naval Institute of Technology.",
    "Naval duty trained me to stay calm under pressure and respect real engineering fundamentals. Outside watch hours, I build practical software: Next.js web apps, peer-to-peer PWAs, AI SEO workflows, WordPress and e-commerce builds, and native Kotlin Android games.",
  ],
  metrics: [
    { value: "2019", label: "Bangladesh Navy · EN-1 (Batch 2019/B)" },
    { value: "06+", label: "Web, PWA, AI & Kotlin Builds" },
    { value: "NIT", label: "Diploma in Marine Electrical Tech" },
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
    category: "web",
    categoryLabel: "Web / PWA",
    status: "Open Source",
    image: "/images/project-file-trans.webp",
    imageAlt: "Peer-to-peer glass data bridge representing File-trans PWA",
    summary: "Peer-to-peer Progressive Web App for fast local file transfers.",
    challenge:
      "Moving files between phones and laptops often forces slow cloud uploads or lossy chat compression.",
    approach:
      "Built an installable local-first PWA hosted on Vercel focused on direct device-to-device speed and simple mobile ergonomics.",
    stack: ["Next.js", "PWA", "Web APIs", "Vercel"],
    url: "https://github.com/avishek90278/File-trans",
    linkLabel: "Source on GitHub",
  },
  {
    id: "seo-pulse-ai",
    index: "02",
    title: "SEO Pulse AI",
    category: "ai",
    categoryLabel: "AI / Next.js",
    status: "Active",
    image: "/images/project-social-app.webp",
    imageAlt: "Layered dark glass waveforms representing SEO Pulse AI",
    summary: "AI-powered SEO workflow combining Groq and You.com APIs.",
    challenge:
      "Manual SERP research, keyword clustering, and metadata audits slow down independent builders.",
    approach:
      "Paired Next.js with low-latency Groq inference and live You.com search grounding inside a unified optimization pipeline.",
    stack: ["Next.js", "Groq API", "You.com API", "Vercel"],
  },
  {
    id: "examlense",
    index: "03",
    title: "ExamLense",
    category: "web",
    categoryLabel: "Web Platform",
    status: "Live",
    image: "/images/project-examlense.webp",
    imageAlt: "Minimal dark glass display representing ExamLense",
    summary: "Focused web platform delivering examination-related solutions.",
    challenge:
      "Study resources are often cluttered and sluggish on mobile networks where most students read.",
    approach:
      "Crafted a fast semantic web architecture tuned for readability, quick page delivery, and clean search indexing.",
    stack: ["HTML5", "CSS3", "JavaScript", "SEO"],
    url: "https://examlense.com/",
    linkLabel: "Visit examlense.com",
  },
  {
    id: "devy-seo-ai",
    index: "04",
    title: "Devy SEO AI",
    category: "ai",
    categoryLabel: "AI / WordPress",
    status: "Concept",
    image: "/images/project-devy-seo.webp",
    imageAlt: "Frosted optical glass prisms representing Devy SEO AI",
    summary: "AI-powered SEO assistant concept for WordPress editorial teams.",
    challenge:
      "Editors lose momentum bouncing between external AI tabs and WordPress publishing screens.",
    approach:
      "Prototyped direct REST API integration bringing semantic guidance and metadata drafting inside wp-admin.",
    stack: ["WordPress", "REST API", "AI Integration", "SEO"],
  },
  {
    id: "kotlin-games",
    index: "05",
    title: "Card Game & Tiny Ride",
    category: "mobile",
    categoryLabel: "Android / Kotlin",
    status: "Mobile",
    image: "/images/project-kotlin-games.webp",
    imageAlt: "Minimal glass playing cards and gyroscopic wheel for Kotlin games",
    summary: "Native Android apps and indie games built in Kotlin.",
    challenge:
      "Responsive touch feel and game state loops require native lifecycle mastery beyond web layouts.",
    approach:
      "Developed Card Game and Tiny Ride in Kotlin to practice smooth mobile timing and lightweight UI engineering.",
    stack: ["Kotlin", "Android", "Game Dev", "UI/UX"],
  },
  {
    id: "devsaround",
    index: "06",
    title: "DevsAround",
    category: "web",
    categoryLabel: "Agency / Founder",
    status: "2024–2025",
    image: "/images/project-nextjs-ssr.webp",
    imageAlt: "Stacked sapphire glass planes representing DevsAround web builds",
    summary: "Digital studio delivering WordPress, e-commerce, and Next.js sites.",
    challenge:
      "Small businesses needed cohesive design, development, and SEO under one dependable roof.",
    approach:
      "Founded and operated devsaround.com (Jan 2024 – Dec 2025) delivering WordPress, Headless WP, WooCommerce, Shopify, and Next.js solutions.",
    stack: ["WordPress", "Shopify", "WooCommerce", "Next.js"],
    url: "https://devsaround.com",
    linkLabel: "Visit devsaround.com",
  },
];

export const EXPERIENCE = [
  {
    period: "Jul 2019 — Present",
    title: "EN-1 (Electrician 1) · Bangladesh Navy",
    detail:
      "Batch 2019/B · Grade 14 (prev. Able Seaman, Grade 16). Naval electrical and technical operations.",
  },
  {
    period: "Aug 2026 — Ongoing",
    title: "Diploma in Marine Electrical Technology",
    detail:
      "Naval Institute of Technology (NIT) · Batch LEN 'Q' 2026. Electrical machinery, power systems & maintenance.",
  },
  {
    period: "Jan 2024 — Dec 2025",
    title: "Founder & Full-Stack Web Developer · DevsAround",
    detail:
      "devsaround.com · Client sites across WordPress, WooCommerce, Shopify, Next.js & technical SEO.",
  },
  {
    period: "2018",
    title: "Secondary School Certificate (SSC · Science)",
    detail: "Pancha Polli Secondary High School · GPA 3.78.",
  },
  {
    period: "Certifications",
    title: "Technical & Naval Safety Training",
    detail:
      "Full-Stack Web Developer (Udemy) · NBCD · Fire Fighting & Damage Control · Disaster Management (Bangladesh Navy).",
  },
];

export const SKILLS = [
  {
    group: "Web & Frontend",
    items: "HTML5 · CSS3 · JavaScript · React · Next.js · UI/UX · PWA",
  },
  {
    group: "CMS & E-Commerce",
    items: "WordPress · Headless WP · WooCommerce · Elementor · Shopify · Wix · Strapi",
  },
  {
    group: "Backend, Cloud & AI",
    items: "REST APIs · Supabase · Firebase · Groq API · You.com API · Vercel · GitHub · SEO",
  },
  {
    group: "Mobile & Marine",
    items: "Kotlin (Android / Game Dev) · Marine Electrical Tech · Power Systems · Damage Control",
  },
];

export const OFF_DUTY =
  "DIY Hi-Fi & Lossless Audio · Competitive PUBG Mobile · Motorcycle Touring & Travel · 4K HDR Cinema & MCU · Badminton · FunnyGoatz · Bengali & English";
