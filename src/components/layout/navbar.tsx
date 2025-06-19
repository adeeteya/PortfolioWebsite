
"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { FolderKanban, Home, Briefcase, GraduationCap } from 'lucide-react';

export function Navbar() {
  const [isExpandedManually, setIsExpandedManually] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLogoFocused, setIsLogoFocused] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [activeSection, setActiveSection] = useState("#hero");
  const navbarRef = useRef<HTMLDivElement>(null);

  const navItems = useMemo(() => [
    { href: "#hero", label: "Home", Icon: Home, isExternal: false },
    { href: "#projects", label: "Projects", Icon: FolderKanban, isExternal: false },
    { href: "#experience", label: "Experience", Icon: Briefcase, isExternal: false },
    // { href: "#education", label: "Education", Icon: GraduationCap, isExternal: false }, // Removed as per previous request
    // { href: "mailto:your.email@example.com", label: "Contact", Icon: Mail, isExternal: true }, // Removed as per previous request
  ], []);

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY < 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target as Node)) {
        setIsExpandedManually(false);
        if (document.activeElement && navbarRef.current && !navbarRef.current.contains(document.activeElement)) {
            setIsLogoFocused(false);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-80px 0px -50% 0px", // Adjust rootMargin if navbar height changes
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      const intersectingEntries = entries.filter(entry => entry.isIntersecting);

      if (intersectingEntries.length > 0) {
        // Sort by which section is highest on the screen
        intersectingEntries.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        // The first one in the sorted list is the "most current" active section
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
  }, [navItems]); // Depend on navItems

  const isEffectivelyExpanded = isAtTop || isExpandedManually || isHovered || isLogoFocused;

  const toggleManualExpansion = () => {
    setIsExpandedManually(!isExpandedManually);
  };

  return (
    <div
      ref={navbarRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "fixed top-5 left-1/2 -translate-x-1/2 z-50",
        "flex items-center",
        "bg-background/80 dark:bg-background/60 backdrop-blur-xl shadow-glass",
        "border border-white/20 dark:border-white/10",
        "rounded-full transition-all duration-500 ease-in-out", // Updated duration
        isEffectivelyExpanded
          ? "w-auto max-w-[calc(100vw-1.25rem)] px-2 sm:px-4 sm:w-auto sm:max-w-none"
          : "w-[72px] px-2",
        "h-[60px]"
      )}
    >
      <button
        onClick={toggleManualExpansion}
        onFocus={() => setIsLogoFocused(true)}
        onBlur={() => {
          setTimeout(() => {
            if (navbarRef.current && document.activeElement && !navbarRef.current.contains(document.activeElement)) {
                setIsLogoFocused(false);
            }
          }, 100); 
        }}
        className="flex-shrink-0 p-1 rounded-full hover:bg-white/10 dark:hover:bg-black/10 focus:outline-none transition-colors"
        aria-label={isEffectivelyExpanded && !isAtTop ? "Collapse navigation" : "Expand navigation"}
        aria-expanded={isEffectivelyExpanded}
      >
        <Image
          src="/favicon.webp"
          alt="Aditya Logo"
          width={40}
          height={40}
          className="rounded-full"
          priority
        />
      </button>

      <nav
        className={cn(
          "flex items-center justify-center flex-grow overflow-hidden transition-all duration-500 ease-in-out", // Updated duration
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
                  : "text-foreground/80 hover:text-primary dark:hover:text-accent focus:text-primary dark:focus:text-accent focus:outline-none" // Removed focus ring
              )}
              tabIndex={isEffectivelyExpanded ? 0 : -1}
              aria-label={link.label}
              aria-current={isActive && !link.isExternal ? "page" : undefined}
              onClick={() => {
                if (!isAtTop) setIsExpandedManually(false);
                if (!link.isExternal && link.href.startsWith("#")) {
                  setActiveSection(link.href); 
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
        "flex-shrink-0 transition-opacity duration-500 ease-in-out", // Updated duration
        isEffectivelyExpanded ? "opacity-100" : "opacity-0 pointer-events-none"
      )}>
        <ThemeToggle />
      </div>
    </div>
  );
}
