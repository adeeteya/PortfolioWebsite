
"use client";

import React, { useRef, useEffect, useCallback, useState, JSX } from 'react';
import { gsap } from 'gsap';
import {
  siFlutter, siReact, siSpring, siPython, siCplusplus, siGithub, siFirebase, siNodedotjs
} from 'simple-icons/icons';
import { Globe as CobeGlobe } from "@/components/ui/globe";
import { Globe, GraduationCap, Trophy, Code } from 'lucide-react';
import { awards } from "@/lib/data";
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { COBEOptions } from 'cobe';
import { motion, PanInfo, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { LogoLoop } from './logo-loop';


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

export interface BentoCardProps {
  id: string;
  title: string;
  description: React.ReactNode;
  className?: string;
  disableAnimations?: boolean;
  color?: string;
  label?: string;
  textAutoHide?: boolean;
}

export interface BentoProps {
  textAutoHide?: boolean;
  enableStars?: boolean;
  enableSpotlight?: boolean;
  enableBorderGlow?: boolean;
  disableAnimations?: boolean;
  spotlightRadius?: number;
  particleCount?: number;
  enableTilt?: boolean;
  glowColor?: string;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
}

const DEFAULT_PARTICLE_COUNT = 12;
const DEFAULT_SPOTLIGHT_RADIUS = 400;
const DEFAULT_GLOW_COLOR = '132, 0, 255';
const MOBILE_BREAKPOINT = 768;

const LocationDescription = () => {
  const [currentTime, setCurrentTime] = useState("");
  useEffect(() => {
    const timer = setInterval(() => {
      const date = new Date();
      const timeString = date.toLocaleTimeString("en-US", {
        timeZone: "America/Los_Angeles",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setCurrentTime(timeString);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative z-10">
      <div className="flex items-center">
        <Globe className="h-4 w-4 mr-2 text-primary" />
        <p className="text-sm text-foreground">San Francisco, USA</p>
      </div>
      <p className="text-4xl font-bold font-mono text-foreground mt-2">{currentTime || "..."}</p>
      <p className="text-xs text-muted-foreground">Pacific Time (PT)</p>
    </div>
  );
};

const DRAG_BUFFER = 0;
const VELOCITY_THRESHOLD = 500;
const GAP = 16;
const SPRING_OPTIONS = { type: 'spring', stiffness: 300, damping: 30 };

const AwardsDescription = () => {
  const baseWidth = 240;
  const autoplay = true;
  const autoplayDelay = 3000;
  const pauseOnHover = true;
  const loop = true;
  const itemWidth = baseWidth - 16 * 2;
  const trackItemOffset = itemWidth + GAP;

  const getIcon = (iconName?: 'Trophy' | 'GraduationCap' | 'Code') => {
    const className = "h-[24px] w-[24px] text-primary";
    switch (iconName) {
      case 'Trophy': return <Trophy className={className} />;
      case 'Code': return <Code className={className} />;
      case 'GraduationCap':
      default:
        return <GraduationCap className={className} />;
    }
  };

  const items = awards.map((award, index) => ({
    id: index,
    title: award.title,
    description: award.issuer,
    icon: getIcon(award.icon),
  }));

  const carouselItems = loop ? [items[items.length - 1], ...items, items[0]] : items;
  const [currentIndex, setCurrentIndex] = useState<number>(loop ? 1 : 0);
  const x = useMotionValue(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isResetting, setIsResetting] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pauseOnHover && containerRef.current) {
      const container = containerRef.current;
      const handleMouseEnter = () => setIsHovered(true);
      const handleMouseLeave = () => setIsHovered(false);
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
      return () => {
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [pauseOnHover]);

  useEffect(() => {
    if (autoplay && (!pauseOnHover || !isHovered)) {
      const timer = setInterval(() => {
        setCurrentIndex(prev => {
          if (prev === carouselItems.length - 1) {
            // After reaching the cloned first item, wait for transition then jump to the real first item
            setTimeout(() => {
              setIsResetting(true);
              setCurrentIndex(1);
            }, (SPRING_OPTIONS.stiffness)); // A bit less than transition time
            return prev + 1; // This will trigger the animation to the end
          }
          return prev + 1;
        });
      }, autoplayDelay);
      return () => clearInterval(timer);
    }
  }, [autoplay, autoplayDelay, isHovered, pauseOnHover, carouselItems.length]);

  useEffect(() => {
    if (isResetting) {
      const timer = setTimeout(() => setIsResetting(false), 50); // a small delay to allow react to render with the new index
      return () => clearTimeout(timer);
    }
  }, [isResetting])

  const effectiveTransition = isResetting ? { duration: 0 } : SPRING_OPTIONS;

  const handleAnimationComplete = () => {
    if (isResetting) return;
    if (loop && currentIndex === carouselItems.length - 1) {
      setIsResetting(true);
      setCurrentIndex(1);
    } else if (loop && currentIndex === 0) {
      setIsResetting(true);
      setCurrentIndex(items.length);
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo): void => {
    setIsDragging(false);
    const offset = info.offset.x;
    const velocity = info.velocity.x;
    if (offset < -DRAG_BUFFER || velocity < -VELOCITY_THRESHOLD) {
      setCurrentIndex(prev => prev + 1);
    } else if (offset > DRAG_BUFFER || velocity > VELOCITY_THRESHOLD) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const dragProps = loop ? {} : {
    dragConstraints: {
      left: -trackItemOffset * (carouselItems.length - 1),
      right: 0
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <div ref={containerRef} className="relative overflow-hidden w-full flex items-center justify-center">
        <motion.div
          className="flex"
          drag="x"
          {...dragProps}
          style={{
            width: itemWidth,
            gap: `${GAP}px`,
            perspective: 1000,
            perspectiveOrigin: `${currentIndex * trackItemOffset + itemWidth / 2}px 50%`,
            x
          }}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          animate={{ x: -(currentIndex * trackItemOffset) }}
          transition={effectiveTransition}
          onAnimationComplete={handleAnimationComplete}
        >
          {carouselItems.map((item, index) => {
            const range = [-(index + 1) * trackItemOffset, -index * trackItemOffset, -(index - 1) * trackItemOffset];
            const outputRange = [45, 0, -45];
            const rotateY = useTransform(x, range, outputRange, { clamp: false });

            return (
              <motion.div
                key={index}
                className={cn(
                  "relative shrink-0 flex flex-col items-center justify-center text-center overflow-hidden p-2 bg-card/50 rounded-lg border",
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                )}
                style={{
                  width: itemWidth,
                  height: 'auto',
                  rotateY: rotateY,
                }}
                transition={effectiveTransition}
              >
                <div className="mb-2">
                  <span className="flex h-[40px] w-[40px] items-center justify-center rounded-full">
                    {item.icon}
                  </span>
                </div>
                <div className="pb-4">
                  <div className="mb-1 font-semibold text-md text-foreground">{item.title}</div>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      <div className="flex w-full justify-center mt-4">
        <div className="flex w-[150px] justify-center gap-2 px-8">
          {items.map((_, index) => {
            const activeIndex = loop ? (currentIndex - 1 + items.length) % items.length : currentIndex;
            return (
              <motion.div
                key={index}
                className={cn("h-1.5 w-1.5 rounded-full cursor-pointer transition-colors duration-150",
                  activeIndex === index ? 'bg-primary' : 'bg-muted-foreground/30'
                )}
                animate={{
                  scale: activeIndex === index ? 1.2 : 1
                }}
                onClick={() => setCurrentIndex(loop ? index + 1 : index)}
                transition={{ duration: 0.15 }}
              />
            )
          })}
        </div>
      </div>
    </div>
  );
};


const logos1 = [
  {
    id: "python",
    alt: "Python",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "java",
    alt: "Java",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "c",
    alt: "C",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "cplusplus",
    alt: "C++",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "dart",
    alt: "Dart",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "html",
    alt: "HTML",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-plain-wordmark.svg",
    className: "h-12 w-auto",
    isInvert: true,
  },
  {
    id: "css",
    alt: "CSS",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivrnet/gh/devicons/devicon@latest/icons/css3/css3-plain-wordmark.svg",
    className: "h-12 w-auto",
    isInvert: true,
  },
  {
    id: "javascript",
    alt: "JavaScript",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "typescript",
    alt: "TypeScript",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "kotlin",
    alt: "Kotlin",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "graphql",
    alt: "GraphQL",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain-wordmark.svg",
    className: "h-12 w-auto",
  }
];

const logos2 = [
  {
    id: "flutter",
    alt: "Flutter",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "react",
    alt: "React",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "angular",
    alt: "Angular",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-plain-wordmark.svg",
    className: "h-10 w-auto",
  },
  {
    id: "nodejs",
    alt: "Node.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "express",
    alt: "Express.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original-wordmark.svg",
    className: "h-12 w-auto",
    isInvert: true,
  },
  {
    id: "mongodb",
    alt: "MongoDB",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "flask",
    alt: "Flask",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original-wordmark.svg",
    className: "h-12 w-auto",
    isInvert: true,
  },
  {
    id: "spring",
    alt: "Spring",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "firebase",
    alt: "Firebase",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "supabase",
    alt: "Supabase",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
    className: "h-12 w-auto",
  },
  {
    id: "linux",
    alt: "Linux",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "arduino",
    alt: "Arduino",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "docker",
    alt: "Docker",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "kubernetes",
    alt: "Kubernetes",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
];

const logos3 = [
  {
    id: "git",
    alt: "Git",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "visualstudiocode",
    alt: "VS Code",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original-wordmark.svg",
    className: "h-10 w-auto",
  },
  {
    id: "googlecloud",
    alt: "GCP",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "amazonaws",
    alt: "AWS",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "microsoftazure",
    alt: "Azure",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "androidstudio",
    alt: "Android Studio",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "figma",
    alt: "Figma",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "jira",
    alt: "Jira",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "bitbucket",
    alt: "Bitbucket",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bitbucket/bitbucket-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "postman",
    alt: "Postman",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "vercel",
    alt: "Vercel",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original-wordmark.svg",
    className: "h-10 w-auto",
    isInvert: true,
  },
  {
    id: "jenkins",
    alt: "Jenkins",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg",
    className: "h-10 w-auto",
  }
];


const SkillsDescription: React.FC = () => {
    const { resolvedTheme } = useTheme();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null; // or a loading skeleton
    }

    const mapLogos = (logos: any[]) => logos.map(logo => ({
        ...logo,
        src: resolvedTheme === 'dark' && logo.darkImage ? logo.darkImage : logo.src,
        className: cn(logo.className, logo.isInvert && resolvedTheme === 'dark' ? 'dark:invert' : '')
    }));

    return (
        <div className="flex flex-col gap-4">
            <LogoLoop logos={mapLogos(logos1)} speed={60} />
            <LogoLoop logos={mapLogos(logos2)} speed={80} direction="right" />
            <LogoLoop logos={mapLogos(logos3)} speed={60} />
        </div>
    );
};

const cardData: BentoCardProps[] = [
  { id: 'location', title: 'Location', description: <LocationDescription />, className: "md:col-span-1" },
  { id: 'honors', title: 'Honors', description: <AwardsDescription />, className: "md:col-span-1" },
  { id: 'skills', title: 'Skills', description: <SkillsDescription />, className: "md:col-span-2" },
];

const createParticleElement = (x: number, y: number, color: string = DEFAULT_GLOW_COLOR): HTMLDivElement => {
  const el = document.createElement('div');
  el.className = 'particle';
  el.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${color}, 1);
    box-shadow: 0 0 6px rgba(${color}, 0.6);
    pointer-events: none;
    z-index: 100;
    left: ${x}px;
    top: ${y}px;
  `;
  return el;
};

const calculateSpotlightValues = (radius: number) => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75
});

const updateCardGlowProperties = (card: HTMLElement, mouseX: number, mouseY: number, glow: number, radius: number) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty('--glow-x', `${relativeX}%`);
  card.style.setProperty('--glow-y', `${relativeY}%`);
  card.style.setProperty('--glow-intensity', glow.toString());
  card.style.setProperty('--glow-radius', `${radius}px`);
};

const ParticleCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  disableAnimations?: boolean;
  style?: React.CSSProperties;
  particleCount?: number;
  glowColor?: string;
  enableTilt?: boolean;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
}> = ({
  children,
  className = '',
  disableAnimations = false,
  style,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  enableTilt = true,
  clickEffect = false,
  enableMagnetism = false
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const particlesRef = useRef<HTMLDivElement[]>([]);
    const timeoutsRef = useRef<NodeJS.Timeout[]>([]);
    const isHoveredRef = useRef(false);
    const memoizedParticles = useRef<HTMLDivElement[]>([]);
    const particlesInitialized = useRef(false);
    const magnetismAnimationRef = useRef<gsap.core.Tween | null>(null);

    const initializeParticles = useCallback(() => {
      if (particlesInitialized.current || !cardRef.current) return;

      const { width, height } = cardRef.current.getBoundingClientRect();
      memoizedParticles.current = Array.from({ length: particleCount }, () =>
        createParticleElement(Math.random() * width, Math.random() * height, glowColor)
      );
      particlesInitialized.current = true;
    }, [particleCount, glowColor]);

    const clearAllParticles = useCallback(() => {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
      magnetismAnimationRef.current?.kill();

      particlesRef.current.forEach(particle => {
        gsap.to(particle, {
          scale: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'back.in(1.7)',
          onComplete: () => {
            particle.parentNode?.removeChild(particle);
          }
        });
      });
      particlesRef.current = [];
    }, []);

    const animateParticles = useCallback(() => {
      if (!cardRef.current || !isHoveredRef.current) return;

      if (!particlesInitialized.current) {
        initializeParticles();
      }

      memoizedParticles.current.forEach((particle, index) => {
        const timeoutId = setTimeout(() => {
          if (!isHoveredRef.current || !cardRef.current) return;

          const clone = particle.cloneNode(true) as HTMLDivElement;
          cardRef.current.appendChild(clone);
          particlesRef.current.push(clone);

          gsap.fromTo(clone, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' });

          gsap.to(clone, {
            x: (Math.random() - 0.5) * 100,
            y: (Math.random() - 0.5) * 100,
            rotation: Math.random() * 360,
            duration: 2 + Math.random() * 2,
            ease: 'none',
            repeat: -1,
            yoyo: true
          });

          gsap.to(clone, {
            opacity: 0.3,
            duration: 1.5,
            ease: 'power2.inOut',
            repeat: -1,
            yoyo: true
          });
        }, index * 100);

        timeoutsRef.current.push(timeoutId);
      });
    }, [initializeParticles]);

    useEffect(() => {
      if (disableAnimations || !cardRef.current) return;

      const element = cardRef.current;

      const handleMouseEnter = () => {
        isHoveredRef.current = true;
        animateParticles();

        if (enableTilt) {
          gsap.to(element, {
            rotateX: 5,
            rotateY: 5,
            duration: 0.3,
            ease: 'power2.out',
            transformPerspective: 1000
          });
        }
      };

      const handleMouseLeave = () => {
        isHoveredRef.current = false;
        clearAllParticles();

        if (enableTilt) {
          gsap.to(element, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.3,
            ease: 'power2.out'
          });
        }

        if (enableMagnetism) {
          gsap.to(element, {
            x: 0,
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      };

      const handleMouseMove = (e: MouseEvent) => {
        if (!enableTilt && !enableMagnetism) return;

        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        if (enableTilt) {
          const rotateX = ((y - centerY) / centerY) * -10;
          const rotateY = ((x - centerX) / centerX) * 10;

          gsap.to(element, {
            rotateX,
            rotateY,
            duration: 0.1,
            ease: 'power2.out',
            transformPerspective: 1000
          });
        }

        if (enableMagnetism) {
          const magnetX = (x - centerX) * 0.05;
          const magnetY = (y - centerY) * 0.05;

          magnetismAnimationRef.current = gsap.to(element, {
            x: magnetX,
            y: magnetY,
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      };

      const handleClick = (e: MouseEvent) => {
        if (!clickEffect) return;

        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const maxDistance = Math.max(
          Math.hypot(x, y),
          Math.hypot(x - rect.width, y),
          Math.hypot(x, y - rect.height),
          Math.hypot(x - rect.width, y - rect.height)
        );

        const ripple = document.createElement('div');
        ripple.style.cssText = `
        position: absolute;
        width: ${maxDistance * 2}px;
        height: ${maxDistance * 2}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(${glowColor}, 0.4) 0%, rgba(${glowColor}, 0.2) 30%, transparent 70%);
        left: ${x - maxDistance}px;
        top: ${y - maxDistance}px;
        pointer-events: none;
        z-index: 1000;
      `;

        element.appendChild(ripple);

        gsap.fromTo(
          ripple,
          {
            scale: 0,
            opacity: 1
          },
          {
            scale: 1,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            onComplete: () => ripple.remove()
          }
        );
      };

      element.addEventListener('mouseenter', handleMouseEnter);
      element.addEventListener('mouseleave', handleMouseLeave);
      element.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('click', handleClick);

      return () => {
        isHoveredRef.current = false;
        element.removeEventListener('mouseenter', handleMouseEnter);
        element.removeEventListener('mouseleave', handleMouseLeave);
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('click', handleClick);
        clearAllParticles();
      };
    }, [animateParticles, clearAllParticles, disableAnimations, enableTilt, enableMagnetism, clickEffect, glowColor]);

    return (
      <div
        ref={cardRef}
        className={`${className} particle-container`}
        style={{ ...style, position: 'relative', overflow: 'hidden' }}
      >
        {children}
      </div>
    );
  };

const GlobalSpotlight: React.FC<{
  gridRef: React.RefObject<HTMLDivElement | null>;
  disableAnimations?: boolean;
  enabled?: boolean;
  spotlightRadius?: number;
  glowColor?: string;
}> = ({
  gridRef,
  disableAnimations = false,
  enabled = true,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  glowColor = DEFAULT_GLOW_COLOR
}) => {
    const spotlightRef = useRef<HTMLDivElement | null>(null);
    const isInsideSection = useRef(false);

    useEffect(() => {
      if (disableAnimations || !gridRef?.current || !enabled) return;

      const spotlight = document.createElement('div');
      spotlight.className = 'global-spotlight';
      spotlight.style.cssText = `
      position: fixed;
      width: 800px;
      height: 800px;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle,
        rgba(${glowColor}, 0.15) 0%,
        rgba(${glowColor}, 0.08) 15%,
        rgba(${glowColor}, 0.04) 25%,
        rgba(${glowColor}, 0.02) 40%,
        rgba(${glowColor}, 0.01) 65%,
        transparent 70%
      );
      z-index: 200;
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    `;
      document.body.appendChild(spotlight);
      spotlightRef.current = spotlight;

      const handleMouseMove = (e: MouseEvent) => {
        if (!spotlightRef.current || !gridRef?.current) return;

        const section = gridRef.current.closest('.bento-section');
        const rect = section?.getBoundingClientRect();
        const mouseInside =
          rect && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;

        isInsideSection.current = mouseInside || false;
        const cards = gridRef.current.querySelectorAll('.card');

        if (!mouseInside) {
          gsap.to(spotlightRef.current, {
            opacity: 0,
            duration: 0.3,
            ease: 'power2.out'
          });
          cards.forEach(card => {
            (card as HTMLElement).style.setProperty('--glow-intensity', '0');
          });
          return;
        }

        const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);
        let minDistance = Infinity;

        cards.forEach(card => {
          const cardElement = card as HTMLElement;
          const cardRect = cardElement.getBoundingClientRect();
          const centerX = cardRect.left + cardRect.width / 2;
          const centerY = cardRect.top + cardRect.height / 2;
          const distance =
            Math.hypot(e.clientX - centerX, e.clientY - centerY) - Math.max(cardRect.width, cardRect.height) / 2;
          const effectiveDistance = Math.max(0, distance);

          minDistance = Math.min(minDistance, effectiveDistance);

          let glowIntensity = 0;
          if (effectiveDistance <= proximity) {
            glowIntensity = 1;
          } else if (effectiveDistance <= fadeDistance) {
            glowIntensity = (fadeDistance - effectiveDistance) / (fadeDistance - proximity);
          }

          updateCardGlowProperties(cardElement, e.clientX, e.clientY, glowIntensity, spotlightRadius);
        });

        gsap.to(spotlightRef.current, {
          left: e.clientX,
          top: e.clientY,
          duration: 0.1,
          ease: 'power2.out'
        });

        const targetOpacity =
          minDistance <= proximity
            ? 0.8
            : minDistance <= fadeDistance
              ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8
              : 0;

        gsap.to(spotlightRef.current, {
          opacity: targetOpacity,
          duration: targetOpacity > 0 ? 0.2 : 0.5,
          ease: 'power2.out'
        });
      };

      const handleMouseLeave = () => {
        isInsideSection.current = false;
        gridRef.current?.querySelectorAll('.card').forEach(card => {
          (card as HTMLElement).style.setProperty('--glow-intensity', '0');
        });
        if (spotlightRef.current) {
          gsap.to(spotlightRef.current, {
            opacity: 0,
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
        spotlightRef.current?.parentNode?.removeChild(spotlightRef.current);
      };
    }, [gridRef, disableAnimations, enabled, spotlightRadius, glowColor]);

    return null;
  };

const useMobileDetection = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
};

const MagicBento: React.FC<BentoProps> = ({
  textAutoHide = true,
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations = false,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  particleCount = DEFAULT_PARTICLE_COUNT,
  enableTilt = false,
  glowColor = DEFAULT_GLOW_COLOR,
  clickEffect = true,
  enableMagnetism = true
}) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobileDetection();
  const shouldDisableAnimations = disableAnimations || isMobile;
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const globeConfig: COBEOptions = {
    markers: [
      { location: [37.7749, -122.4194], size: 0.1 }, // San Francisco
      { location: [13.0827, 80.2707], size: 0.1 }, // Chennai
    ],
    width: 800,
    height: 800,
    onRender: () => { },
    devicePixelRatio: 2,
    phi: 0,
    theta: 0.3,
    dark: isDark ? 1 : 0,
    diffuse: 0.4,
    mapSamples: 16000,
    mapBrightness: 1.2,
    baseColor: isDark ? [0.3, 0.3, 0.3] : [0.9, 0.9, 0.9],
    markerColor: [251 / 255, 100 / 255, 21 / 255],
    glowColor: isDark ? [1, 1, 1] : [0.5, 0.5, 0.5],
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div className='bento-section'>
      <style>
        {`
          .bento-section {
            --glow-x: 50%;
            --glow-y: 50%;
            --glow-intensity: 0;
            --glow-radius: 200px;
            --glow-color: ${glowColor};
            --border-color: #392e4e;
            --background-dark: #060010;
            --white: hsl(0, 0%, 100%);
            --purple-primary: rgba(132, 0, 255, 1);
            --purple-glow: rgba(132, 0, 255, 0.2);
            --purple-border: rgba(132, 0, 255, 0.8);
          }
                     .card-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                        gap: 20px;
                        max-width: 1200px;
                        margin: 0 auto;
                    }

                    @media (min-width: 768px) {
                        .card-grid {
                            grid-template-columns: repeat(2, 1fr);
                            grid-auto-rows: 1fr;
                        }

                        .card-grid .card.md-col-span-2 {
                            grid-column: span 2;
                        }

                        .card-grid .card:nth-child(1) {
                            grid-column: 1;
                            grid-row: 1;
                        }

                        .card-grid .card:nth-child(2) {
                            grid-column: 2;
                            grid-row: 1;
                        }

                        .card-grid .card:nth-child(3) {
                            grid-column: 1 / span 2;
                            grid-row: 2;
                        }
                    }

          .card--border-glow::after {
            content: '';
            position: absolute;
            inset: 0;
            padding: 6px;
            background: radial-gradient(var(--glow-radius) circle at var(--glow-x) var(--glow-y),
                rgba(${glowColor}, calc(var(--glow-intensity) * 0.8)) 0%,
                rgba(${glowColor}, calc(var(--glow-intensity) * 0.4)) 30%,
                transparent 60%);
            border-radius: inherit;
            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            mask-composite: subtract;
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            pointer-events: none;
            transition: opacity 0.3s ease;
            z-index: 1;
          }
          .card--border-glow:hover::after {
            opacity: 1;
          }
          .card--border-glow:hover {
            box-shadow: 0 4px 20px rgba(46, 24, 78, 0.4), 0 0 30px rgba(${glowColor}, 0.2);
          }
          .particle::before {
            content: '';
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            background: rgba(${glowColor}, 0.2);
            border-radius: 50%;
            z-index: -1;
          }
          .particle-container:hover {
            box-shadow: 0 4px 20px rgba(46, 24, 78, 0.2), 0 0 30px rgba(${glowColor}, 0.2);
          }
          .text-clamp-1 {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 1;
            line-clamp: 1;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .text-clamp-2 {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            line-clamp: 2;
            overflow: hidden;
            text-overflow: ellipsis;
          }

        `}
      </style>
      {enableSpotlight && (
        <GlobalSpotlight
          gridRef={gridRef}
          disableAnimations={shouldDisableAnimations}
          enabled={enableSpotlight}
          spotlightRadius={spotlightRadius}
          glowColor={glowColor}
        />
      )}

      <div className="card-grid" ref={gridRef}>
        {cardData.map((card, index) => {
          const cardBgClass = 'bg-card';

          const cardProps = {
            className: cn(
              'card',
              {
                'card--text-autohide': textAutoHide,
                'card--border-glow': enableBorderGlow,
              },
              card.className
            ),
            style: {
              '--glow-x': '50%',
              '--glow-y': '50%',
              '--glow-intensity': '0',
              '--glow-radius': '200px',
              '--glow-color': glowColor,
            } as React.CSSProperties
          };

          const CardComponent = enableStars ? ParticleCard : 'div';
          const cardComponentProps = enableStars
            ? {
              ...cardProps,
              disableAnimations: shouldDisableAnimations,
              particleCount: particleCount,
              glowColor: glowColor,
              enableTilt: enableTilt,
              clickEffect: clickEffect,
              enableMagnetism: enableMagnetism,
              className: cn(cardProps.className, cardBgClass),
            }
            : {
              ...cardProps,
              className: cn(cardProps.className, cardBgClass),
            };

          return (
            <CardComponent key={card.id} {...cardComponentProps}>
              {card.id === 'location' ? (
                <>
                  <div className="absolute inset-0 z-0">
                    <CobeGlobe config={globeConfig} theme={resolvedTheme} />
                  </div>
                  <div className="relative z-10">
                    <div className="card__header"></div>
                    <div className="card__content">
                      <h2 className="card__title">{card.title}</h2>
                      <div className="card__description">{card.description}</div>
                    </div>
                  </div>
                </>
              ) : card.id === 'honors' ? (
                <>
                  <div className="card__header"></div>
                  <div className="card__content flex flex-col h-full">
                    <h2 className="card__title">{card.title}</h2>
                    <div className="card__description flex-grow flex items-end">{card.description}</div>
                  </div>
                </>
              ) : (
                <>
                  <div className="card__header"></div>
                  <div className="card__content">
                    <h2 className="card__title">{card.title}</h2>
                    <div className="card__description">{card.description}</div>
                  </div>
                </>
              )}
            </CardComponent>
          );
        })}
      </div>
    </div>
  );
};

export default MagicBento;
