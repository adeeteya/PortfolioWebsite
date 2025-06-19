
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { TimelineEventSection } from "@/components/sections/timeline-event-section";
import { timelineEvents } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <ProjectsSection />
        <TimelineEventSection 
          id="timeline" 
          title="My" 
          titleHighlight="Timeline" 
          events={timelineEvents} 
        />
      </main>
      <Footer />
    </div>
  );
}
