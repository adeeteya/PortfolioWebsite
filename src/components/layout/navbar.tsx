"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, CodeXml } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopNavExpanded, setIsDesktopNavExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const linkClasses = "px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary hover:bg-primary/10";
  const expandedLinkClasses = "px-4 py-2 text-base";

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        isScrolled ? "bg-background/80 backdrop-blur-lg shadow-md" : "bg-transparent",
        "md:py-2" 
      )}
      onMouseEnter={() => setIsDesktopNavExpanded(true)}
      onMouseLeave={() => setIsDesktopNavExpanded(false)}
    >
      <div className={cn(
        "container mx-auto px-4 transition-all duration-300 ease-in-out",
        isDesktopNavExpanded && !isMobileMenuOpen ? "max-w-4xl" : "max-w-3xl md:max-w-5xl lg:max-w-6xl",
      )}>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold font-headline text-primary" aria-label="FolioForge Home">
            <CodeXml className="h-7 w-7" />
            <span>FolioForge</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 transition-all duration-300 ease-in-out">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={cn(linkClasses, isDesktopNavExpanded && expandedLinkClasses)}>
                {link.label}
              </Link>
            ))}
            <div className={cn("transition-transform duration-300 ease-in-out", isDesktopNavExpanded ? "scale-110 ml-2" : "scale-100")}>
              <ThemeToggle />
            </div>
          </nav>

          {/* Mobile Navigation Trigger */}
          <div className="md:hidden flex items-center">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={toggleMobileMenu} className="ml-2" aria-label="Toggle mobile menu">
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md shadow-lg absolute w-full left-0 top-16">
          <nav className="flex flex-col items-center space-y-2 px-2 pt-2 pb-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block w-full text-center px-3 py-2 rounded-md text-base font-medium hover:text-primary hover:bg-primary/10"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
