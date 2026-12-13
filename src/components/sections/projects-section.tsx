"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Pause } from "lucide-react";
import { projects as initialProjects, type Project } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { Noise } from "@/components/ui/noise";
import { ScrollArea } from "@/components/ui/scroll-area";
import { storage } from "@/lib/firebase";
import { ref as storageRef, getDownloadURL } from "firebase/storage";

const captionsKey = "projectDemoCaptions";

type ProjectDemoProps = {
  title: string;
  src: string;
  fileName: string;
  captions: boolean;
  toggleCaptions: () => void;
};

function ProjectDemo({ title, src, fileName, captions, toggleCaptions }: ProjectDemoProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [playback, setPlayback] = useState<"loading" | "playing" | "paused">("loading");

  useEffect(() => {
    const track = videoRef.current?.textTracks[0];
    if (track) track.mode = captions ? "showing" : "disabled";
  }, [captions]);

  return (
    <div
      className="relative flex h-full max-w-full items-center justify-center"
      onKeyDown={(event) => {
        if (event.key.toLowerCase() !== "c" || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
        toggleCaptions();
      }}
    >
      <video
        ref={videoRef}
        aria-label={`${title} demo`}
        src={src}
        className="max-w-full max-h-full object-contain"
        autoPlay
        muted
        loop
        playsInline
        onPlay={() => setPlayback("playing")}
        onPause={() => setPlayback("paused")}
      >
        <track kind="captions" src={`/captions/${fileName.replace(/\.mp4$/i, ".vtt")}`} srcLang="en" label="English" />
      </video>
      <button
        type="button"
        className="absolute inset-0 grid cursor-pointer place-items-center focus-visible:outline-2 focus-visible:-outline-offset-2"
        aria-label={`${playback === "playing" ? "Pause" : "Play"} ${title} demo`}
        aria-keyshortcuts="c"
        title="Click to play or pause. Press C for captions."
        onClick={() => {
          const video = videoRef.current;
          if (!video) return;
          if (video.paused) void video.play();
          else video.pause();
        }}
      >
        {playback === "paused" && (
          <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-black/65 text-white shadow-lg backdrop-blur-sm md:size-16">
            <Pause className="size-6 md:size-8" fill="currentColor" />
          </span>
        )}
      </button>
      {playback === "paused" && (
        <button
          type="button"
          aria-label="Closed captions"
          aria-pressed={captions}
          aria-keyshortcuts="c"
          onClick={toggleCaptions}
          className="group absolute top-[calc(50%+1.5rem)] grid size-11 cursor-pointer place-items-center rounded-xl text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:top-[calc(50%+2rem)]"
        >
          <span className="grid h-7 w-8 place-items-center rounded-lg bg-black/75 shadow-lg backdrop-blur-sm group-hover:bg-black/90">
            <svg aria-hidden="true" width="18" height="14" viewBox="0 0 18 14" fill="none">
              <rect x="0.75" y="0.75" width="16.5" height="12.5" rx="2" stroke="white" strokeWidth="1.5" fill={captions ? "white" : "none"} />
              <path d="M7.5 4.8a2.5 2.5 0 1 0 0 4.4m6-4.4a2.5 2.5 0 1 0 0 4.4" stroke={captions ? "black" : "white"} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const [captions, setCaptions] = useState(false);
  const selectedProject = projects.find(project => project.id === selectedId) ?? projects[0];
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  useEffect(() => {
    try {
      setCaptions(localStorage.getItem(captionsKey) === "true");
    } catch {
      // Storage may be blocked by browser privacy settings.
    }
  }, []);

  function toggleCaptions() {
    setCaptions(!captions);
    try {
      localStorage.setItem(captionsKey, String(!captions));
    } catch {
      // Keep the preference in memory for this visit.
    }
  }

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
              console.error(`Error fetching video URL for ${project.videoFileName}:`, error);
            }
          }

          if (project.pdfFileName) {
            try {
              const fileRef = storageRef(storage, project.pdfFileName);
              pdfUrl = await getDownloadURL(fileRef);
            } catch (error) {
              console.error(`Error fetching PDF URL for ${project.pdfFileName}:`, error);
            }
          }

          return { ...project, videoUrl, pdfUrl };
        })
      );

      setProjects(updatedProjects);
    };

    fetchMediaUrls();
  }, []);

  return (
    <section id="projects" ref={ref} className={cn("relative flex items-center min-h-screen py-16 md:py-24 bg-muted/20 dark:bg-background overflow-hidden", isVisible ? "section-animate visible" : "section-animate")}>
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
              ) : selectedProject.videoUrl && selectedProject.videoFileName ? (
                <ProjectDemo
                  key={selectedProject.id}
                  title={selectedProject.title}
                  src={selectedProject.videoUrl}
                  fileName={selectedProject.videoFileName}
                  captions={captions}
                  toggleCaptions={toggleCaptions}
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
                  onMouseEnter={() => setSelectedId(project.id)}
                  className={cn(
                    "transition-all duration-300 ease-in-out",
                    selectedProject.id !== project.id && "filter blur-[1.5px] opacity-40 hover:opacity-100 hover:filter-none"
                  )}
                >
                  <Link
                    href={project.repoUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn("block group", selectedProject.id !== project.id && "pointer-events-none")}
                    onFocus={() => setSelectedId(project.id)}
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
