"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  pauseOnHover?: boolean;
  reverse?: boolean;
  fade?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function Marquee({
  className,
  pauseOnHover = false,
  reverse = false,
  fade = false,
  children,
  ...props
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group relative flex w-full overflow-hidden",
        className,
      )}
      {...props}
    >
      <div
        className={cn("flex min-w-full shrink-0 animate-marquee items-center justify-around gap-4 [animation-play-state:running]", {
          "group-hover:[animation-play-state:paused]": pauseOnHover,
          "[animation-direction:reverse]": reverse,
        })}
      >
        {children}
      </div>
      <div
        className={cn("flex min-w-full shrink-0 animate-marquee items-center justify-around gap-4 [animation-play-state:running]", {
          "group-hover:[animation-play-state:paused]": pauseOnHover,
          "[animation-direction:reverse]": reverse,
        })}
        aria-hidden="true"
      >
        {children}
      </div>

      {fade && (
        <>
          <div className="pointer-events-none absolute left-0 top-0 h-full w-1/6 bg-gradient-to-r from-background to-transparent"></div>
          <div className="pointer-events-none absolute right-0 top-0 h-full w-1/6 bg-gradient-to-l from-background to-transparent"></div>
        </>
      )}
    </div>
  );
}
