
"use client";

import React, { useEffect, useState } from "react";
import { BentoGrid } from "@/components/ui/bento-grid";
import { BentoGridItem } from "@/components/ui/bento-grid-item";
import { awards, techStack } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  siFlutter, siReact, siSpring, siPython, siCplusplus, siGithub, siFirebase, siNodedotjs
} from 'simple-icons/icons';
import Image from "next/image";
import { Globe, GraduationCap } from "lucide-react";
import { Globe as CobeGlobe } from "@/components/ui/globe";

const simpleIconMap: Record<string, { title: string; path: string; hex?: string }> = {
  flutter: siFlutter,
  react: siReact,
  spring: siSpring,
  python: siPython,
  cplusplus: siCplusplus,
  github: siGithub,
  firebase: siFirebase,
  nodedotjs: siNodedotjs,
};

export function AboutSection() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const date = new Date();
      const timeString = date.toLocaleTimeString("en-US", {
        timeZone: "America/Chicago",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setCurrentTime(timeString);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const items = [
    {
      title: "About Me",
      description: (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <Image
              src="/aditya_professional.webp"
              alt="Aditya Ramesh"
              width={120}
              height={120}
              className="rounded-full mb-4 border-2 border-primary/50"
              data-ai-hint="professional portrait"
            />
            <h3 className="text-xl font-headline font-bold text-foreground">Aditya Ramesh</h3>
            <p className="text-sm text-muted-foreground">Software Engineer & Innovator</p>
        </div>
      ),
      className: "md:col-span-2",
      icon: <Image src="/aditya_professional.webp" alt="Aditya" width={120} height={120} className="rounded-full" />,
    },
    {
        title: "Location",
        description: (
          <div className="relative flex flex-col justify-start h-full p-4">
              <div className="absolute inset-0 z-0">
                  <CobeGlobe className="top-0" />
                  <div className="pointer-events-none absolute inset-0 size-full bg-[radial-gradient(circle_at_50%_120%,transparent,hsl(var(--background)))]" />
              </div>
              <div className="relative z-10">
                  <div className="flex items-center">
                      <Globe className="h-4 w-4 mr-2 text-primary" />
                      <p className="text-sm text-foreground">Chicago, USA</p>
                  </div>
                  <p className="text-4xl font-bold font-mono text-foreground mt-2">{currentTime || "..."}</p>
                  <p className="text-xs text-muted-foreground">Central Time (CT)</p>
              </div>
          </div>
        ),
        className: "md:col-span-1 overflow-hidden",
        icon: <Globe className="h-4 w-4 text-neutral-500" />,
      },
    {
      title: "Tech Stack",
      description: (
        <div className="grid grid-cols-4 gap-4">
            {techStack.map(tech => {
                const IconData = tech.Icon ? simpleIconMap[tech.Icon as string] : null;
                return(
                    <div key={tech.name} className="flex flex-col items-center justify-center">
                         {IconData ? (
                            <svg
                                role="img"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-8 w-8 text-foreground/80"
                                fill={tech.color ?? "currentColor"}
                                >
                                <path d={IconData.path} />
                            </svg>
                         ) : tech.name}
                        <span className="text-xs mt-1 text-muted-foreground">{tech.name}</span>
                    </div>
                )
            })}
        </div>
      ),
      className: "md:col-span-1",
      icon: null,
    },
    {
      title: "Awards & Certificates",
      description: (
        <ul className="space-y-2">
            {awards.map(award => (
                <li key={award.title} className="text-sm text-muted-foreground flex">
                    <GraduationCap className="h-4 w-4 mr-2 mt-0.5 text-primary flex-shrink-0" />
                    <span><span className="font-semibold text-foreground/90">{award.title}</span> - {award.issuer}</span>
                </li>
            ))}
        </ul>
      ),
      className: "md:col-span-2",
      icon: <GraduationCap className="h-4 w-4 text-neutral-500" />,
    },
  ];

  return (
    <section 
      id="about" 
      ref={ref} 
      className={cn(
        "py-16 md:py-24 bg-background", 
        isVisible ? "section-animate visible" : "section-animate"
      )}
    >
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-12">
          About <span className="text-primary">Me</span>
        </h2>
        <BentoGrid className="max-w-4xl mx-auto md:auto-rows-[18rem]">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              className={cn(item.className, "p-0 md:p-6")}
              icon={item.icon}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
