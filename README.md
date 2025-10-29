# Aditya's Developer Portfolio

![Portfolio Screenshot](https://raw.githubusercontent.com/adeeteya/Portfolio/main/assets/portfolio-screenshot.png)

Welcome to the repository for my personal developer portfolio! This project is a modern, interactive, and fully responsive website designed to showcase my skills, projects, and professional journey as a software engineer.

**Live Demo:** [**adeeteya.me**](https://adeeteya.me/)

---

## ✨ Features

- **Interactive & Animated UI**: Built with GSAP, Framer Motion, and custom CSS animations to create an engaging user experience, including an orbiting skills section, a 3D tilting profile card, and fluid cursor effects.
- **Fully Responsive Design**: A seamless experience across all devices, from mobile phones to desktop monitors.
- **Light & Dark Mode**: A sleek theme toggle allows users to switch between light and dark themes, with styles managed via Tailwind CSS and CSS variables.
- **Dynamic Content Sections**:
  - **Hero Section**: An eye-catching introduction with animated text and an interactive orbiting skills sphere.
  - **About Me**: A creative bento-style grid showcasing my location, skills, and honors.
  - **Projects Section**: An interactive display of my work, with video/PDF previews that activate on hover.
  - **Journey Timeline**: A chronological and filterable timeline detailing my professional experience, education, and volunteering activities.
- **Performance Optimized**: Built with Next.js App Router for server-side rendering and optimized for fast load times, with lazy loading for offscreen images and components.
- **Firebase Integration**: Utilizes Firebase Storage to host and serve my resume and other project assets, with Firebase Analytics for tracking page views.

---

## 🚀 Tech Stack

This portfolio is built with a modern, production-ready tech stack:

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Animation**:
  - [GSAP (GreenSock Animation Platform)](https://gsap.com/)
  - [Framer Motion](https://www.framer.com/motion/)
- **Backend & Hosting**:
  - [Firebase](https://firebase.google.com/) (Storage, Analytics)
  - Deployed on [Vercel](https://vercel.com/)

---

## 🛠️ Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (v18.x or later recommended)
- npm or yarn

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/adeeteya/Portfolio.git
    cd Portfolio
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Set up environment variables:**

    This project uses Firebase for hosting assets. To connect to your own Firebase project, you'll need to create a `.env.local` file in the root directory and add your Firebase configuration.

    The configuration can be found in `src/lib/firebase.ts`. You can replace the placeholder values there or use an environment file.

4.  **Run the development server:**
    ```sh
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🤝 Contributing

This is a personal portfolio, but I'm always open to feedback and suggestions! If you have any ideas for improvement, feel free to open an issue.

---

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.

---

## 🙏 Acknowledgements

A big thank you to the creators and maintainers of the open-source libraries and tools that made this project possible.
