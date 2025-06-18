import type { LucideIcon } from 'lucide-react';
import { Smartphone, DatabaseZap, FileCode, Database, Coffee, Code2, Github, Linkedin, Mail, Briefcase } from 'lucide-react'; // Added Briefcase, removed GraduationCap

export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: "#hero", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" }, // Changed from Education
];

export interface TechStackItem {
  name: string;
  Icon?: LucideIcon | string; 
  color?: string; 
}

export const techStack: TechStackItem[] = [
  { name: "Flutter", Icon: Smartphone, color: "text-sky-500" },
  { name: "Firebase", Icon: DatabaseZap, color: "text-amber-500" },
  { name: "Next.js", Icon: FileCode, color: "text-neutral-500 dark:text-neutral-300" },
  { name: "Supabase", Icon: Database, color: "text-green-500" },
  { name: "Java", Icon: Coffee, color: "text-orange-600" },
  { name: "Python", Icon: Code2, color: "text-blue-500" },
  { name: "C++", Icon: "C++", color: "text-indigo-500" },
  { name: "Git", Icon: Github, color: "text-red-500" },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  liveUrl?: string;
  repoUrl?: string;
  videoUrl?: string;
}

export const projects: Project[] = [
  {
    id: "project1",
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform with Next.js and Stripe integration.",
    technologies: ["Next.js", "Stripe", "Tailwind CSS", "Supabase"],
    imageUrl: "https://placehold.co/1080x1920.png",
    videoUrl: "https://placehold.co/270x480.png?text=Project1+Recording",
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    id: "project2",
    title: "Task Management App",
    description: "A collaborative task management app built with Flutter and Firebase.",
    technologies: ["Flutter", "Firebase", "Dart"],
    imageUrl: "https://placehold.co/1080x1920.png",
    videoUrl: "https://placehold.co/270x480.png?text=Project2+Recording",
    liveUrl: "#",
  },
  {
    id: "project3",
    title: "AI Powered Chatbot",
    description: "Customer support chatbot using Python and NLP techniques.",
    technologies: ["Python", "Flask", "NLTK", "Docker"],
    imageUrl: "https://placehold.co/1080x1920.png",
    videoUrl: "https://placehold.co/270x480.png?text=Project3+Recording",
    repoUrl: "#",
  },
];

export interface Experience { // Renamed from Education
  id: string;
  company: string; // Renamed from institution
  role: string;    // Renamed from degree
  duration: string;
  description?: string;
  Icon?: LucideIcon;
}

export const experienceTimeline: Experience[] = [ // Renamed from educationTimeline
  {
    id: "exp1",
    company: "Tech Solutions Inc.",
    role: "Senior Software Engineer",
    duration: "Jan 2022 - Present",
    description: "Led development of a new microservices architecture, improving scalability by 40%. Mentored junior engineers and conducted code reviews. Collaborated with product teams to define new features.",
    Icon: Briefcase,
  },
  {
    id: "exp2",
    company: "Innovatech Ltd.",
    role: "Software Engineer",
    duration: "Jun 2020 - Dec 2021",
    description: "Developed and maintained web applications using React and Node.js. Contributed to UI/UX design and implementation. Participated in agile development cycles and sprint planning.",
    Icon: Briefcase,
  },
  {
    id: "exp3",
    company: "StartupX",
    role: "Junior Developer",
    duration: "May 2019 - May 2020",
    description: "Assisted in the development of a SaaS product, focusing on frontend tasks using Vue.js. Gained experience in version control and agile methodologies.",
    Icon: Briefcase,
  },
];

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/yourprofile",
  github: "https://github.com/yourprofile",
  email: "mailto:youremail@example.com",
  resume: "/path-to-your-resume.pdf", 
};
