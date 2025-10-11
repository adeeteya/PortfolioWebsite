"use client";

import Image from "next/image";
import Link from "next/link";
import { FileText } from "lucide-react";
import { siGithub, siLinkedin } from "simple-icons/icons";
import { socialLinks } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { TechArc } from "@/components/ui/tech-arc";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { DrawLineText } from "@/components/ui/draw-line-text";
import { storage } from "@/lib/firebase";
import { ref as storageRef, getDownloadURL } from "firebase/storage";
import SplitText from "@/components/ui/split-text";
import RotatingText from "@/components/ui/rotating-text";
import { useIsMobile } from "@/hooks/use-mobile";
import dynamic from "next/dynamic";

const SplashCursor = dynamic(
  () => import("@/components/ui/splash-cursor").then((mod) => mod.SplashCursor),
  {
    ssr: false,
  },
);

export function HeroSection() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();
  const [isMounted, setIsMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    setIsMounted(true);

    if (storage) {
      const fileRef = storageRef(storage, "Aditya_Ramesh_Resume.pdf");
      getDownloadURL(fileRef)
        .then((url) => {
          setResumeUrl(url);
        })
        .catch((error) => {
          console.error(
            "Error fetching resume URL from Firebase Storage:",
            error,
          );
          setResumeUrl("#"); // Set a fallback to disable the link on error
        });
    } else {
      setResumeUrl("#"); // Disable if storage is not configured
    }
  }, []);

  const drawColor =
    resolvedTheme === "dark" ? "hsl(var(--accent))" : "hsl(var(--primary))";

  return (
    <section
      id="hero"
      ref={ref}
      className={cn(
        "relative isolate min-h-screen flex items-center py-16 md:py-24 bg-gradient-to-br from-background to-muted/30",
        isVisible ? "section-animate visible" : "section-animate",
      )}
    >
      {isMounted && !isMobile && <SplashCursor />}
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          <div className="text-center md:text-left order-2 md:order-1 md:self-end">
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 select-none">
              <span className="flex items-center justify-center md:justify-start">
                <img
                  src="/waving_hand_emoji_animation.png"
                  alt="Waving Hand"
                  width="48"
                  height="48"
                  className="mr-2 inline-block"
                  data-ai-hint="emoji hand"
                />
                <SplitText text="Howdy, I'm" tag="span" />
              </span>
              <div className="inline-flex items-center align-bottom ml-2 h-[62px]">
                {isMounted ? (
                  <DrawLineText
                    text="Aditya"
                    color={drawColor}
                    fontSize={60}
                    strokeWidth={1.5}
                    className="font-headline font-bold"
                  />
                ) : (
                  <span className="text-primary dark:text-accent">Aditya</span>
                )}
              </div>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 select-none">
              A passionate developer turning complex challenges into real-world
              solutions with{" "}
              <RotatingText
                texts={[
                  "Flutter.",
                  "the MERN Stack.",
                  "Arduino.",
                  "Machine Learning.",
                ]}
                rotationInterval={5000}
                staggerFrom={"last"}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                className="text-primary dark:text-accent"
              />
            </p>
            <TooltipProvider>
              <div className="flex flex-row gap-4 justify-center md:justify-start">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                      className="p-2 rounded-full text-foreground/70 hover:text-primary dark:hover:text-accent active:text-primary dark:active:text-accent transition-colors"
                    >
                      <svg
                        role="img"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="currentColor"
                      >
                        <path d={siLinkedin.path} />
                      </svg>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>LinkedIn</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="p-2 rounded-full text-foreground/70 hover:text-primary dark:hover:text-accent active:text-primary dark:active:text-accent transition-colors"
                    >
                      <svg
                        role="img"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="currentColor"
                      >
                        <path d={siGithub.path} />
                      </svg>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>GitHub</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={resumeUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Download Resume"
                      className={cn(
                        "p-2 rounded-full text-foreground/70 hover:text-primary dark:hover:text-accent active:text-primary dark:active:text-accent transition-colors",
                      )}
                      onClick={(e) => {
                        if (!resumeUrl || resumeUrl === "#") {
                          e.preventDefault();
                        }
                      }}
                    >
                      <FileText className="h-6 w-6" />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Resume</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </TooltipProvider>
          </div>

          <div className="relative flex justify-center items-center order-1 md:order-2 md:self-end">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 mt-[20px]">
              <Image
                src="/aditya_meditation.webp"
                alt="Developer's Photo"
                width={300}
                height={300}
                priority
                className="relative object-contain z-10 w-full h-full select-none animate-float ml-[20px] mt-[15px]"
                data-ai-hint="developer portrait"
              />
              <TechArc />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
