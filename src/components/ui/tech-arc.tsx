"use client";

import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { useIsMobile } from "@/hooks/use-mobile";
import { techStack } from "@/lib/data";
import {
  siFlutter,
  siReact,
  siSpring,
  siPython,
  siCplusplus,
  siGithub,
  siFirebase,
  siNodedotjs,
} from "simple-icons/icons";

const simpleIconMap: Record<
  string,
  { title: string; path: string; hex?: string }
> = {
  flutter: siFlutter,
  react: siReact,
  spring: siSpring,
  python: siPython,
  cplusplus: siCplusplus,
  github: siGithub,
  firebase: siFirebase,
  nodedotjs: siNodedotjs,
};

export function TechArc() {
  const isMobile = useIsMobile();
  const orbitRadius = isMobile ? 120 : 150;
  const iconSize = "size-8";

  return (
    <>
      {techStack.map((tech, i) => {
        const IconData = tech.Icon ? simpleIconMap[tech.Icon as string] : null;
        if (!IconData) return null;

        return (
          <OrbitingCircles
            key={tech.name}
            className={`${iconSize} border-none bg-transparent`}
            duration={30}
            delay={i * (30 / techStack.length)}
            radius={orbitRadius}
          >
            <svg
              role="img"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full text-foreground/80"
              fill={tech.color ?? "currentColor"}
            >
              <path d={IconData.path} />
            </svg>
          </OrbitingCircles>
        );
      })}
    </>
  );
}
