import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Sky Glass IPTV",
  description:
    "The page you are looking for could not be found. Return to Sky Glass IPTV UK to explore subscription plans, device setup guides, and our 24-hour free trial.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <>
      <header className="glass">
        <Link className="brand" href="/" aria-label="Sky Glass IPTV home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sky-glass.png"
            width={1536}
            height={513}
            alt="Sky Glass IPTV"
          />
        </Link>
        <nav className="shortcuts" aria-label="Quick links">
          <Link href="/#plans">Plans</Link>
          <Link href="/#setup">Device setup</Link>
          <Link href="/#entertainment">Entertainment</Link>
          <Link href="/#reseller">Resellers</Link>
          <Link href="/#trial">Free trial</Link>
        </nav>
      </header>

      <main id="intro">
        <section className="hero" aria-labelledby="not-found-title">
          <div className="lead">
            <h1 id="not-found-title">
              <span className="name gradient">404</span>{" "}
              <span className="message">Page Not Found</span>
            </h1>
            <p className="offer">
              The page you requested does not exist or may have been moved.
            </p>
          </div>
          <div className="actions">
            <Link className="btn primary" href="/">
              Back to Home
            </Link>
            <Link className="btn secondary" href="/#plans">
              View Subscription Plans
            </Link>
          </div>
        </section>
      </main>

      <footer>
        <Link href="/" aria-label="Sky Glass IPTV home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sky-glass.png"
            alt="Sky Glass IPTV"
            width={1536}
            height={513}
          />
        </Link>
        <nav aria-label="Footer">
          <Link href="/#plans">Plans</Link>
          <Link href="/#setup">Device setup</Link>
          <Link href="/#reseller">Resellers</Link>
          <Link href="/#faq">FAQs</Link>
          <Link href="/">Home</Link>
        </nav>
      </footer>
    </>
  );
}
