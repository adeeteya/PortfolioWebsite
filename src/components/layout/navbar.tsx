"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { FolderKanban, Home, Briefcase } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export function Navbar() {
  const [isHovered, setIsHovered] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);

  const isMobile = useIsMobile();
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);
  const mobileCollapseTimerRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const navItems = useMemo(
    () => [
      { href: "#hero", label: "Home", Icon: Home, isExternal: false },
      {
        href: "#projects",
        label: "Projects",
        Icon: FolderKanban,
        isExternal: false,
      },
      {
        href: "#journey",
        label: "Journey",
        Icon: Briefcase,
        isExternal: false,
      },
    ],
    [],
  );

  const circumference = 2 * Math.PI * 20;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollIsAtTop = window.scrollY < 10;
      setIsAtTop(currentScrollIsAtTop);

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
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const dashOffset = circumference - (scrollProgress / 100) * circumference;

  useEffect(() => {
    return () => {
      if (mobileCollapseTimerRef.current) {
        clearTimeout(mobileCollapseTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isMobile && isMobileExpanded) {
      setIsMobileExpanded(false);
      if (mobileCollapseTimerRef.current) {
        clearTimeout(mobileCollapseTimerRef.current);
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
  };

  const isEffectivelyExpanded = isMobile
    ? isMobileExpanded || isAtTop
    : isHovered || isAtTop;

  useGSAP(
    () => {
      if (navRef.current) {
        const mobileExpandedWidth = 240; // w-60
        const desktopExpandedWidth = 630;
        const collapsedWidth = 72; // w-[72px]

        const targetWidth = isEffectivelyExpanded
          ? isMobile
            ? mobileExpandedWidth
            : desktopExpandedWidth
          : collapsedWidth;

        const targetPadding = isEffectivelyExpanded ? (isMobile ? 12 : 16) : 8;

        // Use a bouncy animation for expansion and a smoother one for contraction
        const easeType = isEffectivelyExpanded
          ? "elastic.out(0.5, 0.4)"
          : "power4.out";
        const duration = isEffectivelyExpanded ? 1.2 : 0.5;

        gsap.to(navRef.current, {
          width: targetWidth,
          paddingLeft: targetPadding,
          paddingRight: targetPadding,
          duration: duration,
          ease: easeType,
          overwrite: "auto",
          onUpdate: function () {
            // This prevents the weird bounce on contraction
            if (navRef.current && !isEffectivelyExpanded) {
              const currentWidth = navRef.current.offsetWidth;
              if (currentWidth < collapsedWidth) {
                gsap.set(navRef.current, { width: collapsedWidth });
              }
            }
          },
        });
      }
    },
    [isEffectivelyExpanded, isMobile],
    { scope: navRef },
  );

  return (
    <div
      ref={navRef}
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      className={cn(
        "fixed top-5 left-1/2 -translate-x-1/2 z-50",
        "flex items-center",
        "bg-background/80 dark:bg-background/60 backdrop-blur-xl shadow-glass",
        "border border-white/20 dark:border-white/10",
        "rounded-full",
        "h-[60px] w-[72px] px-2",
      )}
    >
      <button
        onClick={handleLogoClick}
        className="relative flex-shrink-0 p-1 rounded-full hover:bg-white/10 dark:hover:bg-black/10 focus:outline-none transition-colors"
        aria-label={
          isMobile
            ? isMobileExpanded
              ? "Collapse navigation"
              : "Expand navigation"
            : "Aditya Logo"
        }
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
              transitionProperty: "stroke-dashoffset, stroke",
              transitionDuration: "0.1s",
              transitionTimingFunction: "linear",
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
          "flex items-center justify-center flex-grow overflow-hidden transition-opacity duration-300 ease-in-out",
          isEffectivelyExpanded
            ? "opacity-100 mx-1 md:mx-4"
            : "opacity-0 mx-0 pointer-events-none",
        )}
        aria-hidden={!isEffectivelyExpanded}
      >
        {navItems.map((link) => {
          const IconComponent = link.Icon;

          return (
            <Link
              key={link.label}
              href={link.href}
              target={link.isExternal ? "_blank" : undefined}
              rel={link.isExternal ? "noopener noreferrer" : undefined}
              className={cn(
                "py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap flex items-center justify-center",
                "px-1 sm:px-2 md:px-3",
                "text-foreground/80 hover:text-primary dark:hover:text-accent focus:text-primary dark:focus:text-accent focus:outline-none",
                (isMobile && isEffectivelyExpanded) || !isMobile
                  ? "pointer-events-auto"
                  : "pointer-events-none",
              )}
              tabIndex={isEffectivelyExpanded ? 0 : -1}
              aria-label={link.label}
              onClick={() => {
                if (link.label !== "Home" && isMobile && isMobileExpanded) {
                  setIsMobileExpanded(false);
                  if (mobileCollapseTimerRef.current) {
                    clearTimeout(mobileCollapseTimerRef.current);
                    mobileCollapseTimerRef.current = null;
                  }
                }
              }}
            >
              <IconComponent className={cn("block", "h-5 w-5")} />
              <span className="hidden md:inline-block ml-1 md:ml-2">
                {link.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div
        className={cn(
          "flex-shrink-0 transition-opacity duration-150 ease-in-out",
          isEffectivelyExpanded
            ? "opacity-100"
            : "opacity-0 pointer-events-none",
        )}
      >
        <ThemeToggle />
      </div>
    </div>
  );
}
