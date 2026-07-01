import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

interface StaggerOptions {
  selector: string;
  y?: number;
  stagger?: number;
  duration?: number;
  scroll?: boolean;
}

// Staggers the direct children matching `selector` in as a group. `deps`
// controls re-triggering — pass things like [platform, items.length] so a
// filtered list re-animates in instead of just snapping to its new contents.
export function useStaggerReveal<T extends HTMLElement>(
  { selector, y = 24, stagger = 0.06, duration = 0.6, scroll = false }: StaggerOptions,
  deps: unknown[] = []
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const items = el.querySelectorAll<HTMLElement>(selector);
    if (items.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: "power3.out",
          ...(scroll && {
            scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" },
          }),
        }
      );
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
