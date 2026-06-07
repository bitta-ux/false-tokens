---

version: alpha
name: DOSS Homepage
description: A sharp, enterprise-grade B2B marketing site with a dark-dominant hero, clean white content sections, and a strong typographic hierarchy. The design communicates technical authority through monochromatic restraint, subtle cube/3D icon motifs, and data-driven social proof patterns.
colors:
  primary: "#0f0f0f"
  secondary: "#1a1a1a"
  accent: "#5b63fe"
  accent-hover: "#4249e0"
  background: "#ffffff"
  hero-bg: "#0a0a0a"
  surface: "#f4f4f5"
  surface-dark: "#111111"
  border: "#e4e4e7"
  border-dark: "#2a2a2a"
  text-primary: "#09090b"
  text-secondary: "#71717a"
  text-inverse: "#fafafa"
  text-muted: "#a1a1aa"
  highlight-green: "#22c55e"
  highlight-purple: "#a78bfa"
  highlight-blue: "#38bdf8"
typography:
  family: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
  display-family: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
  h1:
    size: 64px
    weight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  h2:
    size: 48px
    weight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  h3:
    size: 28px
    weight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body-lg:
    size: 18px
    weight: 400
    lineHeight: 1.6
  body-md:
    size: 16px
    weight: 400
    lineHeight: 1.6
  body-sm:
    size: 14px
    weight: 400
    lineHeight: 1.5
  nav-link:
    size: 15px
    weight: 500
  label:
    size: 12px
    weight: 600
    letterSpacing: "0.08em"
    textTransform: "uppercase"
  stat-value:
    size: 40px
    weight: 700
    lineHeight: 1.1
spacing:
  section: 96px
  section-sm: 64px
  container: 1200px
  gutter: 24px
  nav-height: 64px
  card-padding: 32px
  card-gap: 16px
rounded:
  button: 8px
  card: 12px
  badge: 6px
  pill: 999px
  icon: 10px
components:
  primary-button:
    backgroundColor: "{colors.accent}"
    borderRadius: "{rounded.button}"
    color: "{colors.text-inverse}"
    padding: "10px 20px"
    fontSize: "15px"
    fontWeight: "600"
    transition: "background-color 0.15s ease"
  secondary-button:
    backgroundColor: "transparent"
    borderRadius: "{rounded.button}"
    border: "1px solid {colors.border}"
    color: "{colors.text-primary}"
    padding: "10px 20px"
    fontSize: "15px"
    fontWeight: "500"
  ghost-button-inverse:
    backgroundColor: "rgba(255,255,255,0.1)"
    borderRadius: "{rounded.button}"
    color: "{colors.text-inverse}"
    padding: "10px 20px"
    backdropFilter: "blur(4px)"
  nav-bar:
    backgroundColor: "rgba(10, 10, 10, 0.85)"
    backdropFilter: "saturate(180%) blur(16px)"
    borderBottom: "1px solid {colors.border-dark}"
    height: "{spacing.nav-height}"
  feature-card:
    backgroundColor: "{colors.surface}"
    borderRadius: "{rounded.card}"
    border: "1px solid {colors.border}"
    padding: "{spacing.card-padding}"
  stat-card:
    backgroundColor: "transparent"
    borderTop: "1px solid {colors.border}"
    paddingTop: "24px"
  testimonial-card:
    backgroundColor: "{colors.surface}"
    borderRadius: "{rounded.card}"
    border: "1px solid {colors.border}"
    padding: "32px"

---

## Overview

The visual personality of the doss.com homepage is defined by enterprise-grade clarity with a startup energy. The site opens on a full-viewport dark hero — near-black (`#0a0a0a`) — before transitioning into a clean white content body. This dark-to-light pattern establishes a clear hierarchy of importance: the hero drives urgency and brand authority, while the white sections communicate credibility and depth. Typography does the heavy lifting throughout: large, tight display headings with negative letter-spacing convey technical precision, while generous line-height in body copy ensures scannability. Motion is purposeful — animated text sequences cycle through product value propositions directly in the hero, and subtle entrance animations guide the eye down the page.

## Colors

The palette is predominantly monochromatic with a single indigo-blue accent (`#5b63fe`) used exclusively for primary CTAs and interactive emphasis, closely echoing Linear's and Notion's B2B aesthetic. The hero and navigation operate in deep near-black. White (`#ffffff`) backgrounds dominate content sections, with light grey (`#f4f4f5`) surface cards providing depth without noise. Muted zinc tones (`#71717a`, `#a1a1aa`) are used for secondary text and meta-information. Small inline accent highlights — green, soft purple, and sky blue — appear only within animated hero copy and stat callouts to flag value metrics without disrupting the monochrome discipline. The dark/light section contrast is the primary visual rhythm device throughout the page.

