import { Layout } from "@/components/Layout";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { useReveal } from "@/hooks/useReveal";

const QA = [
  {
    q: "What made this feel different from other take-home assignments?",
    a: `Most take-home assignments just throw a broken todo app at you and call it a day. Wobb handed me a broken influencer discovery platform with real-looking data, bugs that weren't obvious, and an "Add to List" button that literally did nothing. Felt less like an assignment and more like getting dropped into a team mid-sprint. First fix what's broken, then build on top of it. Way closer to what the actual job feels like.`,
  },
  {
    q: "What specific problem did you enjoy solving the most?",
    a: `Three YouTube profiles — Vlad and Niki, Kids Diana Show, and Like Nastya — had no username field in the data. Every click on those cards quietly routed to /profile/undefined. Easy to miss unless you happened to open those exact profiles. Tracked it down through the TypeScript types, found the API treated username as optional while the app assumed it always existed, then fixed it with a username → handle → user_id fallback. Probably a 20-minute fix, but it felt like proper debugging instead of guessing.

The other task was filling audience demographics for 24 missing profiles. Copy-pasting fake percentages would've been easy, but it would've looked wrong immediately. Beyoncé's audience isn't the same as T-Series', and neither looks like Cocomelon's. Each profile needed demographics that actually matched the creator instead of a generic template.`,
  },
  {
    q: "What would you build next if you had more time?",
    a: `I'm currently doing an internship alongside this assignment, so most of the work happened late at night after wrapping up my internship work. With the time I had, I focused on fixing the important bugs, building the shortlist feature, and making sure everything actually worked instead of trying to cram in more features.

If I had more time, I'd mainly do two things. First, I'd spend more time on the UI because I think it could look and feel a lot better than it does right now. Second, I'd replace the static JSON with a proper API and turn the shortlist into a full workflow with AI-powered creator matching and campaign tracking. Right now, "Add to List" is just the beginning. I wanted it to become the starting point of the whole campaign flow.`,
  },
  {
    q: "What made you want to work at Wobb specifically?",
    a: `The assignment itself. A company that writes a well-crafted take-home — with realistic data, subtle intentional bugs, and genuine room to redesign rather than just fix — is a company where people think carefully about their work. Most internship tests are checkbox exercises. This one felt like a preview of the actual job. That's rare enough to notice, and rare enough to want to be part of.`,
  },
];

export function SecretPage() {
  const ref1 = useReveal<HTMLDivElement>({ y: 32, delay: 0.1 });
  const ref2 = useReveal<HTMLDivElement>({ y: 32, delay: 0.15 });
  const ref3 = useReveal<HTMLDivElement>({ y: 32, delay: 0.2 });
  const ref4 = useReveal<HTMLDivElement>({ y: 32, delay: 0.25 });
  const refs = [ref1, ref2, ref3, ref4];

  return (
    <Layout>
      <div className="max-w-2xl mx-auto py-16">
        {/* Header */}
        <p className="text-xs uppercase tracking-widest text-[var(--iris)] mb-4" style={{ fontFamily: "var(--font-disp)" }}>
          You weren't supposed to find this
        </p>
        <SplitHeading
          as="h1"
          text="The real review"
          className="text-[var(--text-h)] mb-16"
          style={{ fontSize: "clamp(40px, 6vw, 72px)", lineHeight: "0.9" }}
        />

        {/* Q&A */}
        <div className="flex flex-col gap-14">
          {QA.map((item, i) => (
            <div key={i} ref={refs[i]}>
              <p
                className="text-[var(--text-h)] mb-4"
                style={{ fontFamily: "var(--font-disp)", fontSize: "clamp(14px, 1.8vw, 18px)", letterSpacing: "-0.02em", lineHeight: "1.3" }}
              >
                {item.q}
              </p>
              <div className="flex flex-col gap-4">
                {item.a.split("\n\n").map((para, j) => (
                  <p key={j} className="text-[var(--text)] leading-relaxed" style={{ fontSize: "16px" }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-[var(--border)]">
          <p className="text-xs text-[var(--text)]">
            Built with too much GSAP, not enough sleep, and genuine excitement about what this product could become.
          </p>
        </div>
      </div>
    </Layout>
  );
}
