"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { List, X } from "@phosphor-icons/react";
import { PLACEHOLDERS } from "@/lib/placeholders";
import { Button } from "./Button";

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Channels", href: "#channels" },
  { label: "Plans", href: "#plans" },
  { label: "Setup", href: "#setup" },
  { label: "Reseller", href: "#reseller" },
  { label: "FAQ", href: "#faq" },
] as const;

export function Navbar() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-line bg-bg transition-all duration-200 ${
        compact ? "py-2.5" : "py-4"
      }`}
    >
      <div className="container-sky flex items-center justify-between gap-4">
        <Link
          href="#top"
          aria-label="Sky Glass IPTV Home"
          className="inline-flex items-center shrink-0"
        >
          <Image
            src="/skyglass-logo-front-tv-iptv-matched.png"
            alt="Skyglass IPTV"
            width={220}
            height={60}
            priority
            className="h-9 w-auto sm:h-10 md:h-11 object-contain"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-sm font-medium text-ink-2 transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button href={PLACEHOLDERS.trialHref} variant="primary">
            24-Hour Free Trial
          </Button>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-line text-ink lg:hidden cursor-pointer"
        >
          {menuOpen ? (
            <X weight="light" size={22} />
          ) : (
            <List weight="light" size={22} />
          )}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-full z-50 border-b border-line bg-bg shadow-[var(--shadow-dropdown)] lg:hidden"
          >
            <div className="container-sky flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[44px] flex items-center text-base font-medium text-ink hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3">
                <Button
                  href={PLACEHOLDERS.trialHref}
                  variant="primary"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  24-Hour Free Trial
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
