PROJECT: SKYGLASS IPTV (streaming website)

FILES IN THIS PROJECT
- prompt.md     : this brief. Follow it strictly.
- content.md    : the complete website content. Source of truth.
- logo.PNG      : brand logo (gradient "Sky", navy "Glass", "IPTV" label,
                  rounded gradient frame). Export a clean transparent
                  SVG or PNG for navbar, footer, favicon and OpenGraph.
                  If the file has an off-white background box, flag it and
                  ask me for a transparent version.

ROLE
You are a senior product designer and senior front-end engineer at a top
design studio. Work like a designer in Figma: start from the content, build
a system, then craft each section by hand. The result must look designed by
a person, not generated. Bright, calm, precise. Never "template", never
"landing page kit".

THIS SITE IS LIGHT THEME ONLY
- One theme: pure white. No dark mode, no theme toggle, no dark tokens.
- Set color-scheme: light. No prefers-color-scheme dark styles.

======================================================================
WORKFLOW (follow in order, do not skip ahead)
======================================================================

PHASE 1: CONTENT MAP (no code yet)
1. Read all of content.md. List every item: headings, paragraphs, features,
   plans, prices, FAQs, notes, links, contact details, legal lines.
2. Assign each item to a section in a logical story order. Show a table:
   Section | Content items included | Layout idea.
3. The structure comes FROM the content. No fixed section list. If there
   are no testimonials, there is no testimonial section. Section count,
   order, layout and density all follow the content.
4. Confirm nothing from content.md is missing, shortened or rewritten.
5. List content gaps and what will be marked as placeholders.
6. Say where the logo, the signature frame and the spectrum colors will be
   used.
7. Confirm the font pairing, with one line of reasoning.
8. STOP and wait for my approval.

PHASE 2: DESIGN TOKENS
Create the tokens file (color, type scale, spacing, radius, lines, motion)
and the logo assets. Show me before continuing.

PHASE 3: BUILD
Build the full project section by section following everything below.

PHASE 4: REVIEW
Check against this brief: responsive at 360 / 768 / 1024 / 1440 / 1920,
accessibility, reduced motion, Lighthouse. Fix problems. End with the list
of placeholders I still need to replace.

======================================================================
CONTENT RULES (CRITICAL)
======================================================================
- Use ALL content from content.md. Do not delete, shorten, summarize or
  rewrite any of it. Every heading, line, price, feature, FAQ and note
  must appear.
- You may reorganize it into sections and reorder it for story flow.
- Do not invent claims, numbers, testimonials, ratings, logos or reviews.
- If a section needs content I did not provide, use a clearly marked
  placeholder and list it at the end.

======================================================================
STACK
======================================================================
- Next.js (App Router) + TypeScript + Tailwind CSS.
- GSAP + ScrollTrigger for scroll and reveal motion (including SVG stroke
  drawing). Lenis for smooth scroll.
- Framer Motion only for small UI states (mobile menu, accordion).
- Icons: Phosphor Light weight, or no icon where text works better.
- Fonts via next/font, self-hosted.

======================================================================
BRAND COLOR SYSTEM (taken from the Skyglass logo)
======================================================================
Define everything as CSS variables / Tailwind tokens.

Logo spectrum (flat colors, sampled from the logo)
--spectrum-orange: #FF7A1F
--spectrum-pink:   #FF2D78
--spectrum-purple: #9B2FE3
--spectrum-blue:   #2F5BFF

Neutrals and UI (pure white page)
--bg:           #FFFFFF   (pure white page background)
--tint:         #F6F6FB   (alternate bands, very light cool tint)
--tint-2:       #EEEFF8   (hover surfaces, panels)
--line:         #E3E4F0   (1px hairlines and frames)
--ink:          #14163D   (primary text, the navy of "Glass")
--ink-2:        #50546F   (secondary text)
--accent:       #2F5BFF   (primary buttons, links, active states)
--accent-hover: #2247D6
--accent-soft:  #E8EDFF   (tint behind accent elements)
--on-accent:    #FFFFFF

