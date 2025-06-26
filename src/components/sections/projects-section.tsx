
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="projects" ref={ref} className={cn("py-16 md:py-24 bg-muted/20 dark:bg-background overflow-hidden", isVisible ? "section-animate visible" : "section-animate")}>
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-12 lg:mb-16">
          My <span className="text-primary">Projects</span>
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Side: Mobile Phone Frame - Sticky on large screens */}
          <div className="lg:sticky lg:top-24 flex justify-center items-start">
            <div className="relative w-[280px] h-[580px] sm:w-[300px] sm:h-[620px] bg-neutral-800 dark:bg-neutral-900 rounded-[40px] p-4 shadow-2xl border-4 border-neutral-700 dark:border-neutral-800 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-neutral-800 dark:bg-neutral-900 rounded-b-lg"></div> {/* Notch */}
              <div className="w-full h-full bg-black rounded-[28px] overflow-hidden">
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
          <div className="flex flex-col justify-center space-y-6">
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
                      "p-6 rounded-2xl transition-all duration-300 w-full",
                      selectedProject.id === project.id
                        ? "bg-background dark:bg-card shadow-lg border border-transparent group-hover:border-primary/30"
                        : "bg-transparent"
                    )}
                  >
                    <div className="flex justify-between items-start">
                      <h3
                        className={cn(
                          "font-headline text-2xl transition-colors",
                          selectedProject.id === project.id
                            ? "italic text-primary dark:text-accent"
                            : "text-foreground/80"
                        )}
                      >
                        {project.title}
                      </h3>
                      {selectedProject.id === project.id ? (
                        <ArrowRight className="h-6 w-6 text-primary dark:text-accent flex-shrink-0 ml-4 transition-transform duration-300 group-hover:translate-x-1" />
                      ) : (
                        <span className="font-mono text-muted-foreground">{project.year}</span>
                      )}
                    </div>
                    {selectedProject.id === project.id && (
                      <p className="text-muted-foreground text-base mt-2">
                        {project.description}
                      </p>
                    )}
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
