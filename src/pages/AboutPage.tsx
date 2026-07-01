import { Layout } from "@/components/Layout";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { useReveal } from "@/hooks/useReveal";

export function AboutPage() {
  const paraRef = useReveal<HTMLParagraphElement>({ delay: 0.25, y: 24, start: "top 80%" });

  return (
    <Layout>
      <div className="full-bleed -mt-[65px] min-h-[100svh]" style={{ background: "var(--text-h)" }}>
        <div className="max-w-[1200px] mx-auto px-6 pt-[150px] pb-24">
          <SplitHeading
            as="h2"
            text="The fastest way to discover creators worth partnering with."
            className="max-w-3xl"
            style={{
              fontSize: "clamp(40px, 6vw, 80px)",
              lineHeight: "0.9",
              color: "var(--card-bg)",
            }}
          />
          <p
            ref={paraRef}
            className="max-w-2xl mt-8"
            style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(14px, 1.1vw, 17px)", lineHeight: "1.65", color: "var(--border)" }}
          >
            Finding the right influencer shouldn't take hours of scrolling, spreadsheets,
            or guesswork. Find Influencers helps brands discover creators across platforms,
            evaluate their profiles, and build shortlists with confidence—all in one place.
          </p>
        </div>
      </div>
    </Layout>
  );
}
