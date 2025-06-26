
import Link from "next/link";
import { Mail, Phone, ExternalLink as GenericExternalLink } from "lucide-react";
import { socialLinks, externalLinks, type ExternalLinkInfo } from "@/lib/data";
import { Marquee } from "@/components/ui/marquee";
import {
  siGithub, siLinkedin, siLeetcode, siGoogleplay, siX, siMedium, siInstagram, siWhatsapp, siBluesky,
  siMastodon, siFacebook, siSnapchat, siSpotify, siDiscord, siReddit, siYoutube, siProducthunt,
  siTelegram, siTiktok, siSubstack, siThreads, siDribbble, siBehance, siFigma, siTwitch,
  siClubhouse, siPinterest, siSoundcloud, siPatreon, siBuymeacoffee, siGoodreads, siTumblr,
  siGumroad, siSteam, siCalendly, siDeviantart, siMyanimelist, siWakatime, siDevdotto, siBento
} from 'simple-icons/icons';
import { MouseFollowingEyes } from "@/components/ui/mouse-following-eyes";

const simpleIconMap: Record<string, { title: string; path: string; hex?: string }> = {
  github: siGithub,
  linkedin: siLinkedin,
  leetcode: siLeetcode,
  googleplay: siGoogleplay,
  x: siX,
  medium: siMedium,
  instagram: siInstagram,
  whatsapp: siWhatsapp,
  bluesky: siBluesky,
  mastodon: siMastodon,
  facebook: siFacebook,
  snapchat: siSnapchat,
  spotify: siSpotify,
  discord: siDiscord,
  reddit: siReddit,
  youtube: siYoutube,
  producthunt: siProducthunt,
  telegram: siTelegram,
  tiktok: siTiktok,
  substack: siSubstack,
  threads: siThreads,
  dribbble: siDribbble,
  behance: siBehance,
  figma: siFigma,
  twitch: siTwitch,
  clubhouse: siClubhouse,
  pinterest: siPinterest,
  soundcloud: siSoundcloud,
  patreon: siPatreon,
  buymeacoffee: siBuymeacoffee,
  goodreads: siGoodreads,
  tumblr: siTumblr,
  gumroad: siGumroad,
  steam: siSteam,
  calendly: siCalendly,
  deviantart: siDeviantart,
  myanimelist: siMyanimelist,
  wakatime: siWakatime,
  devdotto: siDevdotto,
  bento: siBento,
};

export function Footer() {
  return (
    <footer className="bg-muted/50 dark:bg-muted/20 py-16 border-t">
      <div className="container mx-auto px-4">
        
        <MouseFollowingEyes />

        {/* Contact Info - Priority */}
        <div className="mb-12 text-center">
          <h3 className="text-2xl font-headline font-semibold mb-6 text-primary dark:text-accent">
            Get in Touch
          </h3>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
            {socialLinks.email && (
              <Link
                href={socialLinks.email}
                className="flex items-center text-lg text-foreground/80 hover:text-primary transition-colors group"
                aria-label="Email Aditya"
              >
                <Mail className="mr-2 h-5 w-5 flex-shrink-0 text-foreground/60 group-hover:text-primary transition-colors" />
                <span>adeeteya@gmail.com</span>
              </Link>
            )}
            {socialLinks.phone && (
              <Link
                href={socialLinks.phone}
                className="flex items-center text-lg text-foreground/80 hover:text-primary transition-colors group"
                aria-label="Call Aditya"
              >
                <Phone className="mr-2 h-5 w-5 flex-shrink-0 text-foreground/60 group-hover:text-primary transition-colors" />
                <span>+1 (260) 387-2299</span>
              </Link>
            )}
          </div>
        </div>

        {/* External Links Grid */}
        <div className="mb-12">
          <h3 className="text-xl font-headline font-semibold mb-8 text-center text-foreground/80">
            Connect with me
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-5 max-w-5xl mx-auto">
            {externalLinks.map((linkInfo: ExternalLinkInfo) => {
              const SimpleIcon = linkInfo.iconSlug ? simpleIconMap[linkInfo.iconSlug] : null;
              const LucideIconComponent = linkInfo.IconComponent;

              return (
                <Link
                  key={linkInfo.name}
                  href={linkInfo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors group"
                  aria-label={`Aditya on ${linkInfo.name}`}
                >
                  {SimpleIcon ? (
                    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="mr-2 h-4 w-4 flex-shrink-0 group-hover:fill-primary transition-colors" fill="currentColor">
                      <title>{SimpleIcon.title}</title>
                      <path d={SimpleIcon.path} />
                    </svg>
                  ) : LucideIconComponent ? (
                    <LucideIconComponent className="mr-2 h-4 w-4 flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                  ) : (
                    <GenericExternalLink className="mr-2 h-4 w-4 flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                  )}
                  <span className="truncate">{linkInfo.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <Marquee pauseOnHover className="text-xs text-muted-foreground [--duration:40s]">
              <span className="mx-2">Listening to: Run it Up</span>
              <span className="text-primary mx-2">•</span>
              <span className="mx-2">Learning: Data Structures & Algorithm</span>
              <span className="text-primary mx-2">•</span>
              <span className="mx-2">Playing: Paladins</span>
              <span className="text-primary mx-2">•</span>
              <span className="mx-2">Reading: System Design</span>
              <span className="text-primary mx-2">•</span>
            </Marquee>
        </div>

        {/* Copyright & Attribution */}
        <div className="text-center border-t border-border/50 pt-8 mt-12">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Aditya. Thanks for stopping by :)
          </p>
          <p className="text-xs text-muted-foreground mt-1 flex items-center justify-center">
            Developed with
            <img src="/heart_emoji_animation.png" alt="Red Heart" width="20" height="20" className="mx-1" />
            using Next.js & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
