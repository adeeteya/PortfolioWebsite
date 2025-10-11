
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
  path?: string;
  className?: string;
  isInvert?: boolean;
}

const logos: Logo[] = [
    {
      id: "git",
      description: "Git",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original-wordmark.svg",
      darkImage:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain-wordmark.svg",
      className: "h-12 w-auto",
    },
    {
      id: "visualstudiocode",
      description: "VS Code",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original-wordmark.svg",
      className: "h-10 w-auto",
    },
    {
      id: "googlecloud",
      description: "GCP",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original-wordmark.svg",
      darkImage:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-plain-wordmark.svg",
      className: "h-12 w-auto",
    },
    {
      id: "amazonaws",
      description: "AWS",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      darkImage:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
      className: "h-12 w-auto",
    },
    {
      id: "microsoftazure",
      description: "Azure",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original-wordmark.svg",
      className: "h-12 w-auto",
    },
    {
      id: "androidstudio",
      description: "Android Studio",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original-wordmark.svg",
      darkImage:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-plain-wordmark.svg",
      className: "h-12 w-auto",
    },
    {
      id: "figma",
      description: "Figma",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
      className: "h-10 w-auto",
    },
    {
      id: "jira",
      description: "Jira",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original-wordmark.svg",
      className: "h-12 w-auto",
    },
    {
        id: "bitbucket",
        description: "Bitbucket",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bitbucket/bitbucket-original-wordmark.svg",
        className: "h-12 w-auto",
    },
    {
        id: "postman",
        description: "Postman",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original-wordmark.svg",
        className: "h-12 w-auto",
    },
    {
        id: "vercel",
        description: "Vercel",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original-wordmark.svg",
        className: "h-10 w-auto",
        isInvert: true,
    },
    {
        id: "jenkins",
        description: "Jenkins",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-line.svg",
        darkImage: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg",
        className: "h-10 w-auto",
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


export function LogosSlider3() {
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
                    {logo.path ? (
                        <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={cn("h-10 w-auto px-4 text-foreground/80", logo.className, logo.isInvert && "dark:invert")} fill="currentColor">
                        <title>{logo.description}</title>
                        <path d={logo.path} />
                        </svg>
                    ) : (
                        <Image
                        src={imageUrl}
                        alt={logo.description}
                        width={120}
                        height={48}
                        className={cn("h-10 w-auto px-4", logo.className, logo.isInvert && "dark:invert")}
                        />
                    )}
                </div>
            )
          })}
      </Marquee>
    </div>
  );
}
