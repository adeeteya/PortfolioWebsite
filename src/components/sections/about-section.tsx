
"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import MagicBento from "@/components/ui/magic-bento";
import ProfileCard from "../ui/profile-card";

export function AboutSection() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={cn(
        "py-8 md:py-12 bg-background",
        isVisible ? "section-animate visible" : "section-animate"
      )}
    >
      <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 items-start">
            <div className="md:col-span-1 flex justify-center items-center">
                 <ProfileCard
                    avatarUrl="/aditya_professional.webp"
                    name="Aditya Ramesh"
                    title="Software Engineer"
                    handle="adeeteya"
                    status="Coding..."
                    showUserInfo={false}
                />
            </div>
            <div className="md:col-span-2 md:col-start-3">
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
