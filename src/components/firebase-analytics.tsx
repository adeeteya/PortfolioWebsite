"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { analytics } from "@/lib/firebase";
import { logEvent } from "firebase/analytics";

export function FirebaseAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    const logAnalyticsEvent = async () => {
      if (process.env.NODE_ENV !== 'production') return;

      const analyticsInstance = await analytics;
      if (analyticsInstance) {
        logEvent(analyticsInstance, "page_view", {
          page_path: pathname,
          page_location: window.location.href,
          page_title: document.title,
        });
      }
    };

    if (typeof window !== 'undefined') {
      logAnalyticsEvent();
    }
  }, [pathname]);

  return null;
}
