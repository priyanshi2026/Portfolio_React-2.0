import {
  FaLinkedin, FaGithub, FaInstagram, FaEnvelope, FaJs, FaReact, FaHtml5,
  FaNodeJs, FaCommentDots, FaSitemap, FaPlug, FaSalesforce, FaBolt, FaBrain, FaLightbulb, FaSpider,
} from "react-icons/fa";
import {
  SiLeetcode, SiCplusplus, SiTailwindcss, SiMongodb, SiPostgresql, SiMysql,
  SiExpress, SiGooglegemini,
} from "react-icons/si";
import { RiOpenaiFill } from "react-icons/ri";

export const EMAIL = "priyanshitiwari.2026@gmail.com";

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/priyanshi-tiwari-087558327/", Icon: FaLinkedin },
  { name: "GitHub", href: "https://github.com/priyanshi2026", Icon: FaGithub },
  { name: "LeetCode", href: "https://leetcode.com/u/priyanshi_2026/", Icon: SiLeetcode },
  { name: "Instagram", href: "https://www.instagram.com/priiieee_4/", Icon: FaInstagram },
  { name: "Email", href: `mailto:${EMAIL}`, Icon: FaEnvelope },
];

export const roles = ["Full-Stack Developer", "Coding Mentor"];

// Each technology: icon, brand-style colour, and which projects/experience use it
export const tech = [
  { name: "JavaScript", Icon: FaJs, color: "#f7df1e" },
  { name: "C++", Icon: SiCplusplus, color: "#6fa8ff" },
  { name: "React", Icon: FaReact, color: "#61dafb" },
  { name: "HTML & CSS", Icon: FaHtml5, color: "#ff6b45" },
  { name: "Node.js", Icon: FaNodeJs, color: "#7ccf5a" },
  { name: "Express", Icon: SiExpress, color: "#d5d5df" },
  { name: "MongoDB", Icon: SiMongodb, color: "#4ccf6b" },
  { name: "MySQL", Icon: SiMysql, color: "#ffb454" },
  { name: "OpenAI API", Icon: RiOpenaiFill, color: "#4fd1a5" },
  { name: "Gemini API", Icon: SiGooglegemini, color: "#b69cff" },
  { name: "REST APIs", Icon: FaPlug, color: "#7ccf5a" },
  { name: "LWC", Icon: FaBolt, color: "#8ab4f8" },
  { name: "Prompt engineering", Icon: FaCommentDots, color: "#f27ab0" },
];

export const projects = [
  {
    when: "Jul 2026 – Present",
    title: "Nexora AI: A Multi-Agent SaaS Platform for Intelligent Knowledge Retrieval and Workflow Automation Using RAG and Generative AI",
    text: "A SaaS platform that answers questions from your own documents using RAG and generative AI. I built the React frontend and connected it to the REST APIs.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "pgvector", "Clerk", "Neon", "OpenAI API", "RAG"],
    Icon: FaBrain,
    gradient: "from-cyan-400 to-violet-500",
  },
  {
    when: "Dec 2026",
    title: "HintMate",
    text: "A coding mentor app that gives hints before solutions and runs voice-based DSA mock interviews.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "OpenAI API", "Web Speech API"],
    Icon: FaLightbulb,
    gradient: "from-amber-300 to-pink-500",
  },
  {
    when: "Nov 2024 – Jan 2025",
    title: "SpidyVerse",
    text: "A responsive, interactive Spider-Man themed web app with reusable UI components, built with HTML, CSS and JavaScript.",
    stack: ["HTML & CSS", "JavaScript"],
    Icon: FaSpider,
    gradient: "from-red-500 to-blue-600",
  },
];

export const experience = [
  {
    company: "SaaS AI Labs",
    role: "Developer",
    when: "Jun 2026 – Present",
    where: "On-site",
    text: "Developed 10+ REST APIs with Node.js, Express and MongoDB, including CRUD operations and authentication. Also worked with Salesforce Apex and LWC.",
    stack: ["React", "Node.js", "Express", "MongoDB", "REST APIs", "Salesforce Apex", "LWC"],
  },
  {
    company: "The SocialKash",
    role: "Frontend Developer Intern",
    when: "Sep 2025 – May 2026",
    where: "Remote",
    text: "Built responsive interfaces with HTML, CSS and JavaScript, including form validation, API integration and dynamic content.",
    stack: ["JavaScript", "HTML & CSS", "REST APIs"],
  },
];

// Answers used by the chat box when no backend is connected
export const quickAnswers = [
  ["What are your skills?", "JavaScript, C++, React, Node.js, Express, MongoDB, SQL, REST APIs and the OpenAI API."],
  ["Tell me about your experience", "I'm a Developer at SaaS AI Labs, and earlier I was a Frontend Developer Intern at The SocialKash."],
  ["Your DSA practice?", "I've solved more than 250 DSA questions in C++."],
  ["How can I contact you?", `Email me at ${EMAIL} or message me on LinkedIn.`],
];
