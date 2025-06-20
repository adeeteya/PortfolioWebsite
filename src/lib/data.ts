
import type { LucideIcon } from 'lucide-react';
import { FileText } from 'lucide-react';

// Base interface for common properties
export interface TimelineEventBase {
  id: string;
  heading: string; // For Experience: Company Name; For Education: Institution Name; For Org/Vol: Org Name
  startDate: Date;
  endDate?: Date | null;
  location?: string;
  skills?: string[]; // For Experience: Tech skills; For Education: Relevant Coursework; For Org/Vol: Skills gained/used
  description?: string; // General description, bullet points, achievements
}

// Specific event types
export interface ExperienceEvent extends TimelineEventBase {
  category: "Experience";
  iconName: "Briefcase";
  subheading: string; // Role or Title
}

export interface EducationEvent extends TimelineEventBase {
  category: "Education";
  iconName: "GraduationCap";
  degree: string; // e.g., "Master of Science (MS)"
  fieldOfStudy: string; // e.g., "Computer Science"
  grade?: string; // e.g., "3.82/4.0" or "8.9/10"
}

export interface OrganizationEvent extends TimelineEventBase {
  category: "Organization";
  iconName: "Users";
  subheading: string; // Role or Title
}

export interface VolunteeringEvent extends TimelineEventBase {
  category: "Volunteering";
  iconName: "Heart";
  subheading: string; // Role or Activity
}

// Union type for all possible timeline events
export type TimelineEvent = ExperienceEvent | EducationEvent | OrganizationEvent | VolunteeringEvent;

