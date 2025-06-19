
import Link from "next/link";
import { Mail } from "lucide-react";
import { siGithub, siLinkedin } from 'simple-icons/icons';
import { socialLinks } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-muted/50 dark:bg-muted/20 py-12 border-t">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center space-x-6 mb-6">
          <Link href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
            <Button variant="ghost" size="icon" className="text-foreground/70 hover:text-primary active:text-primary">
              <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor">
                <title>{siGithub.title}</title>
                <path d={siGithub.path} />
              </svg>
            </Button>
          </Link>
          <Link href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
            <Button variant="ghost" size="icon" className="text-foreground/70 hover:text-primary active:text-primary">
              <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor">
                <title>{siLinkedin.title}</title>
                <path d={siLinkedin.path} />
              </svg>
            </Button>
          </Link>
          <Link href={socialLinks.email} aria-label="Email Me">
            <Button variant="ghost" size="icon" className="text-foreground/70 hover:text-primary active:text-primary">
              <Mail className="h-6 w-6" />
            </Button>
          </Link>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} FolioForge. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Designed with <span role="img" aria-label="heart">❤️</span> and coded with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
