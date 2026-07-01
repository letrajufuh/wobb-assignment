import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Galaxy } from "@/components/ui/Galaxy";
import { useReveal } from "@/hooks/useReveal";
import { gsap, prefersReducedMotion } from "@/lib/motion";

export function HomePage() {
  const gradientRef = useRef<HTMLDivElement>(null);
  const subRef = useReveal<HTMLParagraphElement>({ delay: 0.5, y: 16 });
  const ctaRef = useReveal<HTMLDivElement>({ delay: 0.75, y: 16 });

  // Continuous idle motion: the gradient layer is oversized and slowly
  // scales/drifts forever, clipped by the hero's overflow-hidden. Transform
  // only, so it stays cheap even while running indefinitely.
  useEffect(() => {
    const el = gradientRef.current;
    if (!el || prefersReducedMotion()) return;

    gsap.set(el, { scale: 1.15 });
    const idle = gsap.to(el, {
      scale: 1.25,
      x: 24,
      y: -16,
      duration: 9,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    return () => {
      idle.kill();
    };
  }, []);

  return (
    <Layout>
      <div className="full-bleed relative -mt-[65px] min-h-[100svh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div
          ref={gradientRef}
          aria-hidden
          className="absolute inset-0 will-change-transform"
          style={{ background: "var(--gradient-hero)" }}
        />
        {/* Galaxy sits above the gradient, transparent background so gradient bleeds through */}
        <div aria-hidden className="absolute inset-0">
          <Galaxy
            starSpeed={0.5}
            density={1}
            hueShift={140}
            speed={1}
            glowIntensity={0.3}
            saturation={0}
            mouseRepulsion
            repulsionStrength={2}
            twinkleIntensity={0.3}
            rotationSpeed={0.1}
            transparent
          />
        </div>

        <div className="relative">
          <SplitHeading
            as="h1"
            text="Find Influencers"
            className="text-white"
            style={{
              fontSize: "clamp(48px, 8vw, 100px)",
              lineHeight: "0.88",
            }}
          />
          <p ref={subRef} className="text-white/80 mt-4" style={{ fontSize: "20px", lineHeight: "1.25" }}>
            Browse top creators across Instagram, YouTube, and TikTok
          </p>

          <div ref={ctaRef} className="mt-10 inline-block">
            <MagneticButton>
              <Link
                to="/explore"
                style={{ borderRadius: "64px", fontFamily: "var(--font-disp)", fontSize: "11px", letterSpacing: "-0.02em" }}
                className="inline-flex px-8 py-3.5 uppercase bg-[var(--text-h)] text-white no-underline hover:bg-black transition-colors"
              >
                Explore
              </Link>
            </MagneticButton>
          </div>
        </div>
      </div>
    </Layout>
  );
}
