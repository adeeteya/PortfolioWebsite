
"use client";

import Image from "next/image";
import Link from "next/link";
import { FileText } from "lucide-react";
import { siGithub, siLinkedin } from 'simple-icons/icons';
import { Button } from "@/components/ui/button";
import { techStack, socialLinks, type TechStackItem } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import type { LucideIcon } from 'lucide-react';

import { 
  siFlutter, siFirebase, siNextdotjs, siSupabase, siJava, siPython, siGit 
} from 'simple-icons/icons';

const simpleIconMap: Record<string, { title: string; path: string; hex: string; }> = {
  flutter: siFlutter,
  firebase: siFirebase,
  nextdotjs: siNextdotjs,
  supabase: siSupabase,
  java: siJava,
  python: siPython,
  git: siGit,
};

const TechIcon = ({ item, index, total }: { item: TechStackItem, index: number, total: number }) => {
  const angle = (index / total) * 360;
  const IconToRender = item.Icon;

  return (
    <div
      className="absolute w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-card shadow-md animate-float"
      style={{
        transform: `rotate(${angle}deg) translate(130px) rotate(-${angle}deg)`,
        animationDelay: `${index * 0.2}s`,
      }}
      title={item.name}
    >
      {typeof IconToRender === 'function' ? ( 
        <IconToRender className={cn("w-5 h-5 md:w-6 md:h-6", item.color)} />
      ) : typeof IconToRender === 'string' && IconToRender === "C++" ? ( 
        <span className={cn("text-xs font-bold", item.color)}>{IconToRender}</span>
      ) : typeof IconToRender === 'string' && simpleIconMap[IconToRender] ? ( 
        <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={cn("w-5 h-5 md:w-6 md:h-6", item.color)} fill="currentColor">
          <title>{simpleIconMap[IconToRender].title}</title>
          <path d={simpleIconMap[IconToRender].path} />
        </svg>
      ) : null}
    </div>
  );
};


export function HeroSection() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="hero" ref={ref} className={cn("min-h-screen flex items-center py-16 md:py-24 bg-gradient-to-br from-background to-muted/30 overflow-hidden", isVisible ? "section-animate visible" : "section-animate")}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Side */}
          <div className="text-center md:text-left order-2 md:order-1">
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              Howdy, I&apos;m <span className="text-primary dark:text-accent">Aditya</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8">
              A passionate Full Stack Developer transforming ideas into innovative web and mobile applications.
            </p>
            <div className="flex flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="icon" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transition-transform hover:scale-105">
                <Link href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
                   <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor">
                    <title>{siLinkedin.title}</title>
                    <path d={siLinkedin.path} />
                  </svg>
                </Link>
              </Button>
              <Button asChild variant="outline" size="icon" className="border-primary text-primary hover:bg-primary/10 shadow-lg transition-transform hover:scale-105">
                <Link href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
                  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor">
                    <title>{siGithub.title}</title>
                    <path d={siGithub.path} />
                  </svg>
                </Link>
              </Button>
              <Button asChild variant="secondary" size="icon" className="shadow-lg transition-transform hover:scale-105">
                <Link href={socialLinks.resume} target="_blank" download aria-label="Download Resume">
                  <FileText className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative flex justify-center items-center order-1 md:order-2 mt-12 md:mt-0">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <Image
                src="/aditya_meditation_illustration.webp"
                alt="Developer's Photo"
                width={400}
                height={400}
                priority
                className="relative rounded-full object-scale-down z-10"
                data-ai-hint="developer portrait"
              />
              {/* Animated Tech Stack Logos */}
              <div className="absolute inset-0 animate-rotate-logos">
                {techStack.slice(0, 6).map((item, index) => ( 
                  <TechIcon key={item.name} item={item} index={index} total={techStack.slice(0, 6).length} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
