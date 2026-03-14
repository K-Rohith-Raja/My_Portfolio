import React from "react";
import { useEffect, useRef, useState } from "react";


/* ─────────────────────────────────────────
   TYPES
───────────────────────────────────────── */
interface Skill {
  icon: string;
  category: string;
  name: string;
  tags: string[];
}

interface ExperienceItem {
  company: string;
  period: string;
  role: string;
  bullets: string[];
}

interface Achievement {
  icon: string;
  title: string;
  desc: string;
}

interface ContactItem {
  icon: string;
  label: string;
  value: string;
  href: string | null;
}

interface FormState {
  name: string;
  email: string;
  message: string;
}

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const NAV_LINKS: string[] = ["Skills", "Experience", "Projects", "Achievements", "Contact"];

const SKILLS: Skill[] = [
  {
    icon: "📱",
    category: "",
    name: "Mobile Development",
    tags: ["React Native", "Expo", "EAS Build", "OTA Updates", "Push Notifications", "Navigation","Axios"],
  },
  {
    icon: "⚛️",
    category: "",
    name: "Frontend & Web",
    tags: ["ReactJS", "JavaScript ES6+", "Redux Toolkit", "Context API", "HTML5", "CSS3"],
  },
  {
    icon: "☕",
    category: "",
    name: "Backend & APIs",
    tags: ["Java", "Spring Boot", "REST API", "JWT Auth", "Microservices"],
  },
  {
    icon: "🗄️",
    category: "",
    name: "Database & Tools",
    tags: ["MySQL", "AsyncStorage", "Git & GitHub", "Postman", "VS Code","Reactotron","Spring Tool Suite"],
  },
];

const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Cyepro Solutions",
    period: "Jan 2024 – April 2026",
    role: "Java Full-Stack Developer  ·  React Native · Expo · Spring Boot · MySQL",
    bullets: [
      "Built an end-to-end CRM platform for automobile dealerships managing inventory, sales leads, customer follow-ups, and after-sales service",
      "Built highly reusable modular UI components, reducing development effort for new features by 25–30%",
      "Implemented Redux Toolkit + AsyncStorage for predictable state management and local data persistence",
      "Integrated REST APIs using Fetch with error handling, retry logic, and JWT token-based authentication",
      "Designed scalable navigation architecture using Stack and Bottom Tab navigators ensuring smooth transitions",
      "Optimized re-renders using React.memo, useCallback, and useMemo, improving UI responsiveness on key screens",
      "Built push notification workflows (Expo) to alert sales teams on follow-ups and deadlines",
      "Delivered OTA updates + EAS Build pipelines enabling faster deployments without App Store approvals",
      "Leveraged Spring Boot backend with layered architecture to build secure APIs integrated into React Native UI",
      "Collaborated closely with QA, design, and product in Agile sprints, contributing to feature planning",
    ],
  },
];

const PROJECT_FEATURES: string[] = [
  "Redux Toolkit + AsyncStorage for session persistence and offline-first data caching",
  "Push notification system for follow-ups, reminders, and time-sensitive sales alerts",
  "JWT-secured Spring Boot APIs with full error recovery and retry logic",
  "Scalable Stack + Bottom Tab navigation architecture for easy feature expansion",
  "Reusable modular screens reducing onboarding time for new features by 30%",
  "OTA + EAS Build CI/CD enabling zero-downtime instant production deployments",
];

const PROJECT_STACK: string[] = [
  "React Native", "Expo", "Redux Toolkit", "Spring Boot",
  "Java", "MySQL", "JWT", "AsyncStorage", "EAS Build", "REST API",
];

const ACHIEVEMENTS: Achievement[] = [
  { icon: "🚀", title: "Full CRM Platform Shipped", desc: "Built a complete automobile dealership CRM from scratch using React Native + Spring Boot" },
  { icon: "⚡", title: "30% Dev Effort Reduced", desc: "Designed reusable component architecture that significantly cut development time for new features" },
  { icon: "📲", title: "Push Notification System", desc: "Built Expo-based notification workflows that improved sales team engagement and follow-up rates" },
  { icon: "🔐", title: "Secure API Architecture", desc: "Implemented JWT authentication with robust error handling and retry logic across all API flows" },
  { icon: "🧠", title: "Performance Optimized UI", desc: "Applied React.memo, useCallback, and useMemo to eliminate re-renders on critical screens" },
  { icon: "🏗️", title: "OTA + EAS CI/CD Pipeline", desc: "Delivered over-the-air update workflows enabling instant production releases without app store delays" },
];

