
"use client";

import type { TimelineEvent, EducationEvent } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { TimelineItem } from "@/components/timeline/timeline-item";
import { EducationItem } from "@/components/timeline/education-item";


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
            if (item.category === "Education") {
              return <EducationItem key={item.id} item={item as EducationEvent} isLeft={index % 2 !== 0} />;
            }
            return <TimelineItem key={item.id} item={item} isLeft={index % 2 !== 0} />;
          })}
        </div>
      </div>
    </section>
  );
}

