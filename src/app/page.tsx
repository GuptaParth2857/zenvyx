"use client";

import { useState } from "react";

/* ============================================
   ICONS
   ============================================ */
const IconSparkles = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const IconCode = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
  </svg>
);

const IconBrain = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
  </svg>
);

const IconPalette = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008z" />
  </svg>
);

const IconRocket = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
  </svg>
);

const IconArrow = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
);

const IconCheck = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

const IconInstagram = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

const IconLinkedIn = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.55V9h3.57v11.45z" />
  </svg>
);

const IconGithub = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 015.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.68.8.56A11.51 11.51 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const IconPhone = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
  </svg>
);

const IconWhatsApp = () => (
  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/* ============================================
   BRAND LOGO — direct /logo.png
   ============================================ */
function BrandLogo({ size = "h-12" }: { size?: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative rounded-2xl bg-black/80 border border-white/10 px-3 py-1.5 shadow-lg shadow-violet-500/20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt="Zenvyx"
          className={`${size} w-auto object-contain`}
          draggable={false}
        />
      </div>
    </div>
  );
}

/* ============================================
   DATA
   ============================================ */
const services = [
  {
    icon: <IconCode />,
    num: "01",
    title: "AI Web Development",
    desc: "Futuristic web applications built with Next.js 16, React 19, and AI-first architecture—engineered for speed, scalability, and conversion.",
    tags: ["Next.js 16", "React 19", "AI Chatbots"],
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: <IconBrain />,
    num: "02",
    title: "Custom AI & Automation",
    desc: "Automate complex business workflows with custom LLM pipelines, RAG systems, and autonomous intelligent agents.",
    tags: ["LLM Pipelines", "RAG", "Agents"],
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: <IconPalette />,
    num: "03",
    title: "Brand & Glass UI/UX",
    desc: "Distinctive brand identities and interfaces built for the AI era—featuring glassmorphism, micro-interactions, and scalable design systems.",
    tags: ["Glassmorphism", "Design Systems", "Branding"],
    color: "from-pink-500 to-rose-600",
  },
  {
    icon: <IconRocket />,
    num: "04",
    title: "Growth & AI Strategy",
    desc: "Data-driven growth, AI-powered acquisition funnels, and product scaling—complete go-to-market strategy from concept to launch.",
    tags: ["SEO + AI", "Funnels", "Analytics"],
    color: "from-amber-500 to-orange-600",
  },
];

const techStack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS",
  "Python / FastAPI",
  "Gemini & OpenAI",
  "PostgreSQL / Prisma",
  "Supabase",
  "Three.js",
  "Docker & Cloud",
];

const enterprisePillars = [
  {
    title: "NDA & IP Protection",
    desc: "Every engagement is backed by strict confidentiality agreements and full source-code ownership upon delivery.",
  },
  {
    title: "Production-Grade QA",
    desc: "Automated unit tests, end-to-end verification, and performance audits before any release goes live.",
  },
  {
    title: "Sub-Second Performance",
    desc: "Edge-ready architecture, optimized assets, and 95+ Lighthouse scores engineered into every build.",
  },
  {
    title: "24/7 Priority Support",
    desc: "Direct access to senior engineers with guaranteed SLAs and dedicated post-launch monitoring.",
  },
];

type Project = {
  title: string;
  category: string;
  sector: string;
  desc: string;
  stack: string[];
  metric: string;
  link: string;
  emoji: string;
  gradient: string;
  accent: string;
  image: string;
};

