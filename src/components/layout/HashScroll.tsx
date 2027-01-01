"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const interactions = ["wheel", "touchstart", "keydown", "mousedown"] as const;

/**
 * Jumps to the #anchor in the address bar and keeps it in place while the page
 * settles. Browsers don't always do this on a direct load, so a link such as
 * /flights#karachi-lahore could open at the top. Slide-in animations and late
 * layout changes can also move the target after the first jump, so for the
 * first few seconds it is checked every 100ms and nudged back into place.
 *
 * It stops as soon as the visitor scrolls or presses a key. On a reload or when
 * going back or forward it does nothing, because the browser restores the
 * visitor's scroll position itself.
 */
export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.location.hash) return;

    const [navigation] = performance.getEntriesByType("navigation");

    if (
      navigation &&
      (navigation as PerformanceNavigationTiming).type !== "navigate"
    ) {
      return;
    }

    let stopped = false;
    const stop = () => {
      stopped = true;
    };

    const check = () => {
      if (stopped) return;

      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = document.getElementById(id);

      if (!target) return;

      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;

      if (Math.abs(target.getBoundingClientRect().top - margin) > 1) {
        target.scrollIntoView({ block: "start", behavior: "instant" });
      }
    };

    interactions.forEach((name) =>
      window.addEventListener(name, stop, { once: true, passive: true }),
    );

    check();
    const timer = setInterval(check, 100);
    const giveUp = setTimeout(() => clearInterval(timer), 5000);

    window.addEventListener("load", check);
    document.fonts?.ready.then(check);

    return () => {
      stopped = true;
      clearInterval(timer);
      clearTimeout(giveUp);
      window.removeEventListener("load", check);
      interactions.forEach((name) => window.removeEventListener(name, stop));
    };
  }, [pathname]);

  return null;
}
