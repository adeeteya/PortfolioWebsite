import type { LucideIcon } from "lucide-react";

export interface TimelineEventBase {
  id: string;
  startDate: Date;
  endDate?: Date | null;
  location?: string;
}

export interface Media {
  id: string;
  title: string;
  type: "image" | "document" | "website" | "presentation" | "video";
  url: string;
  thumbnailUrl?: string;
  description?: string;
}

export interface ExperienceEvent extends TimelineEventBase {
  company: string;
  title: string;
  skills?: string[];
  description?: string;
}

export interface EducationEvent extends TimelineEventBase {
  school: string;
  degree: string;
  fieldOfStudy: string;
  grade?: string;
  courses?: string[];
  media?: Media[];
}

export interface OrganizationEvent extends TimelineEventBase {
  name: string;
  position: string;
  description?: string;
}

export interface VolunteeringEvent extends TimelineEventBase {
  organization: string;
  role: string;
  cause?: string;
  description?: string;
}

export type TimelineEvent =
  | ExperienceEvent
  | EducationEvent
  | OrganizationEvent
  | VolunteeringEvent;

export function isExperienceEvent(
  event: TimelineEvent,
): event is ExperienceEvent {
  return "company" in event && "title" in event;
}

export function isEducationEvent(
  event: TimelineEvent,
): event is EducationEvent {
  return "school" in event && "degree" in event;
}

export function isOrganizationEvent(
  event: TimelineEvent,
): event is OrganizationEvent {
  return "name" in event && "position" in event;
}

export function isVolunteeringEvent(
  event: TimelineEvent,
): event is VolunteeringEvent {
  return "organization" in event && "role" in event && "cause" in event;
}

const experienceEntries: ExperienceEvent[] = [
  {
    id: "exp1",
    company: "Epic Plays",
    title: "Software Engineer",
    startDate: new Date(Date.UTC(2024, 7, 1)),
    endDate: null,
    location: "New York, United States",
    skills: [
      "Flutter",
      "Java",
      "PostgreSQL",
      "Firebase",
      "Figma",
      "CI/CD",
      "Google Cloud",
      "UI/UX",
      "Agile",
      "JIRA",
    ],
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
    company: "Kurero",
    title: "Flutter Developer",
    startDate: new Date(Date.UTC(2022, 8, 1)),
    endDate: new Date(Date.UTC(2022, 10, 1)),
    location: "London, United Kingdom",
    skills: [
      "Flutter",
      "Firebase",
      "Figma",
      "Web3",
      "Bitcoin SV",
      "QA Testing",
    ],
    description: `🔹Developed multiple app screens and real-time communication features including video calls, chat, and typing indicators using Flutter and Figma, boosting user interaction.

🔹Integrated Bitcoin SV transactions and third-party Web3 APIs to enable seamless cryptocurrency operations.

🔹Conducted rigorous QA testing and resolved 50+ bugs, ensuring a stable and high-quality application experience.

🔹Collaborated in UI/UX implementation and contributed to cross-functional teamwork for rapid prototyping and feature delivery.
    `,
  },
  {
    id: "exp3",
    company: "Axai",
    title: "Software Developer Intern",
    startDate: new Date(Date.UTC(2022, 6, 1)),
    endDate: new Date(Date.UTC(2022, 8, 1)),
    location: "Bengaluru, India",
    skills: [
      "Flutter",
      "Firebase",
      "UI/UX",
      "GitHub",
      "UPI Integration",
      "Figma",
    ],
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
    school: "Purdue University",
    degree: "Master of Science (MS)",
    fieldOfStudy: "Computer Science",
    grade: "4.0 Perfect GPA",
    startDate: new Date(Date.UTC(2023, 8, 1)),
    endDate: new Date(Date.UTC(2025, 5, 1)),
    location: "Indiana, USA",
    courses: [
      "Quantum Computing",
      "Natural Language Processing",
      "Cryptography and Network Security",
      "Algorithm Design Analysis and Implementation",
      "Operating Systems",
      "Software Engineering",
      "Heuristic Problem Solving",
      "Database Systems",
      "Web Development",
      "Low-Code No-Code and Rapid Prototyping ",
    ],
  },
  {
    id: "edu2",
    school: "SSN College of Engineering",
    degree: "Bachelor of Technology (BTech)",
    fieldOfStudy: "Information Technology",
    grade: "3.7 GPA",
    startDate: new Date(Date.UTC(2019, 8, 1)),
    endDate: new Date(Date.UTC(2023, 5, 1)),
    location: "Chennai, India",
    courses: [
      "Engineering Chemistry",
      "Communicative English",
      "Problem Solving and Programming in Python",
      "Programming in Python Lab",
      "Physics and Chemistry Lab",
      "Algebra and Calculus",
      "Engineering Physics",
      "Environmental Science",
      "Basic Electrical, Electronics and Measurement Engineering",
      "Technical English",
      "Design Thinking and Engineering Practices Lab",
      "Fundamentals of C Programming",
      "C Programming Lab",
      "Complex Functions and Laplace Transforms",
      "Physics for Information Science",
      "Engineering Graphics",
      "Digital Electronics",
      "Fundamentals of Data Structures",
      "Principles of Analog and Digital Communication",
      "Database Management Systems and Applications",
      "Computer Organization",
      "Programming and Data Structure Lab 1",
      "Database Management Systems and Applications Lab",
      "Discrete Mathematics",
      "Principles of Software Engineering",
      "Information Theory and Applications",
      "Microprocessors and Microcontrollers",
      "Advanced Data Structures",
      "Algorithm Design and Analysis",
      "Microprocessor and Microcontroller Lab",
      "Programming and Data Structures Lab 2",
      "Probability and Statistics",
      "Finite Automata Theory",
      "Principles of Operating Systems",
      "Computer Networks and its Applications",
      "Introduction to Digital Signal Processing",
      "Artificial Intelligence Concepts and Algorithms",
      "Software Design Lab",
      "Operating Systems Lab",
      "Distributed Computing",
      "Introduction to Internet of Things",
      "Interpersonal Skills/Listening and Speaking",
      "Principles of Compiler Design",
      "Web Programming",
      "Big Data Engineering",
      "Machine Leaming Fundamentals",
      "Web Programming Lab",
      "Interactive System Design",
      "Professional Communication Lab",
      "Professional Readiness for Innovation, Employability and Entrepreneurship",
      "Cloud Computing and Virtualization",
      "Network Security",
      "Management Principles and Practices",
      "Mobile Application Development Lab",
      "Developments and Operations (DevOps)",
      "Entrepreneurship",
      "Professional Ethics",
      "Project Work",
      "Soft Computing and its Applications",
    ],
  },
];