const projects: Project[] = [
  {
    title: "ZyntraCare",
    category: "Healthcare · AI Platform",
    sector: "AI & SaaS",
    desc: "Production-grade healthcare platform featuring a Gemini-powered symptom checker, live hospital bed tracking (SSE), one-tap SOS, ambulance booking, and Jitsi telehealth.",
    stack: ["Next.js 16", "React 19", "Gemini AI", "Prisma", "Three.js"],
    metric: "37 unit tests · Production-ready",
    link: "https://github.com/GuptaParth2857/ZyntraCare",
    emoji: "🩺",
    gradient: "from-emerald-500/25 via-teal-900/30 to-cyan-600/20",
    accent: "text-emerald-300",
    image: "/projects/zyntracare.png",
  },
  {
    title: "PramaniX",
    category: "FinTech · India-First",
    sector: "FinTech & GovTech",
    desc: "Inclusive fintech built for India's 300M+ credit-invisible workforce—voice-first vernacular onboarding, alternative trust scoring, income-adaptive credit, and UPI fraud detection.",
    stack: ["Next.js 16", "TypeScript", "FastAPI", "Python"],
    metric: "Fintech for 300M+ workers",
    link: "https://github.com/GuptaParth2857",
    emoji: "🏦",
    gradient: "from-amber-500/25 via-orange-900/30 to-violet-600/20",
    accent: "text-amber-300",
    image: "/projects/pramanix.png",
  },
  {
    title: "VeloraGreen",
    category: "Sustainability · 3D Web",
    sector: "Web & 3D",
    desc: "Carbon footprint awareness platform with a 6-category CO₂ calculator, 3D Earth visualization, gamified badges and challenges, plus exportable PNG/PDF impact reports.",
    stack: ["Next.js", "TypeScript", "Three.js", "Recharts", "Zustand"],
    metric: "3D Earth + Glass UI",
    link: "https://github.com/GuptaParth2857/VeloraGreen",
    emoji: "🌍",
    gradient: "from-green-500/25 via-emerald-900/30 to-teal-600/20",
    accent: "text-green-300",
    image: "/projects/veloragreen.png",
  },
  {
    title: "ZyniVerse",
    category: "Multi-Product · Platform",
    sector: "AI & SaaS",
    desc: "Multi-route production platform featuring multiple product routes, REST API integrations, an integrated Chrome extension, and a Discord bot deployed on a custom domain.",
    stack: ["TypeScript", "Next.js", "Tailwind CSS", "REST APIs"],
    metric: "Deployed on custom domain",
    link: "https://github.com/GuptaParth2857/ZyniVerse",
    emoji: "🌌",
    gradient: "from-violet-500/25 via-purple-900/30 to-blue-600/20",
    accent: "text-violet-300",
    image: "/projects/zyniverse.png",
  },
  {
    title: "AssessIQ",
    category: "EdTech · AI Grading",
    sector: "AI & SaaS",
    desc: "AI-powered education platform delivering rubric-based paper evaluation, instant student feedback, skill-gap analysis, and an AI teacher copilot.",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Gemini AI"],
    metric: "AI Grading Engine",
    link: "https://github.com/GuptaParth2857",
    emoji: "📚",
    gradient: "from-rose-500/25 via-pink-900/30 to-fuchsia-600/20",
    accent: "text-rose-300",
    image: "/projects/assessiq.png",
  },
  {
    title: "Disha",
    category: "GovTech · Hackathon",
    sector: "FinTech & GovTech",
    desc: "Digital Intelligent Scheme Helper—an application that explains government welfare schemes to citizens in plain language, built under time pressure at a live hackathon.",
    stack: ["JavaScript", "HTML/CSS", "GovTech"],
    metric: "Built in live hackathon",
    link: "https://github.com/GuptaParth2857/disha-hackathon",
    emoji: "🏛️",
    gradient: "from-sky-500/25 via-blue-900/30 to-cyan-600/20",
    accent: "text-sky-300",
    image: "/projects/disha.png",
  },
  {
    title: "Snabb",
    category: "Mobility · Ride Booking Platform",
    sector: "Web & 3D",
    desc: "A modern ride-booking platform designed to simplify urban transportation with location-based pickup and drop selection, multiple ride options, fare estimation, and booking management.",
    stack: ["Next.js", "React", "Supabase", "Tailwind CSS", "Framer Motion"],
    metric: "Smart Ride Booking Experience",
    link: "https://github.com/manglatanish584-hub/snabb",
    emoji: "🚕",
    gradient: "from-cyan-500/25 via-blue-900/30 to-indigo-600/20",
    accent: "text-cyan-300",
    image: "/projects/snabb.png",
  },
  {
    title: "Dark Web Threat Intelligence",
    category: "Cybersecurity · Threat Intelligence",
    sector: "Full-Stack & Python",
    desc: "A defensive cybersecurity intelligence platform designed to organize threat indicators, analyze security information, and visualize simulated threat intelligence data through dashboards.",
    stack: ["Python", "Django", "Django REST Framework", "React", "PostgreSQL"],
    metric: "Threat Intelligence Dashboard",
    link: "https://github.com/manglatanish584-hub/Dark-Web",
    emoji: "🛡️",
    gradient: "from-emerald-500/25 via-teal-900/30 to-cyan-600/20",
    accent: "text-emerald-300",
    image: "/projects/Dark-web.png",
  },
  {
    title: "Amazon Clone",
    category: "E-Commerce · Full Stack",
    sector: "Full-Stack & Python",
    desc: "An e-commerce application inspired by Amazon, built to explore online shopping experiences, product management, frontend development, and backend integration.",
    stack: ["React", "Vite", "Java", "Spring Boot", "PostgreSQL"],
    metric: "Full Stack E-Commerce",
    link: "https://github.com/manglatanish584-hub/amazon-clone",
    emoji: "🛒",
    gradient: "from-orange-500/25 via-amber-900/30 to-yellow-600/20",
    accent: "text-orange-300",
    image: "/projects/amazon.png",
  },
  {
    title: "My First Django Project",
    category: "Python · Backend Development",
    sector: "Full-Stack & Python",
    desc: "A beginner-friendly Django project created to explore Python backend development, Django architecture, URL routing, views, and web application fundamentals.",
    stack: ["Python", "Django"],
    metric: "Django Web Development",
    link: "https://github.com/manglatanish584-hub/my-first-django-project-",
    emoji: "🐍",
    gradient: "from-green-500/25 via-emerald-900/30 to-teal-600/20",
    accent: "text-green-300",
    image: "/projects/Django.png",
  },
  {
    title: "Student Marks Analyzer",
    category: "Python · Data Analysis",
    sector: "Full-Stack & Python",
    desc: "A Python-based application designed to analyze student marks, organize academic records, and simplify the process of understanding student performance.",
    stack: ["Python"],
    metric: "Academic Performance Analysis",
    link: "https://github.com/manglatanish584-hub/marks-analyzer",
    emoji: "📊",
    gradient: "from-blue-500/25 via-indigo-900/30 to-cyan-600/20",
    accent: "text-blue-300",
    image: "/projects/Marks.png",
  },
  {
    title: "Contact Book",
    category: "Python · Utility Application",
    sector: "Full-Stack & Python",
    desc: "A contact management application designed to organize personal contact information and provide a simple way to manage and access saved contacts.",
    stack: ["Python"],
    metric: "Contact Management System",
    link: "https://github.com/manglatanish584-hub/contact-book",
    emoji: "📒",
    gradient: "from-violet-500/25 via-purple-900/30 to-pink-600/20",
    accent: "text-violet-300",
    image: "/projects/contact-book.png",
  },
  {
    title: "Task Manager",
    category: "Productivity · Web Application",
    sector: "Web & 3D",
    desc: "A web-based task management application designed to help users organize daily activities, manage tasks, and maintain a structured workflow through a simple interface.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    metric: "Personal Productivity Management",
    link: "https://github.com/manglatanish584-hub/task-manager",
    emoji: "✅",
    gradient: "from-cyan-500/25 via-blue-900/30 to-purple-600/20",
    accent: "text-cyan-300",
    image: "/projects/Task.png",
  },
  {
    title: "Skyline Weather",
    category: "Weather · Web Application",
    sector: "Web & 3D",
    desc: "A modern weather application designed to present weather conditions, forecast information, and weather-related insights through a clean and intuitive interface.",
    stack: ["HTML5", "CSS3", "JavaScript", "Open-Meteo API"],
    metric: "Weather Forecast Dashboard",
    link: "https://github.com/manglatanish584-hub/skyline-weather",
    emoji: "🌤️",
    gradient: "from-sky-500/25 via-blue-900/30 to-indigo-600/20",
    accent: "text-sky-300",
    image: "/projects/Skyline-weather.png",
  },
];