const experienceEntries: ExperienceEvent[] = [
  {
    id: "exp1",
    category: "Experience",
    iconName: "Briefcase",
    heading: "Epic Plays",
    subheading: "Software Engineer",
    startDate: new Date(Date.UTC(2024, 6, 1)), // July is month 6 (0-indexed for Date.UTC)
    endDate: null, // Present
    location: "Remote (USA)",
    skills: ["Flutter", "Dart", "Firebase", "Clean Architecture", "Stripe", "RevenueCat", "Google Maps API", "Agile", "JIRA"],
    description: `As the Lead Flutter Developer at Epic Plays, I led the frontend engineering team in architecting and delivering a high-performance, cross-platform sports social media app. My role involved steering technical decisions, mentoring team members, and ensuring design fidelity, scalability, and product quality across the development lifecycle.

🔧 Technical Leadership & Architecture
🔹Led a team of Flutter developers; performed in-depth code reviews, managed merge conflicts, and enforced architecture principles.
🔹Migrated the codebase to Flutter 3 and implemented Clean Architecture, improving maintainability and modularity.
🔹Defined and enforced custom linting rules to drive code quality and cross-team consistency.
🔹Designed and implemented reusable UI components, themes, and global styles across all app modules.

🧑‍💻 Core Feature Development
🔹Multi-step onboarding and authentication using Firebase and custom Java Quarkus backend.
🔹In-app purchases and subscriptions using Stripe, RevenueCat, Apple App Store, and Google Play integration.
🔹Location-aware discover features using Google Maps API for personalized game and venue exploration.
🔹User profile and content creation features, including video uploads, highlights, and sports-specific metadata.

📱 UI/UX & Micro-Interactions
🔹Implemented rich animations, page transitions, and skeleton loaders to enhance visual feedback and usability.
🔹Refined multiple high-visibility screens such as Home, Discover, Game Listings, and Chat to match Figma specs with pixel-perfect accuracy.
🔹Setup app translations for multilingual support and environment-based flavoring (dev/staging/prod).
🔹Integrated Firebase Crashlytics and Analytics to capture runtime issues and user behavior metrics.

📊 Project Execution & Agile Development
🔹Executed over 300 JIRA tasks including stories, design fixes, bugs, and feature requests.
🔹Regularly refactored legacy code, updated APIs, and enhanced data caching and frontend state handling.
    `,
  },
  {
    id: "exp2",
    category: "Experience",
    iconName: "Briefcase",
    heading: "Kurero",
    subheading: "Flutter Developer",
    startDate: new Date(Date.UTC(2022, 7, 1)), // Aug
    endDate: new Date(Date.UTC(2022, 8, 1)),   // Sep
    location: "Remote",
    skills: ["Flutter", "Figma", "Web3", "Bitcoin SV", "QA Testing"],
    description: `🔹Developed multiple app screens and real-time communication features including video calls, chat, and typing indicators using Flutter and Figma, boosting user interaction.

🔹Integrated Bitcoin SV transactions and third-party Web3 APIs to enable seamless cryptocurrency operations.

🔹Conducted rigorous QA testing and resolved 50+ bugs, ensuring a stable and high-quality application experience.

🔹Collaborated in UI/UX implementation and contributed to cross-functional teamwork for rapid prototyping and feature delivery.
    `,
  },
  {
    id: "exp3",
    category: "Experience",
    iconName: "Briefcase",
    heading: "Axai",
    subheading: "Software Developer Intern",
    startDate: new Date(Date.UTC(2022, 5, 1)), // June
    endDate: new Date(Date.UTC(2022, 7, 1)),   // Aug
    location: "Remote (India)",
    skills: ["Flutter", "Firebase", "UPI Integration", "fl_charts", "Lottie", "Figma"],
    description: `🔹Contributed extensively to Gullak, a Flutter-based personal finance app, by developing and refining key product features across transaction management, home UI, and user authentication.

🔹Implemented UPI payment functionality using upi_india and created custom transaction filtering, detail views, and money transfer features, improving financial flow usability.

🔹Redesigned and optimized the home screen based on Figma prototypes, introducing interactive Gullak cards, animated charts using fl_charts, and shimmer loading effects.

🔹Built reusable components like snackbars, dialogs, and error screens with lottie, enhancing consistency and user experience across the app.

🔹Refactored large sections of legacy code, adopting cleaner architectural practices: reduced widget nesting, applied key modifiers, improved async handling, and enforced Flutter linting rules.

🔹Migrated the app to Flutter 3, updated all dependencies, and resolved critical UI and model bugs stemming from Firebase integration and font rendering issues.

🔹Enhanced onboarding and OTP-based authentication flow with better state management, navigation fixes, and timer-based resend features.

🔹Led the implementation of new screens for Terms, FAQs, Privacy Policy, and Notifications, along with modular UI elements like a custom Read More widget.
    `,
  },
];

const educationEntries: EducationEvent[] = [
  {
    id: "edu1",
    category: "Education",
    iconName: "GraduationCap",
    heading: "Purdue University Fort Wayne",
    degree: "Master of Science (MS)",
    fieldOfStudy: "Computer Science",
    grade: "3.82/4.0",
    startDate: new Date(Date.UTC(2022, 7, 1)), // Aug
    endDate: new Date(Date.UTC(2024, 4, 1)),   // May
    location: "Fort Wayne, IN, USA",
    skills: ["Data Structures", "Algorithms", "Machine Learning", "Web Development", "Artificial Intelligence", "Advanced Databases", "Software Engineering"],
    description: `Relevant Coursework: Advanced Web Applications, Database Systems, Algorithm Design & Analysis, Artificial Intelligence & Machine Learning, Software Engineering.
Key Projects:
- Developed a comprehensive e-commerce platform using Next.js, Stripe, and Supabase.
- Created a real-time collaborative task management application with Flutter and Firebase.
- Built a responsive personal portfolio website (this website!) showcasing projects and skills.
    `,
  },
  {
    id: "edu2",
    category: "Education",
    iconName: "GraduationCap",
    heading: "Visvesvaraya Technological University",
    degree: "Bachelor of Engineering (BE)",
    fieldOfStudy: "Computer Science",
    grade: "8.9/10 (Distinction)",
    startDate: new Date(Date.UTC(2018, 7, 1)), // Aug
    endDate: new Date(Date.UTC(2022, 6, 1)),   // Jul
    location: "Bengaluru, KA, India",
    skills: ["C++", "Java", "Python", "SQL", "Operating Systems", "Computer Networks", "Software Design"],
    description: `Relevant Coursework: Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks.
Final Year Project: Designed and implemented a "Smart Traffic Management System" using IoT and image processing.
    `,
  },
];

