"use client"
import React, { useEffect, useState, memo } from 'react';
import Image from 'next/image';
import {
  siFlutter, siReact, siSpring, siPython, siCplusplus, siGithub, siFirebase, siNodedotjs
} from 'simple-icons/icons';

// --- Type Definitions ---
type IconType = 'flutter' | 'react' | 'spring' | 'python' | 'cplusplus' | 'github' | 'firebase' | 'nodedotjs';

type GlowColor = 'cyan' | 'purple';

interface SkillIconProps {
  type: IconType;
  color?: string;
}

interface SkillConfig {
  id: string;
  orbitRadius: number;
  size: number;
  speed: number;
  iconType: IconType;
  phaseShift: number;
  glowColor: GlowColor;
  label: string;
  color?: string;
}

interface OrbitingSkillProps {
  config: SkillConfig;
  angle: number;
}

interface GlowingOrbitPathProps {
  radius: number;
  glowColor?: GlowColor;
  animationDelay?: number;
}

// --- Improved SVG Icon Components ---
const iconComponents: Record<IconType, { component: (color?: string) => React.JSX.Element; defaultColor: string }> = {
  flutter: {
    component: (color) => (
      <svg viewBox="0 0 24 24" fill={color || iconComponents.flutter.defaultColor} className="w-full h-full">
        <path d={siFlutter.path} />
      </svg>
    ),
    defaultColor: '#02569B'
  },
  react: {
    component: (color) => (
      <svg viewBox="0 0 24 24" fill={color || iconComponents.react.defaultColor} className="w-full h-full">
        <path d={siReact.path} />
      </svg>
    ),
    defaultColor: '#61DAFB'
  },
  spring: {
    component: (color) => (
      <svg viewBox="0 0 24 24" fill={color || iconComponents.spring.defaultColor} className="w-full h-full">
        <path d={siSpring.path} />
      </svg>
    ),
    defaultColor: '#6DB33F'
  },
  python: {
    component: (color) => (
      <svg viewBox="0 0 24 24" fill={color || iconComponents.python.defaultColor} className="w-full h-full">
        <path d={siPython.path} />
      </svg>
    ),
    defaultColor: '#3776AB'
  },
  cplusplus: {
    component: (color) => (
      <svg viewBox="0 0 24 24" fill={color || iconComponents.cplusplus.defaultColor} className="w-full h-full">
        <path d={siCplusplus.path} />
      </svg>
    ),
    defaultColor: '#00599C'
  },
  github: {
    component: (color) => (
      <svg viewBox="0 0 24 24" fill={color || iconComponents.github.defaultColor} className="w-full h-full">
        <path d={siGithub.path} />
      </svg>
    ),
    defaultColor: 'currentColor'
  },
  firebase: {
    component: (color) => (
      <svg viewBox="0 0 24 24" fill={color || iconComponents.firebase.defaultColor} className="w-full h-full">
        <path d={siFirebase.path} />
      </svg>
    ),
    defaultColor: '#FFCA28'
  },
  nodedotjs: {
    component: (color) => (
      <svg viewBox="0 0 24 24" fill={color || iconComponents.nodedotjs.defaultColor} className="w-full h-full">
        <path d={siNodedotjs.path} />
      </svg>
    ),
    defaultColor: '#339933'
  },
};

// --- Memoized Icon Component ---
const SkillIcon = memo(({ type, color }: SkillIconProps) => {
  const IconData = iconComponents[type];
  return IconData ? IconData.component(color) : null;
});
SkillIcon.displayName = 'SkillIcon';

// --- Configuration for the Orbiting Skills ---
const skillsConfig: SkillConfig[] = [
  { id: 'flutter', orbitRadius: 180, size: 40, speed: 0.5, iconType: 'flutter', phaseShift: 0, glowColor: 'cyan', label: 'Flutter', color: '#02569B' },
  { id: 'react', orbitRadius: 180, size: 45, speed: 0.5, iconType: 'react', phaseShift: Math.PI / 4, glowColor: 'cyan', label: 'React', color: '#61DAFB' },
  { id: 'spring', orbitRadius: 180, size: 40, speed: 0.5, iconType: 'spring', phaseShift: Math.PI / 2, glowColor: 'cyan', label: 'Spring', color: '#6DB33F' },
  { id: 'python', orbitRadius: 180, size: 40, speed: 0.5, iconType: 'python', phaseShift: (3 * Math.PI) / 4, glowColor: 'cyan', label: 'Python', color: '#3776AB' },
  { id: 'cplusplus', orbitRadius: 180, size: 50, speed: -0.5, iconType: 'cplusplus', phaseShift: Math.PI, glowColor: 'purple', label: 'C++', color: '#00599C' },
  { id: 'github', orbitRadius: 180, size: 45, speed: -0.5, iconType: 'github', phaseShift: (5 * Math.PI) / 4, glowColor: 'purple', label: 'GitHub', color: 'currentColor' },
  { id: 'firebase', orbitRadius: 180, size: 40, speed: -0.5, iconType: 'firebase', phaseShift: (6 * Math.PI) / 4, glowColor: 'purple', label: 'Firebase', color: '#FFCA28' },
  { id: 'nodedotjs', orbitRadius: 180, size: 45, speed: -0.5, iconType: 'nodedotjs', phaseShift: (7 * Math.PI) / 4, glowColor: 'purple', label: 'Node.js', color: '#339933' },
];

