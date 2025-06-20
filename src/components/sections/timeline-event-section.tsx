
"use client";

import type { TimelineEvent } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Briefcase, GraduationCap, MapPin, Heart, Users, type LucideIcon } from "lucide-react";
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { enUS } from 'date-fns/locale';

interface TimelineEventSectionProps {
  id: string;
  title: string;
  titleHighlight: string;
  events: TimelineEvent[];
}

interface TimelineItemProps {
  item: TimelineEvent;
  isLeft: boolean;
}

const iconMap: { [key: string]: LucideIcon } = {
  Briefcase,
  GraduationCap,
  Heart,
  Users,
};

const MAX_DESCRIPTION_LENGTH = 500;

const formatDateRangeForClient = (startDateInput: Date | string, endDateInput?: Date | string | null): string => {
  // Props from server components arrive as strings, even if typed as Date
  const startDate = typeof startDateInput === 'string' ? new Date(startDateInput) : startDateInput;
  
  if (isNaN(startDate.valueOf())) {
    return 'Date loading...'; // Fallback for invalid start date
  }
  const startFormatted = format(startDate, 'MMM yyyy', { locale: enUS });

  if (endDateInput) {
    const endDate = typeof endDateInput === 'string' ? new Date(endDateInput) : endDateInput;
    if (endDate instanceof Date && !isNaN(endDate.valueOf())) {
      const endFormatted = format(endDate, 'MMM yyyy', { locale: enUS });
      return `${startFormatted} - ${endFormatted}`;
    }
  }
  return `${startFormatted} - Present`;
};


const TimelineItem: React.FC<TimelineItemProps> = ({ item, isLeft }) => {
  const [itemRef, isItemVisible] = useScrollAnimation<HTMLDivElement>({threshold: 0.3, triggerOnce: true});
  const Icon = item.iconName ? iconMap[item.iconName] : undefined;
  
  const [clientFormattedDate, setClientFormattedDate] = useState<string>('');

  useEffect(() => {
    // item.startDate and item.endDate are received as ISO strings from server props
    // Cast to string for new Date() parsing, as TS might think they are Date objects
    setClientFormattedDate(
      formatDateRangeForClient(item.startDate as unknown as string, item.endDate as unknown as (string | null | undefined))
    );
  }, [item.startDate, item.endDate]);

  const isDescriptionLong = item.description && item.description.length > MAX_DESCRIPTION_LENGTH;
  const displayDescriptionOnCard = item.description
    ? isDescriptionLong
      ? `${item.description.substring(0, MAX_DESCRIPTION_LENGTH)}...`
      : item.description
    : undefined;

  const datePlaceholder = <span className="opacity-0">Placeholder</span>; // Ensures same structure server/client initially

  return (
    <Dialog>
      <div ref={itemRef} className={cn("mb-8 flex justify-between items-center w-full", isLeft ? "flex-row-reverse" : "")}>
        <div className="order-1 w-5/12"></div>
        <div className={cn("z-20 flex items-center order-1 bg-primary shadow-xl w-12 h-12 rounded-full transform transition-all duration-500", isItemVisible ? "scale-100 opacity-100" : "scale-0 opacity-0")}>
          {Icon && <Icon className="mx-auto font-semibold text-lg text-primary-foreground w-6 h-6" />}
        </div>
        <DialogTrigger asChild>
          <Card className={cn(
            "order-1 rounded-lg shadow-xl w-5/12 px-6 py-4 transition-all duration-500 ease-out cursor-pointer hover:shadow-2xl hover:border-primary/50",
            isItemVisible ? "opacity-100" : "opacity-0",
            isLeft ? (isItemVisible ? "translate-x-0" : "-translate-x-10") : (isItemVisible ? "translate-x-0" : "translate-x-10")
          )}>
            <CardHeader className="p-0 mb-2">
              <CardTitle className="font-headline text-xl text-primary">{item.heading}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <h3 className="font-semibold text-md mb-1">{item.subheading}</h3>
              <p className="text-sm text-muted-foreground mb-1">
                {clientFormattedDate || datePlaceholder}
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
                  {item.skills.length > 5 && <Badge variant="outline" className="text-xs">...</Badge>}
                </div>
              )}
              {displayDescriptionOnCard && <CardDescription className="text-sm whitespace-pre-wrap">{displayDescriptionOnCard}</CardDescription>}
            </CardContent>
          </Card>
        </DialogTrigger>
    </div>
      <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="flex-shrink-0 p-6 pb-4 border-b">
          <DialogTitle className="font-headline text-2xl text-primary">{item.heading}</DialogTitle>
          <div className="text-left">
            <p className="text-lg font-semibold text-foreground">{item.subheading}</p>
            <p className="text-sm text-muted-foreground">
               {clientFormattedDate || 'Loading date...'}
            </p>
            {item.location && (
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <MapPin className="mr-1 h-3 w-3" />
                  {item.location}
                </div>
              )}
          </div>
        </DialogHeader>
        
        <div className="flex-grow min-h-0 mt-4">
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
          {events.map((item, index) => (
            <TimelineItem key={item.id} item={item} isLeft={index % 2 !== 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
