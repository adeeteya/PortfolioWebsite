"use client";

import type {TimelineEvent} from "@/lib/data";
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


interface JourneySectionProps {
  id: string;
  title: string;
  titleHighlight: string;
  events: TimelineEvent[];
}

export function JourneySection({
  id,
  title,
  titleHighlight,
  events,
}: JourneySectionProps) {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section 
      id={id} 
      ref={ref} 
      className={cn(
        "relative py-16 md:py-24 bg-background", 
        isVisible ? "section-animate visible" : "section-animate"
      )}
    >
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(hsl(var(--foreground)/0.1)_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-16">
          {title} <span className="text-primary">{titleHighlight}</span>
        </h2>
        <div className="relative wrap overflow-hidden">
          {/* Animated Vertical Line */}
          <div
            className={cn(
              "absolute top-0 bottom-0 w-[2px] bg-primary/40 origin-top transition-transform duration-1000 ease-out",
              "left-6 transform-none", // Mobile: aligned left
              "md:left-1/2 md:-translate-x-1/2", // Desktop: centered
              isVisible ? "scale-y-100" : "scale-y-0"
            )}
          />
          {events.map((item, index) => {
            const isLeft = index % 2 !== 0; // For desktop staggering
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
