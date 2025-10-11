
"use client";

import AutoScroll from "embla-carousel-auto-scroll";
import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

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

export function LogosSlider() {
  return (
    <div className="relative mx-auto w-full">
      <Carousel
        opts={{ loop: true, align: "start" }}
        plugins={[AutoScroll({ playOnInit: true, speed: 1, stopOnInteraction: false, stopOnHover: true })]}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {logos.map((logo) => (
            <CarouselItem
              key={logo.id}
              className="flex basis-1/4 items-center justify-center pl-4 sm:basis-1/5 md:basis-1/6"
            >
              <div className="flex shrink-0 items-center justify-center">
                  <Image
                    src={logo.image}
                    alt={logo.description}
                    width={120}
                    height={48}
                    className={logo.className}
                  />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};
