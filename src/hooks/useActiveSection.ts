import { useEffect, useState } from "react";

/**
 * Returns the id of the listed section that has most recently passed a line
 * 40% of the way down the screen. It depends only on where the page is
 * scrolled to, never on the direction of travel, and sections that are not
 * listed (such as the ones between About and Flights) belong to the one above.
 */
export function useActiveSection(
  ids: readonly string[],
  enabled: boolean,
): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      let currentTop = -Infinity;

      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;

        if (top !== undefined && top <= line && top > currentTop) {
          current = id;
          currentTop = top;
        }
      }

      setActiveId(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids, enabled]);

  return enabled ? activeId : null;
}
