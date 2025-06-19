
import type { LucideIcon } from 'lucide-react';
import { Briefcase, ExternalLink as GenericLinkIcon } from 'lucide-react'; // Added GenericLinkIcon

export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: "#hero", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
];

export interface TechStackItem {
  name: string;
  Icon?: LucideIcon | string;
  color?: string;
}

export const techStack: TechStackItem[] = [
  { name: "Flutter", Icon: "flutter", color: "#02569B" },
  { name: "React", Icon: "react", color: "#61DAFB" },
  { name: "Spring", Icon: "spring", color: "#6DB33F" },
  { name: "Python", Icon: "python", color: "#3776AB" },
  { name: "C++", Icon: "cplusplus", color: "#00599C" },
  { name: "GitHub", Icon: "github" },
  { name: "Firebase", Icon: "firebase", color: "#DD2C00" },
  { name: "Node.js", Icon: "nodedotjs", color: "#5FA04E" },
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

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description?: string;
  Icon?: LucideIcon;
}

export const experienceTimeline: Experience[] = [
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
  linkedin: "https://www.linkedin.com/in/adeeteya",
  github: "https://github.com/adeeteya",
  email: "mailto:adeeteya@gmail.com",
  phone: "tel:+12603872299", // Added phone number
  resume: "/Aditya-Resume.pdf",
};

export interface ExternalLinkInfo {
  name: string;
  url: string;
  iconSlug?: string; // For simple-icons slug
  IconComponent?: LucideIcon; // For Lucide icons as fallback
}

export const externalLinks: ExternalLinkInfo[] = [
  { name: "GitHub", url: "https://github.com/adeeteya", iconSlug: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/adeeteya", iconSlug: "linkedin" },
  { name: "LeetCode", url: "https://leetcode.com/u/adeeteya/", iconSlug: "leetcode" },
  { name: "Google Play", url: "https://play.google.com/store/apps/dev?id=8553665149532707879", iconSlug: "googleplay" },
  { name: "X (Twitter)", url: "https://x.com/adeeteya", iconSlug: "x" },
  { name: "Medium", url: "https://medium.com/@adeeteya", iconSlug: "medium" },
  { name: "Instagram", url: "https://instagram.com/adeeteya", iconSlug: "instagram" },
  { name: "WhatsApp", url: "https://wa.me/+12603872299", iconSlug: "whatsapp" },
  { name: "Bluesky", url: "https://bsky.app/profile/adeeteya.bsky.social", iconSlug: "bluesky" },
  { name: "Mastodon", url: "https://mastodon.social/@adeeteya", iconSlug: "mastodon" },
  { name: "Facebook", url: "https://www.facebook.com/adeeteya", iconSlug: "facebook" },
  { name: "Snapchat", url: "https://www.snapchat.com/add/adityabolt", iconSlug: "snapchat" },
  { name: "Spotify", url: "https://open.spotify.com/user/adityabolt", iconSlug: "spotify" },
  { name: "Discord", url: "https://discordapp.com/users/401392104456060928", iconSlug: "discord" },
  { name: "Reddit", url: "https://www.reddit.com/user/adeeteya/", iconSlug: "reddit" },
  { name: "YouTube", url: "https://www.youtube.com/@adeeteya", iconSlug: "youtube" },
  { name: "Product Hunt", url: "https://www.producthunt.com/@adeeteya", iconSlug: "producthunt" },
  { name: "Telegram", url: "https://t.me/adeeteya", iconSlug: "telegram" },
  { name: "TikTok", url: "https://tiktok.com/adeeteya", iconSlug: "tiktok" },
  { name: "Substack", url: "https://adeeteya.substack.com/", iconSlug: "substack" },
  { name: "Threads", url: "https://www.threads.net/@adeeteya", iconSlug: "threads" },
  { name: "Dribbble", url: "https://dribbble.com/adeeteya", iconSlug: "dribbble" },
  { name: "Behance", url: "https://www.behance.net/adeeteya", iconSlug: "behance" },
  { name: "Figma", url: "https://www.figma.com/@adeeteya", iconSlug: "figma" },
  { name: "Twitch", url: "https://www.twitch.tv/adeeteya", iconSlug: "twitch" },
  { name: "Clubhouse", url: "https://clubhouse.com/@adeeteya", iconSlug: "clubhouse" },
  { name: "Pinterest", url: "https://www.pinterest.com/adeeteya/", iconSlug: "pinterest" },
  { name: "SoundCloud", url: "https://soundcloud.com/adeeteya", iconSlug: "soundcloud" },
  { name: "Patreon", url: "https://patreon.com/adeeteya", iconSlug: "patreon" },
  { name: "Buy Me a Coffee", url: "https://buymeacoffee.com/adeeteya", iconSlug: "buymeacoffee" },
  { name: "Goodreads", url: "https://goodreads.com/adeeteya", iconSlug: "goodreads" },
  { name: "Tumblr", url: "https://www.tumblr.com/blog/adeeteya", iconSlug: "tumblr" },
  { name: "Gumroad", url: "https://adeeteya.gumroad.com/", iconSlug: "gumroad" },
  { name: "Steam", url: "https://steamcommunity.com/id/adeeteya", iconSlug: "steam" },
  { name: "Calendly", url: "https://calendly.com/adeeteya", iconSlug: "calendly" },
  { name: "DeviantArt", url: "https://www.deviantart.com/adeeteya", iconSlug: "deviantart" },
  { name: "MyAnimeList", url: "https://myanimelist.net/profile/adeeteya", iconSlug: "myanimelist" },
  { name: "WakaTime", url: "https://wakatime.com/@adeeteya", iconSlug: "wakatime" },
  { name: "Dev.to", url: "https://dev.to/adeeteya", iconSlug: "devdotto" },
  { name: "Wonderful", url: "https://wonderful.dev/adeeteya", IconComponent: GenericLinkIcon },
  { name: "Bento", url: "https://bento.me/adeeteya", iconSlug: "bento" },
  { name: "Read.cv", url: "https://read.cv/adeeteya", IconComponent: GenericLinkIcon },
];
