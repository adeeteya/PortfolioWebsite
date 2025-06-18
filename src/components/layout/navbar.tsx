
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { socialLinks } from "@/lib/data";
import { ThemeToggle } from "@/components/theme-toggle";
import { FolderKanban, Briefcase, GraduationCap, Mail } from 'lucide-react';

export function Navbar() {
  const [isExpandedManually, setIsExpandedManually] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLogoFocused, setIsLogoFocused] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const navbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY < 10);
    };
    handleScroll(); // Check initial position
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isEffectivelyExpanded = isAtTop || isExpandedManually || isHovered || isLogoFocused;

  const toggleManualExpansion = () => {
    setIsExpandedManually(!isExpandedManually);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target as Node)) {
        setIsExpandedManually(false);
        // Check if the active element is still within the navbar before collapsing due to blur
        if (document.activeElement && navbarRef.current && !navbarRef.current.contains(document.activeElement)) {
            setIsLogoFocused(false);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = [
    { href: "#projects", label: "Projects", Icon: FolderKanban },
    { href: "#experience", label: "Experience", Icon: Briefcase },
    { href: "#education", label: "Education", Icon: GraduationCap },
    { href: socialLinks.email, label: "Contact", Icon: Mail }
  ];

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
        "rounded-full transition-all duration-300 ease-in-out",
        isEffectivelyExpanded
          ? "w-auto max-w-[calc(100vw-1.25rem)] px-2 sm:px-4 sm:w-[630px] sm:max-w-none" // Adjusted for small screens
          : "w-[72px] px-2",
        "h-[60px]"
      )}
    >
      <button
        onClick={toggleManualExpansion}
        onFocus={() => setIsLogoFocused(true)}
        onBlur={() => {
          // Delay blur handling to allow click on other navbar elements
          setTimeout(() => {
            if (navbarRef.current && document.activeElement && !navbarRef.current.contains(document.activeElement)) {
                setIsLogoFocused(false);
            }
          }, 100); // Small delay to allow other focus events to register
        }}
        className="flex-shrink-0 p-1 rounded-full hover:bg-white/10 dark:hover:bg-black/10 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-colors"
        aria-label={isEffectivelyExpanded && !isAtTop ? "Collapse navigation" : "Expand navigation"}
        aria-expanded={isEffectivelyExpanded}
      >
        <Image
          src="/placeholder.svg"
          alt="FolioForge Logo"
          width={40}
          height={40}
          className="rounded-full"
          priority
        />
      </button>

      <nav
        className={cn(
          "flex items-center justify-center flex-grow overflow-hidden transition-all duration-300 ease-in-out",
          isEffectivelyExpanded
            ? "opacity-100 max-w-full mx-1 sm:mx-4" // Adjusted for small screens
            : "opacity-0 max-w-0 mx-0 pointer-events-none"
        )}
        aria-hidden={!isEffectivelyExpanded}
      >
        {navItems.map((link) => {
          const IconComponent = link.Icon;
          return (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "py-2 text-sm font-medium text-foreground/80 hover:text-primary focus:text-primary dark:hover:text-accent dark:focus:text-accent focus:outline-none rounded-md transition-colors whitespace-nowrap flex items-center justify-center",
                "px-1 sm:px-3" // Adjusted for small screens
              )}
              tabIndex={isEffectivelyExpanded ? 0 : -1}
              aria-label={link.label}
              onClick={() => {
                if (!isAtTop) setIsExpandedManually(false);
              }}
            >
              <IconComponent className={cn(
                "block",
                "h-4 w-4 sm:h-5 sm:w-5" // Adjusted for small screens
              )} />
              <span className="hidden sm:inline-block ml-1 sm:ml-2">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={cn(
        "flex-shrink-0 transition-opacity duration-300 ease-in-out",
        isEffectivelyExpanded ? "opacity-100" : "opacity-0 pointer-events-none"
      )}>
        <ThemeToggle />
      </div>
    </div>
  );
}
