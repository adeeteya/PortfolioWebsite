
"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface Logo {
  id: string;
  description: string;
  image: string;
  darkImage?: string;
  className?: string;
  isInvert?: boolean;
}

const logos: Logo[] = [
  {
    id: "flutter",
    description: "Flutter",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "react",
    description: "React",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "angular",
    description: "Angular",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-plain-wordmark.svg",
    className: "h-10 w-auto",
    isInvert: true,
  },
  {
    id: "nodejs",
    description: "Node.js",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "express",
    description: "Express.js",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original-wordmark.svg",
    className: "h-12 w-auto",
    isInvert: true,
  },
  {
    id: "mongodb",
    description: "MongoDB",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "flask",
    description: "Flask",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original-wordmark.svg",
    className: "h-12 w-auto",
    isInvert: true,
  },
  {
    id: "spring",
    description: "Spring",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "firebase",
    description: "Firebase",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "supabase",
    description: "Supabase",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
    className: "h-12 w-auto",
  },
  {
    id: "linux",
    description: "Linux",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    className: "h-10 w-auto",
    isInvert: true,
  },
  {
    id: "arduino",
    description: "Arduino",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "docker",
    description: "Docker",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "kubernetes",
    description: "Kubernetes",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
];

const Marquee = ({
  className,
  reverse,
  pauseOnHover = false,
  children,
  ...props
}: {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children?: React.ReactNode;
  [key: string]: any;
}) => {
  return (
    <div
      {...props}
      className={cn(
        "group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]",
        className
      )}
    >
      <div
        className={cn("flex min-w-full shrink-0 animate-marquee items-center justify-around [gap:var(--gap)]", {
          "[animation-direction:reverse]": reverse,
          "group-hover:[animation-play-state:paused]": pauseOnHover,
        })}
      >
        {children}
      </div>
      <div
        className={cn("flex min-w-full shrink-0 animate-marquee items-center justify-around [gap:var(--gap)]", {
          "[animation-direction:reverse]": reverse,
          "group-hover:[animation-play-state:paused]": pauseOnHover,
        })}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  );
};


export function LogosSlider2() {
  const { resolvedTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }
  return (
    <div className="relative mx-auto w-full">
      <Marquee pauseOnHover reverse>
        {logos.map((logo) => {
          const imageUrl = resolvedTheme === 'dark' && logo.darkImage ? logo.darkImage : logo.image;
          return (
            <div
              key={logo.id}
              className="flex shrink-0 items-center justify-center"
            >
              <Image
                src={imageUrl}
                alt={logo.description}
                width={120}
                height={48}
                className={cn("h-10 w-auto px-4", logo.className, logo.isInvert && "dark:invert")}
              />
            </div>
          )
        })}
      </Marquee>
    </div>
  );
}
