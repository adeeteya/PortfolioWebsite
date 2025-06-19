
"use client";

import Image from "next/image";
import Link from "next/link";
import { FileText } from "lucide-react";
import { 
  siGithub, 
  siLinkedin,
  siFlutter,
  siFirebase,
  siReact,
  siNodedotjs,
  siSpring,
  siPython,
  siCplusplus,
} from 'simple-icons/icons';
import type { TechStackItem } from "@/lib/data";
import { techStack, socialLinks } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const simpleIconMap: Record<string, { title: string; path: string; hex?: string }> = {
  flutter: siFlutter,
  firebase: siFirebase,
  react: siReact,
  nodedotjs: siNodedotjs,
  spring: siSpring,
  python: siPython,
  cplusplus: siCplusplus,
  github: siGithub,
  linkedin: siLinkedin,
};

interface TechIconProps {
  item: TechStackItem;
  index: number;
  totalItems: number;
  radius: number;
}

const TechIcon: React.FC<TechIconProps> = ({ item, index, totalItems, radius }) => {
  const iconData = typeof item.Icon === 'string' ? simpleIconMap[item.Icon] : null;
  const LucideIconComponent = typeof item.Icon !== 'string' ? item.Icon : null;

  const angle = (index / totalItems) * 360;
  const transformValue = `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)`;

  return (
    <div
      className={cn(
        "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
        "w-10 h-10 p-2 rounded-full shadow-lg flex items-center justify-center",
        "bg-card",
        // If item.color (hex) is not provided, use text-foreground for Lucide icons to inherit
        !item.color && !iconData && "text-foreground" 
      )}
      style={{ transform: transformValue }}
      title={item.name}
    >
      {iconData ? (
        <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" fill={item.color ?? iconData.hex ?? "currentColor"}>
          <title>{iconData.title}</title>
          <path d={iconData.path} />
        </svg>
      ) : LucideIconComponent ? (
        <LucideIconComponent className="w-full h-full" />
      ) : (
        <span className="text-xs font-bold">{item.name.substring(0, 1)}</span>
      )}
    </div>
  );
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
                  <title>{siLinkedin.title}</title>
                  <path d={siLinkedin.path} />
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
                  <title>{siGithub.title}</title>
                  <path d={siGithub.path} />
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
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-full h-full animate-rotate-logos-clockwise relative">
                  {techStack.map((item, index) => (
                    <TechIcon
                      key={item.name}
                      item={item}
                      index={index}
                      totalItems={techStack.length}
                      radius={110} 
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

