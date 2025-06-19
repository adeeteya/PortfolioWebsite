
"use client";

import { experienceTimeline, Experience } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import type { LucideIcon } from 'lucide-react';

interface TimelineItemProps {
  item: Experience;
  isLeft: boolean;
}

const MAX_DESCRIPTION_LENGTH = 400;

const TimelineItem: React.FC<TimelineItemProps> = ({ item, isLeft }) => {
  const [itemRef, isItemVisible] = useScrollAnimation<HTMLDivElement>({threshold: 0.3, triggerOnce: true});
  const Icon = item.Icon as LucideIcon | undefined;

  const displayDescription = item.description 
    ? item.description.length > MAX_DESCRIPTION_LENGTH 
      ? `${item.description.substring(0, MAX_DESCRIPTION_LENGTH)}...`
      : item.description
    : undefined;

  return (
    <div ref={itemRef} className={cn("mb-8 flex justify-between items-center w-full", isLeft ? "flex-row-reverse" : "")}>
      <div className="order-1 w-5/12"></div>
      <div className={cn("z-20 flex items-center order-1 bg-primary shadow-xl w-12 h-12 rounded-full transform transition-all duration-500", isItemVisible ? "scale-100 opacity-100" : "scale-0 opacity-0")}>
        {Icon && <Icon className="mx-auto font-semibold text-lg text-primary-foreground w-6 h-6" />}
      </div>
      <Card className={cn(
        "order-1 rounded-lg shadow-xl w-5/12 px-6 py-4 transition-all duration-500 ease-out",
        isItemVisible ? "opacity-100" : "opacity-0",
        isLeft ? (isItemVisible ? "translate-x-0" : "-translate-x-10") : (isItemVisible ? "translate-x-0" : "translate-x-10")
      )}>
        <CardHeader className="p-0 mb-2">
          <CardTitle className="font-headline text-xl text-primary">{item.company}</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <h3 className="font-semibold text-md mb-1">{item.role}</h3>
          <p className="text-sm text-muted-foreground mb-2">{item.duration}</p>
          {displayDescription && <CardDescription className="text-sm whitespace-pre-wrap">{displayDescription}</CardDescription>}
        </CardContent>
      </Card>
    </div>
  );
};

export function ExperienceSection() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="experience" ref={ref} className={cn("py-16 md:py-24 bg-background", isVisible ? "section-animate visible" : "section-animate")}>
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-16">
          My <span className="text-primary">Experience</span>
        </h2>
        <div className="relative wrap overflow-hidden">
          <div className="border-2-2 absolute border-opacity-20 border-primary/50 h-full border" style={{ left: '50%' }}></div>
          {experienceTimeline.map((item, index) => (
            <TimelineItem key={item.id} item={item} isLeft={index % 2 !== 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
