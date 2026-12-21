"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BUY_STEPS,
  DEVICE_GUIDES,
  ENTERTAINMENT_CATEGORIES,
  FAQS,
  HIGHLIGHTS,
  PLANS,
  RESELLER_PERKS,
  WHY_CHOOSE_REASONS,
} from "@/lib/skyglass-data";

type ContactIntent = "order" | "trial" | "support" | "contact" | "reseller";
type DeviceFamily = "all" | "tv" | "box" | "mobile" | "computer";

// Enter the international number as digits, with no leading plus or spaces.
const WHATSAPP_NUMBER = "447460676632";

const DIALOG_TITLES: Record<ContactIntent, string> = {
  order: "Buy Sky Glass IPTV",
  trial: "24-Hour Free Trial",
  support: "Get Help from Support",
  contact: "Contact Us",
  reseller: "Enquire About Our Reseller Panel",
};

const MENU_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Sky Glass IPTV" },
  { href: "#plans", label: "Subscription plans" },
  { href: "#setup", label: "Device setup" },
  { href: "#entertainment", label: "TV & entertainment" },
  { href: "#benefits", label: "Why choose us?" },
  { href: "#buy", label: "How to buy" },
  { href: "#reseller", label: "Reseller panel" },
  { href: "#trial", label: "24-Hour Free Trial" },
  { href: "#faq", label: "FAQs" },
];

const simplify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

interface Particle {
  cx: string;
  cy: string;
  r: string;
  fill: string;
  opacity: string;
}

function generateParticles(): Particle[] {
  let seed = 801;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const colors = [
    "#ff9f03",
    "#ff513e",
    "#ff1567",
    "#e00998",
    "#ce11da",
    "#833af7",
    "#4855fa",
    "#1579fc",
    "#00b8ee",
    "#0ac9ff",
  ];
  const result: Particle[] = [];
  for (let i = 0; i < 2110; i++) {
    const x = rand();
    const y =
      i < 1350
        ? 0.83 - 0.52 * x - 0.11 * Math.sin(7 * x - 0.8) + (rand() + rand() + rand() - 1.5) * 0.185
        : 0.57 - 0.32 * x - 0.235 * Math.sin(x * 5 + 0.18) + (rand() + rand() + rand() - 1.5) * 0.145;
    const radius = 0.45 + rand() ** 4 * 2.6;
    const opacity =
      Math.min(1, Math.min(x, 1 - x) * 23) * (0.08 + rand() * (i < 1350 ? 0.68 : 0.44));
    if (y < 0.092 || y > 0.91 || (x > 0.24 && x < 0.76 && y > 0.31 && y < 0.63)) {
      continue;
    }
    result.push({
      cx: (x * 800).toFixed(2),
      cy: (y * 513).toFixed(2),
      r: radius.toFixed(2),
      fill: colors[Math.floor(x * colors.length)],
      opacity: opacity.toFixed(2),
    });
  }
  return result;
}

function splitBoldStep(step: string) {
  const idx = step.indexOf(":");
  if (idx === -1) return { lead: "", rest: step };
  return { lead: step.slice(0, idx + 1), rest: step.slice(idx + 1) };
}