// --- Memoized Orbiting Skill Component ---
const OrbitingSkill = memo(({ config, angle }: OrbitingSkillProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { orbitRadius, size, iconType, label, color } = config;

  const x = Math.cos(angle) * orbitRadius;
  const y = Math.sin(angle) * orbitRadius;

  return (
    <div
      className="absolute top-1/2 left-1/2 transition-all duration-300 ease-out"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
        zIndex: isHovered ? 20 : 10,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          relative w-full h-full p-2 bg-gray-800/90 backdrop-blur-sm
          rounded-full flex items-center justify-center
          transition-all duration-300 cursor-pointer
          ${isHovered ? 'scale-125 shadow-2xl' : 'shadow-lg hover:shadow-xl'}
        `}
        style={{
          boxShadow: isHovered
            ? `0 0 30px ${color || '#FFFFFF'}40, 0 0 60px ${color || '#FFFFFF'}20`
            : undefined
        }}
      >
        <SkillIcon type={iconType} color={color} />
        {isHovered && (
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900/95 backdrop-blur-sm rounded text-xs text-white whitespace-nowrap pointer-events-none">
            {label}
          </div>
        )}
      </div>
    </div>
  );
});
OrbitingSkill.displayName = 'OrbitingSkill';

// --- Optimized Orbit Path Component ---
const GlowingOrbitPath = memo(({ radius, glowColor = 'cyan', animationDelay = 0 }: GlowingOrbitPathProps) => {
  const glowColors = {
    cyan: {
      primary: 'rgba(6, 182, 212, 0.4)',
      secondary: 'rgba(6, 182, 212, 0.2)',
      border: 'rgba(6, 182, 212, 0.3)'
    },
    purple: {
      primary: 'rgba(147, 51, 234, 0.4)',
      secondary: 'rgba(147, 51, 234, 0.2)',
      border: 'rgba(147, 51, 234, 0.3)'
    }
  };

  const colors = glowColors[glowColor] || glowColors.cyan;

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
      style={{
        width: `${radius * 2}px`,
        height: `${radius * 2}px`,
        animationDelay: `${animationDelay}s`,
      }}
    >
      {/* Glowing background */}
      <div
        className="absolute inset-0 rounded-full animate-pulse"
        style={{
          background: `radial-gradient(circle, transparent 30%, ${colors.secondary} 70%, ${colors.primary} 100%)`,
          boxShadow: `0 0 60px ${colors.primary}, inset 0 0 60px ${colors.secondary}`,
          animation: 'pulse 4s ease-in-out infinite',
          animationDelay: `${animationDelay}s`,
        }}
      />

      {/* Static ring for depth */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          border: `1px solid ${colors.border}`,
          boxShadow: `inset 0 0 20px ${colors.secondary}`,
        }}
      />
    </div>
  );
});
GlowingOrbitPath.displayName = 'GlowingOrbitPath';

// --- Main App Component ---
export default function OrbitingSkills() {
  const [time, setTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      setTime(prevTime => prevTime + deltaTime);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const orbitConfigs: Array<{ radius: number; glowColor: GlowColor; delay: number }> = [
    { radius: 180, glowColor: 'purple', delay: 1.5 }
  ];

  return (
    <div
      className="relative w-full h-full flex items-center justify-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute w-full h-full animate-float">
        <Image
          src="/aditya_meditation.webp"
          alt="Developer's Photo"
          width={300}
          height={300}
          priority
          className="relative object-contain z-10 w-full h-full select-none"
          data-ai-hint="developer portrait"
        />
      </div>


      {/* Render glowing orbit paths */}
      {orbitConfigs.map((config) => (
        <GlowingOrbitPath
          key={`path-${config.radius}`}
          radius={config.radius}
          glowColor={config.glowColor}
          animationDelay={config.delay}
        />
      ))}

      {/* Render orbiting skill icons */}
      {skillsConfig.map((config) => {
        const angle = time * config.speed + (config.phaseShift || 0);
        return (
          <OrbitingSkill
            key={config.id}
            config={config}
            angle={angle}
          />
        );
      })}
    </div>
  );
}
