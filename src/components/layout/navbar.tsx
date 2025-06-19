
"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { FolderKanban, Home, Briefcase } from 'lucide-react';
import { useIsMobile } from "@/hooks/use-mobile";

export function Navbar() {
  const [isHovered, setIsHovered] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);
  
  const isMobile = useIsMobile();
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);
  const mobileCollapseTimerRef = useRef<NodeJS.Timeout | null>(null);

  const navItems = useMemo(() => [
    { href: "#hero", label: "Home", Icon: Home, isExternal: false },
    { href: "#projects", label: "Projects", Icon: FolderKanban, isExternal: false },
    { href: "#experience", label: "Experience", Icon: Briefcase, isExternal: false },
  ], []);

  const circumference = 2 * Math.PI * 20; // Radius of 20 for progress circle

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY < 10); // Consider "at top" if scrollY is less than 10px

      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const scrollableHeight = docHeight - clientHeight;

      if (scrollableHeight > 0) {
        const progress = (scrollTop / scrollableHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      } else {
        setScrollProgress(scrollTop > 0 ? 100 : 0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Call once on mount to set initial state

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const dashOffset = circumference - (scrollProgress / 100) * circumference;

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-80px 0px -50% 0px", // Adjust rootMargin to be more sensitive near the top
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      const intersectingEntries = entries.filter(entry => entry.isIntersecting);
      if (intersectingEntries.length > 0) {
        // Sort by vertical position; the one highest on screen is "most" active
        intersectingEntries.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        setActiveSection(`#${intersectingEntries[0].target.id}`);
      }
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sectionsToObserve = navItems
      .filter(item => !item.isExternal && item.href.startsWith("#"))
      .map(item => document.getElementById(item.href.substring(1)))
      .filter(el => el !== null) as HTMLElement[];

    sectionsToObserve.forEach(section => observer.observe(section));

    return () => {
      sectionsToObserve.forEach(section => {
        if (section) observer.unobserve(section);
      });
      observer.disconnect();
    };
  }, [navItems]);

  // Mobile auto-collapse timer cleanup
  useEffect(() => {
    return () => {
      if (mobileCollapseTimerRef.current) {
        clearTimeout(mobileCollapseTimerRef.current);
      }
    };
  }, []);

  // Reset mobile expansion if screen size changes from mobile to desktop
  useEffect(() => {
    if (!isMobile && isMobileExpanded) {
      setIsMobileExpanded(false);
      if (mobileCollapseTimerRef.current) {
        clearTimeout(mobileCollapseTimerRef.current);
        mobileCollapseTimerRef.current = null;
      }
    }
  }, [isMobile, isMobileExpanded]);


  const handleLogoClick = () => {
    if (isMobile) {
      if (isMobileExpanded) {
        setIsMobileExpanded(false);
        if (mobileCollapseTimerRef.current) {
          clearTimeout(mobileCollapseTimerRef.current);
          mobileCollapseTimerRef.current = null;
        }
      } else {
        setIsMobileExpanded(true);
        if (mobileCollapseTimerRef.current) {
          clearTimeout(mobileCollapseTimerRef.current);
        }
        mobileCollapseTimerRef.current = setTimeout(() => {
          setIsMobileExpanded(false);
          mobileCollapseTimerRef.current = null;
        }, 3000);
      }
    }
    // On desktop, logo click does not toggle expansion
  };

  const isEffectivelyExpanded = isMobile ? (isMobileExpanded || isAtTop) : (isHovered || isAtTop);

  return (
    <div
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      className={cn(
        "fixed top-5 left-1/2 -translate-x-1/2 z-50",
        "flex items-center",
        "bg-background/80 dark:bg-background/60 backdrop-blur-xl shadow-glass",
        "border border-white/20 dark:border-white/10",
        "rounded-full transition-all duration-500 ease-in-out",
        isEffectivelyExpanded
          ? "w-60 max-w-[calc(100vw-1.25rem)] px-3 sm:px-4 sm:w-[630px] sm:max-w-none"
          : "w-[72px] px-2",
        "h-[60px]"
      )}
    >
      <button
        onClick={handleLogoClick}
        className="relative flex-shrink-0 p-1 rounded-full hover:bg-white/10 dark:hover:bg-black/10 focus:outline-none transition-colors"
        aria-label={isMobile ? (isMobileExpanded ? "Collapse navigation" : "Expand navigation") : "Aditya Logo"}
        aria-expanded={isEffectivelyExpanded}
      >
        <svg
          width="44"
          height="44"
          viewBox="0 0 44 44"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <circle
            cx="22"
            cy="22"
            r="20"
            strokeWidth="2.5"
            fill="transparent"
            className="stroke-muted opacity-30 dark:opacity-20"
          />
          <circle
            cx="22"
            cy="22"
            r="20"
            strokeWidth="2.5"
            fill="transparent"
            className="stroke-primary dark:stroke-white"
            strokeLinecap="round"
            transform="rotate(-90 22 22)"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: dashOffset,
              transitionProperty: 'stroke-dashoffset, stroke',
              transitionDuration: '0.1s',
              transitionTimingFunction: 'linear',
            }}
          />
        </svg>
        <Image
          src="/aditya_logo.webp"
          alt="Aditya Logo"
          width={40}
          height={40}
          className="rounded-full relative z-10"
          priority
        />
      </button>

      <nav
        className={cn(
          "flex items-center justify-center flex-grow overflow-hidden transition-all duration-500 ease-in-out",
          isEffectivelyExpanded
            ? "opacity-100 max-w-full mx-1 sm:mx-4"
            : "opacity-0 max-w-0 mx-0 pointer-events-none"
        )}
        aria-hidden={!isEffectivelyExpanded}
      >
        {navItems.map((link) => {
          const IconComponent = link.Icon;
          const isActive = activeSection === link.href;

          return (
            <Link
              key={link.label}
              href={link.href}
              target={link.isExternal ? "_blank" : undefined}
              rel={link.isExternal ? "noopener noreferrer" : undefined}
              className={cn(
                "py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap flex items-center justify-center",
                "px-1 sm:px-3",
                isActive && !link.isExternal
                  ? "text-primary dark:text-accent font-semibold"
                  : "text-foreground/80 hover:text-primary dark:hover:text-accent focus:text-primary dark:focus:text-accent focus:outline-none",
                (isMobile && isEffectivelyExpanded) || !isMobile ? "pointer-events-auto" : "pointer-events-none" 
              )}
              tabIndex={isEffectivelyExpanded ? 0 : -1}
              aria-label={link.label}
              aria-current={isActive && !link.isExternal ? "page" : undefined}
              onClick={() => {
                if (!link.isExternal && link.href.startsWith("#")) {
                  setActiveSection(link.href);
                }
                if (isMobile && isMobileExpanded && link.href!="#hero") { // Contract mobile nav on item click if it was manually expanded
                  setIsMobileExpanded(false);
                  if (mobileCollapseTimerRef.current) {
                    clearTimeout(mobileCollapseTimerRef.current);
                    mobileCollapseTimerRef.current = null;
                  }
                }
              }}
            >
              <IconComponent className={cn(
                "block",
                "h-4 w-4 sm:h-5 sm:w-5"
              )} />
              <span className="hidden sm:inline-block ml-1 sm:ml-2">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={cn(
        "flex-shrink-0 transition-opacity duration-500 ease-in-out",
        isEffectivelyExpanded ? "opacity-100" : "opacity-0 pointer-events-none"
      )}>
        <ThemeToggle />
      </div>
    </div>
  );
}
