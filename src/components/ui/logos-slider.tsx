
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
    id: "python",
    description: "Python",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "java",
    description: "Java",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "c",
    description: "C",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "cplusplus",
    description: "C++",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "dart",
    description: "Dart",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-plain-wordmark.svg",
    className: "h-12 w-auto",
    isInvert: true,
  },
  {
    id: "html",
    description: "HTML",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "css",
    description: "CSS",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "javascript",
    description: "JavaScript",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "typescript",
    description: "TypeScript",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    className: "h-10 w-auto",
  },
  {
    id: "kotlin",
    description: "Kotlin",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original-wordmark.svg",
    darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-plain-wordmark.svg",
    className: "h-12 w-auto",
  },
  {
    id: "graphql",
    description: "GraphQL",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain-wordmark.svg",
    className: "h-12 w-auto",
    isInvert: true,
  }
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


export function LogosSlider() {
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
      <Marquee pauseOnHover>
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