const volunteeringEntries: VolunteeringEvent[] = [
  {
    id: "vol1",
    organization: "Fluttercon",
    role: "Stage Manager",
    cause: "Flutter Conference",
    startDate: new Date(Date.UTC(2024, 9, 23)),
    endDate: new Date(Date.UTC(2024, 9, 26)),
    location: "New York City, USA",
    description: `🔹 Volunteered as a stage manager for multiple sessions and workshops at Fluttercon 2024, the largest Flutter conference globally.

🔹 Assisted with technical setup, speaker coordination, and time management to ensure smooth execution of sessions.

🔹 Supported workshops conducted by industry leaders, including:
  i) Felix Angelov (creator of Bloc) on integrating Shorebird for seamless app updates.
  ii) John Manning and Grey Faulkenberry on using the FHIR-FLI package to build secure, healthcare-focused Flutter apps.

🔹 Engaged directly with influential figures like Eric Seidel, who provided career guidance and feedback on my apps, and Angjelko Miloshevski, whose session on Custom Slivers enhanced my understanding of advanced layouts.

🔹 Networked with top Flutter companies including Pieces for Developers, Very Good Ventures, FlutterFlow, Rebel App Studio, Widgetbook, Codemagic, Serverpod, Shorebird, and Codemate.

🔹 Gained invaluable insights and new techniques to apply in my personal projects, while contributing to a vibrant, global developer community.
`,
  },
  {
    id: "vol2",
    organization: "Dean’s Envoy Program",
    role: "Student Ambassador",
    cause: "Education",
    startDate: new Date(Date.UTC(2024, 8, 1)),
    endDate: new Date(Date.UTC(2025, 5, 1)),
    location: "Purdue University",
    description: `As a Student Ambassador for the ETCS department, I proudly represented Purdue University at various campus and community events. I contributed over 20 hours of volunteering, engaging with prospective and current students, promoting academic programs, and supporting university outreach initiatives.

Key Contributions:
🔹 Helped organize and staff the ETCS Stall at the Kennametal Science Fair and the college picnic.

🔹 Completed youth training to work effectively with students and young individuals.

🔹 Volunteered at student housing career talks and conducted mock interviews and resume reviews with industry professionals.

🔹 Participated in Fall Campus Visit Day, networking with potential new students.

🔹 Served as a board game recommender at MastodonCon, a Fort Wayne board game community event.

🔹 Led campus tours for middle school students during the Wayne High School 3DE FWCS event, facilitating hands-on sessions in VR, Scratch programming, electrical circuits, and engineering workshops.

🔹 Instructed high school students in building electronic circuits during a High School Visit Event.

This role allowed me to grow as a communicator, mentor, and representative of the ETCS community.
`,
  },
];

