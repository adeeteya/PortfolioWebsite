
"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface Logo {
  id: string;
  description: string;
  image: string;
  className?: string;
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
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original-wordmark.svg",
      className: "h-12 w-auto",
    },
    {
      id: "html-css",
      description: "HTML/CSS",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original-wordmark.svg",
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
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original-wordmark.svg",
      className: "h-12 w-auto",
    },
    {
      id: "sql",
      description: "SQL",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg",
      className: "h-10 w-auto",
    },
    {
        id: "graphql",
        description: "GraphQL",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain-wordmark.svg",
        className: "h-12 w-auto",
    }
  ];

const Marquee = ({ className, reverse, pauseOnHover = false, children, ...props }: { className?: string; reverse?: boolean; pauseOnHover?: boolean; children?: React.ReactNode; [key: string]: any; }) => {
  return (
    <div
      {...props}
      className={cn(
        "group flex overflow-hidden p-2 [--gap:1rem] [--duration:40s]",
        className
      )}
    >
      <div
        className={cn("flex min-w-full shrink-0 animate-marquee items-center justify-around gap-[var(--gap)] [--transform:100%]", {
          "[animation-direction:reverse]": reverse,
          "group-hover:[animation-play-state:paused]": pauseOnHover,
        })}
      >
        {children}
      </div>
      <div
        className={cn("flex min-w-full shrink-0 animate-marquee items-center justify-around gap-[var(--gap)] [--transform:100%]", {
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
  return (
    <div className="relative mx-auto w-full">
      <Marquee pauseOnHover>
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="flex shrink-0 items-center justify-center"
            >
                <Image
                  src={logo.image}
                  alt={logo.description}
                  width={120}
                  height={48}
                  className={cn("h-10 w-auto px-4", logo.className)}
                />
            </div>
          ))}
      </Marquee>
    </div>
  );
}
