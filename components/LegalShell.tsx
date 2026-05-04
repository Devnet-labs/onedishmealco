import Link from "next/link";
import Footer from "./Footer";

export default function LegalShell({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="border-b border-ink-900/10 bg-cream-50">
        <div className="container-narrow flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-terracotta-500 font-display text-base font-semibold text-cream-50">
              1
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-ink-900">
              OneDishMealCo
            </span>
          </Link>
          <Link
            href="/"
            className="text-sm text-ink-800/70 hover:text-terracotta-600"
          >
            ← Back to site
          </Link>
        </div>
      </header>

      <main className="bg-cream-50 py-20 md:py-28">
        <article className="container-narrow max-w-3xl">
          <p className="eyebrow">Legal</p>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink-900 md:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-ink-800/60">Last updated: {updated}</p>

          <div className="prose-legal mt-12">{children}</div>
        </article>
      </main>

      <style>{`
        .prose-legal h2 {
          font-family: var(--font-playfair), Georgia, serif;
          font-size: 1.5rem;
          font-weight: 600;
          color: #1A120C;
          margin-top: 2.5rem;
          margin-bottom: 0.75rem;
        }
        .prose-legal h3 {
          font-size: 1rem;
          font-weight: 600;
          color: #1A120C;
          margin-top: 1.75rem;
          margin-bottom: 0.5rem;
        }
        .prose-legal p {
          color: rgba(42, 31, 24, 0.85);
          line-height: 1.75;
          margin: 0.75rem 0;
        }
        .prose-legal ul {
          list-style: disc;
          padding-left: 1.5rem;
          color: rgba(42, 31, 24, 0.85);
          line-height: 1.75;
        }
        .prose-legal li { margin: 0.4rem 0; }
        .prose-legal a {
          color: #A8492F;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .prose-legal code {
          background: rgba(26, 18, 12, 0.08);
          padding: 1px 6px;
          border-radius: 4px;
          font-size: 0.875rem;
        }
        .prose-legal strong { color: #1A120C; }
      `}</style>

      <Footer />
    </>
  );
}