const projectFilters = [
  "All",
  "AI & SaaS",
  "FinTech & GovTech",
  "Web & 3D",
  "Full-Stack & Python",
];

const stats = [
  { value: "6+", label: "AI Products Shipped" },
  { value: "4", label: "Production Apps Live" },
  { value: "1K+", label: "Users Reached" },
  { value: "2+", label: "Years Building" },
];

const processSteps = [
  {
    num: "01",
    title: "Discover & Strategize",
    desc: "We deeply analyze business goals, AI opportunities, and user needs to define a clear technical roadmap.",
  },
  {
    num: "02",
    title: "Design Glass UI",
    desc: "Crafting futuristic glassmorphism interfaces, interactive prototypes, and scalable design systems.",
  },
  {
    num: "03",
    title: "Build & Integrate AI",
    desc: "Writing clean Next.js code with custom LLM integrations—built for speed, security, and scale.",
  },
  {
    num: "04",
    title: "Launch & Scale",
    desc: "Deploy, monitor, and optimize with continuous AI-driven experimentation and sustainable growth.",
  },
];

const marqueeItems = [
  "AI DEVELOPMENT",
  "GLASSMORPHISM UI",
  "NEXT.JS 16",
  "CUSTOM LLM INTEGRATION",
  "3D WEB EXPERIENCES",
  "BRAND SYSTEMS",
  "AUTOMATION",
  "PRODUCTION APPS",
  "NDA SAFE",
  "24/7 SUPPORT",
];

const pricingPlans = [
  {
    name: "Starter MVP",
    price: "$1k - $2k",
    desc: "From idea to launch—a fast MVP built for startups.",
    features: [
      "Landing Page + Auth",
      "Basic AI Integration",
      "Responsive Glass UI",
      "7 Days Post-Launch Support",
    ],
    highlight: false,
  },
  {
    name: "Growth Business",
    price: "$2k - $5k",
    desc: "Production-ready platform with AI automation.",
    features: [
      "Full-Stack Next.js App",
      "Custom LLM / RAG Pipeline",
      "Admin Dashboard",
      "SEO + Analytics",
      "30 Days Priority Support",
    ],
    highlight: true,
  },
  {
    name: "Enterprise AI",
    price: "$5k+",
    desc: "Custom scale, a dedicated team, and priority support.",
    features: [
      "Multi-Agent AI Systems",
      "Scalable Cloud Architecture",
      "Dedicated Project Manager",
      "NDA + SLA Guarantee",
      "90 Days Support",
    ],
    highlight: false,
  },
];

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Founder, HealthTech Startup",
    text: "The Zenvyx team took our AI symptom checker to production in just three weeks. Both code quality and UI are top-tier.",
    rating: 5,
    avatar: "RS",
  },
  {
    name: "Ananya Verma",
    role: "Product Manager, FinTech",
    text: "Exceptional Glass UI design and rapid delivery—our investors loved the landing page, and conversion doubled.",
    rating: 5,
    avatar: "AV",
  },
  {
    name: "Karan Mehta",
    role: "CEO, D2C Brand",
    text: "Custom LLM automation helped us automate 60% of our customer support. The ROI is unmistakable.",
    rating: 5,
    avatar: "KM",
  },
];

