import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { PLACEHOLDERS } from "@/lib/placeholders";
import { SPECTRUM, SPECTRUM_ORDER } from "@/styles/tokens";
import { Button } from "./Button";
import { Container } from "./Container";

const FOOTER_COLUMNS = [
  {
    title: "Service",
    links: [
      { label: "Overview", href: "#overview" },
      { label: "Entertainment & Channels", href: "#channels" },
      { label: "Subscription Plans", href: "#plans" },
      { label: "Why Sky Glass", href: "#why-choose" },
    ],
  },
  {
    title: "Setup & Trial",
    links: [
      { label: "How to Buy", href: "#how-to-buy" },
      { label: "Device Setup", href: "#setup" },
      { label: "24-Hour Free Trial", href: "#free-trial" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Partners & Support",
    links: [
      { label: "IPTV Reseller", href: "#reseller" },
      { label: "WhatsApp Us", href: PLACEHOLDERS.whatsappHref },
      { label: "Get Support", href: PLACEHOLDERS.supportHref },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg text-ink pt-14 pb-10 md:pt-20 md:pb-12">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="#top" className="inline-flex items-center">
                <Image
                  src="/skyglass-logo-front-tv-iptv-matched.png"
                  alt="Skyglass IPTV"
                  width={220}
                  height={60}
                  className="h-9 w-auto sm:h-10 md:h-11 object-contain"
                />
              </Link>

              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-2">
                Flexible plans · Device setup guidance · Customer support
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button href={PLACEHOLDERS.trialHref} variant="primary">
                  24-Hour Free Trial
                </Button>
                <Button href={PLACEHOLDERS.whatsappHref} variant="outline">
                  WhatsApp Us
                </Button>
              </div>
            </div>

            <p className="mt-8 font-mono-label text-ink-2">
              <a
                href={PLACEHOLDERS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                WhatsApp: {PLACEHOLDERS.whatsappDisplay}
              </a>
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 rounded-[24px] border border-line bg-tint/60 p-6 sm:grid-cols-3 sm:p-8">
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.title}>
                  <span className="font-mono-label text-ink font-semibold block border-b border-line pb-3 mb-3">
                    {column.title}
                  </span>
                  <ul className="space-y-0.5">
                    {column.links.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="inline-flex min-h-[44px] items-center text-[14.5px] font-medium text-ink-2 transition-colors hover:text-accent"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-ink-2 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>{PLACEHOLDERS.copyrightNotice}</span>
            <span>skyglass-iptv.uk</span>
          </div>

          <div className="flex items-center justify-between gap-6 md:justify-end">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {SPECTRUM_ORDER.map((key) => (
                <span
                  key={key}
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: SPECTRUM[key] }}
                />
              ))}
            </div>

            <Link
              href="#top"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono-label text-ink transition-colors hover:text-accent"
            >
              <span>Back to top</span>
              <ArrowUp weight="light" size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
