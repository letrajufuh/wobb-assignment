import { useState, useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useListStore } from "@/store/listStore";
import { SelectedList } from "@/components/SelectedList";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useStaggerReveal } from "@/hooks/useStaggerReveal";

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/explore", label: "Explore" },
];

const PILL = { borderRadius: "64px", fontFamily: "var(--font-disp)", fontSize: "11px", letterSpacing: "-0.02em" } as const;

export function Layout({ children }: LayoutProps) {
  const [listOpen, setListOpen] = useState(false);
  const count = useListStore((s) => s.items.length);
  const location = useLocation();
  const navRef = useStaggerReveal<HTMLElement>({ selector: "a", y: 14, stagger: 0.06, duration: 0.5 }, []);

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <>
      {/* Skip navigation — visible on first keyboard Tab */}
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Fixed + transparent so the nav pills can float directly on the home gradient */}
      <header className="fixed top-0 inset-x-0 z-30 bg-transparent" role="banner">
        <div className="flex items-center justify-between px-6 py-4 flex-wrap gap-3">
          <nav ref={navRef} className="flex items-center gap-3 flex-wrap" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <MagneticButton key={item.to} strength={0.25}>
                  <Link
                    to={item.to}
                    aria-current={isActive ? "page" : undefined}
                    style={PILL}
                    className={`px-6 py-2.5 uppercase border no-underline transition-colors duration-150 ${
                      isActive
                        ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                        : "bg-[var(--accent-bg)] text-[var(--text-h)] border-[var(--text-h)] hover:bg-[var(--border)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </MagneticButton>
              );
            })}
          </nav>

          <MagneticButton strength={0.25}>
            <button
              onClick={() => setListOpen(true)}
              aria-label={`Open my list${count > 0 ? `, ${count} influencer${count !== 1 ? "s" : ""} selected` : ""}`}
              aria-haspopup="dialog"
              style={PILL}
              className="px-6 py-2.5 uppercase bg-transparent text-[var(--text-h)] border border-[var(--text-h)] hover:bg-[var(--accent-bg)] transition-colors duration-150"
            >
              My List{count > 0 ? ` (${count})` : ""}
            </button>
          </MagneticButton>
        </div>
      </header>

      {/* pt matches the header's rendered height since it's position:fixed (out of flow) */}
      <main id="main-content" className="flex-1 px-6 pt-[65px] pb-6 text-left" role="main" tabIndex={-1}>
        {children}
      </main>

      <SelectedList isOpen={listOpen} onClose={() => setListOpen(false)} />

      {/* Easter egg — fixed bottom-left, hidden from nav */}
      {location.pathname !== "/secret" && (
        <Link
          to="/secret"
          aria-label="Secret page"
          style={{ borderRadius: "64px", fontFamily: "var(--font-disp)", fontSize: "9px", letterSpacing: "0em" }}
          className="fixed bottom-6 left-6 z-40 px-4 py-2 uppercase border border-[var(--border)] text-[var(--text)] bg-[var(--bg)] hover:border-[var(--iris)] hover:text-[var(--iris)] transition-colors duration-200 no-underline opacity-50 hover:opacity-100"
        >
          Do not click me
        </Link>
      )}
    </>
  );
}
