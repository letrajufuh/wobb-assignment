import { Layout } from "@/components/Layout";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { useReveal } from "@/hooks/useReveal";

const QA = [
  {
    q: "What made this feel different from other take-home assignments?",
    a: "Most take-home tests hand you a broken todo app and call it a challenge. Wobb handed me a broken influencer discovery platform — real-looking data, intentional but non-obvious bugs, and a button that said \"Add to List\" with nothing behind it. It felt like joining a team mid-sprint: figure out what's wrong, then make it yours. That's not a test. That's practice for the actual job.",
  },
  {
    q: "What specific problem did you enjoy solving the most?",
    a: "Three YouTube profiles — VladandNiki, Kids Diana Show, Like Nastya — had no username field in the data. The app was silently routing to /profile/undefined and nobody would know unless they clicked those specific cards. Tracing that through the TypeScript types, realising the field was optional in the API but treated as required in the code, building the username ?? handle ?? user_id fallback — that 20-minute debug felt like actual detective work. The other one was generating realistic audience demographics for 24 missing profiles. You can't just make up numbers. Beyoncé's audience looks nothing like T-Series' or Cocomelon's. Getting those right required thinking about who actually watches each creator, not just filling in a template.",
  },
  {
    q: "What would you build next if you had more time?",
    a: "First, a real API layer — the static JSON is fine for a demo but the shortlist feature we built is step one of a workflow that currently lives in brand teams' spreadsheets. Step two: AI-assisted matching — paste in a brand brief and get ranked creator recommendations with a rationale. Step three: campaign tracking — once you add someone to your list, did they actually post? What was the reach? Was the engagement real? The \"Add to List\" button is the beginning of a workflow, not the end of one.",
  },
  {
    q: "What made you want to work at Wobb specifically?",
    a: "The assignment itself. A company that writes a well-crafted take-home — with realistic data, subtle intentional bugs, and genuine room to redesign rather than just fix — is a company where people think carefully about their work. Most internship tests are checkbox exercises. This one felt like a preview of the actual job. That's rare enough to notice, and rare enough to want to be part of.",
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
              <p className="text-[var(--text)] leading-relaxed" style={{ fontSize: "16px" }}>
                {item.a}
              </p>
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
