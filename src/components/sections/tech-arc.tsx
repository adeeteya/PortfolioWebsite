
"use client";

import type { LucideIcon } from 'lucide-react';
import {
  siFlutter, siFirebase, siReact, siNodedotjs, siSpring, siPython, siCplusplus, siGithub, siNextdotjs, siSupabase, siGit, siJava,
  type SimpleIcon
} from 'simple-icons/icons';
import type { TechStackItem } from "@/lib/data";
import { cn } from '@/lib/utils';

// Manually construct the map for simple-icons
const simpleIconMap: Record<string, SimpleIcon> = {
  flutter: siFlutter,
  firebase: siFirebase,
  react: siReact,
  nodedotjs: siNodedotjs,
  spring: siSpring,
  python: siPython,
  cplusplus: siCplusplus,
  github: siGithub,
  nextdotjs: siNextdotjs,
  supabase: siSupabase,
  git: siGit,
  java: siJava,
  // Add other icons from techStack if they are string types
};

interface TechArcProps {
  technologies: TechStackItem[];
  radius?: number;
}

export function TechArc({ technologies, radius = 180 }: TechArcProps) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center animate-rotateArc pointer-events-none"
      aria-hidden="true"
      style={{ transformOrigin: 'center center' }}
    >
      {technologies.map((item, index) => {
        const angleRad = (index / technologies.length) * 2 * Math.PI; // angle in radians for positioning
        // We subtract PI/2 to start the first icon at the top (12 o'clock)
        const x = radius * Math.cos(angleRad - Math.PI / 2);
        const y = radius * Math.sin(angleRad - Math.PI / 2);

        const iconData = typeof item.Icon === 'string' ? simpleIconMap[item.Icon] : null;
        const LucideIconComponent = typeof item.Icon !== 'string' ? item.Icon as LucideIcon : null; // Cast to LucideIcon

        return (
          <div
            key={item.name}
            title={item.name}
            className={cn(
              "absolute w-11 h-11 p-1.5 rounded-lg bg-card/30 dark:bg-card/20 border border-white/10 backdrop-blur-sm shadow-lg flex items-center justify-center",
              "animate-rotateArcCounter" // Apply counter-rotation here
            )}
            style={{
              transform: `translate(${x}px, ${y}px)`, // Positioned relative to rotating parent
            }}
          >
            {iconData ? (
              <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" fill={item.color ?? iconData.hex ?? "currentColor"}>
                <title>{iconData.title}</title>
                <path d={iconData.path} />
              </svg>
            ) : LucideIconComponent ? (
              <LucideIconComponent className="w-full h-full" style={item.color ? { color: item.color } : {}} />
            ) : (
              <span className="text-xs font-bold">{item.name.substring(0, 2)}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