const faqs = [
  {
    q: "How long does it take to deliver a project?",
    a: "A standard MVP takes 1–2 weeks, while full production applications typically take 3–6 weeks depending on scope and complexity.",
  },
  {
    q: "Can you work with an existing codebase?",
    a: "Yes. We audit, refactor, and scale existing Next.js, React, and Python codebases.",
  },
  {
    q: "What are your payment terms?",
    a: "Our standard structure is 40% upfront, 30% at the mid-project milestone, and 30% upon delivery. Custom terms are available for enterprise engagements.",
  },
  {
    q: "Do you provide post-launch support?",
    a: "Yes, every plan includes complimentary post-launch support. Ongoing monthly retainers are also available.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Absolutely. We maintain strict confidentiality over your intellectual property and codebase.",
  },
];

/* ============================================
   iPHONE DUO MOCKUP
   ============================================ */
function PhoneDuo() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto h-[580px] select-none">
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-violet-600/35 via-fuchsia-500/10 to-cyan-400/35 blur-3xl" />

      {/* BACK PHONE */}
      <div className="absolute left-0 top-16 w-[228px] h-[470px] rounded-[2.9rem] rotate-[-9deg] p-[3px] bg-gradient-to-b from-white/30 via-white/5 to-white/20 shadow-[0_40px_80px_-25px_rgba(0,0,0,0.8)]">
        <div className="relative w-full h-full rounded-[2.8rem] bg-[#05050a] overflow-hidden border border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(139,92,246,0.35),transparent_55%),radial-gradient(circle_at_80%_85%,rgba(6,182,212,0.25),transparent_55%)]" />
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-6 rounded-full bg-black z-20 border border-white/5" />

          <div className="relative z-10 flex flex-col items-center justify-center h-full px-5 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Zenvyx Logo"
              className="w-44 h-44 object-contain mix-blend-screen mb-2 drop-shadow-[0_0_25px_rgba(139,92,246,0.5)]"
              draggable={false}
            />

            <div className="mt-4 glass-pill px-3.5 py-1.5 text-[9px] text-white/85 tracking-widest uppercase">
              @teamzenvyx
            </div>
          </div>
        </div>
      </div>

      {/* FRONT PHONE */}
      <div className="absolute right-0 top-0 w-[258px] h-[525px] rounded-[3.1rem] rotate-[5deg] p-[3px] bg-gradient-to-b from-white/35 via-white/10 to-white/25 shadow-[0_35px_90px_-20px_rgba(139,92,246,0.55)]">
        <div className="relative w-full h-full rounded-[3rem] bg-[#06060c] overflow-hidden border border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(139,92,246,0.28),transparent_50%),radial-gradient(circle_at_100%_100%,rgba(6,182,212,0.18),transparent_50%)]" />
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-7 rounded-full bg-black z-20 border border-white/5" />

          <div className="relative z-10 pt-4 px-6 flex items-center justify-between text-[10px] font-semibold text-white/80">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-2 rounded-[2px] border border-white/50" />
              <span className="inline-block w-4 h-2 rounded-[2px] bg-white/70" />
            </span>
          </div>

          <div className="relative z-10 px-4 pt-8 pb-5 flex flex-col h-[calc(100%-2.6rem)]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[9px] uppercase tracking-[0.22em] text-white/60">
                Zenvyx AI Engine
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-glow" />
            </div>

            <div className="glass rounded-2xl p-3.5 mb-4">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-violet-300 mb-2">
                <IconSparkles /> AI Assistant
              </div>
              <p className="text-[11px] text-white/90 leading-relaxed">
                &ldquo;Build a glassmorphism SaaS landing page with AI chat support...&rdquo;
              </p>
            </div>

            <div className="space-y-3.5">
              <div>
                <div className="flex items-center justify-between text-[10px] mb-1.5">
                  <span className="text-zinc-400">UI Generation</span>
                  <span className="text-cyan-300 font-mono font-semibold">98%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[10px] mb-1.5">
                  <span className="text-zinc-400">Performance Score</span>
                  <span className="text-emerald-300 font-mono font-semibold">100</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[10px] mb-1.5">
                  <span className="text-zinc-400">Conversion Rate</span>
                  <span className="text-violet-300 font-mono font-semibold">+340%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-400" />
                </div>
              </div>
            </div>

            <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
              <div className="glass-pill px-2 py-2.5 text-center text-[9.5px] font-medium text-white/90">
                ⚡ 0.4s Load Time
              </div>
              <div className="glass-pill px-2 py-2.5 text-center text-[9.5px] font-medium text-white/90">
                🤖 AI Integrated
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-2 left-6 glass-strong px-4 py-2.5 flex items-center gap-2 text-xs font-medium text-white animate-float-slow z-20">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        Live Project · Deployed
      </div>
      <div className="absolute top-6 -left-3 glass-strong px-3.5 py-2 text-[11px] font-mono text-cyan-300 animate-float z-20">
        v2.0 · AI-Powered
      </div>
    </div>
  );
}

/* ============================================
   PROJECT VISUAL — real image + safe fallback
   ============================================ */
