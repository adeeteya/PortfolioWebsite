
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { JourneySection } from "@/components/sections/journey-section";
import { journeyEvents } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <ProjectsSection />
        <JourneySection 
          id="journey" 
          title="My" 
          titleHighlight="Journey" 
          events={journeyEvents} 
        />
      </main>
      <Footer />
    </div>
  );
}
