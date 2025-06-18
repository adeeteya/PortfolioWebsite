
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { socialLinks } from "@/lib/data"; // originalNavLinks removed as we define nav items locally
import { ThemeToggle } from "@/components/theme-toggle";
import { FolderKanban, Briefcase, GraduationCap, Mail } from 'lucide-react'; // Icons for nav links

export function Navbar() {
  const [isExpandedManually, setIsExpandedManually] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLogoFocused, setIsLogoFocused] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const navbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY < 10); // Using a small threshold
    };

    // Initial check
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isEffectivelyExpanded = isAtTop || isExpandedManually || isHovered || isLogoFocused;

  const toggleManualExpansion = () => {
    setIsExpandedManually(!isExpandedManually);
     if (isAtTop && !isExpandedManually) { // If at top and we are trying to collapse manually
      // Prevent manual collapse if we want it to stay open at the top
      // Or, allow manual collapse to override isAtTop if desired by changing this logic
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target as Node)) {
        setIsExpandedManually(false);
        setIsLogoFocused(false); 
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
        isEffectivelyExpanded ? "w-auto sm:w-[630px] px-4" : "w-[72px] px-2",
        "h-[60px]"
      )}
    >
      <button
        onClick={toggleManualExpansion}
        onFocus={() => setIsLogoFocused(true)}
        onBlur={() => {
          setTimeout(() => {
            if (!navbarRef.current?.contains(document.activeElement)) {
                setIsLogoFocused(false);
            }
          }, 100);
        }}
        className="flex-shrink-0 p-1 rounded-full hover:bg-white/10 dark:hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors"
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
          isEffectivelyExpanded ? "opacity-100 max-w-full mx-2 sm:mx-4" : "opacity-0 max-w-0 mx-0 pointer-events-none"
        )}
        aria-hidden={!isEffectivelyExpanded}
      >
        {navItems.map((link) => {
          const IconComponent = link.Icon;
          return (
            <Link
              key={link.label}
              href={link.href}
              className="px-2 sm:px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary focus:text-primary focus:outline-none focus:ring-1 focus:ring-primary/50 rounded-md transition-colors whitespace-nowrap flex items-center justify-center"
              tabIndex={isEffectivelyExpanded ? 0 : -1}
              aria-label={link.label}
              onClick={() => {
                if (!isAtTop) setIsExpandedManually(false); // Close on nav link click if not at top
              }}
            >
              <IconComponent className="h-5 w-5 block sm:hidden" />
              <span className="hidden sm:inline">{link.label}</span>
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

