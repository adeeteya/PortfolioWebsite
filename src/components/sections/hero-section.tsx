
"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { techStack, socialLinks } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const TechIcon = ({ item, index, total }: { item: typeof techStack[0], index: number, total: number }) => {
  const angle = (index / total) * 360;
  const IconComponent = item.Icon;
  return (
    <div
      className="absolute w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-card shadow-md animate-float"
      style={{
        transform: `rotate(${angle}deg) translate(100px) rotate(-${angle}deg)`, // Adjust 100px for circle radius
        animationDelay: `${index * 0.2}s`,
      }}
      title={item.name}
    >
      {IconComponent && typeof IconComponent !== 'string' ? (
        <IconComponent className={cn("w-5 h-5 md:w-6 md:h-6", item.color)} />
      ) : (
        <span className={cn("text-xs font-bold", item.color)}>{item.Icon}</span>
      )}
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
              Hello, I&apos;m <span className="text-primary">Your Name</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8">
              A passionate Full Stack Developer transforming ideas into innovative web and mobile applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="icon" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transition-transform hover:scale-105">
                <Link href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
                  <Linkedin className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 shadow-lg transition-transform hover:scale-105">
                <Link href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
                  <Github className="mr-2 h-5 w-5" /> GitHub
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="shadow-lg transition-transform hover:scale-105">
                <Link href={socialLinks.resume} target="_blank" download aria-label="Download Resume">
                  <Download className="mr-2 h-5 w-5" /> Resume
                </Link>
              </Button>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative flex justify-center items-center order-1 md:order-2 mt-12 md:mt-0">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <Image
                src="https://placehold.co/400x400.png"
                alt="Developer's Photo"
                width={400}
                height={400}
                priority
                className="rounded-full object-cover shadow-xl border-4 border-primary/50"
                data-ai-hint="developer portrait"
              />
              {/* Animated Tech Stack Logos */}
              <div className="absolute inset-0 animate-rotate-logos">
                {techStack.slice(0, 6).map((item, index) => ( // Limit to 6 for visual clarity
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
