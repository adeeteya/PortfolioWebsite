"use client";

import type { ExperienceEvent } from "@/lib/data";
import { CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Briefcase, MapPin } from "lucide-react";

interface ExperienceItemProps {
  item: ExperienceEvent;
  isLeft: boolean;
}

const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const fullDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

function formatExperienceDate(date: Date) {
  // Month-only entries use the first day of the month as a placeholder.
  return (date.getUTCDate() === 1 ? monthYear : fullDate).format(date);
}

export const ExperienceItem: React.FC<ExperienceItemProps> = ({ item, isLeft }) => {
  const [itemRef, isItemVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.3, triggerOnce: true });

  const dateRange = `${formatExperienceDate(item.startDate)} - ${item.endDate ? formatExperienceDate(item.endDate) : 'Present'}`;
  const preview = item.description?.split('\n\n', 1)[0];

  const cardContent = (
    <>
      <CardHeader className="p-0 mb-2">
        <CardTitle className="font-headline text-xl text-primary dark:text-accent">{item.company}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <h3 className="font-semibold text-md mb-1">{item.title}</h3>
        <p className="text-sm text-muted-foreground mb-1">
          {dateRange} · {item.employmentType}
        </p>
        {item.location && (
          <div className="flex items-center text-xs text-muted-foreground mb-2">
            <MapPin className="mr-1 h-3 w-3" />
            {item.location}
          </div>
        )}
        {item.skills && item.skills.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {item.skills.slice(0, 5).map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
            ))}
          </div>
        )}
        {preview && <CardDescription className="text-sm">{preview}</CardDescription>}
        {preview !== item.description && (
          <span className="mt-2 block text-sm font-medium text-primary dark:text-accent">View details</span>
        )}
      </CardContent>
    </>
  );

  return (
    <Dialog>
      <div
        ref={itemRef}
        className={cn(
          "mb-8 flex w-full relative items-start justify-between"
        )}
      >
        {/* Desktop Left Slot (Card or Spacer) */}
        <div
          className={cn(
            "hidden md:block w-[calc(50%-40px)] shrink-0",
            isLeft ? "order-1" : "order-3"
          )}
        >
          {isLeft && (
            <DialogTrigger asChild>
              <button className={cn(
                "rounded-lg border bg-card text-card-foreground shadow-sm text-left",
                "w-full px-6 py-4 transition-all duration-500 ease-out cursor-pointer hover:shadow-2xl hover:border-primary/50 hover:skew-x-2",
                isItemVisible ? "opacity-100 md:translate-x-0" : "opacity-0 md:-translate-x-10"
              )}>
                {cardContent}
              </button>
            </DialogTrigger>
          )}
        </div>

        {/* Icon - Absolutely Positioned for both mobile and desktop */}
        <div className={cn(
          "z-20 flex items-center justify-center bg-primary shadow-xl w-12 h-12 rounded-full transform transition-all duration-500",
          "absolute left-0 top-2", // Mobile: Icon on the left, its center aligns with main bar at left-6
          "md:absolute md:left-1/2 md:-translate-x-1/2 md:top-1/2 md:-translate-y-1/2", // Desktop: Icon centered on the main bar
          isItemVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
        )}
        >
          <Briefcase className="mx-auto font-semibold text-lg text-primary-foreground w-6 h-6" />
        </div>

        {/* Desktop Right Slot (Card or Spacer) */}
        <div
          className={cn(
            "hidden md:block w-[calc(50%-40px)] shrink-0",
            !isLeft ? "order-3" : "order-1"
          )}
        >
          {!isLeft && (
            <DialogTrigger asChild>
              <button className={cn(
                "rounded-lg border bg-card text-card-foreground shadow-sm text-left",
                "w-full px-6 py-4 transition-all duration-500 ease-out cursor-pointer hover:shadow-2xl hover:border-primary/50 hover:-skew-x-2",
                isItemVisible ? "opacity-100 md:translate-x-0" : "opacity-0 md:translate-x-10"
              )}>
                {cardContent}
              </button>
            </DialogTrigger>
          )}
        </div>

        {/* Mobile Card Slot (always on the right of the icon) */}
        <div className="order-1 grow ml-16 md:hidden"> {/* Increased margin for mobile */}
          <DialogTrigger asChild>
            <button className={cn(
              "rounded-lg border bg-card text-card-foreground shadow-sm text-left",
              "w-full px-6 py-4 transition-all duration-500 ease-out cursor-pointer hover:shadow-2xl hover:border-primary/50 hover:-skew-x-2",
              isItemVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            )}>
              {cardContent}
            </button>
          </DialogTrigger>
        </div>
      </div>

      <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="flex-shrink-0 p-6 pb-4 border-b">
          <DialogTitle className="font-headline text-2xl text-primary dark:text-accent">{item.company}</DialogTitle>
          <div className="text-left">
            <p className="text-lg font-semibold text-foreground">{item.title}</p>
            <p className="text-sm text-muted-foreground">
              {dateRange} · {item.employmentType}
            </p>
            {item.location && (
              <div className="flex items-center text-xs text-muted-foreground mt-1">
                <MapPin className="mr-1 h-3 w-3" />
                {item.location}
              </div>
            )}
          </div>
        </DialogHeader>

        <div className="flex-grow min-h-0 overflow-y-auto">
          <ScrollArea className="h-full w-full">
            <div className="px-6 pb-6">
              {item.skills && item.skills.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold text-md mb-2 text-foreground">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
              )}
              {item.description && (
                <div>
                  <h4 className="font-semibold text-md mb-2 text-foreground">Description</h4>
                  <p className="text-sm whitespace-pre-wrap text-foreground/90">
                    {item.description}
                  </p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
};