export function SkyGlassPage() {
  const particles = useMemo(() => generateParticles(), []);
  const searchableTerms = useMemo(
    () =>
      DEVICE_GUIDES.map((g, i) =>
        simplify([g.device, g.apps, `${i + 1}. ${g.title}`, g.synonym].join(" "))
      ),
    []
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [selectedTerm, setSelectedTerm] = useState<number>(3);
  const [family, setFamily] = useState<DeviceFamily>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copiedCode, setCopiedCode] = useState<string>("");
  const [dialogIntent, setDialogIntent] = useState<ContactIntent>("contact");
  const [selectedDevice, setSelectedDevice] = useState<string>("");
  const [dialogNotice, setDialogNotice] = useState<string>("");

  const glassRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const finderRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const draftRef = useRef<HTMLTextAreaElement>(null);
  const codeRef = useRef<HTMLElement>(null);

  const closeMenu = (restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) {
      toggleRef.current?.focus({ preventScroll: true });
    }
  };

  useEffect(() => {
    const updateHeader = () => {
      setScrolled(window.scrollY > 4);
      const current = MENU_LINKS.filter((item) => {
        const el = document.getElementById(item.href.slice(1));
        return el ? el.getBoundingClientRect().top < 145 : false;
      }).pop();
      setActiveSection(current ? current.href : "");
    };

    let scheduled = false;
    const onScroll = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        updateHeader();
        scheduled = false;
      });
    };

    updateHeader();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        closeMenu(true);
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      if (menuOpen && glassRef.current && !glassRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        menuOpen &&
        glassRef.current &&
        (!glassRef.current.contains(target) || target.closest("a, .menu button"))
      ) {
        closeMenu(Boolean(target.closest(".menu button")));
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("click", onClick);
    };
  }, [menuOpen]);

  useEffect(() => {
    const openByHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const detail = document.getElementById(id);
      if (detail && detail.tagName === "DETAILS") {
        if ((detail as HTMLDetailsElement).dataset.device) {
          setSearchQuery("");
          setFamily("all");
        }
        (detail as HTMLDetailsElement).open = true;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        requestAnimationFrame(() =>
          detail.scrollIntoView({ block: "start", behavior: reduced ? "instant" : "smooth" })
        );
      }
    };
    window.addEventListener("hashchange", openByHash);
    if (window.location.hash) openByHash();
    return () => window.removeEventListener("hashchange", openByHash);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || reduce.matches) return;

    const subjects =
      "main h1,main h2,main h3,main h4,main p,main figure,main .symbol,.reasons article,.genres article,.steps li,.best,.table-wrap,.compat,.folds details,.highlights li,.perks li,.expanded li,main tr,.credentials,.actions,.guide-tools,.code,footer img,footer nav,.brand img";
    const elements = Array.from(document.querySelectorAll(subjects)).filter(
      (el) => !el.closest("dialog")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.classList.remove("waiting");
          el.classList.add("arrive");
          observer.unobserve(el);
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
    );

    for (const el of elements) {
      el.classList.add("waiting");
      observer.observe(el);
    }

    const onAnimEnd = (e: AnimationEvent) => {
      if (e.animationName === "appear") {
        (e.target as HTMLElement).classList.remove("arrive");
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      const el = (e.target as HTMLElement).closest(".waiting");
      if (el) {
        el.classList.remove("waiting");
        observer.unobserve(el);
      }
    };

    document.addEventListener("animationend", onAnimEnd);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      observer.disconnect();
      document.removeEventListener("animationend", onAnimEnd);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  const openEnquiry = (
    intent: ContactIntent | "annual",
    deviceOverride?: string
  ) => {
    if (menuOpen) closeMenu(true);
    let resolved: ContactIntent;
    if (intent === "annual") {
      setSelectedTerm(3);
      resolved = "order";
    } else {
      resolved = intent;
    }
    if (deviceOverride !== undefined) {
      setSelectedDevice(deviceOverride);
    }
    setDialogIntent(resolved);
    setDialogNotice("");
    if (dialogRef.current) {
      if (!dialogRef.current.open) {
        dialogRef.current.showModal();
      }
      dialogRef.current.scrollTop = 0;
    }
  };

  const chosenPlan = PLANS[selectedTerm];
  const deviceLine = selectedDevice ? ` My device is ${selectedDevice}.` : "";
  const draftMessages: Record<ContactIntent, string> = {
    order: `Hello, I’d like to buy the Sky Glass IPTV subscription for ${chosenPlan.term} at ${chosenPlan.price} total. Please confirm availability and the next steps.${deviceLine}`,
    trial: `Hello, I’d like to request a 24-hour Sky Glass IPTV free trial.${deviceLine} Could you send me the setup instructions?`,
    support: `Hello, I need help setting up Sky Glass IPTV.${deviceLine} Can you help me choose a compatible player and get started?`,
    contact:
      "Hello, I’d like to find out more about Sky Glass IPTV subscriptions and availability in the UK.",
    reseller:
      "Hello, I’m interested in the Sky Glass IPTV reseller panel in the UK. Could you share details of packages, credits and activation?",
  };
  const draftText = draftMessages[dialogIntent];
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(draftText)}`;
  const routingText = WHATSAPP_NUMBER
    ? "Review and send your message in WhatsApp."
    : "Select the Sky Glass IPTV business contact in WhatsApp, then review your message before sending.";

  const simplifiedQuery = simplify(searchQuery);
  const visibleGuides = DEVICE_GUIDES.map((guide, index) => {
    const matchesFamily = family === "all" || family === guide.family;
    const matchesSearch = searchableTerms[index].includes(simplifiedQuery);
    return matchesFamily && matchesSearch;
  });
  const visibleCount = visibleGuides.filter(Boolean).length;

  const handleOpenGuideLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    guideId: string
  ) => {
    e.preventDefault();
    setSearchQuery("");
    setFamily("all");
    const detail = document.getElementById(guideId) as HTMLDetailsElement | null;
    if (!detail) return;
    detail.open = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() =>
      detail.scrollIntoView({ block: "start", behavior: reduced ? "instant" : "smooth" })
    );
  };

  const handleCopy = async (text: string, isMessage: boolean) => {
    try {
      await navigator.clipboard.writeText(text);
      if (isMessage) {
        setDialogNotice("Message copied");
      } else {
        setCopiedCode("Downloader code copied");
      }
    } catch {
      if (isMessage && draftRef.current) {
        draftRef.current.select();
        setDialogNotice("Use Copy on the selected text.");
      } else if (codeRef.current) {
        const range = document.createRange();
        range.selectNodeContents(codeRef.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        setCopiedCode("Use Copy on the selected text.");
      }
    }
  };

  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="definitions"
        aria-hidden="true"
      >
        <symbol id="verified" viewBox="0 0 24 24">
          <path
            d="M9.5 3.3a3.4 3.4 0 0 1 5 0 3 3 0 0 0 2.5 1 3.4 3.4 0 0 1 3 3 3 3 0 0 0 1 2.3 3.4 3.4 0 0 1 0 4.8 3 3 0 0 0-1 2.3 3.4 3.4 0 0 1-3 3 3 3 0 0 0-2.5 1 3.4 3.4 0 0 1-5 0 3 3 0 0 0-2.5-1 3.4 3.4 0 0 1-3-3 3 3 0 0 0-1-2.3 3.4 3.4 0 0 1 0-4.8 3 3 0 0 0 1-2.3 3.4 3.4 0 0 1 3-3 3 3 0 0 0 2.5-1Z"
            fill="currentColor"
            stroke="none"
          />
          <path d="m8 12 2.7 2.7 5.6-5.6" stroke="white" strokeWidth="2.3" />
        </symbol>
        <symbol id="clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9.25" />
          <path d="M12 6.8V12l3.8 2.2" />
        </symbol>
        <symbol id="bag" viewBox="0 0 24 24">
          <path d="M5.2 7.5h13.6L20 19.3a1.9 1.9 0 0 1-1.9 2H5.9a1.9 1.9 0 0 1-1.9-2Z" />
          <path d="M8.5 9.2V6a3.5 3.5 0 0 1 7 0v3.2" />
        </symbol>
        <symbol id="play" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M10 8.5v7l5.5-3.5Z" fill="currentColor" strokeWidth="1.2" />
        </symbol>
        <symbol id="tv" viewBox="0 0 24 24">
          <rect x="2" y="3.5" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17.5V21" />
        </symbol>
        <symbol id="wave" viewBox="0 0 24 24">
          <path d="M1 9q5.5-6 11-1t11-1M1 16q5.5-6 11-1t11-1" />
        </symbol>
        <symbol id="close" viewBox="0 0 24 24">
          <path d="M5 5l14 14M5 19 19 5" />
        </symbol>
        <symbol id="search" viewBox="0 0 24 24">
          <circle cx="10.7" cy="10.7" r="7.35" />
          <path d="m16 16 5.2 5.2" />
        </symbol>
        <symbol id="copy" viewBox="0 0 24 24">
          <rect x="8" y="8" width="13" height="13" rx="3" />
          <path d="M5 16q-2 0-2-2V6q0-3 3-3h8q2 0 2 2" />
        </symbol>
        <symbol id="tick" viewBox="0 0 24 24">
          <path d="m5 12 4.5 4.5L19 7" strokeWidth="2.7" />
        </symbol>
        <symbol id="talk" viewBox="0 0 24 24">
          <path d="M4.5 17.8a9.6 9.6 0 1 1 3.2 2.6L2.6 22Z" />
          <path
            d="M9 7.1c-.8-.2-2.2.3-2.2 2 0 3.8 5 8.1 8 8.1 1.5 0 2.5-.9 2.4-2.3l-3.1-1.6-1.1 1.1c-1.4-.4-2.9-1.8-3.6-3.3l1.1-1.3Z"
            fill="currentColor"
            stroke="none"
          />
        </symbol>
        <symbol id="contact" viewBox="0 0 24 24">
          <path d="M6 3.5h12a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-8L4 22v-4a4 4 0 0 1-2-3.5v-7a4 4 0 0 1 4-4Z" />
          <path d="M7 9h10m-10 4h6" />
        </symbol>
        <symbol id="tech" viewBox="0 0 24 24">
          <path d="M3 14v-3a9 9 0 1 1 18 0v5q0 5-6 5h-2" />
          <rect x="3" y="11" width="4" height="7" rx="1.5" />
          <rect x="17" y="11" width="4" height="7" rx="1.5" />
        </symbol>
        <symbol id="globe" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9.5" />
          <ellipse cx="12" cy="12" rx="4" ry="9.5" />
          <path d="M3 9h18M3 15h18" />
        </symbol>
        <symbol id="film" viewBox="0 0 24 24">
          <path d="M3 9h18v9.5q0 2.5-2.5 2.5h-13Q3 21 3 18.5V9Zm0 0L2 5l18-3 1 4Z M7 4.2l3 3.5m3-4.5 3 3.5" />
          <path d="M10.5 12.6v5l4.1-2.5Z" fill="currentColor" />
        </symbol>
        <symbol id="calendar" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4" />
        </symbol>
        <symbol id="screens" viewBox="0 0 24 24">
          <rect x="15.5" y="9.5" width="6.5" height="12" rx="1.5" />
          <path d="M12.5 16.5H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1M9 16.5V20m-3 0h6m6.7-1h.2" />
        </symbol>
        <symbol id="people" viewBox="0 0 24 24">
          <circle cx="9" cy="7" r="3.7" />
          <path d="M2 20v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1m0-16a3.5 3.5 0 0 1 0 6.7m2 3a6 6 0 0 1 4 5.6V20" />
        </symbol>
        <symbol id="sports" viewBox="0 0 24 24">
          <path d="M7 3h10v6a5 5 0 0 1-10 0V3Zm0 2H2q0 6 6 6m9-6h5q0 6-6 6m-4 3v6m-4 1h8" />
        </symbol>
        <symbol id="paper" viewBox="0 0 24 24">
          <path d="M18 7h4v11a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V3h16v15q0 3 2 2.8M6 7h8m-8 5h8m-8 5h5" />
        </symbol>
        <symbol id="smile" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 9v.6M15 9v.6M8 14q4 5 8 0" />
        </symbol>
        <symbol id="help" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 9a3 3 0 1 1 5 2.3c-1.3 1-2 1.3-2 2.7m0 3v.2" />
        </symbol>
        <symbol id="list" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7 8h.1m0 4h.1m0 4h.1M11 8h6m-6 4h6m-6 4h4" />
        </symbol>
        <symbol id="remote" viewBox="0 0 24 24">
          <rect x="6" y="2" width="12" height="20" rx="4" />
          <circle cx="12" cy="9" r="3.2" />
          <path d="M10 15h.2m3.6 0h.2m-4 3h4" />
        </symbol>
        <symbol id="laptop" viewBox="0 0 24 24">
          <rect x="4" y="4" width="16" height="12" rx="1.6" />
          <path d="M4 16 2 19q0 1 2 1h16q2 0 2-1l-2-3" />
        </symbol>
        <symbol id="phone" viewBox="0 0 24 24">
          <rect x="6" y="2" width="12" height="20" rx="2" />
          <path d="M10.5 18.5h3" />
        </symbol>
        <symbol id="box" viewBox="0 0 24 24">
          <path d="M2 12 5.5 6h13L22 12" />
          <rect x="2" y="12" width="20" height="6" rx="1.5" />
          <path d="M6 15h.1m9 0h3" />
        </symbol>
      </svg>

      <a href="#intro" className="skip">
        Skip to main content
      </a>

      <header ref={glassRef} className={`glass${scrolled ? " scrolled" : ""}`}>
        <a className="brand" href="#home" aria-label="Sky Glass IPTV home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sky-glass.png"
            width={1536}
            height={513}
            alt="Sky Glass IPTV"
            fetchPriority="high"
          />
        </a>
        <nav className="shortcuts" aria-label="Quick links">
          <a href="#plans">Plans</a>
          <a href="#setup">Device setup</a>
          <a href="#entertainment">Entertainment</a>
          <a href="#reseller">Resellers</a>
          <a href="#trial">Free trial</a>
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close main menu" : "Open main menu"}
          aria-controls="main-menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
        </button>
        <nav
          className="menu"
          id="main-menu"
          aria-label="Main menu"
          hidden={!menuOpen}
        >
          {MENU_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activeSection === link.href ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => openEnquiry("support")}
          >
            <svg aria-hidden="true" focusable="false">
              <use href="#tech" />
            </svg>{" "}
            Get Help from Support
          </button>
        </nav>
      </header>

      <main id="intro">
        <section className="hero" aria-labelledby="hero-title">
          <div className="lead">
            <div className="credentials">
              <span>
                <svg aria-hidden="true" focusable="false">
                  <use href="#verified" />
                </svg>
                Official Sky Glass IPTV UK
              </span>
              <a href="#trial">
                <svg aria-hidden="true" focusable="false">
                  <use href="#clock" />
                </svg>
                24-Hour Free Trial
              </a>
            </div>
            <h1 id="hero-title">
              <span className="name gradient">Sky Glass IPTV:</span>{" "}
              <span className="message">
                Buy #1 UK IPTV Subscription from Official Sky Glass IPTV
              </span>
            </h1>
            <p className="offer">
              Buy Premium Sky Glass IPTV in the UK -{" "}
              <strong>
                Get 1 Year Plan at <b>£3.75</b> per Month
              </strong>
            </p>
          </div>

          <figure className="art">
            <div className="artwork">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                width={1536}
                height={864}
                src="/particles.webp"
                alt="Sky Glass IPTV above a colourful wave of particles"
                fetchPriority="high"
              />
            </div>
            <svg
              className="sparks"
              aria-hidden="true"
              viewBox="0 0 800 513"
            >
              {particles.map((p, idx) => (
                <circle
                  key={idx}
                  cx={p.cx}
                  cy={p.cy}
                  r={p.r}
                  fill={p.fill}
                  opacity={p.opacity}
                />
              ))}
            </svg>
          </figure>

          <div className="actions">
            <a className="btn primary" href="#plans">
              <svg aria-hidden="true" focusable="false">
                <use href="#bag" />
              </svg>
              Buy IPTV Subscription Plans
            </a>
            <button
              type="button"
              className="btn secondary"
              aria-haspopup="dialog"
              onClick={() => openEnquiry("trial")}
            >
              <svg aria-hidden="true" focusable="false">
                <use href="#play" />
              </svg>
              Get IPTV Sky Glass Free Trial
            </button>
          </div>

          <div className="intro-copy">
            <p>
              Enjoy live TV, sports, movies, news and on-demand entertainment with
              premium Sky Glass IPTV. Explore a wide range of IPTV UK &amp;
              international channels such as BBC, ITV, Channel 4, Sky Sports, TNT
              Sports, and more.
            </p>
            <p>
              Choose a flexible Sky Glass IPTV subscription with packages to suit
              your viewing needs. Our Skyglass IPTV service supports compatible
              devices, including Firestick, Smart TVs, Android, iOS and MAG boxes.
              Looking for an IPTV subscription UK viewers can explore before
              buying?
            </p>
            <p>
              Request your{" "}
              <button
                type="button"
                className="inline"
                aria-haspopup="dialog"
                onClick={() => openEnquiry("trial")}
              >
                24-hour IPTV UK free trial
              </button>
              , <a href="#plans">compare plans</a> and find the right option.
            </p>
            <p>
              We also welcome aspiring{" "}
              <a href="#reseller">IPTV reseller partners</a> across the UK.
            </p>
          </div>
        </section>

        <section id="about" className="chapter">
          <h2>
            Understanding <span className="gradient">Sky Glass IPTV:</span> Your
            Sky Glass IPTV Player Provider in the UK
          </h2>
          <p>
            Sky Glass IPTV provides access to live TV, sports, movies, series and
            on-demand entertainment through compatible internet-connected devices.
            Our IPTV Sky Glass service offers flexible subscription options,
            device support and setup guidance to help you get started.
          </p>
          <figure className="screens">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              src="/sky-player.webp"
              width={1536}
              height={864}
              alt="Sky Glass IPTV player home screen with Live TV, TV Guide, Movies and Series"
            />
          </figure>
          <h3>What to expect from our Skyglass IPTV service:</h3>
          <ul className="highlights">
            {HIGHLIGHTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Explore our IPTV subscription UK options, check device compatibility
            and choose a package that matches your viewing preferences.
          </p>
          <div className="actions">
            <button
              type="button"
              className="btn primary"
              aria-haspopup="dialog"
              onClick={() => openEnquiry("contact")}
            >
              <svg aria-hidden="true" focusable="false">
                <use href="#contact" />
              </svg>
              Contact Us
            </button>
            <button
              type="button"
              className="btn secondary"
              aria-haspopup="dialog"
              onClick={() => openEnquiry("support")}
            >
              <svg aria-hidden="true" focusable="false">
                <use href="#tech" />
              </svg>
              Get Help from Support
            </button>
          </div>
        </section>

        <section id="plans" className="chapter">
          <h2>
            Discounted Sky Glass IPTV{" "}
            <span className="gradient">Subscription Plans</span> &amp; Packages
          </h2>
          <p>
            Choose a Skyglass IPTV subscription that matches your budget and
            viewing needs.
          </p>
          <p>
            Whether you want short-term access or long-term entertainment, our
            IPTV subscription UK packages offer flexible 1, 3, 6 and 12-month
            options.
          </p>
          <p>
            Compare the total prices, monthly equivalents and benefits below to
            find the right plan.
          </p>

          <div className="comparison" id="compare">
            <h3 id="compare-title">Compare Our IPTV Subscription Packages</h3>
            <div className="table-wrap">
              <table className="pricing" aria-labelledby="compare-title">
                <thead>
                  <tr>
                    <th scope="col">Subscription duration</th>
                    <th scope="col">Total price</th>
                    <th scope="col">Monthly equivalent</th>
                    <th scope="col">Best for</th>
                  </tr>
                </thead>
                <tbody>
                  {PLANS.map((plan) => (
                    <tr
                      key={plan.value}
                      onClick={(e) => {
                        const target = e.target as HTMLElement;
                        if (!target.closest("input,label")) {
                          setSelectedTerm(plan.value);
                        }
                      }}
                    >
                      <th scope="row" data-heading="Subscription duration">
                        <label>
                          <input
                            type="radio"
                            name="term"
                            value={plan.value}
                            checked={selectedTerm === plan.value}
                            onChange={() => setSelectedTerm(plan.value)}
                          />
                          <span>{plan.term}</span>
                        </label>
                      </th>
                      <td data-heading="Total price">{plan.price}</td>
                      <td data-heading="Monthly equivalent">{plan.monthly}</td>
                      <td data-heading="Best for">{plan.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="actions">
              <button
                type="button"
                className="btn primary"
                aria-haspopup="dialog"
                onClick={() => openEnquiry("order")}
              >
                <svg aria-hidden="true" focusable="false">
                  <use href="#bag" />
                </svg>
                <span id="plan-label" aria-live="polite">
                  Choose {chosenPlan.term} · {chosenPlan.price}
                </span>
              </button>
            </div>
          </div>

          <div className="best">
            <div>
              <h3>
                Choose Our <span className="gradient">12-Month</span> Sky Glass
                IPTV Plan
              </h3>
              <p>
                Want the best value from your IPTV subscription? Choose our
                12-month plan for just <strong>£45</strong>, equivalent to only{" "}
                <strong>£3.75 per month</strong>. It offers the lowest monthly
                cost across all four packages, making it an excellent choice for
                viewers who want long-term entertainment without renewing every
                few weeks.
              </p>
              <p>
                Get more value with a full year of Sky Glass IPTV. Choose the
                12-month package today!
              </p>
              <div className="actions">
                <a href="#compare" className="btn secondary">
                  <svg aria-hidden="true" focusable="false">
                    <use href="#list" />
                  </svg>
                  View Subscription Plans
                </a>
                <button
                  type="button"
                  className="btn primary"
                  aria-haspopup="dialog"
                  onClick={() => openEnquiry("annual")}
                >
                  <svg aria-hidden="true" focusable="false">
                    <use href="#talk" />
                  </svg>
                  WhatsApp Us
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="setup" className="chapter">
          <h2>
            Download Sky Glass IPTV on{" "}
            <span className="gradient">Any Compatible Device</span>
          </h2>
          <div className="device-intro">
            <div>
              <p>
                Getting started with Sky Glass IPTV is easy and simple. You can
                download a compatible IPTV player, install it on your preferred
                device and add the subscription details provided by our support
                team. Whether you use an Amazon Firestick, Smart TV, Android
                phone, iPhone, Windows PC or MAG Box, follow the relevant setup
                instructions below.
              </p>
              <p>
                Our Sky Glass IPTV download guidance covers popular IPTV
                players, installation methods and playlist configuration. Choose
                your device to find the appropriate Sky Glass app download
                instructions and start watching supported live TV, sports, movies
                and on-demand content.
              </p>
            </div>
          </div>

          <div className="guide-tools">
            <div
              className="families"
              role="group"
              aria-label="Filter guides by device type"
            >
              {(
                [
                  ["all", "All devices"],
                  ["tv", "Smart TVs"],
                  ["box", "Sticks & boxes"],
                  ["mobile", "Mobile"],
                  ["computer", "Computers"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  data-family={key}
                  aria-pressed={family === key}
                  onClick={() => setFamily(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <label className="search">
              <svg aria-hidden="true" focusable="false">
                <use href="#search" />
              </svg>
              <input
                ref={finderRef}
                type="search"
                id="finder"
                aria-label="Find your device or IPTV player"
                placeholder="Search devices or IPTV players"
                autoComplete="off"
                aria-controls="guides"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </label>

            <div className="results">
              <output id="count" htmlFor="finder" aria-live="polite">
                {visibleCount} {visibleCount === 1 ? "device guide" : "device guides"}
              </output>
              <button
                type="button"
                className="inline"
                id="reset"
                hidden={!searchQuery && family === "all"}
                onClick={() => {
                  setSearchQuery("");
                  setFamily("all");
                  finderRef.current?.focus();
                }}
              >
                Show all devices
              </button>
            </div>
          </div>

          <div className="folds" id="guides">
            {DEVICE_GUIDES.map((guide, index) => (
              <details
                key={guide.id}
                id={guide.id}
                data-device={guide.device}
                data-apps={guide.apps}
                hidden={!visibleGuides[index]}
              >
                <summary>
                  <h3>
                    <svg aria-hidden="true" focusable="false">
                      <use href={`#${guide.icon}`} />
                    </svg>
                    <span>
                      <span className="num">{guide.num}.</span> {guide.title}
                    </span>
                  </h3>
                </summary>
                <div className="expanded">
                  {guide.downloaderCode && (
                    <>
                      <h4>Sky Glass Downloader code for Firestick</h4>
                      <button
                        type="button"
                        className="code"
                        aria-label={`Copy Downloader code ${guide.downloaderCode}`}
                        onClick={() => handleCopy(guide.downloaderCode!, false)}
                      >
                        <b ref={codeRef}>{guide.downloaderCode}</b>
                        <svg aria-hidden="true" focusable="false">
                          <use href="#copy" />
                        </svg>
                        <span>Copy code</span>
                      </button>
                      <span role="status" className="notice">
                        {copiedCode}
                      </span>
                    </>
                  )}
                  <p>{guide.intro}</p>
                  <ol>
                    {guide.steps.map((step, sIdx) => {
                      const { lead, rest } = splitBoldStep(step);
                      return (
                        <li key={sIdx}>
                          {lead ? (
                            <>
                              <strong>{lead}</strong>
                              {rest}
                            </>
                          ) : (
                            rest
                          )}
                        </li>
                      );
                    })}
                  </ol>
                  {guide.importantNote && (
                    <p>
                      <strong>Important:</strong> {guide.importantNote}
                    </p>
                  )}
                  {guide.outro && <p>{guide.outro}</p>}
                  {guide.hasSupportLink && (
                    <p>
                      {guide.supportPrefix}
                      <button
                        type="button"
                        className="inline"
                        aria-haspopup="dialog"
                        onClick={() => openEnquiry("support", guide.device)}
                      >
                        {guide.num === 1 ? "Contact support" : "Contact support"}
                      </button>
                      {guide.supportSuffix}
                    </p>
                  )}
                </div>
              </details>
            ))}
          </div>

          <p id="empty" hidden={visibleCount > 0}>
            No matching device or player. Try another name or{" "}
            <button
              type="button"
              className="inline"
              aria-haspopup="dialog"
              onClick={() => openEnquiry("support")}
            >
              contact support
            </button>
            .
          </p>

          <details id="players" className="compat">
            <summary>
              <h3>
                <svg aria-hidden="true" focusable="false">
                  <use href="#list" />
                </svg>
                Compatible Devices and Recommended IPTV Players
              </h3>
            </summary>
            <table className="players">
              <thead>
                <tr>
                  <th scope="col">Compatible device</th>
                  <th scope="col">IPTV players to consider</th>
                </tr>
              </thead>
              <tbody>
                {DEVICE_GUIDES.map((guide) => (
                  <tr key={guide.id}>
                    <th scope="row">
                      <a
                        className="open-guide"
                        href={`#${guide.id}`}
                        onClick={(e) => handleOpenGuideLink(e, guide.id)}
                      >
                        {guide.device}
                      </a>
                    </th>
                    <td>{guide.apps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>

          <p>
            If you cannot find a compatible IPTV application, consider connecting
            a supported Firestick or Android TV device to your Roku television
            through an HDMI port. The television can then display content from
            the external device.
          </p>
        </section>

        <section id="entertainment" className="chapter">
          <h2>
            Explore Live Sports, TV Channels, Movies &amp;{" "}
            <span className="gradient">On-Demand Entertainment</span> on Sky Glass
          </h2>
          <p>
            Enjoy a wide range of entertainment with Sky Glass IPTV UK. Explore
            live sports, British television, blockbuster movies, popular series,
            international channels and family entertainment, all through compatible
            IPTV players.
          </p>
          <figure className="screens">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              src="/watch.webp"
              width={1536}
              height={865}
              alt="Sky Glass IPTV viewing interface across three televisions"
            />
          </figure>
          <div className="genres">
            {ENTERTAINMENT_CATEGORIES.map((cat) => (
              <article key={cat.title}>
                <h3>
                  <svg aria-hidden="true" focusable="false">
                    <use href={`#${cat.icon}`} />
                  </svg>
                  {cat.title}
                </h3>
                <p>{cat.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="benefits" className="chapter">
          <h2>
            Why Choose Our <span className="gradient">Sky Glass IPTV</span>{" "}
            Subscription in the UK?
          </h2>
          <p>
            Enjoy flexible entertainment, convenient setup and subscription options
            designed around your viewing preferences. Here are six reasons to
            choose our Sky Glass IPTV service.
          </p>
          <div className="reasons">
            {WHY_CHOOSE_REASONS.map((reason) => (
              <article key={reason.title}>
                <div className="symbol">
                  <svg aria-hidden="true" focusable="false">
                    <use href={`#${reason.icon}`} />
                  </svg>
                </div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="buy" className="chapter">
          <h2>
            How to Buy Sky Glass IPTV in{" "}
            <span className="gradient">4 Simple Steps</span>
          </h2>
          <p>
            Getting your Sky Glass IPTV subscription is easy. Follow these four
            steps to choose your package, receive your account details and start
            enjoying available entertainment.
          </p>
          <ol className="steps">
            {BUY_STEPS.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
          <h3>Ready to buy Sky Glass IPTV?</h3>
          <p>
            Choose your preferred subscription package and contact our team to get
            started.
          </p>
          <div className="actions">
            <button
              type="button"
              className="btn primary"
              aria-haspopup="dialog"
              onClick={() => openEnquiry("order")}
            >
              <svg aria-hidden="true" focusable="false">
                <use href="#talk" />
              </svg>
              Buy IPTV Subscription on WhatsApp
            </button>
          </div>
        </section>

        <section id="reseller" className="chapter">
          <h2>
            Start Your <span className="gradient">IPTV Reseller Business</span> in
            the UK
          </h2>
          <p>
            Looking to become an IPTV reseller in the UK? Explore our Sky Glass
            IPTV reseller opportunities and grow your own customer base with
            flexible reseller options. Our IPTV reseller panel helps you manage
            customer subscriptions, allocate credits and handle account
            activations from one convenient dashboard.
          </p>
          <div className="reseller-list">
            <div>
              <h3>Why Become an IPTV Reseller?</h3>
              <ul className="perks">
                {RESELLER_PERKS.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>
            </div>
          </div>
          <p>
            Whether you are starting a new business or expanding an existing
            service, explore our IPTV reseller UK options and contact our team to
            learn more.
          </p>
          <h3>Ready to become a reseller?</h3>
          <div className="actions">
            <button
              type="button"
              className="btn primary"
              aria-haspopup="dialog"
              onClick={() => openEnquiry("reseller")}
            >
              <svg aria-hidden="true" focusable="false">
                <use href="#people" />
              </svg>
              Enquire About Our Reseller Panel
            </button>
          </div>
        </section>

        <section id="trial" className="chapter">
          <div className="pair reverse">
            <figure className="screens">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                loading="lazy"
                src="/televisions.webp"
                width={1536}
                height={985}
                alt="Three televisions displaying the Sky Glass IPTV particle wave"
              />
            </figure>
            <div>
              <h2>
                Try Sky Glass IPTV{" "}
                <span className="gradient">Free for 24 Hours</span> Before You
                Subscribe
              </h2>
              <p>
                Want to try before you buy? Request your 24-hour IPTV free trial
                UK and explore available live TV, sports, movies and on-demand
                entertainment. Test your device compatibility and streaming
                experience before choosing a subscription.
              </p>
              <p>
                Get your IPTV instant free trial today and discover what our Sky
                Glass IPTV service offers.
              </p>
              <div className="actions">
                <button
                  type="button"
                  className="btn primary"
                  aria-haspopup="dialog"
                  onClick={() => openEnquiry("trial")}
                >
                  <svg aria-hidden="true" focusable="false">
                    <use href="#play" />
                  </svg>
                  Request Your Free IPTV Trial
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="chapter">
          <h2>
            Frequently Asked <span className="gradient">Questions</span>
          </h2>
          <div className="folds">
            {FAQS.map((faq) => (
              <details key={faq.id} id={faq.id}>
                <summary>
                  <h3>
                    <span>
                      <span className="num">{faq.num}.</span> {faq.question}
                    </span>
                  </h3>
                </summary>
                <div className="expanded">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
          <div className="actions">
            <button
              type="button"
              className="btn secondary"
              aria-haspopup="dialog"
              onClick={() => openEnquiry("support")}
            >
              <svg aria-hidden="true" focusable="false">
                <use href="#tech" />
              </svg>
              Get Help from Support
            </button>
          </div>
        </section>

        <section className="chapter" id="start">
          <h2>
            Ready to Experience Premium{" "}
            <span className="gradient">Sky Glass IPTV</span> in the UK?
          </h2>
          <p>
            Explore flexible Sky Glass IPTV subscription plans, enjoy available
            live TV, sports, movies and on-demand entertainment across compatible
            devices. Choose your package, request a 24-hour free trial or speak
            with our team to get started.
          </p>
          <div className="actions">
            <button
              type="button"
              className="btn primary"
              aria-haspopup="dialog"
              onClick={() => openEnquiry("trial")}
            >
              <svg aria-hidden="true" focusable="false">
                <use href="#play" />
              </svg>
              Get Your 24-Hour Free Trial
            </button>
            <a className="btn secondary" href="#compare">
              <svg aria-hidden="true" focusable="false">
                <use href="#bag" />
              </svg>
              Buy Sky Glass IPTV Subscription
            </a>
          </div>
          <p className="signoff">
            Flexible plans · Device setup guidance · Customer support
          </p>
        </section>
      </main>

      <footer>
        <a href="#home" aria-label="Sky Glass IPTV home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sky-glass.png"
            alt="Sky Glass IPTV"
            width={1536}
            height={513}
            loading="lazy"
          />
        </a>
        <nav aria-label="Footer">
          <a href="#plans">Plans</a>
          <a href="#setup">Device setup</a>
          <a href="#reseller">Resellers</a>
          <a href="#faq">FAQs</a>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => openEnquiry("contact")}
          >
            Contact Us
          </button>
          <a href="#home">Back to top</a>
        </nav>
      </footer>

      <dialog
        ref={dialogRef}
        id="enquiry"
        aria-labelledby="dialog-title"
        onClick={(e) => {
          if (e.target !== dialogRef.current) return;
          const r = dialogRef.current.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          ) {
            dialogRef.current.close();
          }
        }}
      >
        <button
          className="close"
          type="button"
          aria-label="Close enquiry"
          onClick={() => dialogRef.current?.close()}
        >
          <svg aria-hidden="true" focusable="false">
            <use href="#close" />
          </svg>
        </button>
        <div className="symbol">
          <svg aria-hidden="true" focusable="false">
            <use href="#talk" />
          </svg>
        </div>
        <h2 id="dialog-title">{DIALOG_TITLES[dialogIntent]}</h2>
        <label className="field" id="plan-field" hidden={dialogIntent !== "order"}>
          Subscription duration
          <select
            id="package"
            value={String(selectedTerm)}
            onChange={(e) => {
              setSelectedTerm(Number(e.target.value));
              setDialogNotice("");
            }}
          >
            {PLANS.map((plan) => (
              <option key={plan.value} value={String(plan.value)}>
                {plan.term} · {plan.price}
              </option>
            ))}
          </select>
        </label>
        <label
          className="field"
          id="device-field"
          hidden={!["trial", "support", "order"].includes(dialogIntent)}
        >
          Your device
          <select
            id="device"
            value={selectedDevice}
            onChange={(e) => {
              setSelectedDevice(e.target.value);
              setDialogNotice("");
            }}
          >
            <option value="">Choose a device (optional)</option>
            {DEVICE_GUIDES.map((g) => (
              <option key={g.id} value={g.device}>
                {g.device}
              </option>
            ))}
          </select>
        </label>
        <label className="field" htmlFor="draft">
          Your message
        </label>
        <textarea
          ref={draftRef}
          rows={4}
          id="draft"
          readOnly
          value={draftText}
        />
        <p id="routing">{routingText}</p>
        <div className="actions">
          <a
            id="send"
            className="btn primary"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg aria-hidden="true" focusable="false">
              <use href="#talk" />
            </svg>
            Open WhatsApp
          </a>
          <button
            type="button"
            className="btn secondary"
            onClick={() => handleCopy(draftText, true)}
          >
            <svg aria-hidden="true" focusable="false">
              <use href="#copy" />
            </svg>
            <span>Copy message</span>
          </button>
        </div>
        <span role="status" className="notice">
          {dialogNotice}
        </span>
      </dialog>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          "Hello, I’d like to find out more about Sky Glass IPTV subscriptions and availability in the UK."
        )}`}
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sky Glass IPTV on WhatsApp (+44 7460 676632)"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M16.04 2.67c-7.36 0-13.33 5.97-13.33 13.33 0 2.35.61 4.64 1.78 6.66L2.67 29.33l6.84-1.79a13.28 13.28 0 0 0 6.53 1.71h.01c7.36 0 13.33-5.97 13.33-13.33 0-3.56-1.39-6.91-3.9-9.42a13.24 13.24 0 0 0-9.44-3.83Zm7.76 18.88c-.33.92-1.91 1.76-2.64 1.87-.68.1-1.54.14-2.49-.16-.58-.18-1.32-.43-2.26-.84-3.98-1.72-6.58-5.73-6.78-5.99-.2-.26-1.62-2.16-1.62-4.12s1.02-2.92 1.39-3.32c.36-.4.8-.5 1.06-.5.27 0 .53 0 .76.01.24.01.57-.09.89.68.33.8 1.12 2.75 1.22 2.95.1.2.16.43.03.69-.13.27-.2.43-.4.66-.2.23-.42.52-.6.7-.2.2-.41.42-.18.82.23.4 1.03 1.7 2.21 2.75 1.52 1.35 2.8 1.77 3.2 1.97.4.2.63.17.86-.1.23-.26 1-1.16 1.26-1.56.27-.4.53-.33.9-.2.36.13 2.32 1.09 2.72 1.29.4.2.66.3.76.46.1.17.1.96-.23 1.89Z"
          />
        </svg>
      </a>
    </>
  );
}