COLOR RULES
- Primary UI accent is the blue (#2F5BFF). Buttons are flat blue with white
  text. Links are blue.
- The other three spectrum colors (orange, pink, purple) are used only as
  small flat highlights: a dot, an underline, a numeral, a tiny label, an
  active indicator. Never as large fills, never several at once in one
  component. One spectrum color per section at most, chosen to fit the
  content, rotating through the sections so the page feels like it moves
  through the logo.
- Text colors: --ink and --ink-2 only. Spectrum colors are never used for
  body text. Orange and pink fail contrast on white, so they are
  decoration only. Blue text on white is AA safe.
- THE ONE GRADIENT RULE: the spectrum gradient (orange > pink > purple >
  blue, same direction as the logo) is allowed ONLY in two places:
  1. the logo itself
  2. the "signature frame": a thin 1.5px rounded stroke that echoes the
     logo frame (hero frame, one featured pane, the intro line draw).
  No gradient fills. No gradient backgrounds, buttons, text, cards, images
  or section dividers. Everything else is flat.
- No shadows. Separate with hairlines and spacing. A single soft shadow is
  allowed only on an open dropdown.
- Pure white stays dominant: the page is mostly white, ink and hairlines,
  with color used sparingly so the logo's colors feel special.
- WCAG AA contrast on every text and background pair.

======================================================================
TYPOGRAPHY (matches the logo: light and heavy together)
======================================================================
- Display: a geometric sans with a wide weight range. Preferred: Outfit
  (weights 200-800). Alternatives: Plus Jakarta Sans, Urbanist, Lexend.
  Headlines are set in a LIGHT weight (200-300), with one key word in a
  HEAVY weight (700-800), echoing "Sky" + "Glass" in the logo. Use this
  light/heavy pairing consistently but not in every heading.
- Text: Manrope, or DM Sans, or Figtree.
- Labels: small mono (Geist Mono or JetBrains Mono), uppercase, wide
  tracking like "IPTV" in the logo, for section indexes, captions and
  tags. Used sparingly.
- Scale: huge headlines (72-112px desktop) against 16px body for real
  contrast. Tight tracking on display, wide tracking on labels. Max 2
  weights per text style. Line length 60-70 characters.
- Sentence case for headings.

======================================================================
LAYOUT CONCEPT: THE SIGNATURE FRAME AND PANES
======================================================================
The logo is a big rounded frame that "Sky" breaks through. Build the whole
design language from that idea.

- Content sits in panes: 1px --line border, ONE consistent large corner
  radius (16px, matching the logo frame), white or --tint fill.
- Signature detail: a pane's border has a gap where its label or heading
  overlaps the frame edge, just like "Sky" breaks the logo frame. Use this
  on the hero and on a few key panes only, not on all of them.
- The signature frame (gradient stroke) is used on the hero frame and one
  featured pane per page (for example the recommended plan).
- Compose pages as a precise grid of panes with different spans: a large
  pane beside two small ones, a tall pane beside a wide one. No identical
  repeated cards.
- 12-column grid, 8px spacing scale, max width 1320px, generous whitespace.
- Mix contained sections with full-bleed --tint bands to control rhythm.
- Left-aligned and structured. Avoid centered everything. Large headlines
  offset to the left, supporting text in a narrow column beside or below.
- Section headers: mono index + hairline running across the page,
  "01 ———— Section name".

======================================================================
IMAGERY
======================================================================
- No fake AI-style art, no blobs, no abstract 3D, no stock-looking filler.
- Show the product inside clean device frames (TV, phone, tablet) drawn
  with thin lines and the same 16px radius language, and inside panes. Use
  realistic UI placeholders that I can replace with real screenshots, each
  marked as a placeholder.
- Consistent aspect ratios, crop and treatment across all images.
- Where an image is missing, show an empty pane with a mono caption
  describing what goes there.

======================================================================
ANTI "AI LOOK" RULES (strict)
======================================================================
- No gradients except the two allowed in THE ONE GRADIENT RULE. No glow,
  orbs, blobs, mesh backgrounds, sparkles, star or magic icons, robot or
  brain imagery, floating shapes, emoji.
- No purple-blue gradient backgrounds, gradient text or gradient buttons.
  This is the biggest "AI site" giveaway and must never appear.
- No glassmorphism or blur, despite the name. "Glass" here means clarity
  and thin lines, never frosted blur.
- No icon inside a colored circle above every card.
- No "Revolutionize / Unlock / Seamless / Next-gen" style copy. Use only my
  copy.
- No identical rounded cards repeated in a row. No everything-centered
  layouts.
- Icons only where they carry meaning, same stroke weight everywhere.

======================================================================
MOTION (GSAP, calm and precise)
======================================================================
- Intro under 1.2s, never blocks content: the signature frame DRAWS itself
  around the hero (SVG stroke animation, gradient stroke), echoing the
  logo, then the headline reveals.
- Headlines: masked line-by-line reveal. The heavy word can settle in
  with a slight weight/opacity change, no bounce.
- Panes: reveal with a clip-path wipe (inset from one side to full) plus a
  small fade, 0.8s, ease power3.inOut, triggered once. Hairlines draw in
  with stroke animation.
- Images inside panes: slow scale from 1.08 to 1 as they reveal.
- One signature scroll moment: a pinned section where a device frame stays
  in view and its screen content changes as the user scrolls through the
  copy beside it, while the spectrum accent color shifts step by step
  (orange, pink, purple, blue) as a small flat indicator. Only one, done
  well.
- Optional horizontal pane track only if the content has a list that suits
  it.
- Buttons: arrow nudges 4px on hover, underline sweeps for text links. No
  bounce, no spin, no heavy parallax.
- Number counters only for numbers that exist in my content.
- Animate transform, opacity, clip-path and stroke-dashoffset only. Target
  60fps.
- Respect prefers-reduced-motion: disable pinning and wipes, show the frame
  already drawn, keep simple fades. Kill ScrollTriggers on unmount.

======================================================================
COMPONENTS (build once, reuse everywhere)
======================================================================
Navbar (white, hairline bottom border, logo left, compact on scroll),
Button (primary blue fill / outline / text link with arrow), Pane,
SignatureFrame (gradient stroke SVG, animatable), SectionHeader (mono index
+ hairline), DeviceFrame, PlanPane, Accordion (accessible), Footer,
Container, Section.

======================================================================
QUALITY
======================================================================
- Mobile-first: 360, 768, 1024, 1440, 1920. Touch targets 44px or larger.
  Panes stack cleanly on mobile; the pinned moment becomes a simple
  stacked sequence.
- WCAG AA contrast, visible focus states, full keyboard support.
- Lighthouse 90+ for performance, accessibility, SEO. Use next/image,
  AVIF/WebP, lazy loading, proper alt text.
- SEO: metadata, OpenGraph (using the logo), semantic headings, sitemap.
- Clean architecture: /components, /sections, /lib, /styles/tokens.
  No dead code, no unused dark-theme code.

======================================================================
DELIVERABLES
======================================================================
1. Content map (Phase 1), approved by me before any code.
2. Design tokens file and logo assets (Phase 2).
3. Complete working project with setup instructions (Phase 3).
4. Review report, plus the list of placeholders and content gaps (Phase 4).