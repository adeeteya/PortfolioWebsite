
"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import MagicBento from "@/components/ui/magic-bento";
import ProfileCard from "../ui/profile-card";
import { FallingPattern } from "../ui/falling-pattern";
import { useTheme } from "next-themes";

export function AboutSection() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();
  const { resolvedTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const patternColor = resolvedTheme === 'dark' ? 'hsl(var(--accent))' : 'hsl(var(--primary))';

  return (
    <section
      id="about"
      ref={ref}
      className={cn(
        "relative py-8 md:py-12 bg-background overflow-hidden",
        isVisible ? "section-animate visible" : "section-animate"
      )}
    >
      {isMounted && (
        <FallingPattern
          className="absolute inset-0 w-full h-full -z-10 [mask-image:radial-gradient(ellipse_at_center,transparent,var(--background))]"
          color={patternColor}
        />
      )}
      <div className="container mx-auto px-1 relative z-10">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-12">
          More About <span className="text-primary dark:text-accent">Me</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-8 items-center">
          <div className="lg:col-span-3 flex justify-center items-center">
            <ProfileCard
              avatarUrl="/aditya_professional.webp"
              grainUrl="/grain.webp"
              name="Aditya Ramesh"
              title="Software Engineer"
              handle="adeeteya"
              status="Making the world a better place, one app a time"
              showUserInfo={false}
            />
          </div>
          <div className="lg:col-span-4">
            <MagicBento
              textAutoHide={false}
              enableTilt={true}
              enableStars={true}
              enableSpotlight={true}
              enableBorderGlow={true}
              enableMagnetism={true}
              clickEffect={true}
              spotlightRadius={400}
              particleCount={12}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
