import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useListStore } from "@/store/listStore";
import { Avatar } from "@/components/ui/Avatar";
import { PlatformBadge } from "@/components/ui/PlatformBadge";
import { formatFollowers } from "@/utils/formatters";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import type { ListItem } from "@/types";

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

function exportCSV(items: ListItem[]) {
  const header = "Username,Full Name,Platform,Followers,Verified";
  const rows = items.map((i) =>
    [`@${i.username}`, `"${i.fullname.replace(/"/g, '""')}"`, i.platform, i.followers, i.is_verified].join(",")
  );
  const csv = [header, ...rows].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "influencer-shortlist.csv";
  a.click();
  URL.revokeObjectURL(url);
}

interface SelectedListProps {
  isOpen: boolean;
  onClose: () => void;
}

function ListEntry({ item, onRemove, onNavigate }: { item: ListItem; onRemove: () => void; onNavigate: () => void }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-[var(--border)] last:border-0">
      <Link
        to={`/profile/${item.username}?platform=${item.platform}`}
        onClick={onNavigate}
        className="flex items-center gap-3 flex-1 min-w-0 no-underline group"
        aria-label={`View ${item.fullname}'s profile`}
      >
        <Avatar src={item.picture} alt={`${item.fullname} profile picture`} name={item.fullname} size="sm" />
        <div className="flex-1 min-w-0 text-left">
          <div className="font-medium text-sm text-[var(--text-h)] truncate group-hover:text-[var(--iris)] transition-colors duration-150">
            @{item.username}
          </div>
          <div className="text-xs text-[var(--text)] truncate">{item.fullname}</div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <PlatformBadge platform={item.platform} />
            <span className="text-[10px] text-[var(--text)]">{formatFollowers(item.followers)} followers</span>
          </div>
        </div>
      </Link>
      <button
        onClick={onRemove}
        aria-label={`Remove ${item.fullname} from list`}
        className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[var(--text)] hover:bg-[var(--accent-bg)] transition-colors duration-150"
      >
        ×
      </button>
    </div>
  );
}

function EmptyListState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-16">
      <p className="text-sm font-medium text-[var(--text-h)]">No influencers yet</p>
      <p className="text-xs text-[var(--text)] max-w-[180px]">
        Add influencers from the search results to build your list
      </p>
    </div>
  );
}

export function SelectedList({ isOpen, onClose }: SelectedListProps) {
  const items = useListStore((s) => s.items);
  const removeItem = useListStore((s) => s.removeItem);
  const clearList = useListStore((s) => s.clearList);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Set initial off-screen state once on mount (GSAP owns the transform, not CSS).
  useEffect(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !backdrop) return;
    gsap.set(panel, { x: "100%" });
    gsap.set(backdrop, { opacity: 0, pointerEvents: "none" });
    panel.inert = true;
  }, []);

  // Drive open/close with physics-based easing; stagger list items on open.
  useEffect(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !backdrop) return;

    const duration = prefersReducedMotion() ? 0 : undefined;

    if (isOpen) {
      panel.inert = false;
      gsap.to(backdrop, { opacity: 1, duration: duration ?? 0.3, ease: "power2.out", pointerEvents: "auto" });
      gsap.to(panel, {
        x: 0,
        duration: duration ?? 0.55,
        ease: "back.out(1.2)",
        onComplete: () => closeRef.current?.focus(),
      });

      // Stagger list entries in after panel lands
      const entries = contentRef.current?.querySelectorAll<HTMLElement>(".list-entry");
      if (entries && entries.length > 0 && !prefersReducedMotion()) {
        gsap.fromTo(
          entries,
          { opacity: 0, x: 16 },
          { opacity: 1, x: 0, duration: 0.35, stagger: 0.05, ease: "power2.out", delay: (duration ?? 0.35) }
        );
      }
    } else {
      gsap.to(backdrop, { opacity: 0, duration: duration ?? 0.2, ease: "power2.in", pointerEvents: "none" });
      gsap.to(panel, {
        x: "100%",
        duration: duration ?? 0.4,
        ease: "power3.in",
        onComplete: () => { panel.inert = true; },
      });
    }
  }, [isOpen]);

  // Focus trap
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key !== "Tab") return;
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  return (
    <>
      <div ref={backdropRef} aria-hidden onClick={onClose} className="fixed inset-0 bg-black/40 z-40" />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal
        aria-label={`Selected influencers, ${items.length} added`}
        className="fixed right-0 top-0 h-full w-80 max-w-[90vw] bg-[var(--card-bg)] border-l border-[var(--border)] z-50 flex flex-col will-change-transform"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
          <div>
            <p className="font-medium text-[var(--text-h)] text-base leading-none">My List</p>
            <p className="text-xs text-[var(--text)] mt-0.5">
              {items.length === 0
                ? "No influencers added"
                : `${items.length} influencer${items.length !== 1 ? "s" : ""} selected`}
            </p>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close list"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--text)] hover:bg-[var(--border)] transition-colors duration-150 text-lg"
          >
            ×
          </button>
        </div>

        <div ref={contentRef} className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <EmptyListState />
          ) : (
            items.map((item) => (
              <div key={item.user_id} className="list-entry">
                <ListEntry item={item} onRemove={() => removeItem(item.user_id)} onNavigate={onClose} />
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-[var(--border)] flex flex-col gap-2">
            <button
              onClick={() => exportCSV(items)}
              style={{ borderRadius: "64px", fontFamily: "var(--font-disp)", fontSize: "11px", letterSpacing: "-0.02em" }}
              className="w-full py-2.5 uppercase bg-[var(--accent)] text-white border border-[var(--accent)] hover:bg-black transition-colors duration-150"
            >
              Export CSV
            </button>
            <button
              onClick={clearList}
              style={{ borderRadius: "64px", fontFamily: "var(--font-disp)", fontSize: "11px", letterSpacing: "-0.02em" }}
              className="w-full py-2.5 uppercase text-[var(--text-h)] border border-[var(--text-h)] hover:bg-[var(--accent-bg)] transition-colors duration-150"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </>
  );
}