const organizationEntries: OrganizationEvent[] = [
  {
    id: "org1",
    name: "Google Developer Student Club",
    position: "Committee Member",
    startDate: new Date(Date.UTC(2022, 8, 1)),
    endDate: new Date(Date.UTC(2023, 5, 1)),
    location: "SSN College of Engineering",
    description: `As a core member of the App Development team at GDSC SSN, I led and conducted a two-part workshop on Flutter app development.

🔹 Part 1 focused on introducing participants to the Dart programming language, building a strong foundation.

🔹 Part 2 was a hands-on live coding session where attendees built a basic calculator app alongside me.

I addressed live queries, provided mentorship throughout the session, and continued to guide students on Flutter development across the academic year.

This experience honed my abilities in technical teaching, real-time problem-solving, and community-driven mentoring
`,
  },
  {
    id: "org2",
    name: "SSN Coding Club",
    position: "Head of the Software Development Division",
    startDate: new Date(Date.UTC(2021, 8, 1)),
    endDate: new Date(Date.UTC(2023, 5, 1)),
    location: "SSN College of Engineering",
    description: `As the Head of the Software Development Division, I led strategic, technical, and operational initiatives to drive impactful learning experiences and community engagement in the club. My key contributions included:

Leadership & Team Management
🔹 Recruited and interviewed future committee members through a structured evaluation process.
🔹 Managed a 10-member core team, delegating responsibilities and ensuring smooth collaboration across sub-teams.

Strategic Planning & Sponsorship
🔹 Spearheaded budget planning and resource allocation for the division.
🔹 Secured a sponsorship from MOTORQ to host a CSS Battle event with 50+ participants and served as the lead judge for the competition.

Workshops & Technical Mentorship
🔹 Conducted a hands-on Flutter workshop for 100+ participants, mentoring them in building a fully functional BMI Calculator.
🔹 Led foundational workshops on Git & GitHub, and HTML/CSS Web Development, catering to diverse student experience levels.

Event Organization & Campus Engagement
🔹 Organized campus-wide technical events, coding competitions, and workshops, handling logistics, promotion, and execution.
🔹 Oversaw doubt-clearing sessions, live polling, and engagement strategies to maximize participation and learning impact.

Infrastructure & Open-Source Initiatives
🔹 Maintained and regularly updated both the official college website and the Coding Club’s website.
🔹 Led development and upkeep of open-source projects, including the Genuine Genie Bot, the club’s Discord automation tool.

Reporting & Analytics
🔹 Compiled and presented event turnout data, participant feedback, and engagement metrics to faculty supervisors and stakeholders.
`,
  },
  {
    id: "org3",
    name: "SSN Gaming Club",
    position: "Head of Technology",
    startDate: new Date(Date.UTC(2021, 9, 1)),
    endDate: new Date(Date.UTC(2023, 5, 1)),
    location: "SSN College of Engineering",
    description: `🔹 Served as the Tech Lead of the SSN Gaming Club, managing a team of three and conducting regular team meetings.

🔹 Collaborated with the college network department to set up custom network rules for unblocking/blocking gaming servers on campus Wi-Fi.

🔹 Oversaw and calculated power requirements for on-campus gaming events involving PS4 consoles and high-end gaming PCs.

🔹 Organized and created custom game servers for major events such as FIFA and Valorant tournaments.

🔹 Developed and maintained Discord bots for the club’s Discord channel to enhance community interaction.

🔹 Managed and organized the Discord server during Game Nights, ensuring smooth coordination and moderation.

🔹 Contributed to social media management, helping boost engagement through regular updates and interactions.

🔹 Conducted and organized community polls to gather member feedback and improve club activities.

🔹 Designed ID cards for team members using Figma, ensuring consistent visual identity.

🔹 Assisted in creating posters and social media graphics using Canva to promote club events and activities.
`,
  },
  {
    id: "org4",
    name: "SISHMUN 2018",
    position: "Head of Information Technology",
    startDate: new Date(Date.UTC(2018, 10, 1)),
    endDate: new Date(Date.UTC(2018, 10, 3)),
    location: "Sishya School",
    description: `🔹 Directed all technical operations for the 12th Annual SISHMUN, a large-scale academic simulation attended by over 700 delegates from 34 schools across Chennai, Coimbatore, and Pondicherry.

🔹 Managed deployment and real-time monitoring of AV systems across multiple committee rooms, ensuring seamless projector displays, microphones, and stage lighting during the opening ceremony, debates, and award distribution.

🔹 Coordinated with school facilities and logistics teams to establish reliable power infrastructure, including the distribution of extension cords and access to charging stations to support delegates' electronic devices throughout the 3-day event.

🔹 Oversaw setup and execution of digital polling systems for voting and resolution approvals within committees and the General Assembly.

🔹 Delivered rapid troubleshooting and on-site technical support to minimize disruption during high-stakes committee sessions, emergency simulations, and delegate presentations.

🔹 Collaborated with the Organizing Committee and Executive Board to align IT systems with event protocols, enabling smooth transitions between events including the entry procession, emergency crisis simulation, and awards ceremony.
`,
  },
];

