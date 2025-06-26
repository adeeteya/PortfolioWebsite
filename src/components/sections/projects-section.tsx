
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="projects" ref={ref} className={cn("py-16 md:py-24 bg-muted/20 dark:bg-background", isVisible ? "section-animate visible" : "section-animate")}>
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-12 lg:mb-16">
          My <span className="text-primary">Projects</span>
        </h2>
        
        {/* Desktop View */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Left Side: Mobile Phone Frame */}
          <div className="flex justify-center items-center">
            <div className="relative w-[280px] h-[580px] sm:w-[300px] sm:h-[620px] bg-neutral-800 dark:bg-neutral-900 rounded-[40px] p-4 shadow-2xl border-4 border-neutral-700 dark:border-neutral-800 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-neutral-800 dark:bg-neutral-900 rounded-b-lg"></div> {/* Notch */}
              <div className="w-full h-full bg-black rounded-[28px] overflow-hidden">
                {selectedProject && (
                  <Image
                    src={selectedProject.videoUrl || selectedProject.imageUrl}
                    alt={`${selectedProject.title} screen recording`}
                    width={270}
                    height={480}
                    className="w-full h-full object-cover"
                    data-ai-hint="app screen mobile"
                    key={selectedProject.id} // Ensures image re-renders on change
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right Side: Project List */}
          <div className="flex flex-col justify-center">
            <div className="space-y-2">
              {projects.map((project) => (
                <div key={project.id}>
                  {selectedProject.id === project.id ? (
                    <Link 
                      href={project.liveUrl || '#'} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="block group"
                      aria-label={`View live demo for ${project.title}`}
                    >
                      <div className="bg-background dark:bg-card p-6 rounded-xl shadow-md border border-transparent group-hover:border-primary/50 transition-all duration-300 transform group-hover:scale-[1.02]">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-headline text-lg font-semibold text-primary dark:text-accent">{project.title}</p>
                            <p className="text-muted-foreground text-sm mt-1">{project.description}</p>
                          </div>
                          <ArrowRight className="h-5 w-5 text-primary dark:text-accent flex-shrink-0 ml-4 mt-1 transition-transform duration-300 group-hover:translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <div
                      onClick={() => setSelectedProject(project)}
                      onKeyPress={(e) => e.key === 'Enter' && setSelectedProject(project)}
                      tabIndex={0}
                      role="button"
                      aria-label={`Select project: ${project.title}`}
                      className="w-full text-left p-6 border-b border-border/20 hover:bg-muted/50 dark:hover:bg-card/50 transition-colors duration-200 cursor-pointer rounded-lg"
                    >
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-headline text-muted-foreground/80">{project.title}</h3>
                        <span className="text-sm text-muted-foreground/80">{project.year}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile View */}
        <div className="block lg:hidden">
            <div className="flex flex-col">
              {projects.map((project, index) => (
                <Link
                  key={project.id}
                  href={project.liveUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                  aria-label={`View details for ${project.title}`}
                >
                  <div className="flex justify-between items-center py-6 border-b border-border/20 transition-colors duration-300 group-hover:border-primary/50">
                    <h3 className="font-headline text-2xl italic text-foreground/80 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xl text-muted-foreground/50 group-hover:text-foreground/80 transition-colors">
                      {String(projects.length - index).padStart(2, '0')}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
        </div>

      </div>
    </section>
  );
}
