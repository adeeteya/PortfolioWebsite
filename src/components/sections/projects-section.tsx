
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { Noise } from "@/components/ui/noise";
import { ScrollArea } from "@/components/ui/scroll-area";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="projects" ref={ref} className={cn("relative flex items-center min-h-screen py-16 md:py-24 bg-muted/20 dark:bg-background overflow-hidden", isVisible ? "section-animate visible" : "section-animate")}>
      <Noise patternAlpha={20} />
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-12 lg:mb-16">
          My <span className="text-primary">Projects</span>
        </h2>
        
        <div className="grid grid-cols-2 gap-4 md:gap-8 items-start">
          {/* Left Side: Mobile Phone Frame - Sticky on all screens */}
          <div className="sticky top-24 flex justify-center items-start">
            <div className="relative w-[140px] h-[290px] md:w-[280px] md:h-[580px] lg:w-[300px] lg:h-[620px] bg-neutral-800 dark:bg-neutral-900 rounded-[20px] md:rounded-[40px] p-2 md:p-4 shadow-2xl border-4 border-neutral-700 dark:border-neutral-800 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-4 md:w-20 md:h-5 bg-neutral-800 dark:bg-neutral-900 rounded-b-lg"></div> {/* Notch */}
              <div className="w-full h-full bg-black rounded-[14px] md:rounded-[28px] overflow-hidden">
                {selectedProject && (
                   <video
                      src={selectedProject.videoUrl || selectedProject.imageUrl}
                      poster={selectedProject.imageUrl}
                      className="w-full h-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      key={selectedProject.id}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Project List */}
          <ScrollArea className="h-[290px] md:h-[580px] lg:h-[620px] rounded-lg pr-4">
            <div className="flex flex-col justify-start space-y-2 md:space-y-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  onMouseEnter={() => setSelectedProject(project)}
                  className={cn(
                    "transition-all duration-300 ease-in-out",
                    selectedProject.id !== project.id && "filter blur-[1.5px] opacity-40 hover:opacity-100 hover:filter-none"
                  )}
                >
                  <Link
                    href={project.liveUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn("block group", selectedProject.id !== project.id && "pointer-events-none")}
                    aria-disabled={selectedProject.id !== project.id}
                    tabIndex={selectedProject.id !== project.id ? -1 : 0}
                    aria-label={`View details for ${project.title}`}
                  >
                    <div
                      className={cn(
                        "p-3 md:p-6 rounded-2xl transition-all duration-300 w-full bg-background/50 dark:bg-card/50",
                        selectedProject.id === project.id
                          ? "shadow-lg border border-transparent group-hover:border-primary/30"
                          : "border border-transparent"
                      )}
                    >
                      <div className="flex justify-between items-start">
                        <h3
                          className={cn(
                            "font-headline text-base md:text-2xl transition-colors",
                            selectedProject.id === project.id
                              ? "italic text-primary dark:text-accent"
                              : "text-foreground/80"
                          )}
                        >
                          {project.title}
                        </h3>
                        {selectedProject.id === project.id ? (
                          <ArrowRight className="h-5 w-5 md:h-6 md:w-6 text-primary dark:text-accent flex-shrink-0 ml-2 md:ml-4 transition-transform duration-300 group-hover:translate-x-1" />
                        ) : (
                          <span className="font-mono text-muted-foreground text-xs md:text-base">{project.year}</span>
                        )}
                      </div>
                      <p className="text-muted-foreground text-xs md:text-base mt-2">
                        {project.description}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </section>
  );
}
