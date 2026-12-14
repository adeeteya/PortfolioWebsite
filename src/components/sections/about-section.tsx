
"use client";

import { useSettledInView } from "@/hooks/use-settled-in-view";

import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import dynamic from "next/dynamic";
import { FallingPattern } from "../ui/falling-pattern";
import { useTheme } from "next-themes";

const MagicBento = dynamic(() => import("@/components/ui/magic-bento"));
const ProfilePlaceholder = () => <div aria-hidden="true" className="pc-card invisible" />;
const ProfileCard = dynamic(() => import("@/components/ui/profile-card"), { loading: ProfilePlaceholder });

export function AboutSection() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();
  const { resolvedTheme } = useTheme();
  const inView = useSettledInView(ref);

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
      {inView && (
        <FallingPattern
          className="absolute inset-0 w-full h-full -z-10"
          color={patternColor}
        />
      )}
      <div className="container mx-auto px-1 relative z-10">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold text-center mb-12">
          About <span className="text-primary dark:text-accent">Me</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-8 items-center">
          <div className="lg:col-span-3 flex justify-center items-center">
            {isVisible ? (
              <ProfileCard
                avatarUrl="/aditya_professional.webp"
                grainUrl="/grain.webp"
                name="Aditya Ramesh"
                title="Software Engineer"
                handle="adeeteya"
                status="Making the world a better place, one app a time"
                showUserInfo={false}
              />
            ) : <ProfilePlaceholder />}
          </div>
          <div className="lg:col-span-4 min-h-[746px] min-[628px]:min-h-[526px] md:min-h-[544px]">
            {isVisible && (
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