const CONTACT_ITEMS: ContactItem[] = [
  { icon: "✉️", label: "Email", value: "kengurirohithraja@gmail.com", href: "mailto:kengurirohithraja@gmail.com" },
  { icon: "💼", label: "Linkedin", value: "rohith-raja-15036a245", href: "https://linkedin.com/in/rohith-raja-15036a245" },
  { icon: "📞", label: "Phone", value: "+91 8977255265", href: "tel:+918977255265" },
  { icon: "📍", label: "Location", value: "Telangana, India", href: null },
];

const STATS = [
  { num: "2+", label: "Years Experience" },
  { num: "30%", label: "Dev Effort Reduced" },
  { num: "1", label: "Enterprise CRM Shipped" },
  { num: "10+", label: "Technologies Mastered" },
];

/* ─────────────────────────────────────────
   STYLES
───────────────────────────────────────── */
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Fira+Code:wght@400;500&display=swap');

  :root {
    --bg: #060b14;
    --surface: #0d1a2b;
    --surface2: #112036;
    --accent: #00d4ff;
    --accent2: #7b61ff;
    --text: #e2eeff;
    --muted: #7a95b8;
    --border: rgba(0,212,255,0.15);
    --glow: rgba(0,212,255,0.08);
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }

  .pf-root {
    background: var(--bg);
    color: var(--text);
    font-family: 'Space Grotesk', sans-serif;
    overflow-x: hidden;
    line-height: 1.6;
    position: relative;
    min-height: 100vh;
  }

  .pf-root::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
    z-index: 1;
    pointer-events: none;
  }

  .pf-canvas {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    z-index: 0;
    pointer-events: none;
  }

  .pf-page { position: relative; z-index: 2; }

  /* NAV */
  .pf-nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    padding: 18px 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    background: rgba(6,11,20,0.85);
    // border-bottom: 1px solid var(--border);
    z-index: 100;
  }
  .pf-nav-logo {
    font-family: 'Fira Code', monospace;
    font-size: 18px;
    color: var(--accent);
    letter-spacing: -0.5px;
    text-decoration: none;
  }
  .pf-nav-logo span { color: var(--muted); }
  .pf-nav-links { display: flex; gap: 32px; list-style: none; }
  .pf-nav-link {
    color: var(--muted);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.5px;
    transition: color 0.2s;
    position: relative;
    background: none;
    border: none;
    font-family: 'Space Grotesk', sans-serif;
    cursor: pointer;
    padding: 0;
  }
  .pf-nav-link::after {
    content: '';
    position: absolute;
    bottom: -4px; left: 0;
    width: 0; height: 1.5px;
    background: var(--accent);
    transition: width 0.3s;
  }
  .pf-nav-link:hover, .pf-nav-link.active { color: var(--accent); }
  .pf-nav-link:hover::after, .pf-nav-link.active::after { width: 100%; }
  .pf-nav-cta {
    padding: 8px 20px;
    background: transparent;
    color: var(--accent);
    // border: 1.5px solid var(--border);
    border-radius: 8px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
  }
  .pf-nav-cta:hover { background: var(--glow); border-color: var(--accent); }

  /* SECTIONS */
  .pf-section {
    // padding: 100px 60px;
    // max-width: 1100px;
    // margin: 0 auto;
    padding: 100px 80px;
    width: 100%;
  }
  .pf-section-label {
    font-family: 'Fira Code', monospace;
    font-size: 12px;
    color: var(--accent);
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-bottom: 12px;
  }
  .pf-section-title {
    font-size: clamp(30px, 4vw, 44px);
    font-weight: 700;
    letter-spacing: -1.5px;
      color: var(--accent);
    margin-bottom: 16px;
    line-height: 1.1;
  }
  .pf-section-sub { color: var(--muted); font-size: 16px; max-width: 500px; line-height: 1.7; }
  .pf-section-header { margin-bottom: 56px; }

  /* HERO */
  .pf-hero {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 120px 80px 80px;
    width: 100%;
    // max-width: 1100px;
    // margin: 0 auto;
  }
  .pf-hero-tag {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 16px;
    border: 1px solid var(--border);
    border-radius: 100px;
    font-family: 'Fira Code', monospace;
    font-size: 12px;
    color: var(--accent);
    margin-bottom: 32px;
    background: var(--glow);
    width: fit-content;
  }
  .pf-hero-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--accent);
    animation: pfPulse 2s infinite;
  }
  @keyframes pfPulse {
    0%,100% { opacity:1; transform:scale(1); }
    50% { opacity:0.4; transform:scale(0.8); }
  }
  .pf-hero-name {
    font-size: clamp(52px, 8vw, 96px);
    font-weight: 700;
    line-height: 1.0;
    letter-spacing: -3px;
    margin-bottom: 8px;
  }
  .pf-hero-first { color: var(--text); display: block; }
  .pf-hero-last {
    display: block;
    background: linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .pf-hero-role { font-size: 20px; color: var(--muted); margin-bottom: 24px; }
  .pf-hero-desc { font-size: 17px; color: #8fa8c8; max-width: 560px; line-height: 1.8; margin-bottom: 48px; }
  .pf-hero-cta { display: flex; gap: 16px; flex-wrap: wrap; }
  .pf-btn-primary {
    padding: 14px 32px;
    background: var(--accent);
    color: #000;
    border: none;
    border-radius: 8px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .pf-btn-primary:hover { background: #22e8ff; transform: translateY(-2px); box-shadow: 0 8px 28px rgba(0,212,255,0.4); }
  .pf-btn-outline {
    padding: 14px 32px;
    background: transparent;
    color: var(--accent);
    border: 1.5px solid var(--border);
    border-radius: 8px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .pf-btn-outline:hover { background: var(--glow); border-color: var(--accent); transform: translateY(-2px); }
  .pf-hero-stats {
    display: flex; gap: 56px;
    margin-top: 72px; padding-top: 48px;
    border-top: 1px solid var(--border);
    flex-wrap: wrap;
  }
  .pf-stat-num { font-size: 38px; font-weight: 700; color: var(--accent); font-family: 'Fira Code', monospace; line-height: 1; }
  .pf-stat-label { font-size: 13px; color: var(--muted); margin-top: 6px; }

  /* SKILLS */
  .pf-skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
  .pf-skill-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 28px;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }
  .pf-skill-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; width: 100%; height: 3px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    opacity: 0;
    transition: opacity 0.3s;
  }
  .pf-skill-card:hover { border-color: rgba(0,212,255,0.35); background: var(--surface2); transform: translateY(-5px); box-shadow: 0 16px 40px rgba(0,212,255,0.08); }
  .pf-skill-card:hover::before { opacity: 1; }
  .pf-skill-icon { width: 46px; height: 46px; border-radius: 12px; background: var(--glow); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 22px; margin-bottom: 18px; }
  .pf-skill-category { font-size: 11px; color: var(--accent); font-family: 'Fira Code', monospace; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 6px; }
  .pf-skill-name { font-size: 17px; font-weight: 600; margin-bottom: 16px; color: var(--text); }
  .pf-skill-tags { display: flex; flex-wrap: wrap; gap: 7px; }
  .pf-tag { padding: 4px 11px; background: rgba(0,212,255,0.06); border: 1px solid rgba(0,212,255,0.15); border-radius: 100px; font-size: 12px; color: var(--muted); font-family: 'Fira Code', monospace; }

  /* EXPERIENCE */
  .pf-timeline { position: relative; padding-left: 36px; }
  .pf-timeline::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 1px; background: linear-gradient(180deg, var(--accent) 0%, var(--accent2) 60%, transparent 100%); }
  .pf-exp-item { position: relative; margin-bottom: 56px; }
  .pf-exp-item::before { content: ''; position: absolute; left: -41px; top: 6px; width: 10px; height: 10px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 16px rgba(0,212,255,0.6); }
  .pf-exp-meta { display: flex; align-items: center; gap: 16px; margin-bottom: 6px; flex-wrap: wrap; }
  .pf-exp-company { font-size: 20px; font-weight: 700; color: var(--text); }
  .pf-exp-badge { padding: 4px 14px; background: rgba(0,212,255,0.08); border: 1px solid var(--border); border-radius: 100px; font-size: 12px; color: var(--accent); font-family: 'Fira Code', monospace; }
  .pf-exp-role { font-size: 14px; color: var(--muted); margin-bottom: 20px; font-family: 'Fira Code', monospace; }
  .pf-exp-bullets { list-style: none; }
  .pf-exp-bullet { padding: 10px 0 10px 22px; font-size: 15px; color: #8fa8c8; position: relative; border-bottom: 1px solid rgba(255,255,255,0.03); line-height: 1.6; }
  .pf-exp-bullet:last-child { border-bottom: none; }
  .pf-exp-bullet::before { content: '▸'; position: absolute; left: 0; color: var(--accent); font-size: 11px; top: 12px; }

  /* PROJECT */
  .pf-project-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 18px;
    padding: 44px;
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;
  }
  .pf-project-card::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 85% 15%, rgba(0,212,255,0.06) 0%, transparent 55%),
                radial-gradient(circle at 15% 85%, rgba(123,97,255,0.04) 0%, transparent 50%);
    pointer-events: none;
  }
  .pf-project-card:hover { border-color: rgba(0,212,255,0.3); transform: translateY(-4px); box-shadow: 0 24px 56px rgba(0,0,0,0.5); }
  .pf-project-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; flex-wrap: wrap; gap: 12px; }
  .pf-project-title { font-size: 28px; font-weight: 700; letter-spacing: -0.5px; color: var(--text); }
  .pf-project-status { padding: 5px 14px; background: rgba(0,212,255,0.08); border: 1px solid var(--border); border-radius: 100px; font-family: 'Fira Code', monospace; font-size: 12px; color: var(--accent); display: flex; align-items: center; gap: 6px; }
  .pf-status-dot { width: 6px; height: 6px; border-radius: 50%; background: #00ff88; animation: pfPulse 2s infinite; }
  .pf-project-sub { font-size: 14px; color: var(--accent); font-family: 'Fira Code', monospace; margin-bottom: 20px; }
  .pf-project-desc { color: #8fa8c8; font-size: 16px; line-height: 1.8; margin-bottom: 32px; max-width: 720px; }
  .pf-project-features { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 36px; }
  .pf-feat { display: flex; align-items: flex-start; gap: 12px; font-size: 14px; color: var(--muted); line-height: 1.5; }
  .pf-feat-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); margin-top: 5px; flex-shrink: 0; }
  .pf-project-stack { display: flex; flex-wrap: wrap; gap: 9px; }
  .pf-stack-tag { padding: 6px 15px; background: rgba(123,97,255,0.08); border: 1px solid rgba(123,97,255,0.22); border-radius: 6px; font-size: 13px; color: #b4a8ff; font-family: 'Fira Code', monospace; transition: all 0.2s; }
  .pf-stack-tag:hover { background: rgba(123,97,255,0.16); border-color: rgba(123,97,255,0.4); }

  /* ACHIEVEMENTS */
  .pf-ach-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 16px; }
  .pf-ach-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 22px 24px; display: flex; align-items: flex-start; gap: 16px; transition: all 0.25s ease; }
  .pf-ach-card:hover { border-color: rgba(0,212,255,0.3); background: var(--surface2); transform: translateX(5px); box-shadow: -4px 0 20px rgba(0,212,255,0.06); }
  .pf-ach-icon { font-size: 22px; flex-shrink: 0; width: 46px; height: 46px; display: flex; align-items: center; justify-content: center; background: var(--glow); border: 1px solid var(--border); border-radius: 11px; }
  .pf-ach-title { color: var(--text); font-weight: 600; font-size: 15px; display: block; margin-bottom: 3px; }
  .pf-ach-desc { font-size: 14px; color: #8fa8c8; line-height: 1.6; }

  /* CONTACT */
  .pf-contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: start; }
  .pf-contact-desc { color: #8fa8c8; font-size: 16px; line-height: 1.8; margin-bottom: 36px; }
  .pf-contact-links { display: flex; flex-direction: column; gap: 12px; }
  .pf-contact-link { display: flex; align-items: center; gap: 14px; padding: 16px 20px; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; text-decoration: none; transition: all 0.2s ease; }
  .pf-contact-link:hover { border-color: rgba(0,212,255,0.35); background: var(--surface2); transform: translateX(4px); }
  .pf-contact-icon { width: 38px; height: 38px; background: var(--glow); border: 1px solid var(--border); border-radius: 9px; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
  .pf-contact-label { font-size: 11px; color: var(--muted); font-family: 'Fira Code', monospace; margin-bottom: 2px; }
  .pf-contact-value { font-size: 14px; color: var(--text); font-weight: 500; }
  .pf-form-area { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 36px; }
  .pf-form-title { font-size: 18px; font-weight: 600; margin-bottom: 24px; color: var(--text); }
  .pf-form-group { margin-bottom: 20px; }
  .pf-form-label { font-size: 12px; color: var(--muted); display: block; margin-bottom: 8px; font-family: 'Fira Code', monospace; letter-spacing: 1px; }
  .pf-input, .pf-textarea {
    width: 100%;
    background: #060b14;
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 12px 16px;
    color: var(--text);
    font-family: 'Space Grotesk', sans-serif;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    resize: none;
  }
  .pf-input:focus, .pf-textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(0,212,255,0.08); }
  .pf-input::placeholder, .pf-textarea::placeholder { color: #3a5070; }
  .pf-textarea { height: 110px; }
  .pf-btn-full { width: 100%; justify-content: center; }

  /* FOOTER */
  .pf-footer { text-align: center; padding: 48px 60px; border-top: 1px solid var(--border); color: var(--muted); font-size: 14px; font-family: 'Fira Code', monospace; }
  .pf-footer-sub { margin-top: 10px; font-size: 12px; color: #2a4060; }

  /* FADE IN */
  .pf-fade { opacity: 0; transform: translateY(28px); transition: opacity 0.65s ease, transform 0.65s ease; }
  .pf-fade.pf-visible { opacity: 1; transform: translateY(0); }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    .pf-nav { 
      padding: 16px 16px;
      position: relative;
      z-index: 100;
    }
    .pf-nav-links { 
      gap: 16px;
      overflow-x: auto;
      flex-wrap: nowrap;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;
    }
    .pf-nav-links::-webkit-scrollbar {
      display: none;
    }
    .pf-nav-links { -ms-overflow-style: none; scrollbar-width: none; }
    .pf-nav-link { white-space: nowrap; flex-shrink: 0; }
    .pf-nav-cta { display: none; }
    .pf-section { padding: 60px 16px; }
    .pf-hero { padding: 100px 16px 60px; }
    .pf-hero-stats { gap: 24px; margin-top: 40px; }
    .pf-project-features { grid-template-columns: 1fr; }
    .pf-contact-grid { grid-template-columns: 1fr; gap: 40px; }
    .pf-project-card { padding: 24px; }
    .pf-hero-desc { font-size: 15px; }
    .pf-form-area { padding: 24px; }
  }
  @media (max-width: 600px) {
    .pf-hero-name { 
      letter-spacing: -2px; 
      font-size: clamp(36px, 8vw, 56px);
    }
    .pf-nav { padding: 14px 12px; }
    .pf-nav-links { gap: 12px; }
    .pf-nav-link { font-size: 13px; }
    .pf-ach-grid { grid-template-columns: 1fr; }
    .pf-skills-grid { grid-template-columns: 1fr; }
    .pf-hero-stats { gap: 16px; flex-wrap: wrap; }
    .pf-stat-num { font-size: 28px; }
    .pf-stat-label { font-size: 12px; }
    .pf-hero-cta { flex-direction: column; }
    .pf-btn-primary, .pf-btn-outline { width: 100%; justify-content: center; }
    .pf-section-title { font-size: clamp(24px, 5vw, 32px); }
    .pf-project-header { flex-direction: column; }
    .pf-project-title { font-size: 20px; }
  }
`;

/* ─────────────────────────────────────────
   APP
───────────────────────────────────────── */
export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeSection, setActiveSection] = useState<string>("");
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* ── Particle canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;
    const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
    let animId: number;

      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // Reduce connection distance on mobile
        // const connectionDist = window.innerWidth < 768 ? 80 : 110;
      };
    resize();
    window.addEventListener("resize", resize);

    class Particle {
      x: number = 0;
      y: number = 0;
      vx: number = 0;
      vy: number = 0;
      size: number = 0;
      alpha: number = 0;
      decay: number = 0;

      constructor(init = false) { this.reset(init); }

      reset(init: boolean) {
        this.x = Math.random() * canvas.width;
        this.y = init ? Math.random() * canvas.height : canvas.height + 10;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = -(Math.random() * 0.5 + 0.1);
        this.size = Math.random() * 1.5 + 0.4;
        this.alpha = Math.random() * 0.5 + 0.1;
        this.decay = Math.random() * 0.0008 + 0.0003;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
        if (this.alpha <= 0 || this.y < -10) this.reset(false);
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${this.alpha})`;
        ctx.fill();
      }
    }

    const particleCount = window.innerWidth < 768 ? 60 : 130;
    const particles: Particle[] = Array.from({ length: particleCount }, () => new Particle(true));

    const isMobile = window.innerWidth < 768;
    const connectionDist = isMobile ? 80 : 110;

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < connectionDist) {
            const a = Math.min(particles[i].alpha, particles[j].alpha) * (1 - d / 200) * 0.35;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,212,255,${a})`;
            ctx.lineWidth = isMobile ? 0.3 : 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  /* ── Scroll fade-in ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add("pf-visible"), idx * 80);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".pf-fade").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* ── Active nav on scroll ── */
  useEffect(() => {
    const handler = () => {
      const sections = document.querySelectorAll<HTMLElement>("section[id]");
      let current = "";
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  /* ── Contact form submit ── */
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill in all fields");
      return;
    }
    setIsSubmitting(true);
    const subject = encodeURIComponent("Portfolio Inquiry" + (form.name ? " from " + form.name : ""));
    const body = encodeURIComponent(
      (form.name ? "Name: " + form.name + "\n" : "") +
      (form.email ? "Email: " + form.email + "\n\n" : "") +
      form.message
    );
    window.location.href = `mailto:kengurirohithraja@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setForm({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <>
      <style>{STYLES}</style>

      <div className="pf-root">
        <canvas ref={canvasRef} className="pf-canvas" />

        <div className="pf-page">

          {/* ── NAVBAR ── */}
          <nav className="pf-nav">
            {/* <a href="#hero" className="pf-nav-logo"><span>~/</span>rohith</a> */}
            <ul className="pf-nav-links">
              {NAV_LINKS.map(link => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className={`pf-nav-link${activeSection === link.toLowerCase() ? " active" : ""}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <a href="mailto:kengurirohithraja@gmail.com" className="pf-nav-cta">Hire Me →</a>
          </nav>

          {/* ── HERO ── */}
          <section id="hero" className="pf-hero">
            <div className="pf-hero-tag">
              <div className="pf-hero-dot" />
              Available for opportunities
            </div>
            <div className="pf-hero-name">
              <span className="pf-hero-first">Kenguri</span>
              <span className="pf-hero-last">Rohith Raja</span>
            </div>
            <div className="pf-hero-role">React Native &amp; Java Full Stack Developer</div>
            <p className="pf-hero-desc">
              2+ years crafting scalable cross-platform mobile apps and enterprise CRM solutions.
              Specializing in React Native, Spring Boot, and performance-first architecture.
            </p>
            <div className="pf-hero-cta">
              <a href="#projects" className="pf-btn-primary">View Projects →</a>
              <a href="mailto:kengurirohithraja@gmail.com" className="pf-btn-outline">Get in Touch</a>
            </div>
            <div className="pf-hero-stats">
              {STATS.map(s => (
                <div key={s.label}>
                  <div className="pf-stat-num">{s.num}</div>
                  <div className="pf-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ── SKILLS ── */}
          <section id="skills" className="pf-section">
            <div className="pf-section-header pf-fade">

              <h2 className="pf-section-title">Technical Skills</h2>
              <p className="pf-section-sub">Full-stack mobile and web development expertise across the modern technology stack.</p>
            </div>
            <div className="pf-skills-grid">
              {SKILLS.map(s => (
                <div className="pf-skill-card pf-fade" key={s.name}>
                  <div className="pf-skill-icon">{s.icon}</div>
                  <div className="pf-skill-category">{s.category}</div>
                  <div className="pf-skill-name">{s.name}</div>
                  <div className="pf-skill-tags">
                    {s.tags.map(t => <span className="pf-tag" key={t}>{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── EXPERIENCE ── */}
          <section id="experience" className="pf-section">
            <div className="pf-section-header pf-fade">
              {/* <div className="pf-section-label">// work history</div> */}
              <h2 className="pf-section-title">Experience</h2>
              <p className="pf-section-sub">Building production-grade software in Agile environments.</p>
            </div>
            <div className="pf-timeline">
              {EXPERIENCE.map(exp => (
                <div className="pf-exp-item pf-fade" key={exp.company}>
                  <div className="pf-exp-meta">
                    <span className="pf-exp-company">{exp.company}</span>
                    <span className="pf-exp-badge">{exp.period}</span>
                  </div>
                  <div className="pf-exp-role">{exp.role}</div>
                  <ul className="pf-exp-bullets">
                    {exp.bullets.map((b, i) => (
                      <li className="pf-exp-bullet" key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ── PROJECTS ── */}
          <section id="projects" className="pf-section">
            <div className="pf-section-header pf-fade">
              <div className="pf-section-label"></div>
              <h2 className="pf-section-title">Projects</h2>
              <p className="pf-section-sub">Production applications built for real business impact.</p>
            </div>
            <div className="pf-project-card pf-fade">
              <div className="pf-project-header">
                <div className="pf-project-title">Automobile CRM Mobile App</div>
                <div className="pf-project-status">
                  <div className="pf-status-dot" /> Live in Production
                </div>
              </div>
              <div className="pf-project-sub">React Native + Spring Boot &nbsp;·&nbsp; Jan 2024 – April 2026</div>
              <p className="pf-project-desc">
                Cross-platform dealership CRM application enabling lead tracking, customer interaction
                management, inventory oversight, and sales workflow automation. Built with a focus on
                real-time notifications, offline resilience, and seamless deployment cycles.
              </p>
              <div className="pf-project-features">
                {PROJECT_FEATURES.map((f, i) => (
                  <div className="pf-feat" key={i}>
                    <div className="pf-feat-dot" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <div className="pf-project-stack">
                {PROJECT_STACK.map(t => <span className="pf-stack-tag" key={t}>{t}</span>)}
              </div>
            </div>
          </section>

          {/* ── ACHIEVEMENTS ── */}
          <section id="achievements" className="pf-section">
            <div className="pf-section-header pf-fade">
              <div className="pf-section-label"></div>
              <h2 className="pf-section-title">Key Achievements</h2>
              <p className="pf-section-sub">Measurable results delivered in production environments.</p>
            </div>
            <div className="pf-ach-grid">
              {ACHIEVEMENTS.map(a => (
                <div className="pf-ach-card pf-fade" key={a.title}>
                  <div className="pf-ach-icon">{a.icon}</div>
                  <div>
                    <span className="pf-ach-title">{a.title}</span>
                    <span className="pf-ach-desc">{a.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── CONTACT ── */}
          <section id="contact" className="pf-section">
            <div className="pf-section-header pf-fade">
              {/* <div className="pf-section-label">// get in touch</div> */}
              <h2 className="pf-section-title">Contact</h2>
            </div>
            <div className="pf-contact-grid pf-fade">

              <div>
                <p className="pf-contact-desc">
                  Open to full-time roles, freelance projects, and interesting collaborations.
                  Based in Telangana, India — available for remote and on-site opportunities.
                  I typically respond within 24 hours.
                </p>
                <div className="pf-contact-links">
                  {CONTACT_ITEMS.map(c => (
                    <a
                      key={c.label}
                      className="pf-contact-link"
                      href={c.href ?? undefined}
                      target={c.href?.startsWith("http") ? "_blank" : undefined}
                      rel={c.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      <div className="pf-contact-icon">{c.icon}</div>
                      <div>
                        <div className="pf-contact-label">{c.label}</div>
                        <div className="pf-contact-value">{c.value}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="pf-form-area">
                <div className="pf-form-title">Send a Message</div>
                <form onSubmit={handleSend}>
                  <div className="pf-form-group">
                    {/* <label className="pf-form-label">// your name</label> */}
                    <input
                      className="pf-input"
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    />
                  </div>
                  <div className="pf-form-group">
                    {/* <label className="pf-form-label">// your email</label> */}
                    <input
                      className="pf-input"
                      type="email"
                      placeholder="john@company.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    />
                  </div>
                  <div className="pf-form-group">
                    {/* <label className="pf-form-label">// message</label> */}
                    <textarea
                      className="pf-textarea"
                      placeholder="Tell me about the opportunity..."
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    />
                  </div>
                  <button type="submit" className="pf-btn-primary pf-btn-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send Message →"}
                  </button>
                </form>
              </div>

            </div>
          </section>

          {/* ── FOOTER ── */}
          <footer className="pf-footer">
            <div>Designed &amp; built by Rohith Raja &nbsp;·&nbsp; © 2026</div>
            <div className="pf-footer-sub">React Native Developer &nbsp;·&nbsp; Telangana, India</div>
          </footer>

        </div>
      </div>
    </>
  );
}

