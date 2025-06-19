
"use client";

import type { SVGProps } from 'react';
import { 
  siFlutter, 
  siFirebase, 
  siReact, 
  siNodedotjs, 
  siSpring, 
  siPython, 
  siCplusplus,
  siGithub,
  // Add other simple icons as needed if techStack expands
} from 'simple-icons/icons';
import type { TechStackItem } from "@/lib/data";
import { cn } from "@/lib/utils";

// Define a comprehensive map for all icons used in techStack
const simpleIconDataMap: Record<string, { title: string; path: string; hex?: string }> = {
  flutter: siFlutter,
  firebase: siFirebase,
  react: siReact,
  nodedotjs: siNodedotjs,
  spring: siSpring,
  python: siPython,
  cplusplus: siCplusplus,
  github: siGithub,
  // Ensure all icons from lib/data.ts techStack are covered here
};

interface ArcIconProps {
  item: TechStackItem;
  index: number;
  totalItems: number;
  radius: number;
}

const ArcIcon: React.FC<ArcIconProps> = ({ item, index, totalItems, radius }) => {
  const iconData = typeof item.Icon === 'string' ? simpleIconDataMap[item.Icon] : null;
  
  // Calculate angle for positioning. Ensure icons remain upright.
  const angle = (index / totalItems) * 360;
  // Positioning: Rotate to point on circle, translate outwards, then counter-rotate icon itself.
  const transformValue = `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)`;

  return (
    <div
      className={cn(
        "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2", // Centering pivot
        "w-11 h-11 p-2 rounded-lg flex items-center justify-center", // 44px size, padding, rounded
        "bg-white/40 dark:bg-black/60 backdrop-blur-sm", // Semi-transparent bg, blur
        "border border-white/20 dark:border-black/10 shadow-lg" // Border, shadow
      )}
      style={{ transform: transformValue }}
      title={item.name}
    >
      {iconData ? (
        <svg 
          role="img" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-full h-full" 
          fill={item.color ?? iconData.hex ?? "currentColor"}
        >
          <title>{iconData.title}</title>
          <path d={iconData.path} />
        </svg>
      ) : (
        // Fallback for icons not in simpleIconDataMap or if item.Icon is a Lucide component (not expected here)
        <span className="text-xs font-bold text-foreground">{item.name.substring(0, 1)}</span>
      )}
    </div>
  );
};


interface TechArcProps {
  technologies: TechStackItem[];
  radius?: number;
}

export function TechArc({ technologies, radius = 180 }: TechArcProps) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
    >
      <div className="relative w-full h-full animate-rotateArc">
        {technologies.map((tech, index) => (
          <ArcIcon
            key={tech.name}
            item={tech}
            index={index}
            totalItems={technologies.length}
            radius={radius}
          />
        ))}
      </div>
    </div>
  );
}
