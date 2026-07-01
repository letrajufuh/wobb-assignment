import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

interface RevealOptions {
  y?: number;
  duration?: number;
  delay?: number;
  start?: string;
}

// Fades + lifts a single element in as it enters the viewport. Re-enters
// (toggleActions ...reverse) so it doesn't pop back in abruptly on re-scroll.
export function useReveal<T extends HTMLElement>(options: RevealOptions = {}) {
  const { y = 40, duration = 1, delay = 0, start = "top 88%" } = options;
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, [y, duration, delay, start]);

  return ref;
}
