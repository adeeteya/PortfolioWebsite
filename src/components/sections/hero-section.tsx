
"use client";

import Image from "next/image";
import Link from "next/link";
import { FileText } from "lucide-react";
import { 
  siGithub, 
  siLinkedin,
} from 'simple-icons/icons';
import { techStack, socialLinks } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import React from "react";
import { TechArc } from "./tech-arc"; // Import the new TechArc component

// simpleIconMap for social links, TechArc will handle its own icons
const simpleIconMapSocial: Record<string, { title: string; path: string; hex?: string }> = {
  github: siGithub,
  linkedin: siLinkedin,
};

export function HeroSection() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="hero" ref={ref} className={cn("min-h-screen flex items-center py-16 md:py-24 bg-gradient-to-br from-background to-muted/30 overflow-hidden", isVisible ? "section-animate visible" : "section-animate")}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-24 items-start">
          {/* Text Side */}
          <div className="text-center md:text-left order-2 md:order-1 md:self-end">
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              Howdy, I&apos;m <span className="text-primary dark:text-accent">Aditya</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8">
              A passionate Full Stack Developer transforming ideas into innovative web and mobile applications.
            </p>
            <div className="flex flex-row gap-4 justify-center md:justify-start">
              <Link 
                href={socialLinks.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="LinkedIn Profile"
                className="p-2 rounded-full text-foreground/70 hover:text-primary active:text-primary transition-colors"
              >
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor">
                  <title>{simpleIconMapSocial['linkedin'].title}</title>
                  <path d={simpleIconMapSocial['linkedin'].path} />
                </svg>
              </Link>
              <Link 
                href={socialLinks.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="GitHub Profile"
                className="p-2 rounded-full text-foreground/70 hover:text-primary active:text-primary transition-colors"
              >
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor">
                  <title>{simpleIconMapSocial['github'].title}</title>
                  <path d={simpleIconMapSocial['github'].path} />
                </svg>
              </Link>
              <Link 
                href={socialLinks.resume} 
                target="_blank" 
                download 
                aria-label="Download Resume"
                className="p-2 rounded-full text-foreground/70 hover:text-primary active:text-primary transition-colors"
              >
                <FileText className="h-6 w-6" />
              </Link>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative flex justify-center items-center order-1 md:order-2 md:self-end">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <Image
                src="/aditya_meditation.webp"
                alt="Developer's Photo"
                width={300}
                height={300}
                priority
                className="relative object-scale-down z-10 w-full h-full" 
                data-ai-hint="developer portrait"
              />
              {/* Use TechArc component here */}
              <TechArc technologies={techStack} radius={180} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
