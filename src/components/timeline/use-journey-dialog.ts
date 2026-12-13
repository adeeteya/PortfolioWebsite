"use client";

import { useRef, useState, type RefObject } from "react";
import { flushSync } from "react-dom";

export function useJourneyDialog(row: RefObject<HTMLElement | null>) {
  const [open, setOpen] = useState(false);
  const transition = useRef<ViewTransition | null>(null);

  function onOpenChange(next: boolean) {
    const item = row.current;
    if (
      !item ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setOpen(next);
      return;
    }

    // Only the selected tile and its portalled dialog share a snapshot name.
    item.dataset.morphing = "";
    const current = document.startViewTransition(() => {
      flushSync(() => setOpen(next));
      if (!next) {
        // A breakpoint change can push the original row outside the viewport.
        const bounds = item.getBoundingClientRect();
        if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) {
          item.scrollIntoView({ block: "center", behavior: "instant" });
        }
      }
    });
    transition.current = current;
    current.finished.finally(() => {
      if (transition.current === current) {
        delete item.dataset.morphing;
        transition.current = null;
      }
    });
  }

  function onCloseAutoFocus(event: Event) {
    // Radix tracks the last mounted trigger, which may be hidden at this breakpoint.
    const buttons = row.current?.querySelectorAll<HTMLButtonElement>('button[aria-haspopup="dialog"]');
    const tile = Array.from(buttons ?? []).find(button => button.getClientRects().length > 0);
    if (tile) {
      event.preventDefault();
      tile.focus({ preventScroll: true });
    }
  }

  return {
    dialogProps: { open, onOpenChange },
    contentProps: {
      onCloseAutoFocus,
      className: "journey-dialog max-w-3xl max-h-[90vh] flex flex-col p-0",
    },
  };
}
