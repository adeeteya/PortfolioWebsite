
"use client";

import type { 
  TimelineEvent, 
  EducationEvent, 
  VolunteeringEvent, 
  OrganizationEvent, 
  ExperienceEvent 
} from "@/lib/data";
import { 
  isEducationEvent, 
  isVolunteeringEvent, 
  isOrganizationEvent, 
  isExperienceEvent 
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { ExperienceItem } from "@/components/timeline/experience-item";
import { EducationItem } from "@/components/timeline/education-item";
import { VolunteeringItem } from "@/components/timeline/volunteering-item";
import { OrganizationItem } from "@/components/timeline/organization-item";


interface TimelineEventSectionProps {
  id: string;
  title: string;
  titleHighlight: string;
  events: TimelineEvent[];
}

export function TimelineEventSection({
  id,
  title,
  titleHighlight,
  events,
}: TimelineEventSectionProps) {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id={id} ref={ref} className={cn("py-16 md:py-24 bg-background", isVisible ? "section-animate visible" : "section-animate")}>
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-16">
          {title} <span className="text-primary">{titleHighlight}</span>
        </h2>
        <div className="relative wrap overflow-hidden">
          <div className="border-2-2 absolute border-opacity-20 border-primary/50 h-full border" style={{ left: '50%' }}></div>
          {events.map((item, index) => {
            const isLeft = index % 2 !== 0;
            if (isEducationEvent(item)) {
              return <EducationItem key={item.id} item={item} isLeft={isLeft} />;
            }
            if (isVolunteeringEvent(item)) {
              return <VolunteeringItem key={item.id} item={item} isLeft={isLeft} />;
            }
            if (isOrganizationEvent(item)) {
              return <OrganizationItem key={item.id} item={item} isLeft={isLeft} />;
            }
            if (isExperienceEvent(item)) {
              return <ExperienceItem key={item.id} item={item} isLeft={isLeft} />;
            }
            // Fallback or render nothing if type is unknown
            return null; 
          })}
        </div>
      </div>
    </section>
  );
}
