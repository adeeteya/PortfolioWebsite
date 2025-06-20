
"use client";

import type { EducationEvent } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { GraduationCap, MapPin, Award } from "lucide-react";
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { enUS } from 'date-fns/locale';

interface EducationItemProps {
  item: EducationEvent;
  isLeft: boolean;
}

const formatDateRangeForClient = (startDateInput: Date | string, endDateInput?: Date | string | null): string => {
  const startDate = typeof startDateInput === 'string' ? new Date(startDateInput) : startDateInput;
  
  if (isNaN(startDate.valueOf())) {
    return 'Date loading...';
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

export const EducationItem: React.FC<EducationItemProps> = ({ item, isLeft }) => {
  const [itemRef, isItemVisible] = useScrollAnimation<HTMLDivElement>({threshold: 0.3, triggerOnce: true});
  
  const [clientFormattedDate, setClientFormattedDate] = useState<string>('');

  useEffect(() => {
    setClientFormattedDate(
      formatDateRangeForClient(item.startDate as unknown as string, item.endDate as unknown as (string | null | undefined))
    );
  }, [item.startDate, item.endDate]);

  const datePlaceholder = <span className="opacity-0">Placeholder</span>;

  return (
    <Dialog>
      <div ref={itemRef} className={cn("mb-8 flex justify-between items-center w-full", isLeft ? "flex-row-reverse" : "")}>
        <div className="order-1 w-5/12"></div>
        <div className={cn("z-20 flex items-center order-1 bg-primary shadow-xl w-12 h-12 rounded-full transform transition-all duration-500", isItemVisible ? "scale-100 opacity-100" : "scale-0 opacity-0")}>
          <GraduationCap className="mx-auto font-semibold text-lg text-primary-foreground w-6 h-6" />
        </div>
        <DialogTrigger asChild>
          <Card className={cn(
            "order-1 rounded-lg shadow-xl w-5/12 px-6 py-4 transition-all duration-500 ease-out cursor-pointer hover:shadow-2xl hover:border-primary/50",
            isItemVisible ? "opacity-100" : "opacity-0",
            isLeft ? (isItemVisible ? "translate-x-0" : "-translate-x-10") : (isItemVisible ? "translate-x-0" : "translate-x-10")
          )}>
            <CardHeader className="p-0 mb-2">
              <CardTitle className="font-headline text-xl text-primary">{item.school}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <h3 className="font-semibold text-md mb-1">{item.degree}, {item.fieldOfStudy}</h3>
              <p className="text-sm text-muted-foreground mb-1">
                {clientFormattedDate || datePlaceholder}
              </p>
              {item.location && (
                <div className="flex items-center text-xs text-muted-foreground mb-1">
                  <MapPin className="mr-1 h-3 w-3" />
                  {item.location}
                </div>
              )}
              {item.grade && (
                <div className="flex items-center text-xs text-muted-foreground mb-2">
                  <Award className="mr-1 h-3 w-3" />
                  Grade: {item.grade}
                </div>
              )}
            </CardContent>
          </Card>
        </DialogTrigger>
    </div>
      <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="flex-shrink-0 p-6 pb-4 border-b">
          <DialogTitle className="font-headline text-2xl text-primary">{item.school}</DialogTitle>
          <div className="text-left mt-1">
            <p className="text-lg font-semibold text-foreground">{item.degree}</p>
            <p className="text-md text-foreground/90">{item.fieldOfStudy}</p>
            <p className="text-sm text-muted-foreground mt-1">
               {clientFormattedDate || 'Loading date...'}
            </p>
            {item.location && (
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <MapPin className="mr-1 h-3 w-3" />
                  {item.location}
                </div>
              )}
             {item.grade && (
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <Award className="mr-1 h-3 w-3" />
                  Grade: {item.grade}
                </div>
              )}
          </div>
        </DialogHeader>
        
        <div className="flex-grow min-h-0 mt-4">
          <ScrollArea className="h-full w-full">
            <div className="px-6 pb-6">
              {item.courses && item.courses.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold text-md mb-2 text-foreground">Relevant Coursework</h4>
                  <div className="flex flex-wrap gap-2">
                    {item.courses.map((course) => (
                      <Badge key={course} variant="secondary">{course}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
};

