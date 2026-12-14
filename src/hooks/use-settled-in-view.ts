"use client";

import { useInView } from "framer-motion";
import { useEffect, useState, type RefObject } from "react";

// Skip expensive startup when a section is only passing through the viewport.
// Once started, keep it running through small scrolls until it leaves view.
export function useSettledInView(ref: RefObject<HTMLElement | null>) {
  const visible = useInView(ref);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!visible) {
      setReady(false);
      return;
    }
    if (ready) return;

    const start = () => setReady(true);
    let timer: number;
    const defer = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(start, 120);
    };
    defer();
    // Keep slow, continuous scrolling from starving the content.
    const limit = window.setTimeout(start, 850);
    window.addEventListener("scroll", defer, { passive: true });
    return () => {
      window.removeEventListener("scroll", defer);
      window.clearTimeout(timer);
      window.clearTimeout(limit);
    };
  }, [visible, ready]);

  return visible && ready;
}
