import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";

export function NotFoundPage() {
  return (
    <Layout>
      <div className="max-w-sm text-center mx-auto py-16">
        <h1
          className="leading-none text-[var(--text-h)] mb-4"
          style={{ fontSize: "clamp(80px, 14vw, 140px)", lineHeight: "0.9" }}
        >
          404
        </h1>
        <h2 className="text-lg text-[var(--text-h)] mb-2">Page not found</h2>
        <p className="text-sm text-[var(--text)] mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/explore"
          style={{ borderRadius: "64px", fontFamily: "var(--font-disp)", fontSize: "11px", letterSpacing: "-0.02em" }}
          className="inline-flex px-8 py-3 uppercase bg-[var(--accent)] text-white no-underline hover:bg-black transition-colors"
        >
          Back to search
        </Link>
      </div>
    </Layout>
  );
}