function ProjectVisual({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative h-60 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
      {!imgError ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            onError={() => setImgError(true)}
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080f] via-transparent to-black/30" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-white/10 blur-3xl group-hover:scale-125 transition-transform duration-700" />
          <div className="absolute -bottom-16 -left-10 w-40 h-40 rounded-full bg-black/30 blur-2xl" />

          <div className="absolute left-6 right-6 top-8 bottom-0 rounded-t-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md overflow-hidden transition-transform duration-500 group-hover:-translate-y-1.5">
            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/10 bg-white/[0.04]">
              <span className="w-2 h-2 rounded-full bg-rose-400/80" />
              <span className="w-2 h-2 rounded-full bg-amber-400/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
              <span className="ml-2 text-[9px] font-mono text-white/50 truncate">
                {project.title.toLowerCase().replace(/\s/g, "")}.app
              </span>
            </div>
            <div className="p-4 flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl drop-shadow-lg">{project.emoji}</span>
                <div>
                  <div className="text-sm font-bold text-white leading-tight">{project.title}</div>
                  <div className={`text-[9px] uppercase tracking-widest ${project.accent}`}>
                    {project.category}
                  </div>
                </div>
              </div>
              <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
              <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
              <div className="mt-1 grid grid-cols-3 gap-2">
                <div className="h-10 rounded-lg bg-white/[0.08] border border-white/10" />
                <div className="h-10 rounded-lg bg-white/[0.08] border border-white/10" />
                <div className="h-10 rounded-lg bg-white/[0.14] border border-white/15" />
              </div>
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#08080f] via-transparent to-transparent opacity-80" />
        </>
      )}

      <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
        <span className="glass-pill px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
          {project.category}
        </span>
      </div>
      <span className="absolute top-5 right-5 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse z-10" />
    </div>
  );
}

