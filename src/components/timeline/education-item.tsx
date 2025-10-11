"use client";

import type { EducationEvent, Media } from "@/lib/data";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  GraduationCap,
  MapPin,
  Award,
  Paperclip,
  FileText as FileTextIcon,
  Link as LinkIcon,
  Presentation as PresentationIcon,
  Image as ImageIcon,
} from "lucide-react";
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { enUS } from "date-fns/locale";
import Image from "next/image";
import Link from "next/link";

interface EducationItemProps {
  item: EducationEvent;
  isLeft: boolean;
}

const formatDateRangeForClient = (
  startDateInput: Date | string,
  endDateInput?: Date | string | null,
): string => {
  const startDate =
    typeof startDateInput === "string"
      ? new Date(startDateInput)
      : startDateInput;

  if (isNaN(startDate.valueOf())) {
    return "Date loading...";
  }
  const startFormatted = format(startDate, "MMM yyyy", { locale: enUS });

  if (endDateInput) {
    const endDate =
      typeof endDateInput === "string" ? new Date(endDateInput) : endDateInput;
    if (endDate instanceof Date && !isNaN(endDate.valueOf())) {
      const endFormatted = format(endDate, "MMM yyyy", { locale: enUS });
      return `${startFormatted} - ${endFormatted}`;
    }
  }
  return `${startFormatted} - Present`;
};

const MediaDisplayIcon: React.FC<{ type: Media["type"] }> = ({ type }) => {
  switch (type) {
    case "image":
      return <ImageIcon className="mr-1 h-3 w-3" />;
    case "document":
      return <FileTextIcon className="mr-1 h-3 w-3" />;
    case "website":
      return <LinkIcon className="mr-1 h-3 w-3" />;
    case "presentation":
      return <PresentationIcon className="mr-1 h-3 w-3" />;
    default:
      return <Paperclip className="mr-1 h-3 w-3" />;
  }
};

