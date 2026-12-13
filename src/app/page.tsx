import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { JourneySection } from "@/components/sections/journey-section";
import { socialLinks } from "@/lib/data";

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: "https://adeeteya.me/",
  mainEntity: {
    "@type": "Person",
    name: "Aditya Ramesh",
    jobTitle: "Senior Software Engineer",
    image: "https://adeeteya.me/aditya_professional.webp",
    sameAs: [socialLinks.github, socialLinks.linkedin],
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <JourneySection />
      </main>
      <Footer />
    </div>
  );
}
