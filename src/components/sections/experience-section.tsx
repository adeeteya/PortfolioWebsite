"use client";

import Image from "next/image";
import { experiences, Experience } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [imageTranslateY, setImageTranslateY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (cardRef.current && imageRef.current) {
        const cardRect = cardRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        // Check if card is in viewport
        if (cardRect.top < windowHeight && cardRect.bottom > 0) {
          // Calculate relative scroll position within the card's visibility
          const scrollPercent = (windowHeight - cardRect.top) / (windowHeight + cardRect.height);
          // Apply parallax effect: move image from -20px to 20px
          const newTranslateY = (scrollPercent - 0.5) * 40; // (scrollPercent - 0.5) ranges from -0.5 to 0.5
          setImageTranslateY(Math.max(-20, Math.min(20, newTranslateY)));
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <Card ref={cardRef} className="overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl group">
      <CardHeader className="p-0 relative h-48 sm:h-56">
        <Image
          ref={imageRef}
          src={experience.logoUrl}
          alt={`${experience.company} logo`}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          style={{ transform: `translateY(${imageTranslateY}px) scale(1.05)` }}
          data-ai-hint="company logo abstract"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-6 flex flex-col justify-end">
          <CardTitle className="font-headline text-2xl text-white">{experience.company}</CardTitle>
          <p className="text-sm text-primary-foreground/80">{experience.title}</p>
          <p className="text-xs text-primary-foreground/70">{experience.duration}</p>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <ul className="space-y-2 list-disc list-inside text-muted-foreground">
          {experience.description.map((desc, i) => (
            <li key={i}>{desc}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};


export function ExperienceSection() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="experience" ref={ref} className={cn("py-16 md:py-24 bg-muted/30", isVisible ? "section-animate visible" : "section-animate")}>
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-12">
          Work <span className="text-primary">Experience</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.id} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
