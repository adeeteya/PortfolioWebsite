import type { LucideIcon } from 'lucide-react';
import { Smartphone, DatabaseZap, FileCode, Database, Coffee, Code2, Github, Linkedin, Mail, Briefcase, GraduationCap, Lightbulb } from 'lucide-react';

export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: "#hero", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
];

export interface TechStackItem {
  name: string;
  Icon?: LucideIcon | string; // string for text based icons like 'C++'
  color?: string; // Optional color for the icon/text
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
  videoUrl?: string; // For screen recordings, placeholder for now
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

export interface Experience {
  id: string;
  company: string;
  title: string;
  duration: string;
  description: string[];
  logoUrl: string;
  Icon?: LucideIcon;
}

export const experiences: Experience[] = [
  {
    id: "exp1",
    company: "Tech Solutions Inc.",
    title: "Senior Software Engineer",
    duration: "Jan 2022 - Present",
    description: [
      "Led development of a new microservices architecture, improving scalability by 40%.",
      "Mentored junior engineers and conducted code reviews.",
      "Collaborated with product teams to define new features.",
    ],
    logoUrl: "https://placehold.co/100x100.png",
    Icon: Briefcase,
  },
  {
    id: "exp2",
    company: "Innovatech Ltd.",
    title: "Software Engineer",
    duration: "Jun 2020 - Dec 2021",
    description: [
      "Developed and maintained web applications using React and Node.js.",
      "Contributed to UI/UX design and implementation.",
      "Participated in agile development cycles and sprint planning.",
    ],
    logoUrl: "https://placehold.co/100x100.png",
    Icon: Lightbulb,
  },
];

export interface Education {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  description?: string;
  Icon?: LucideIcon;
}

export const educationTimeline: Education[] = [
  {
    id: "edu1",
    institution: "University of Technology",
    degree: "M.S. in Computer Science",
    duration: "2018 - 2020",
    description: "Specialized in Machine Learning and Artificial Intelligence.",
    Icon: GraduationCap,
  },
  {
    id: "edu2",
    institution: "State College",
    degree: "B.S. in Software Engineering",
    duration: "2014 - 2018",
    description: "Graduated with honors, focusing on software development principles.",
    Icon: GraduationCap,
  },
];

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/yourprofile",
  github: "https://github.com/yourprofile",
  email: "mailto:youremail@example.com",
  resume: "/path-to-your-resume.pdf", // Replace with actual path or link
};