const volunteeringEntries: VolunteeringEvent[] = [
  {
    id: "vol1",
    category: "Volunteering",
    iconName: "Heart",
    heading: "Tech for Tomorrow Foundation",
    subheading: "Volunteer Web Developer",
    startDate: new Date(Date.UTC(2023, 0, 1)), // Jan
    endDate: new Date(Date.UTC(2023, 4, 1)),   // May
    location: "Remote",
    skills: ["React", "Next.js", "Tailwind CSS", "Contentful", "Accessibility (A11y)"],
    description: `Contributed to the development of a new website for a non-profit organization focused on providing tech education to underserved communities.
- Developed responsive UI components using React and Tailwind CSS based on Figma designs.
- Integrated a headless CMS (Contentful) for easy content management by non-technical staff.
- Ensured the website met WCAG 2.1 AA accessibility standards.
- Collaborated with a team of designers and developers in an agile environment.`,
  },
];

const organizationEntries: OrganizationEvent[] = [
  {
    id: "org1",
    category: "Organization",
    iconName: "Users",
    heading: "CS @ PFW (Computer Science Club)",
    subheading: "Vice President",
    startDate: new Date(Date.UTC(2023, 7, 1)), // Aug
    endDate: new Date(Date.UTC(2024, 4, 1)),   // May
    location: "Purdue University Fort Wayne",
    skills: ["Leadership", "Event Planning", "Public Speaking", "Team Coordination", "Networking"],
    description: `Served as Vice President for the Computer Science Club at Purdue University Fort Wayne.
- Organized and led weekly club meetings, workshops, and guest speaker events.
- Managed club communications, social media presence, and member recruitment efforts.
- Coordinated with university faculty and external organizations for collaborative events.
- Mentored junior members and fostered a supportive community for CS students.`,
  },
];


export const timelineEvents: TimelineEvent[] = [
  ...experienceEntries,
  ...educationEntries,
  ...volunteeringEntries,
  ...organizationEntries,
].sort((a, b) => {
  // Primary sort: endDate (nulls first, meaning "Present" comes before finished events)
  if (a.endDate === null && b.endDate !== null) return -1;
  if (a.endDate !== null && b.endDate === null) return 1;
  if (a.endDate === null && b.endDate === null) {
    // If both are "Present", sort by startDate descending
    return b.startDate.getTime() - a.startDate.getTime();
  }
  // If both have endDates, sort by endDate descending
  if (a.endDate && b.endDate) {
    const endDateComparison = b.endDate.getTime() - a.endDate.getTime();
    if (endDateComparison !== 0) return endDateComparison;
  }
  // Secondary sort: startDate descending (if endDates are the same or one/both are null and sorted as such)
  return b.startDate.getTime() - a.startDate.getTime();
});


export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/adeeteya",
  github: "https://github.com/adeeteya",
  email: "mailto:adeeteya@gmail.com",
  phone: "tel:+12603872299",
  resume: "/Aditya-Resume.pdf",
};

export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: "#hero", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#timeline", label: "Timeline" },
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


export interface ExternalLinkInfo {
  name: string;
  url: string;
  iconSlug?: string;
  IconComponent?: LucideIcon;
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
  { name: "Bento", url: "https://bento.me/adeeteya", iconSlug: "bento" },
  { name: "Read.cv", url: "https://read.cv/adeeteya", IconComponent: FileText },
];