## Typography

The entire site runs on Inter, leaning heavily into its variable-weight range for expressive hierarchy. Display headings sit at `64px`/`700` with tight `-0.03em` letter-spacing, creating the dense, editorial feeling common in modern dev-tool and SaaS marketing. The hero subheading is set in `18px` body-lg with `1.6` line-height for comfortable reading against the dark field. All-caps, wide-tracked labels (`12px`, `0.08em`) are used as section prefixes and module tags, providing wayfinding without adding visual weight. Stat values use a standalone `40px/700` style, placed in tightly spaced groups to spotlight customer ROI metrics. Navigation links are `15px/500` — heavier than the body, but not bold — maintaining a clean utility bar feel.

## Layout

The layout is a single-column vertical stack anchored to a `1200px` content container with `24px` gutters. The dark hero occupies 85–100vh and centres a text-and-CTA block. Below, content sections alternate between white backgrounds with 3-column feature-card grids, full-width dark interstitials ("Upgrade your operations" CTAs), and split layouts (text-left / product screenshot-right) for product module details. Customer logo strips use an infinitely scrolling marquee pattern to signal social proof without interrupting scroll flow. Testimonial sections use a horizontal card carousel with a large pull-quote, customer photo, and stat strip below. The modules section uses a horizontal scrollable pill-tab switcher above a full-width content panel.

## Elevation & Depth

Shadow usage is minimal and functional. Feature cards use a faint `0 1px 3px rgba(0,0,0,0.06)` lift, appearing mostly flat to maintain the modern SaaS look. The navigation bar uses a `backdrop-filter: blur(16px)` glass effect over the dark hero background, suggesting a floating surface without traditional drop shadows. The 3D cube iconography (used in section headers and tab markers) is the primary source of perceived depth — rendered in flat SVG with perspective lines rather than true 3D rendering. Product screenshot mockups use soft, diffused outer glows (`box-shadow: 0 24px 64px rgba(0,0,0,0.15)`) to lift them off white section backgrounds.

## Shapes

Corner radii are moderate and consistent: `8px` on buttons, `12px` on cards and screenshot containers. Pill shapes (`border-radius: 999px`) are reserved for small badge/tag components (e.g. "ARP", "IDP", "DataStudio" module labels) and the breadcrumb-style "All Products / ARP" nav pattern. The cube motif — small isometric SVG cubes used as decorative accent markers — appears throughout as a signature brand shape element, linking back to the product icon system. Full-bleed sections use zero radius, maintaining the sharp editorial grid aesthetic. There are no circular avatars or rounded hero image treatments; imagery is contained in flat rectangular containers.

## Components

- **Global Navigation**: A `64px` fixed bar with backdrop blur, a logo lockup, dropdown mega-menus for Products/Solutions/Resources, and two utility CTAs — a text "Sign in" link and a solid "Book a demo" button.
- **Hero Unit**: Full-viewport dark section with a centered display headline, animated cycling sub-copy (cycling through "Adapt", "Connect", "Unify", "Automate", "Analyze"), a body subheading, and a single "Book a demo" CTA. A horizontal logo strip of customer logos runs below.
- **Announcement Banner**: A thin full-width dismissible strip at the very top for news items (e.g. "We raised our Series B!"), styled in muted dark with an arrow link.
- **Feature Cards**: Three-column grid of icon + headline + body cards on light grey surfaces, used in the "Why DOSS" section.
- **Testimonial Carousel**: A card with a large photo, blockquote text, company name, author, and a row of three stat callouts below (metric value + label).
- **Module Tab Panel**: Horizontal pill-tab row (ARP / IDP / DataStudio / Dossbot) above a two-column panel with headline, body, CTA link on the left and a product screenshot on the right.
- **Customer Logo Marquee**: Two-row horizontally scrolling logo strip with grayscale partner logos.
- **Stat Strip**: Borderless horizontal group of `40px` metric values with short descriptor text beneath, used inside testimonial cards and section bodies.
- **CTA Interstitials**: Full-width dark sections with centred `h2` + subline + "Book a demo" button, repeated 3× throughout the page as conversion anchors.
- **Footer**: 5-column link grid (Products, Modules, Industries, About, Tools) with a newsletter signup field, social icons, copyright, and legal links.

## Do's and Don'ts

