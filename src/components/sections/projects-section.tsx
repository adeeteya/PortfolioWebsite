"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects as initialProjects, type Project } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { Noise } from "@/components/ui/noise";
import { ScrollArea } from "@/components/ui/scroll-area";
import { storage } from "@/lib/firebase";
import { ref as storageRef, getDownloadURL } from "firebase/storage";

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  useEffect(() => {
    const fetchMediaUrls = async () => {
      if (!storage) return;

      const updatedProjects = await Promise.all(
        initialProjects.map(async (project) => {
          let videoUrl: string | undefined;
          let pdfUrl: string | undefined;

          if (project.videoFileName) {
            try {
              const fileRef = storageRef(storage, project.videoFileName);
              videoUrl = await getDownloadURL(fileRef);
            } catch (error) {
              console.error(
                `Error fetching video URL for ${project.videoFileName}:`,
                error,
              );
            }
          }

          if (project.pdfFileName) {
            try {
              const fileRef = storageRef(storage, project.pdfFileName);
              pdfUrl = await getDownloadURL(fileRef);
            } catch (error) {
              console.error(
                `Error fetching PDF URL for ${project.pdfFileName}:`,
                error,
              );
            }
          }

          return { ...project, videoUrl, pdfUrl };
        }),
      );

      setProjects(updatedProjects);
      const initialSelectedProject = updatedProjects.find(
        (p) => p.id === initialProjects[0].id,
      );
      if (initialSelectedProject) {
        setSelectedProject(initialSelectedProject);
      }
    };

    fetchMediaUrls();
  }, []);

  const handleProjectSelect = (project: Project) => {
    const projectWithLatestUrl = projects.find((p) => p.id === project.id);
    setSelectedProject(projectWithLatestUrl || project);
  };

  return (
    <section
      id="projects"
      ref={ref}
      className={cn(
        "relative flex items-center min-h-screen py-16 md:py-24 bg-muted/20 dark:bg-background overflow-hidden",
        isVisible ? "section-animate visible" : "section-animate",
      )}
    >
      <Noise patternAlpha={20} />
      <div className="container mx-auto px-0">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-12 lg:mb-16">
          My <span className="text-primary dark:text-accent">Projects</span>
        </h2>

        <div className="grid grid-cols-2 gap-4 md:gap-8 items-center">
          {/* Left Side: Media Display - Sticky on all screens */}
          <div className="sticky top-24 flex justify-center items-center h-[360px] md:h-[560px] lg:h-[640px]">
            <div className="overflow-hidden w-full h-full flex items-center justify-center">
              {selectedProject && selectedProject.pdfUrl ? (
                <iframe
                  src={selectedProject.pdfUrl}
                  className="w-full h-full border-0"
                  title={selectedProject.title}
                />
              ) : selectedProject && selectedProject.videoUrl ? (
                <video
                  src={selectedProject.videoUrl}
                  className="max-w-full max-h-full object-contain"
                  autoPlay
                  muted
                  loop
                  playsInline
                  key={selectedProject.id} // Re-renders the video element when the project changes
                />
              ) : (
                <div className="w-full h-full bg-muted/30 flex items-center justify-center">
                  <p className="text-muted-foreground">Media loading...</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Interactive Project List */}
          <ScrollArea className="h-[360px] md:h-[560px] lg:h-[640px] rounded-lg pr-4">
            <div className="flex flex-col justify-start space-y-2 md:space-y-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  onMouseEnter={() => handleProjectSelect(project)}
                  className={cn(
                    "transition-all duration-300 ease-in-out",
                    selectedProject.id !== project.id &&
                      "filter blur-[1.5px] opacity-40 hover:opacity-100 hover:filter-none",
                  )}
                >
                  <Link
                    href={project.repoUrl || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "block group",
                      selectedProject.id !== project.id &&
                        "pointer-events-none",
                    )}
                    aria-disabled={selectedProject.id !== project.id}
                    tabIndex={selectedProject.id !== project.id ? -1 : 0}
                    aria-label={`View details for ${project.title}`}
                  >
                    <div
                      className={cn(
                        "p-3 md:p-6 rounded-2xl transition-all duration-300 w-full bg-background/50 dark:bg-card/50",
                        selectedProject.id === project.id
                          ? "shadow-lg border border-transparent group-hover:border-primary/30"
                          : "border border-transparent",
                      )}
                    >
                      <div className="flex justify-between items-start">
                        <h3
                          className={cn(
                            "font-headline text-base md:text-2xl transition-colors",
                            selectedProject.id === project.id
                              ? "italic text-primary dark:text-accent"
                              : "text-foreground/80",
                          )}
                        >
                          {project.title}
                        </h3>
                        {selectedProject.id === project.id ? (
                          <ArrowRight className="h-5 w-5 md:h-6 md:w-6 text-primary dark:text-accent flex-shrink-0 ml-2 md:ml-4 transition-transform duration-300 group-hover:translate-x-1" />
                        ) : (
                          <span className="font-mono text-muted-foreground text-xs md:text-base">
                            {project.year}
                          </span>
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
