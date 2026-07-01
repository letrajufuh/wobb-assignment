import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

// Custom cursor: a tight dot plus a lagging ring that expands over anything
// marked data-cursor-hover (nav pills, magnetic buttons). Desktop/mouse only.
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const ringX = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });

    const onMove = (e: globalThis.MouseEvent) => {
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
    };

    const onEnter = () => gsap.to(ring, { scale: 1.8, duration: 0.3, ease: "power3.out" });
    const onLeave = () => gsap.to(ring, { scale: 1, duration: 0.3, ease: "power3.out" });

    const hoverTargets = () => document.querySelectorAll<HTMLElement>("[data-cursor-hover]");
    const attach = () => {
      hoverTargets().forEach((t) => {
        t.addEventListener("mouseenter", onEnter);
        t.addEventListener("mouseleave", onLeave);
      });
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    attach();
    document.documentElement.classList.add("custom-cursor-active");

    // Pages mount/unmount their own hoverable buttons as routes change.
    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", onMove);
      hoverTargets().forEach((t) => {
        t.removeEventListener("mouseenter", onEnter);
        t.removeEventListener("mouseleave", onLeave);
      });
      observer.disconnect();
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white pointer-events-none z-[999] hidden md:block"
        style={{ mixBlendMode: "difference" }}
      />
      <div
        ref={dotRef}
        aria-hidden
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-white pointer-events-none z-[999] hidden md:block"
        style={{ mixBlendMode: "difference" }}
      />
    </>
  );
}
