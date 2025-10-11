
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
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
        className: "h-10 w-auto",
    },
    {
        id: "nodejs",
        description: "Node.js",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original-wordmark.svg",
        className: "h-12 w-auto",
    },
    {
        id: "express",
        description: "Express.js",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original-wordmark.svg",
        className: "h-12 w-auto",
    },
    {
        id: "mongodb",
        description: "MongoDB",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original-wordmark.svg",
        className: "h-12 w-auto",
    },
    {
        id: "flask",
        description: "Flask",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original-wordmark.svg",
        className: "h-12 w-auto",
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
        className: "h-12 w-auto",
    },
    {
        id: "linux",
        description: "Linux",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
        className: "h-10 w-auto",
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


export function LogosSlider2() {
  return (
    <div className="relative mx-auto w-full">
      <Marquee pauseOnHover reverse>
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
