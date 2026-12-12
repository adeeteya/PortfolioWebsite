"use client";

import * as React from "react";
import { useState, useRef, useEffect } from "react";

export const MouseFollowingEyes: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const eye1Ref = useRef<HTMLDivElement>(null);
  const eye2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="flex justify-center items-center mb-8">
      <div className="flex gap-4">
        <Eye
          mouseX={mousePos.x}
          mouseY={mousePos.y}
          selfRef={eye1Ref}
          otherRef={eye2Ref}
        />
        <Eye
          mouseX={mousePos.x}
          mouseY={mousePos.y}
          selfRef={eye2Ref}
          otherRef={eye1Ref}
        />
      </div>
    </div>
  );
};

interface EyeProps {
  mouseX: number;
  mouseY: number;
  selfRef: React.RefObject<HTMLDivElement | null>;
  otherRef: React.RefObject<HTMLDivElement | null>;
}

const Eye: React.FC<EyeProps> = ({ mouseX, mouseY, selfRef, otherRef }) => {
  const pupilRef = useRef<HTMLDivElement>(null);
  const [center, setCenter] = useState({ x: 0, y: 0 });

  const updateCenter = () => {
    if (!selfRef.current) return;
    const rect = selfRef.current.getBoundingClientRect();
    setCenter({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  useEffect(() => {
    updateCenter();
    window.addEventListener("resize", updateCenter);
    document.addEventListener("scroll", updateCenter, true);
    return () => {
      window.removeEventListener("resize", updateCenter);
      document.removeEventListener("scroll", updateCenter, true);
    };
  }, []);

  useEffect(() => {
    if (!pupilRef.current || center.x === 0) return;

    const isInside = (ref: React.RefObject<HTMLDivElement | null>) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return false;
      return (
        mouseX >= rect.left &&
        mouseX <= rect.right &&
        mouseY >= rect.top &&
        mouseY <= rect.bottom
      );
    };

    if (isInside(selfRef) || isInside(otherRef)) {
      pupilRef.current.style.transform = `translate(0px, 0px)`;
      return;
    }

    const dx = mouseX - center.x;
    const dy = mouseY - center.y;
    const angle = Math.atan2(dy, dx);

    const maxMove = 12;
    const pupilX = Math.cos(angle) * maxMove;
    const pupilY = Math.sin(angle) * maxMove;

    pupilRef.current.style.transform = `translate(${pupilX}px, ${pupilY}px)`;
  }, [mouseX, mouseY, center, selfRef, otherRef]);

  return (
    <div
      ref={selfRef}
      className="relative bg-card border-2 border-primary dark:border-accent rounded-full h-20 w-20 flex items-center justify-center shadow-inner"
    >
      <div
        ref={pupilRef}
        className="absolute bg-primary dark:bg-accent rounded-full h-7 w-7 transition-transform duration-75 ease-out"
      >
        <div className="w-2 h-2 bg-primary-foreground dark:bg-accent-foreground rounded-full absolute top-1 left-1"></div>
      </div>
    </div>
  );
};
