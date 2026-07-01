import { useEffect, useRef, type CSSProperties } from "react";
import { gsap, SplitText, prefersReducedMotion } from "@/lib/motion";

interface SplitHeadingProps {
  as?: "h1" | "h2";
  text: string;
  className?: string;
  style?: CSSProperties;
  delay?: number;
}

// Masks each word and slides it up into place — the word-mask reveal is the
// signature "editorial site" text animation. Falls back to plain static text
// under prefers-reduced-motion.
export function SplitHeading({ as = "h2", text, className = "", style, delay = 0 }: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const split = new SplitText(el, { type: "words", mask: "words" });
      gsap.fromTo(
        split.words,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          delay,
          stagger: 0.06,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, text]);

  const Tag = as;
  return (
    <Tag ref={ref} className={className} style={style}>
      {text}
    </Tag>
  );
}