/* ============================================
   PAGE
   ============================================ */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.sector === activeFilter);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    setStatus("sending");
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          projectType: data.projectType,
          budget: data.budget,
          message: data.message,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);
      const json = await res.json().catch(() => ({}));

      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Submit failed");
      }

      setStatus("sent");
      form.reset();
      setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="relative overflow-hidden min-h-screen text-zinc-100">
      {/* ================= ZENVYX TEAM LOGO ================= */}
      <a
        href="#about"
        aria-label="Meet the Zenvyx team"
        title="About Zenvyx"
        className="fixed bottom-5 left-5 z-[9999] w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-cyan-400/40 bg-black/95 shadow-[0_0_25px_rgba(34,211,238,0.25)] hover:scale-110 hover:border-violet-400/70 hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all duration-300"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt="Zenvyx Team Logo"
          className="w-full h-full object-contain"
          draggable={false}
        />
      </a>

      {/* ================= FLOATING CALL + WHATSAPP ================= */}
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end gap-3">
        <a
          href="tel:+919213605599"
          aria-label="Call Zenvyx"
          title="Call +91 92136 05599"
          className="w-12 h-12 rounded-full bg-violet-600 hover:bg-violet-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:scale-110 transition-all border border-white/20"
        >
          <IconPhone />
        </a>
        <a
          href="https://wa.me/919213605599?text=Hi%20Zenvyx%2C%20I%20want%20to%20discuss%20a%20project"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp +91 92136 05599"
          className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center text-white shadow-[0_0_25px_rgba(16,185,129,0.45)] hover:scale-110 transition-all"
        >
          <IconWhatsApp />
        </a>
      </div>

      {/* Ambient Orbs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[750px] h-[750px] rounded-full bg-violet-600/15 blur-[150px]" />
        <div className="absolute top-1/3 -right-40 w-[520px] h-[520px] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute bottom-0 -left-40 w-[520px] h-[520px] rounded-full bg-fuchsia-600/8 blur-[140px]" />
      </div>

      {/* ================= NAVBAR ================= */}
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6">
        <nav className="max-w-6xl mx-auto glass-strong px-5 py-2 flex items-center justify-between">
          <a href="#" className="flex items-center py-1" aria-label="Zenvyx Home">
            <BrandLogo size="h-14" />
          </a>

          <div className="hidden md:flex items-center gap-1 text-sm text-zinc-400">
            {["Services", "Work", "Process", "Pricing", "FAQ", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-4 py-2 rounded-full hover:text-white hover:bg-white/5 transition-all"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:+919213605599"
              className="hidden lg:inline-flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-white transition-colors px-3 py-2"
            >
              <IconPhone /> +91 92136 05599
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-flex btn-gradient text-sm !py-2.5 !px-5 items-center gap-2"
            >
              Start a Project <IconArrow />
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-10 h-10 glass rounded-xl flex items-center justify-center text-white"
              aria-label="Menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="md:hidden max-w-6xl mx-auto mt-2 glass-strong p-4 flex flex-col gap-1">
            {["Services", "Work", "Process", "Pricing", "FAQ", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-all"
              >
                {item}
              </a>
            ))}
            <a
              href="tel:+919213605599"
              className="px-4 py-2.5 rounded-xl text-sm text-emerald-300 font-mono flex items-center gap-2"
            >
              <IconPhone /> +91 92136 05599
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-2 btn-gradient text-center text-sm">
              Start a Project
            </a>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6">
        <div className="absolute inset-0 bg-grid -z-10" />
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 glass-pill px-4 py-1.5 text-xs font-medium text-violet-300 mb-6">
                <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse-glow" />
                AI-First Creative & Engineering Agency · Faridabad, India
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.4rem] font-extrabold tracking-tight leading-[1.04] mb-6 text-white">
                Calm Minds.
                <br />
                <span className="text-gradient-multi">Powerful Innovation.</span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-400 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                Zenvyx is an AI-first creative and engineering agency delivering futuristic web
                experiences, custom AI systems, and glass UI design that elevate ambitious brands.
                Real products. Real users. Measurable results.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-12">
                <a href="#contact" className="btn-gradient inline-flex items-center gap-2 text-base">
                  Book Free Strategy Call <IconArrow />
                </a>
                <a
                  href="#work"
                  className="glass px-6 py-3 rounded-full text-sm font-semibold text-white hover:bg-white/10 transition-all inline-flex items-center gap-2"
                >
                  Explore Our Work
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="glass px-3 py-3 text-center lg:text-left">
                    <div className="text-2xl font-bold text-gradient">{s.value}</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <PhoneDuo />
            </div>
          </div>
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <div className="relative py-5 border-y border-white/5 bg-white/[0.02] overflow-hidden">
        <div className="flex w-max animate-marquee gap-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <div key={i} className="flex items-center gap-10">
              <span className="text-xs font-semibold tracking-[0.3em] text-zinc-500 uppercase whitespace-nowrap">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rotate-45 bg-violet-400/60" />
            </div>
          ))}
        </div>
      </div>

      {/* ================= SERVICES ================= */}
      <section id="services" className="relative py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-violet-300">
                01 — What we do
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-3 text-white">
                Services built for the <span className="text-gradient">AI era.</span>
              </h2>
            </div>
            <p className="text-zinc-400 text-sm max-w-md">
              Every service is designed around one clear objective: making your product fast,
              beautiful, and intelligent.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service) => (
              <div key={service.title} className="glass-glow p-6 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white shadow-lg`}
                    >
                      {service.icon}
                    </div>
                    <span className="text-xs font-mono text-zinc-600">{service.num}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-white group-hover:text-gradient transition-all">
                    {service.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-4">{service.desc}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tech Stack Strip */}
          <div className="mt-12 glass-strong p-6">
            <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-zinc-400 mb-4 text-center">
              Engineered with a Modern Production Stack
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-200 hover:border-violet-400/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= WORK / PROJECTS ================= */}
      <section id="work" className="relative py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-cyan-300">
                02 — Selected work
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-3 text-white">
                Real products. <span className="text-gradient-multi">Shipped & live.</span>
              </h2>
            </div>
            <p className="text-zinc-400 text-sm max-w-md">
              From AI healthcare and fintech to sustainability and edtech—all production-grade
              systems built for real users.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${activeFilter === filter
                    ? "bg-violet-500/25 border-violet-400/60 text-white shadow-[0_0_20px_rgba(139,92,246,0.25)]"
                    : "glass border-white/10 text-zinc-400 hover:text-white hover:bg-white/10"
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-glow overflow-hidden group block"
              >
                <ProjectVisual project={project} />

                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-gradient transition-all">
                      {project.title}
                    </h3>
                    <span className="text-zinc-500 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0 mt-1">
                      <IconArrow />
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-4">{project.desc}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                      {project.metric}
                    </span>
                    <span className="text-xs font-semibold text-violet-300">View on GitHub →</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section id="process" className="relative py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-emerald-300">
              03 — How we work
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-3 text-white">
              A process that <span className="text-gradient">ships.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="glass-strong p-6 relative group hover:-translate-y-1 transition-transform overflow-hidden"
              >
                <div className="text-6xl font-black text-white/[0.06] absolute top-3 right-4 group-hover:text-violet-500/20 transition-colors">
                  {step.num}
                </div>
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-xs font-bold text-white mb-4">
                  {step.num}
                </div>
                <h3 className="text-base font-bold mb-2 text-white">{step.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Enterprise Pillars */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {enterprisePillars.map((pillar) => (
              <div key={pillar.title} className="glass p-5 border border-white/10">
                <div className="flex items-center gap-2 text-sm font-bold text-white mb-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                    <IconCheck />
                  </span>
                  {pillar.title}
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section id="pricing" className="relative py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-violet-300">
              04 — Pricing
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-3 text-white">
              Simple, transparent <span className="text-gradient">plans.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`p-7 rounded-3xl border transition-all ${plan.highlight
                    ? "glass-strong border-violet-400/50 shadow-[0_0_40px_rgba(139,92,246,0.25)] scale-[1.02]"
                    : "glass border-white/10"
                  }`}
              >
                {plan.highlight && (
                  <span className="inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 border border-violet-400/30 mb-3">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <div className="text-3xl font-extrabold text-gradient mt-2 mb-2">{plan.price}</div>
                <p className="text-xs text-zinc-400 mb-5">{plan.desc}</p>

                <ul className="space-y-2.5 text-sm text-zinc-300 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-300 flex items-center justify-center shrink-0">
                        <IconCheck />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block text-center py-3 rounded-full text-sm font-semibold transition-all ${plan.highlight
                      ? "btn-gradient"
                      : "glass hover:bg-white/10 text-white"
                    }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section id="testimonials" className="relative py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-amber-300">
              05 — Client love
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-3 text-white">
              Trusted by <span className="text-gradient">founders.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="glass-glow p-6 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-amber-400 mb-3 text-sm">
                    {"★".repeat(t.rating)}
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed mb-5">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-xs font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-[11px] text-zinc-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq" className="relative py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-cyan-300">
              06 — FAQ
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-3 text-white">
              Questions? <span className="text-gradient">Answered.</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="glass-strong p-5 group cursor-pointer open:border-violet-400/40"
              >
                <summary className="flex items-center justify-between text-sm sm:text-base font-semibold text-white list-none">
                  {item.q}
                  <span className="text-violet-300 text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-sm text-zinc-400 leading-relaxed mt-3 pt-3 border-t border-white/10">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="relative py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-strong p-8 sm:p-12 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-violet-300">
                07 — About Zenvyx
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3 mb-4 text-white">
                A team that combines calm intelligence with{" "}
                <span className="text-gradient">futuristic innovation.</span>
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                Zenvyx is a technology-focused creative agency helping businesses scale through
                modern engineering, futuristic design, and AI automation. Our mission is simple:
                to deliver smart, impactful, production-ready solutions that reach real users.
                Founded by <span className="text-white font-medium">Parth Gupta</span>.
              </p>

              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="glass p-4 text-center">
                  <div className="text-xl font-bold text-gradient">2026</div>
                  <div className="text-[11px] text-zinc-400 mt-1">Founded</div>
                </div>
                <div className="glass p-4 text-center">
                  <div className="text-xl font-bold text-gradient">6+</div>
                  <div className="text-[11px] text-zinc-400 mt-1">AI Products</div>
                </div>
                <div className="glass p-4 text-center">
                  <div className="text-xl font-bold text-gradient">1K+</div>
                  <div className="text-[11px] text-zinc-400 mt-1">Users Reached</div>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm text-zinc-300">
                {[
                  "AI-first development — Next.js 16, React 19, Gemini & LLMs",
                  "Futuristic glassmorphism design systems",
                  "Lightning-fast, SEO-optimized production builds",
                  "End-to-end ownership from concept to launch",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-300 flex items-center justify-center shrink-0">
                      <IconCheck />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right visual: real /logo.png */}
            <div className="relative">
              <div className="glass-glow p-8 aspect-square flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-violet-600/30 blur-3xl" />
                <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-cyan-500/25 blur-3xl" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-300">ZENVYX_CORE.v2</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                <div className="relative z-10 text-center my-auto flex flex-col items-center">
                  <div className="relative mb-4">
                    <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-cyan-500/25 via-violet-500/25 to-fuchsia-500/25 blur-2xl" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/logo.png"
                      alt="Zenvyx Logo"
                      className="relative w-52 h-52 object-contain mix-blend-screen drop-shadow-[0_0_35px_rgba(139,92,246,0.45)]"
                      draggable={false}
                    />
                  </div>

                  <div className="text-2xl font-bold text-gradient-multi tracking-wide">
                    Intelligence × Design
                  </div>
                  <p className="text-xs text-zinc-400 mt-2 max-w-xs mx-auto">
                    Where futuristic aesthetics meet next-gen artificial intelligence.
                  </p>
                </div>

                <div className="relative z-10 flex justify-between text-[11px] text-zinc-400 border-t border-white/10 pt-4 font-mono">
                  <span>AI Powered</span>
                  <span>Glass UI</span>
                  <span>Next.js 16</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STRATEGY CALL BANNER ================= */}
      <section className="relative py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto glass-strong border border-violet-400/30 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_50px_rgba(139,92,246,0.18)]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-cyan-300">
              Ready to scale?
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Book a free 20-minute AI strategy call.
            </h3>
            <p className="text-sm text-zinc-400 mt-1">
              Speak directly with our engineering team at{" "}
              <a href="tel:+919213605599" className="text-white underline font-mono">
                +91 92136 05599
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:+919213605599"
              className="glass px-5 py-3 rounded-full text-sm font-semibold text-white hover:bg-white/10 transition-all inline-flex items-center gap-2"
            >
              <IconPhone /> Call Now
            </a>
            <a
              href="https://wa.me/919213605599?text=Hi%20Zenvyx%2C%20I%20want%20to%20book%20a%20free%20strategy%20call"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient text-sm inline-flex items-center gap-2"
            >
              WhatsApp Us <IconArrow />
            </a>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="relative py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-glow p-8 sm:p-12">
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5">
                <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-cyan-300">
                  08 — Get in touch
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3 mb-4 text-white">
                  Let&apos;s build something <span className="text-gradient">unforgettable.</span>
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                  Share your vision, project, or requirements—the Zenvyx team responds within
                  24 hours. Reach out via Call, WhatsApp, Email, Instagram, or LinkedIn.
                </p>

                <div className="space-y-3">
                  <a
                    href="tel:+919213605599"
                    className="glass px-4 py-3.5 flex items-center gap-3 hover:bg-white/[0.08] transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-300 shrink-0">
                      <IconPhone />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
                        Call / WhatsApp
                      </div>
                      <div className="text-sm font-medium text-white truncate">
                        +91 92136 05599
                      </div>
                    </div>
                    <span className="ml-auto text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all">
                      <IconArrow />
                    </span>
                  </a>

                  <a
                    href="mailto:contact.zenvyx@gmail.com"
                    className="glass px-4 py-3.5 flex items-center gap-3 hover:bg-white/[0.08] transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-violet-300 shrink-0">
                      ✉️
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Email</div>
                      <div className="text-sm font-medium text-white truncate">
                        contact.zenvyx@gmail.com
                      </div>
                    </div>
                    <span className="ml-auto text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all">
                      <IconArrow />
                    </span>
                  </a>

                  <a
                    href="https://www.instagram.com/teamzenvyx/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass px-4 py-3.5 flex items-center gap-3 hover:bg-white/[0.08] transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-pink-500/15 border border-pink-500/25 flex items-center justify-center text-pink-300 shrink-0">
                      <IconInstagram />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Instagram</div>
                      <div className="text-sm font-medium text-white truncate">@teamzenvyx</div>
                    </div>
                    <span className="ml-auto text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all">
                      <IconArrow />
                    </span>
                  </a>

                  <a
                    href="https://in.linkedin.com/company/teamzenvyx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass px-4 py-3.5 flex items-center gap-3 hover:bg-white/[0.08] transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/25 flex items-center justify-center text-sky-300 shrink-0">
                      <IconLinkedIn />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] text-zinc-500 uppercase tracking-wider">LinkedIn</div>
                      <div className="text-sm font-medium text-white truncate">
                        Zenvyx — Company Page
                      </div>
                    </div>
                    <span className="ml-auto text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all">
                      <IconArrow />
                    </span>
                  </a>

                  <a
                    href="https://github.com/GuptaParth2857"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass px-4 py-3.5 flex items-center gap-3 hover:bg-white/[0.08] transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-zinc-500/15 border border-zinc-500/25 flex items-center justify-center text-zinc-300 shrink-0">
                      <IconGithub />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] text-zinc-500 uppercase tracking-wider">GitHub</div>
                      <div className="text-sm font-medium text-white truncate">@GuptaParth2857</div>
                    </div>
                    <span className="ml-auto text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all">
                      <IconArrow />
                    </span>
                  </a>
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs text-zinc-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Faridabad, Haryana, India · Working worldwide
                </div>
              </div>

              <div className="lg:col-span-7">
                {status === "sent" ? (
                  <div className="glass-strong h-full flex flex-col items-center justify-center text-center p-10">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-white text-2xl mb-4 shadow-lg shadow-violet-500/30">
                      ✓
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-white">Message Sent!</h3>
                    <p className="text-sm text-zinc-400 max-w-sm">
                      Thank you for reaching out. Your message has been received by the Zenvyx
                      team—we will get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                          Your Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Parth Gupta"
                          className="w-full glass px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60 focus:ring-1 focus:ring-violet-400/30 transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-xs font-medium text-zinc-300 mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@company.com"
                          className="w-full glass px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60 focus:ring-1 focus:ring-violet-400/30 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="projectType" className="block text-xs font-medium text-zinc-300 mb-1.5">
                          Project Type
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          defaultValue="AI Web App"
                          className="w-full glass px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-400/60 focus:ring-1 focus:ring-violet-400/30 transition-all appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23a1a1aa%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-no-repeat bg-[right_1rem_center]"
                        >
                          <option value="AI Web App">AI Web App</option>
                          <option value="Custom AI & Automation">Custom AI & Automation</option>
                          <option value="Brand & Glass UI/UX">Brand & Glass UI/UX</option>
                          <option value="E-Commerce / SaaS">E-Commerce / SaaS</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="budget" className="block text-xs font-medium text-zinc-300 mb-1.5">
                          Budget Range
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          defaultValue="$2k - $5k"
                          className="w-full glass px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-400/60 focus:ring-1 focus:ring-violet-400/30 transition-all appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23a1a1aa%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-no-repeat bg-[right_1rem_center]"
                        >
                          <option value="Under $1k">Under $1k</option>
                          <option value="$1k - $2k">$1k - $2k</option>
                          <option value="$2k - $5k">$2k - $5k</option>
                          <option value="$5k - $10k">$5k - $10k</option>
                          <option value="$10k+">$10k+</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="phone"
                          className="block text-xs font-medium text-zinc-300 mb-1.5"
                        >
                          Mobile Number
                        </label>

                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          placeholder="+91 92136 05599"
                          className="w-full glass px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60 focus:ring-1 focus:ring-violet-400/30 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Project Details
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        placeholder="Tell us about your vision, goals, and timeline..."
                        className="w-full glass px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60 focus:ring-1 focus:ring-violet-400/30 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full btn-gradient py-3.5 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === "sending" ? (
                        <>
                          <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <IconArrow />
                        </>
                      )}
                    </button>

                    {status === "error" && (
                      <p className="text-xs text-rose-300 text-center">
                        A network error occurred. Please email us directly at:{" "}
                        <a href="mailto:contact.zenvyx@gmail.com" className="underline">
                          contact.zenvyx@gmail.com
                        </a>
                      </p>
                    )}

                    <p className="text-[11px] text-zinc-500 text-center">
                      Your message is securely stored and routed directly to the Zenvyx team.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-white/5 py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <BrandLogo size="h-16" />
            <span className="text-xs text-zinc-500">© 2026 Zenvyx. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/teamzenvyx/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 glass rounded-xl flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/10 transition-all"
            >
              <IconInstagram />
            </a>
            <a
              href="https://in.linkedin.com/company/teamzenvyx"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 glass rounded-xl flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/10 transition-all"
            >
              <IconLinkedIn />
            </a>
            <a
              href="https://github.com/GuptaParth2857"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 glass rounded-xl flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/10 transition-all"
            >
              <IconGithub />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}