export const EducationItem: React.FC<EducationItemProps> = ({
  item,
  isLeft,
}) => {
  const [itemRef, isItemVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [clientFormattedDate, setClientFormattedDate] = useState<string>("");

  useEffect(() => {
    setClientFormattedDate(
      formatDateRangeForClient(
        item.startDate as unknown as string,
        item.endDate as unknown as string | null | undefined,
      ),
    );
  }, [item.startDate, item.endDate]);

  const datePlaceholder = <span className="opacity-0">Placeholder</span>;

  const cardContent = (
    <>
      <CardHeader className="p-0 mb-2">
        <CardTitle className="font-headline text-xl text-primary dark:text-accent">
          {item.school}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <h3 className="font-semibold text-md mb-1">
          {item.degree}, {item.fieldOfStudy}
        </h3>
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
        {item.media && item.media.length > 0 && (
          <div className="flex items-center text-xs text-muted-foreground mt-2">
            <Paperclip className="mr-1 h-3 w-3" />
            <span>
              {item.media.length} Attachment{item.media.length > 1 ? "s" : ""}
            </span>
          </div>
        )}
      </CardContent>
    </>
  );

  return (
    <Dialog>
      <div
        ref={itemRef}
        className={cn("mb-8 flex w-full relative items-start justify-between")}
      >
        {/* Desktop Left Slot (Card or Spacer) */}
        <div
          className={cn(
            "hidden md:block w-[calc(50%-40px)] shrink-0",
            isLeft ? "order-1" : "order-3",
          )}
        >
          {isLeft && (
            <DialogTrigger asChild>
              <button
                className={cn(
                  "rounded-lg border bg-card text-card-foreground shadow-sm text-left",
                  "w-full px-6 py-4 transition-all duration-500 ease-out cursor-pointer hover:shadow-2xl hover:border-primary/50 hover:skew-x-2",
                  isItemVisible
                    ? "opacity-100 md:translate-x-0"
                    : "opacity-0 md:-translate-x-10",
                )}
              >
                {cardContent}
              </button>
            </DialogTrigger>
          )}
        </div>

        {/* Icon - Absolutely Positioned for both mobile and desktop */}
        <div
          className={cn(
            "z-20 flex items-center justify-center bg-primary shadow-xl w-12 h-12 rounded-full transform transition-all duration-500",
            "absolute left-0 top-2", // Mobile: Icon on the left, its center aligns with main bar at left-6
            "md:absolute md:left-1/2 md:-translate-x-1/2 md:top-1/2 md:-translate-y-1/2", // Desktop: Icon centered on the main bar
            isItemVisible ? "scale-100 opacity-100" : "scale-0 opacity-0",
          )}
        >
          <GraduationCap className="mx-auto font-semibold text-lg text-primary-foreground w-6 h-6" />
        </div>

        {/* Desktop Right Slot (Card or Spacer) */}
        <div
          className={cn(
            "hidden md:block w-[calc(50%-40px)] shrink-0",
            !isLeft ? "order-3" : "order-1", // If card is on right, this is order-3; if card on left, this is order-1 (spacer)
          )}
        >
          {!isLeft && (
            <DialogTrigger asChild>
              <button
                className={cn(
                  "rounded-lg border bg-card text-card-foreground shadow-sm text-left",
                  "w-full px-6 py-4 transition-all duration-500 ease-out cursor-pointer hover:shadow-2xl hover:border-primary/50 hover:-skew-x-2",
                  isItemVisible
                    ? "opacity-100 md:translate-x-0"
                    : "opacity-0 md:translate-x-10",
                )}
              >
                {cardContent}
              </button>
            </DialogTrigger>
          )}
        </div>

        {/* Mobile Card Slot (always on the right of the icon) */}
        <div className="order-1 grow ml-16 md:hidden">
          {" "}
          {/* Increased margin for mobile */}
          <DialogTrigger asChild>
            <button
              className={cn(
                "rounded-lg border bg-card text-card-foreground shadow-sm text-left",
                "w-full px-6 py-4 transition-all duration-500 ease-out cursor-pointer hover:shadow-2xl hover:border-primary/50 hover:-skew-x-2",
                isItemVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-10",
              )}
            >
              {cardContent}
            </button>
          </DialogTrigger>
        </div>
      </div>
      <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="flex-shrink-0 p-6 pb-4 border-b">
          <DialogTitle className="font-headline text-2xl text-primary dark:text-accent">
            {item.school}
          </DialogTitle>
          <div className="text-left mt-1">
            <p className="text-lg font-semibold text-foreground">
              {item.degree}
            </p>
            <p className="text-md text-foreground/90">{item.fieldOfStudy}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {clientFormattedDate || "Loading date..."}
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

        <div className="flex-grow min-h-0 overflow-y-auto">
          <ScrollArea className="h-full w-full">
            <div className="px-6 pb-6">
              {item.courses && item.courses.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-md mb-2 text-foreground">
                    Relevant Coursework
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {item.courses.map((course) => (
                      <Badge key={course} variant="secondary">
                        {course}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {item.media && item.media.length > 0 && (
                <div>
                  <h4 className="font-semibold text-md mb-3 text-foreground">
                    Associated Media
                  </h4>
                  <div className="space-y-4">
                    {item.media.map((mediaItem) => (
                      <div
                        key={mediaItem.id}
                        className="p-3 border rounded-md bg-muted/30"
                      >
                        <div className="flex items-center mb-1">
                          <MediaDisplayIcon type={mediaItem.type} />
                          <h5 className="font-medium text-sm text-foreground">
                            {mediaItem.title}
                          </h5>
                        </div>
                        {mediaItem.description && (
                          <p className="text-xs text-muted-foreground mb-2">
                            {mediaItem.description}
                          </p>
                        )}
                        {mediaItem.type === "image" && mediaItem.url && (
                          <div className="relative w-full max-w-xs h-auto rounded-md overflow-hidden my-2">
                            <Image
                              src={mediaItem.url}
                              alt={mediaItem.title}
                              width={300}
                              height={200}
                              className="object-contain"
                              data-ai-hint="document education"
                            />
                          </div>
                        )}
                        {(mediaItem.type === "document" ||
                          mediaItem.type === "website" ||
                          mediaItem.type === "presentation") &&
                          mediaItem.url &&
                          mediaItem.url !== "#" && (
                            <Link
                              href={mediaItem.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-primary hover:underline flex items-center"
                            >
                              View {mediaItem.type}{" "}
                              <LinkIcon className="ml-1 h-3 w-3" />
                            </Link>
                          )}
                        {mediaItem.url === "#" && (
                          <p className="text-xs text-muted-foreground italic">
                            Link not available
                          </p>
                        )}
                      </div>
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