- **Do** use the dark hero exclusively at the top of the page; do not introduce dark full-bleed sections mid-page unless they are explicit CTA interstitials.
- **Do** anchor all primary CTAs to a single action ("Book a demo") — the site resists fragmenting conversion intent across multiple competing actions.
- **Do** use the indigo accent (`#5b63fe`) only on the primary CTA button and interactive link emphasis; never apply it decoratively to headings or backgrounds.
- **Do** use the animated text cycling pattern in the hero sparingly — maximum one instance per page — as a technique to compress multiple value propositions into a single visual unit.
- **Don't** introduce additional accent colors beyond the established highlight set (green/purple/blue) for data callouts.
- **Don't** use drop shadows on text or navigation links; keep all text flat.
- **Don't** center-align body copy in content sections — center alignment is reserved exclusively for hero units and CTA interstitials.
- **Don't** introduce photographic backgrounds in white content sections; photographs appear only as contained product screenshots and customer testimonial portraits.

## Accessibility

The site pairs high-contrast white text against dark hero backgrounds and dark text against light section backgrounds, meeting WCAG AA contrast ratios throughout. The indigo CTA button (`#5b63fe`) on white achieves a 4.6:1 contrast ratio — passing AA for normal text. Focus states use a visible indigo outline with an offset of `2px`. The animated cycling hero text uses `aria-live="polite"` semantics to announce changing content to screen readers without being disruptive. Navigation mega-menus are keyboard-accessible with logical tab order and escape-to-close behavior. Customer logo images include descriptive `alt` attributes. The site uses semantic heading hierarchy — one `h1` per page, followed by `h2` section titles and `h3` card headings — supporting logical navigation for assistive technologies.

## Assets

- **OG Image**: https://www.doss.com/assets/img/og-image-DgTw3QV_.png — contexts: meta[og:image], meta[twitter:image]
- **Icon**: https://www.doss.com/images/icon1_file41b9.svg — contexts: feature card icon (Adaptive, flexible, and durable)
- **Icon**: https://www.doss.com/images/icon2_file5402.svg — contexts: feature card icon (Fast to setup and scale)
- **Icon**: https://www.doss.com/images/icon3_file4bae.svg — contexts: feature card icon (More value, no ERP tax)
- **Cube (small)**: https://www.doss.com/assets/cube-small-GLb8LpJt.svg — contexts: section decorative accent marker
- **Cube (standard)**: https://www.doss.com/assets/cube-D0orSpck.svg — contexts: module tab indicator icons
- **Package (small)**: https://www.doss.com/assets/package-small-u_-sCkjy.svg — contexts: "Looking for something else?" module CTA
- **Customer Logo – Verve Coffee**: https://www.doss.com/images/vervecoffee_imagee4a.svg — contexts: logo strip, testimonial card
- **Customer Logo – Eight Sleep**: https://www.doss.com/images/eightsleep_image310.svg — contexts: logo strip
- **Customer Logo – PAVOI**: https://www.doss.com/images/pavoi_imageb99.svg — contexts: logo strip
- **Customer Logo – Desoi**: https://www.doss.com/images/desoi_image2ed.svg — contexts: logo strip
- **Customer Logo – Spread The Love**: https://www.doss.com/images/Group_2_imagea17.png — contexts: logo strip
- **Customer Logo – Mezcla**: https://www.doss.com/images/mezcla_image3ca.svg — contexts: logo strip, testimonial card
- **Customer Logo – Magic Mind**: https://www.doss.com/images/magicmind_image08c.svg — contexts: logo strip
- **Customer Logo – Snack**: https://www.doss.com/images/7f1b3511d6db51cf5fd54916e278535085ae5864-186x66_image7f1.svg — contexts: logo strip
- **Testimonial Photo – Anthony Fassio (Verve)**: https://www.doss.com/images/verve_case_study_pic_1_image764.png — contexts: testimonial carousel card
- **Testimonial Photo – Justin Grender (Mezcla)**: https://www.doss.com/images/mezcla_v6_imaged19.png — contexts: testimonial carousel card
- **Testimonial Photo – Eloy Yndigoyen (Spread The Love)**: https://www.doss.com/images/810bfd2ca1caffe52de6f0abca5e9d7dea6efab2-1416x1512_image6d7.png — contexts: testimonial carousel card
- **Verve Logo Avatar**: https://www.doss.com/images/Verve-sq-logo_imageadd.png — contexts: testimonial card author logo
- **Mezcla Cover**: https://www.doss.com/images/cover-mezcla_imageeff.png — contexts: testimonial card author logo
- **Spread The Love Cover**: https://www.doss.com/images/cover-spread_imageab9.png — contexts: testimonial card author logo