export const journeyEvents: TimelineEvent[] = [
  ...experienceEntries,
  ...educationEntries,
  ...volunteeringEntries,
  ...organizationEntries,
].sort((a, b) => {
  const endDateA =
    a.endDate === null || a.endDate === undefined
      ? Infinity
      : (a.endDate as Date).getTime();
  const endDateB =
    b.endDate === null || b.endDate === undefined
      ? Infinity
      : (b.endDate as Date).getTime();

  if (endDateA !== endDateB) {
    return endDateB - endDateA;
  }
  // If end dates are the same (or both are ongoing), sort by start date
  return (b.startDate as Date).getTime() - (a.startDate as Date).getTime();
});

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/adeeteya",
  github: "https://github.com/adeeteya",
  email: "mailto:adeeteya@gmail.com",
  phone: "tel:+12603872299",
  resume: "/Aditya_Ramesh_Resume.pdf",
};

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
  imageUrl?: string | null;
  videoUrl?: string;
  videoFileName?: string;
  pdfUrl?: string;
  pdfFileName?: string;
  liveUrl?: string;
  repoUrl?: string;
  year: number;
}

export const projects: Project[] = [
  {
    id: "project1",
    title: "ClassiPod",
    description:
      "A local music player app designed to capture the nostalgic essence of the iconic iPod Classic.",
    technologies: ["Flutter", "Kotlin", "C++", "Linux", "Dart", "CI/CD"],
    videoFileName: "Classipod-promo.mp4",
    liveUrl: "https://adeeteya.github.io/Classipod/",
    repoUrl: "https://github.com/adeeteya/Classipod",
    year: 2024,
  },
  {
    id: "project2",
    title: "Bus Tracking System",
    description:
      "Two Bus Tracking Apps for Drivers/Users of SSN college of engineering",
    technologies: ["Flutter", "Firebase", "Google Maps", "GCP"],
    videoFileName: "Bus-Tracking-App-promo.mp4",
    repoUrl: "http://github.com/adeeteya/Ssn-bt",
    year: 2021,
  },
  {
    id: "project3",
    title: "Tennis Serve Analysis",
    description:
      "The Tennis Serve Analysis App is a mobile application designed to revolutionize the way tennis players analyze and improve their serves. Leveraging machine learning algorithms and computer vision techniques, the app provides users with personalized feedback of their serves.",
    technologies: [
      "Flutter",
      "Python",
      "Computer Vision",
      "TensorFlow",
      "Machine Learning",
    ],
    videoFileName: "Tennis-Serve-Analysis-promo.mp4",
    repoUrl: "https://github.com/adeeteya/Tennis-Serve-Analysis",
    year: 2023,
  },
  {
    id: "project4",
    title: "Timberr",
    description:
      "A fully functional Furniture App Clone made using Flutter, Supabase and Getx State Management.",
    technologies: ["Flutter", "Supabase", "PostgreSQL"],
    videoFileName: "Timberr-promo.mp4",
    repoUrl: "https://github.com/adeeteya/FlutterFurnitureApp",
    year: 2022,
  },
  {
    id: "project5",
    title: "Awake",
    description:
      "Awake is a customizable alarm application built with Flutter. Set repeating alarms, choose fun ways to dismiss them and fine‑tune every aspect of how they ring",
    technologies: ["Flutter", "Kotlin", "Dart"],
    videoFileName: "Awake-promo.mp4",
    repoUrl: "https://github.com/adeeteya/Awake-AlarmApp",
    year: 2025,
  },
  {
    id: "project6",
    title: "Markdown Editor",
    description:
      'It opens ".md" files directly from explorer, provides text styling options, effortless link addition, Light and Dark Theme Modes, Multiple View Modes.',
    technologies: ["Flutter", "Dart", "Kotlin", "Android"],
    videoFileName: "Markdown-Editor-promo.mp4",
    repoUrl: "https://github.com/adeeteya/FlutterMarkdownEditor",
    year: 2023,
  },
  {
    id: "project7",
    title: "Smart Plant Irrigation System",
    description:
      "An IoT-based automatic plant watering system that monitors soil moisture and waters plants as needed. The system includes a mobile app that enables remote monitoring and manual control of watering operations.",
    technologies: ["Arduino", "IoT", "C++", "Java", "Android", "Firebase"],
    videoFileName: "Smart-Plant-Watering-System-promo.mp4",
    repoUrl: "https://github.com/adeeteya/SmartPlantIrrigationSystem",
    year: 2021,
  },
  {
    id: "project8",
    title: "Hop On",
    description:
      "The project combines a physical rollable mat with LED lighting and sensors, providing a unique and interactive indoor gaming experience. The mobile app serves as the interface to control and enhance the gameplay.",
    technologies: ["IoT", "Arduino", "Java", "C++", "Firebase", "Android"],
    videoFileName: "Hop-On-promo.mp4",
    repoUrl: "https://github.com/adeeteya/Hopon",
    year: 2021,
  },
  {
    id: "project9",
    title: "Personal Finance Tracker",
    description:
      "Developed as part of the Nalaiya Thiran initiative by the Government of Tamil Nadu, India, in collaboration with IBM, this full-stack, containerized web application enables seamless tracking of personal income and expenses with a user-defined budget cycle.",
    technologies: [
      "Docker",
      "Kubernetes",
      "Flask",
      "React",
      "Python",
      "IBM Cloud",
      "Flutter",
    ],
    videoFileName: "Personal-Finance-Tracker-promo.mp4",
    year: 2022,
  },
  {
    id: "project10",
    title: "Sycon App",
    description:
      "This app is designed to enhance the ticketing experience for both users and organizers, ensuring a smooth and efficient process throughout SSN Sycon Event 2022",
    technologies: [
      "Flutter",
      "React.js",
      "Firebase",
      "HTML",
      "CSS",
      "Javascript",
    ],
    videoFileName: "Sycon-Ticketing-App-promo.mp4",
    repoUrl: "https://github.com/adeeteya/Sycon-Ticketing-App",
    year: 2022,
  },
  {
    id: "project11",
    title: "GistTerms",
    description:
      "Advanced Natural Language Processing (NLP) project designed to analyze Terms of Service (ToS) documents. It identifies and categorizes sentences based on their content and risk level",
    technologies: ["Python", "NLP", "Machine Learning"],
    pdfFileName: "Gist-Terms-Research-Paper.pdf",
    repoUrl: "https://github.com/adeeteya/CS-59000-NLP-Final-Project",
    year: 2024,
  },
  {
    id: "project12",
    title: "Easy Pong",
    description:
      "A classic Pong game built using Flutter and the Flame game engine! Easy Pong provides a smooth and engaging experience with modern UI and simple controls.",
    technologies: ["Flutter", "Flame Engine"],
    videoFileName: "Easy-Pong-promo.mp4",
    repoUrl: "https://github.com/adeeteya/EasyPong",
    year: 2024,
  },
  {
    id: "project13",
    title: "Font Gallery",
    description:
      "Font Gallery app showcases how different Font Families with their different variations (Style, Weight and Size) look. You could switch between light and dark modes and also compare different font families.",
    technologies: ["Flutter", "Dart"],
    videoFileName: "Font-Gallery-promo.mp4",
    repoUrl: "https://github.com/adeeteya/FontGallery",
    year: 2023,
  },
  {
    id: "project14",
    title: "Sneakerx",
    description: "A sneaker shopping store made using flutter",
    technologies: ["Flutter", "Firebase", "Dart"],
    videoFileName: "Sneakerx-promo.mp4",
    repoUrl: "https://github.com/adeeteya/sneakerx",
    year: 2021,
  },
  {
    id: "project15",
    title: "Todo List",
    description:
      "Todo List is a simple cross-platform Todo App Built using Flutter and Firebase, designed to keep you productive on Android, Web, and Windows. The app is responsive, follows Material3 guidelines and is rich with animations.",
    technologies: ["Flutter", "Firebase"],
    videoFileName: "Todo-List-promo.mp4",
    repoUrl: "https://github.com/adeeteya/FlutterTodoList",
    year: 2023,
  },
  {
    id: "project16",
    title: "Random Face Generator",
    description:
      "A flutter app to generate random faces. The Generated faces do not actually exist in real life.",
    technologies: ["Flutter", "Dart", "Python"],
    videoFileName: "Random-Face-Generator-promo.mp4",
    repoUrl: "https://github.com/adeeteya/Random-Face-Generator",
    year: 2022,
  },
  {
    id: "project17",
    title: "Digital Calculator",
    description:
      "A neumorphic themed digital calculator which has keyboard support (external bluetooth keyboard) and a few useful shortcuts for quick and easy access.",
    technologies: ["Flutter", "Dart"],
    videoFileName: "Digital-Calculator-promo.mp4",
    repoUrl: "https://github.com/adeeteya/DigitalCalculator",
    year: 2022,
  },
  {
    id: "project18",
    title: "Cupertino Height Picker",
    description:
      "A seamless Cupertino-style height picker widget for Flutter. Supports height selection in both centimeters (metric) and feet/inches (imperial).",
    technologies: ["Flutter", "Dart"],
    videoFileName: "Cupertino-Height-Picker-promo.mp4",
    repoUrl: "https://github.com/adeeteya/cupertino_height_picker",
    year: 2024,
  },
  {
    id: "project19",
    title: "Eventure",
    description:
      "Eventure is a modern Community Event Management Platform designed to bring people together through meaningful events and activities.",
    technologies: ["Flutter", "Firebase", "Flutter Flow"],
    pdfFileName: "Eventure-Project-Report.pdf",
    repoUrl: "https://github.com/adeeteya/Eventure",
    year: 2025,
  },
  {
    id: "project20",
    title: "SAA Chatbot",
    description:
      "SAA is an innovative, AI-powered chatbot designed to transform academic workflows for students and professors alike.",
    technologies: ["AI", "NLP", "Machine Learning"],
    pdfFileName: "SAA-Chatbot-Project-Report.pdf",
    repoUrl: "https://adeeteya.wixsite.com/pfw-chatbot",
    year: 2025,
  },
  {
    id: "project21",
    title: "Meta Music",
    description:
      "MetaMusic is a comprehensive open-source music database project aimed at creating a centralized platform for storing, organizing, and accessing music-related information.",
    technologies: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Tailwind CSS",
      "HTML5",
      "Cascading Style Sheets (CSS)",
      "React.js",
      "Python",
    ],
    pdfFileName: "Meta-Music-Project-Report.pdf",
    repoUrl: "https://github.com/adeeteya/MetaMusic",
    year: 2024,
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
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/adeeteya",
    iconSlug: "linkedin",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/adeeteya/",
    iconSlug: "leetcode",
  },
  {
    name: "Google Play",
    url: "https://play.google.com/store/apps/dev?id=8553665149532707879",
    iconSlug: "googleplay",
  },
  { name: "X (Twitter)", url: "https://x.com/adeeteya", iconSlug: "x" },
  { name: "Medium", url: "https://medium.com/@adeeteya", iconSlug: "medium" },
  {
    name: "Instagram",
    url: "https://instagram.com/adeeteya",
    iconSlug: "instagram",
  },
  { name: "WhatsApp", url: "https://wa.me/+12603872299", iconSlug: "whatsapp" },
  {
    name: "Bluesky",
    url: "https://bsky.app/profile/adeeteya.bsky.social",
    iconSlug: "bluesky",
  },
  {
    name: "Mastodon",
    url: "https://mastodon.social/@adeeteya",
    iconSlug: "mastodon",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/adeeteya",
    iconSlug: "facebook",
  },
  {
    name: "Snapchat",
    url: "https://www.snapchat.com/add/adityabolt",
    iconSlug: "snapchat",
  },
  {
    name: "Spotify",
    url: "https://open.spotify.com/user/adityabolt",
    iconSlug: "spotify",
  },
  {
    name: "Discord",
    url: "https://discordapp.com/users/401392104456060928",
    iconSlug: "discord",
  },
  {
    name: "Reddit",
    url: "https://www.reddit.com/user/adeeteya/",
    iconSlug: "reddit",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@adeeteya",
    iconSlug: "youtube",
  },
  {
    name: "Product Hunt",
    url: "https://www.producthunt.com/@adeeteya",
    iconSlug: "producthunt",
  },
  { name: "Telegram", url: "https://t.me/adeeteya", iconSlug: "telegram" },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@adeeteya",
    iconSlug: "tiktok",
  },
  {
    name: "Substack",
    url: "https://adeeteya.substack.com/",
    iconSlug: "substack",
  },
  {
    name: "Threads",
    url: "https://www.threads.net/@adeeteya",
    iconSlug: "threads",
  },
  {
    name: "Dribbble",
    url: "https://dribbble.com/adeeteya",
    iconSlug: "dribbble",
  },
  {
    name: "Behance",
    url: "https://www.behance.net/adeeteya",
    iconSlug: "behance",
  },
  { name: "Figma", url: "https://www.figma.com/@adeeteya", iconSlug: "figma" },
  { name: "Twitch", url: "https://www.twitch.tv/adeeteya", iconSlug: "twitch" },
  {
    name: "Clubhouse",
    url: "https://clubhouse.com/@adeeteya",
    iconSlug: "clubhouse",
  },
  {
    name: "Pinterest",
    url: "https://www.pinterest.com/adeeteya/",
    iconSlug: "pinterest",
  },
  {
    name: "SoundCloud",
    url: "https://soundcloud.com/adeeteya",
    iconSlug: "soundcloud",
  },
  { name: "Patreon", url: "https://patreon.com/adeeteya", iconSlug: "patreon" },
  {
    name: "Buy Me a Coffee",
    url: "https://buymeacoffee.com/adeeteya",
    iconSlug: "buymeacoffee",
  },
  {
    name: "Goodreads",
    url: "https://goodreads.com/adeeteya",
    iconSlug: "goodreads",
  },
  {
    name: "Tumblr",
    url: "https://www.tumblr.com/adeeteya",
    iconSlug: "tumblr",
  },
  {
    name: "Gumroad",
    url: "https://adeeteya.gumroad.com/",
    iconSlug: "gumroad",
  },
  {
    name: "Steam",
    url: "https://steamcommunity.com/id/adeeteya",
    iconSlug: "steam",
  },
  {
    name: "Calendly",
    url: "https://calendly.com/adeeteya",
    iconSlug: "calendly",
  },
  {
    name: "DeviantArt",
    url: "https://www.deviantart.com/adeeteya",
    iconSlug: "deviantart",
  },
  {
    name: "MyAnimeList",
    url: "https://myanimelist.net/profile/adeeteya",
    iconSlug: "myanimelist",
  },
  {
    name: "WakaTime",
    url: "https://wakatime.com/@adeeteya",
    iconSlug: "wakatime",
  },
  { name: "Dev.to", url: "https://dev.to/adeeteya", iconSlug: "devdotto" },
  { name: "Bento", url: "https://bento.me/adeeteya", iconSlug: "bento" },
];

export interface Award {
  title: string;
  issuer: string;
  year: number;
  icon?: "Trophy" | "GraduationCap" | "Code";
}

export const awards: Award[] = [
  {
    title: "Purdue Top 50 Student",
    issuer: "Purdue University",
    year: 2025,
    icon: "GraduationCap",
  },
  {
    title: "Finalist at Toycathon 2021",
    issuer: "Ministry of Education (India)",
    year: 2021,
    icon: "Code",
  },
  {
    title: "Top 25 - National Level Programming Contest",
    issuer: "Computer Society of India",
    year: 2020,
    icon: "Code",
  },
  {
    title: "Best Performance in ISC Computer Science",
    issuer: "Sishya School",
    year: 2019,
    icon: "GraduationCap",
  },
  {
    title: "XXI ASISC National Tennis Tournament Winner",
    issuer: "ASISC",
    year: 2017,
    icon: "Trophy",
  },
  {
    title: "Overall Individual Champion",
    issuer: "The Grove School",
    year: 2017,
    icon: "Trophy",
  },
];
