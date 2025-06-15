
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { projects, Project } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="projects" ref={ref} className={cn("py-16 md:py-24 bg-background", isVisible ? "section-animate visible" : "section-animate")}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-left">
            My <span className="text-primary">Projects</span>
          </h2>
          <Button asChild variant="outline" size="sm">
            <Link href="#"> 
              View All
            </Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-12 gap-8 items-start">
          {/* Left Side: Mobile Phone Frame */}
          <div className="md:col-span-5 lg:col-span-4 flex justify-center items-start sticky top-24">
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
          <div className="md:col-span-7 lg:col-span-8">
            <ScrollArea className="h-auto md:h-[calc(100vh-10rem)] pr-4"> {/* Adjust height as needed */}
              <div className="space-y-6">
                {projects.map((project) => (
                  <Card 
                    key={project.id}
                    className={cn(
                      "cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-primary/50",
                      selectedProject.id === project.id ? "border-primary ring-2 ring-primary shadow-xl" : "border-border"
                    )}
                    onClick={() => setSelectedProject(project)}
                    onKeyPress={(e) => e.key === 'Enter' && setSelectedProject(project)}
                    tabIndex={0}
                    aria-label={`Select project: ${project.title}`}
                    role="button"
                  >
                    <CardHeader>
                      <CardTitle className="font-headline text-2xl">{project.title}</CardTitle>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary">{tech}</Badge>
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="mb-4">{project.description}</CardDescription>
                      <div className="flex space-x-2">
                        {project.liveUrl && (
                          <Button asChild variant="outline" size="sm">
                            <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                            </Link>
                          </Button>
                        )}
                        {project.repoUrl && (
                          <Button asChild variant="ghost" size="sm">
                            <Link href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                              <Github className="mr-2 h-4 w-4" /> Source Code
                            </Link>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>
    </section>
  );
}

