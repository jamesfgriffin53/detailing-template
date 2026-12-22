#!/usr/bin/env node
/**
 * Static site generator for the detailing template.
 * Reads site-config.js and writes plain HTML pages into this folder,
 * ready to deploy to Cloudflare Pages (no build step needed on deploy).
 *
 *   node build.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import SITE from "./site-config.js";

const ROOT = dirname(fileURLToPath(import.meta.url));
const B = SITE.business;
const ADDRESS = B.addressLine1 + ", " + B.addressLine2;
const MAP_Q = encodeURIComponent(ADDRESS);
const YEAR = new Date().getFullYear();

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const ICONS = {
  check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  shield: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  sparkle: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></svg>',
  polish: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4v2M12 18v2M4 12h2M18 12h2"/></svg>',
  wrench: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.6-.6-.6-2.6 2.8-2.4Z"/></svg>',
  phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>',
  mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
};

const LOGO_SVG = '<svg viewBox="0 0 120 44" fill="none" aria-hidden="true" focusable="false"><path d="M6 30c6-1 10-3 15-8 6-6 13-10 25-11 12-1 22 1 31 6 8 4 17 6 30 7 5 .3 8 1.5 8 3.5" stroke="#F0127A" stroke-width="3.2" stroke-linecap="round"/><path d="M30 21c6-5 12-7 20-7.5 8-.4 15 1.3 21 5" stroke="#FF1684" stroke-width="2" stroke-linecap="round" opacity=".55"/><path d="M4 36h112" stroke="#F0127A" stroke-width="2" stroke-linecap="round" opacity=".35"/></svg>';

const logo = (cls = "") =>
  '<a class="logo ' + cls + '" href="/" aria-label="' + esc(B.name) + ' home">' + LOGO_SVG +
  '<span class="logo-text"><span class="logo-top">' + esc(B.logoTop) + '</span><span class="logo-bottom">' + esc(B.logoBottom) + "</span></span></a>";

function navLinks(current, indent = "") {
  return SITE.nav
    .map((n) => indent + '<a href="' + n.href + '"' + (n.href === current ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a>")
    .join("\n");
}

function header(current) {
  return '<a class="skip" href="#main">Skip to content</a>\n' +
'<header class="site-header">\n  <div class="container header-inner">\n    ' + logo() + '\n' +
'    <nav class="nav" aria-label="Main navigation">\n' + navLinks(current, "      ") + '\n    </nav>\n' +
'    <div class="header-cta">\n      <a class="btn btn-primary btn-sm" href="/contact/">Get A Quote</a>\n' +
'      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Open menu"><span></span></button>\n' +
'    </div>\n  </div>\n</header>\n' +
'<div class="drawer" id="mobile-drawer" aria-hidden="true">\n  <nav aria-label="Mobile navigation">\n' + navLinks(current, "    ") + '\n  </nav>\n' +
'  <a class="btn btn-primary btn-block" href="/contact/">Get A Quote</a>\n' +
'  <div class="drawer-contact">\n    <a href="' + B.phoneHref + '">' + esc(B.phone) + '</a>\n    ' + esc(ADDRESS) + '\n  </div>\n</div>';
}

function footer() {
  const areas = SITE.serviceAreas.slice(0, 6).map((a) => '<li><a href="/service-areas/' + a.slug + '/">' + esc(a.name) + ", " + esc(B.state) + "</a></li>").join("\n        ");
  const services = SITE.services.map((s) => '<li><a href="/services/' + s.slug + '/">' + esc(s.name) + "</a></li>").join("\n        ");
  const hours = B.hours.map((h) => "<li>" + esc(h.days) + ": " + esc(h.time) + "</li>").join("\n        ");
  return '<footer class="site-footer">\n  <div class="container footer-grid">\n    <div class="footer-brand">\n      ' + logo() + '\n' +
'      <p class="footer-tagline">' + esc(B.tagline) + '</p>\n' +
'      <p>Premium automotive detailing, paint correction and ceramic coating in ' + esc(B.city) + ", " + esc(B.stateName) + ", serving " + esc(B.region) + '.</p>\n    </div>\n' +
'    <div>\n      <h4>Services</h4>\n      <ul>\n        ' + services + '\n        <li><a href="/packages/">Packages</a></li>\n      </ul>\n    </div>\n' +
'    <div>\n      <h4>Service Areas</h4>\n      <ul>\n        ' + areas + '\n        <li><a href="/service-areas/">All service areas</a></li>\n      </ul>\n    </div>\n' +
'    <div>\n      <h4>Contact</h4>\n      <ul>\n        <li><a href="' + B.phoneHref + '">' + esc(B.phone) + '</a></li>\n' +
'        <li><a href="mailto:' + esc(B.email) + '">' + esc(B.email) + '</a></li>\n' +
'        <li><a href="https://www.google.com/maps/search/?api=1&amp;query=' + MAP_Q + '" target="_blank" rel="noopener">' + esc(B.addressLine1) + "<br>" + esc(B.addressLine2) + '</a></li>\n        ' + hours + '\n      </ul>\n    </div>\n  </div>\n' +
'  <div class="container footer-bottom">\n    <span>&copy; ' + YEAR + " " + esc(B.name) + '. All rights reserved.</span>\n' +
'    <span><a href="/privacy/">Privacy Policy</a> &nbsp;·&nbsp; <a href="/contact/">Get a Free Quote</a></span>\n  </div>\n</footer>\n' +
'<div class="mobile-bar" aria-label="Quick contact">\n  <a class="btn btn-ghost" href="' + B.phoneHref + '">Call Now</a>\n  <a class="btn btn-primary" href="/contact/">Get A Quote</a>\n</div>';
}

function schema(page) {
  const data = {
    "@context": "https://schema.org",
    "@type": ["AutoRepair", "LocalBusiness"],
    "@id": SITE.url + "/#business",
    name: B.name,
    slogan: B.tagline,
    description: SITE.seo.defaultDescription,
    url: SITE.url + "/",
    telephone: B.phone,
    email: B.email,
    image: SITE.url + SITE.seo.ogImage,
    priceRange: B.priceRange,
    address: { "@type": "PostalAddress", streetAddress: B.street, addressLocality: B.city, addressRegion: B.state, postalCode: B.zip, addressCountry: "US" },
    geo: { "@type": "GeoCoordinates", latitude: B.geo.lat, longitude: B.geo.lng },
    openingHoursSpecification: B.hoursSchema.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    areaServed: SITE.serviceAreas.map((a) => ({ "@type": "City", name: a.name + ", " + B.state })),
    makesOffer: SITE.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: SITE.url + "/services/" + s.slug + "/" } })),
    sameAs: Object.values(B.social).filter(Boolean),
  };
  let out = '<script type="application/ld+json">' + JSON.stringify(data) + "</scr" + "ipt>";
  if (page.faq) {
    const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: SITE.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
    out += '\n<script type="application/ld+json">' + JSON.stringify(faq) + "</scr" + "ipt>";
  }
  return out;
}

function layout(page, body) {
  const canonical = SITE.url + page.path;
  const preload = page.preload
    ? '\n<link rel="preload" as="image" href="' + SITE.hero.image + '" imagesrcset="' + SITE.hero.imageMobile + " 960w, " + SITE.hero.image + ' 1280w" imagesizes="100vw" fetchpriority="high">'
    : "";
  return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
"<title>" + esc(page.title) + "</title>\n" +
'<meta name="description" content="' + esc(page.description) + '">\n' +
'<link rel="canonical" href="' + canonical + '">\n' +
'<meta name="theme-color" content="#09090B">\n' +
'<meta property="og:type" content="website">\n' +
'<meta property="og:site_name" content="' + esc(B.name) + '">\n' +
'<meta property="og:title" content="' + esc(page.title) + '">\n' +
'<meta property="og:description" content="' + esc(page.description) + '">\n' +
'<meta property="og:url" content="' + canonical + '">\n' +
'<meta property="og:image" content="' + SITE.url + SITE.seo.ogImage + '">\n' +
'<meta name="twitter:card" content="summary_large_image">\n' +
'<link rel="icon" href="/favicon.svg" type="image/svg+xml">' + preload + "\n" +
'<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
'<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">\n' +
'<link rel="stylesheet" href="/css/styles.css">\n' + schema(page) + "\n</head>\n<body" + (page.path === "/" ? ' class="home"' : "") + ">\n" +
header(page.nav) + '\n<main id="main">\n' + body + "\n</main>\n" + footer() + '\n<script src="/js/site.js" defer></scr' + "ipt>\n</body>\n</html>\n";
}

/* ───────────── partials ───────────── */

const pageHero = (eyebrow, title, sub, crumbs = [], img = SITE.hero.image) =>
  '<section class="page-hero">\n  <div class="bg"><img src="' + img + '" alt="" aria-hidden="true" width="1280" height="720"></div>\n  <div class="container">\n    ' +
  (crumbs.length ? '<div class="breadcrumbs"><a href="/">Home</a>' + crumbs.map((c) => "<span>/</span>" + (c.href ? '<a href="' + c.href + '">' + esc(c.label) + "</a>" : esc(c.label))).join("") + "</div>" : "") +
  '\n    <span class="eyebrow">' + esc(eyebrow) + "</span>\n    <h1>" + title + "</h1>\n    " + (sub ? "<p>" + esc(sub) + "</p>" : "") + "\n  </div>\n</section>";

const sectionHead = (eyebrow, title, sub, center = true) =>
  '<div class="section-head' + (center ? " center" : "") + '">\n  <span class="eyebrow">' + esc(eyebrow) + "</span>\n  <h2>" + title + "</h2>\n  " + (sub ? "<p>" + esc(sub) + "</p>" : "") + "\n</div>";

const serviceCards = () => '<div class="grid grid-4">\n' + SITE.services.map((s) =>
  '  <article class="card service-card">\n    <a class="media" href="/services/' + s.slug + '/" tabindex="-1" aria-hidden="true"><img src="' + s.image + '" alt="' + esc(s.imageAlt) + '" loading="lazy" width="1152" height="864"></a>\n' +
  '    <div class="body">\n      <div class="icon-badge">' + (ICONS[s.icon] || ICONS.sparkle) + "</div>\n      <h3>" + esc(s.name) + "</h3>\n      <p>" + esc(s.short) + '</p>\n      <a class="link-arrow" href="/services/' + s.slug + '/">Learn More →</a>\n    </div>\n  </article>').join("\n") + "\n</div>";

const packageCards = () => '<div class="grid grid-3">\n' + SITE.packages.map((p) =>
  '  <article class="card pkg' + (p.featured ? " featured" : "") + '">\n    <span class="tag">' + esc(p.tag) + "</span>\n    <h3>" + esc(p.name) + '</h3>\n    <div class="price">' + esc(p.price) + "</div>\n    <p>" + esc(p.summary) + '</p>\n    <ul class="check-list">\n      ' +
  p.features.map((f) => "<li>" + ICONS.check + "<span>" + esc(f) + "</span></li>").join("\n      ") +
  '\n    </ul>\n    <a class="btn ' + (p.featured ? "btn-primary" : "btn-outline-accent") + ' btn-block" href="/contact/?package=' + encodeURIComponent(p.name) + '#quote">Get A Quote</a>\n  </article>').join("\n") + "\n</div>";

const steps = () => '<div class="steps">\n' + SITE.process.map((s) => '  <div class="step"><h3>' + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div>").join("\n") + "\n</div>";

const reviewCards = (list) => '<div class="grid grid-3">\n' + list.map((r) => {
  const initial = (r.name.replace(/^Demo Review — /, "")[0] || "S").toUpperCase();
  return '  <article class="review">\n    <div class="stars" aria-label="' + r.rating + ' out of 5 stars">' + "★".repeat(r.rating) + "</div>\n    <blockquote>“" + esc(r.text) + '”</blockquote>\n    <div class="who"><div class="avatar" aria-hidden="true">' + esc(initial) + "</div><div><b>" + esc(r.name) + "</b><span>" + esc(r.vehicle) + "</span></div></div>\n  </article>";
}).join("\n") + '\n</div>\n<p class="muted" style="text-align:center;margin-top:22px;font-size:.9rem">Reviews shown are demo placeholders for this template.</p>';

const faqList = () => '<div class="faq">\n' + SITE.faqs.map((f, i) => "  <details" + (i === 0 ? " open" : "") + "><summary>" + esc(f.q) + '</summary><div class="answer"><p>' + esc(f.a) + "</p></div></details>").join("\n") + "\n</div>";

const areaChips = () => '<ul class="area-chips">\n' + SITE.serviceAreas.map((a) => '  <li><a href="/service-areas/' + a.slug + '/">' + ICONS.pin.replace('width="20" height="20"', 'width="16" height="16"') + esc(a.name) + ", " + esc(B.state) + "</a></li>").join("\n") + "\n</ul>";

const ctaBand = (title = "Ready For A Higher Standard?", sub = B.tagline + " Get your free, no-obligation quote today.") =>
  '<section class="cta-band">\n  <div class="container cta-inner">\n    <div>\n      <span class="eyebrow">Free Quote</span>\n      <h2>' + esc(title) + "</h2>\n      <p>" + esc(sub) + '</p>\n    </div>\n    <div class="cta-actions">\n      <a class="btn btn-primary" href="/contact/">Get A Quote</a>\n      <a class="btn btn-ghost" href="' + B.phoneHref + '">' + ICONS.phone + " " + esc(B.phone) + "</a>\n    </div>\n  </div>\n</section>";

const gallery = () => '<div class="gallery">\n' + SITE.gallery.map((g) => '  <figure><img src="' + g.image + '" alt="' + esc(g.alt) + '" loading="lazy"><figcaption>' + esc(g.caption) + "</figcaption></figure>").join("\n") + "\n</div>";

const whyIcons = [ICONS.shield, ICONS.sparkle, ICONS.polish, ICONS.check.replace('width="18" height="18"', 'width="26" height="26"')];
const whyUs = () => '<div class="grid grid-4">\n' + SITE.whyUs.map((w, i) => '  <div class="feature"><div class="icon-badge">' + whyIcons[i % 4] + "</div><h3>" + esc(w.title) + "</h3><p>" + esc(w.text) + "</p></div>").join("\n") + "\n</div>";

function quoteForm() {
  const Q = SITE.quoteForm;
  if (Q.ghlEmbedUrl) return '<iframe class="ghl-embed" src="' + esc(Q.ghlEmbedUrl) + '" title="Get a free quote" loading="lazy"></iframe>';
  return '<form id="quote-form" class="quote-form" novalidate data-webhook="' + esc(Q.webhookUrl) + '">\n  <div class="form-fields">\n    <div class="form-grid">\n' +
'      <div class="field"><label for="q-name">Full Name *</label><input id="q-name" name="name" type="text" autocomplete="name" placeholder="John Smith" required></div>\n' +
'      <div class="field"><label for="q-phone">Phone *</label><input id="q-phone" name="phone" type="tel" autocomplete="tel" placeholder="' + esc(B.phone) + '" required></div>\n' +
'      <div class="field full"><label for="q-email">Email *</label><input id="q-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required></div>\n' +
'      <div class="field"><label for="q-year">Vehicle Year</label><input id="q-year" name="vehicle_year" type="text" inputmode="numeric" placeholder="2024"></div>\n' +
'      <div class="field"><label for="q-make">Vehicle Make &amp; Model</label><input id="q-make" name="vehicle_make_model" type="text" placeholder="Chevrolet Corvette"></div>\n' +
'      <div class="field full"><span class="label">I\'m interested in</span>\n        <div class="checks">\n          ' +
Q.serviceOptions.map((o, i) => '<label class="check"><input type="checkbox" name="services" value="' + esc(o) + '" id="svc-' + i + '">' + esc(o) + "</label>").join("\n          ") +
'\n        </div>\n      </div>\n' +
'      <div class="field full"><label for="q-notes">Tell us about your vehicle</label><textarea id="q-notes" name="notes" placeholder="Condition, concerns, timing…"></textarea></div>\n' +
'      <div class="hp" aria-hidden="true"><label for="q-company">Company website</label><input id="q-company" name="company_website" type="text" tabindex="-1" autocomplete="off"></div>\n' +
'      <div class="field full"><button class="btn btn-primary btn-block" type="submit">Get My Free Quote</button></div>\n    </div>\n' +
'    <p class="form-note">We\'ll get back to you quickly with a personalized quote. No obligation.</p>\n  </div>\n' +
'  <div class="form-success" role="status" aria-live="polite">\n    <div class="icon-badge">' + ICONS.check.replace('width="18" height="18"', 'width="32" height="32"') + '</div>\n    <h3>Thank You — Request Received!</h3>\n    <p>We\'ve got your quote request and will reach out shortly. Need us sooner? Call <a class="accent" href="' + B.phoneHref + '">' + esc(B.phone) + "</a>.</p>\n  </div>\n</form>";
}

const contactInfo = () => '<div class="info-card">\n  <h3>Studio Info</h3>\n  <ul class="info-list">\n' +
'    <li>' + ICONS.phone + '<div><b>Phone</b><a href="' + B.phoneHref + '">' + esc(B.phone) + "</a></div></li>\n" +
'    <li>' + ICONS.mail + '<div><b>Email</b><a href="mailto:' + esc(B.email) + '">' + esc(B.email) + "</a></div></li>\n" +
'    <li>' + ICONS.pin + '<div><b>Address</b><a href="https://www.google.com/maps/search/?api=1&amp;query=' + MAP_Q + '" target="_blank" rel="noopener">' + esc(B.addressLine1) + "<br>" + esc(B.addressLine2) + "</a></div></li>\n  </ul>\n</div>\n" +
'<div class="info-card">\n  <h3>Hours</h3>\n  <table class="hours-table"><tbody>\n    ' + B.hours.map((h) => "<tr><td>" + esc(h.days) + "</td><td>" + esc(h.time) + "</td></tr>").join("\n    ") + "\n  </tbody></table>\n</div>\n" +
'<div class="map"><iframe src="https://www.google.com/maps?q=' + MAP_Q + '&amp;output=embed" title="Map to ' + esc(B.name) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>';

/* ───────────── pages ───────────── */

const pages = [];
const add = (path, file, page, body) => pages.push({ path, file, page, body });
const taglineHtml = (() => { const parts = B.tagline.split(". "); return esc(parts[0]) + '. <b>' + esc(parts.slice(1).join(". ")) + "</b>"; })();

// Home
add("/", "index.html", {
  nav: "/", preload: true, faq: true,
  title: B.name + " | Ceramic Coating & Auto Detailing in " + B.city + ", " + B.state,
  description: SITE.seo.defaultDescription,
}, '<section class="hero">\n  <div class="hero-media">\n    <img src="' + SITE.hero.image + '" srcset="' + SITE.hero.imageMobile + " 960w, " + SITE.hero.image + ' 1280w" sizes="100vw" alt="' + esc(SITE.hero.imageAlt) + '" width="1280" height="720" fetchpriority="high">\n  </div>\n' +
'  <div class="container hero-inner">\n    <div class="hero-copy">\n      <span class="eyebrow">' + esc(SITE.hero.eyebrow) + '</span>\n' +
'      <h1><span>' + esc(SITE.hero.line1) + '</span><span class="l2">' + esc(SITE.hero.line2) + '</span></h1>\n' +
'      <p class="tagline">' + taglineHtml + '</p>\n      <p class="sub">' + esc(SITE.hero.sub) + '</p>\n' +
'      <div class="hero-actions">\n        <a class="btn btn-primary" href="/contact/">' + esc(SITE.hero.primaryCta) + '</a>\n        <a class="btn btn-ghost" href="/packages/">' + esc(SITE.hero.secondaryCta) + '</a>\n      </div>\n' +
'      <ul class="hero-badges">\n        ' + SITE.hero.badges.map((b) => "<li>" + ICONS.check + esc(b) + "</li>").join("\n        ") + '\n      </ul>\n    </div>\n  </div>\n</section>\n\n' +
'<div class="stats"><div class="container stats-grid">\n' + SITE.stats.map((s) => '  <div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>").join("\n") + '\n</div></div>\n\n' +
'<section class="section" id="services">\n  <div class="container">\n    ' + sectionHead("Our Services", 'Detailing &amp; <span class="accent">Protection</span>', "From a maintenance wash to a flagship 7-year ceramic coating, every vehicle gets the same meticulous, paint-safe process.") + "\n    " + serviceCards() + "\n  </div>\n</section>\n\n" +
'<section class="section section-alt">\n  <div class="container split">\n    <div class="split-media"><img src="/images/ceramic-coating-application.webp" alt="Detailer applying ceramic coating to a glossy hood" loading="lazy" width="1152" height="864"></div>\n    <div>\n      <span class="eyebrow">Ceramic Coating</span>\n      <h2>' + esc(B.tagline) + '</h2>\n' +
'      <p class="lead">A ceramic coating is the ultimate shield for your paint. It bonds to the clear coat to deliver years of hydrophobic protection, UV resistance and a deep, wet-look gloss that makes washing effortless.</p>\n' +
'      <ul class="check-list">\n        <li>' + ICONS.check + '<span>3-Year, 5-Year &amp; 7-Year protection packages</span></li>\n        <li>' + ICONS.check + '<span>Glass, wheel and trim coatings</span></li>\n        <li>' + ICONS.check + '<span>Paint correction included for a flawless finish</span></li>\n      </ul>\n' +
'      <div class="hero-actions" style="margin-top:0">\n        <a class="btn btn-primary" href="/contact/">Get A Quote</a>\n        <a class="btn btn-ghost" href="/services/ceramic-coating/">Explore Ceramic Coating</a>\n      </div>\n    </div>\n  </div>\n</section>\n\n' +
'<section class="section" id="packages">\n  <div class="container">\n    ' + sectionHead("Packages", 'Choose Your <span class="accent">Package</span>', "Clear, popular packages for every vehicle. Every package is tailored to your vehicle's size and condition — request a free quote for exact pricing.") + "\n    " + packageCards() + "\n  </div>\n</section>\n\n" +
'<section class="section section-alt">\n  <div class="container">\n    ' + sectionHead("How It Works", 'Our <span class="accent">3-Step</span> Process', "") + "\n    " + steps() + "\n  </div>\n</section>\n\n" +
'<section class="section">\n  <div class="container">\n    ' + sectionHead("Craftsmanship", 'Inside The <span class="accent">Studio</span>', "A controlled, properly lit studio is the difference between a clean car and a flawless one.") + "\n    " + gallery() + "\n  </div>\n</section>\n\n" +
'<section class="section section-alt">\n  <div class="container">\n    ' + sectionHead("Why " + B.shortName, 'Built On <span class="accent">Precision</span>', "") + "\n    " + whyUs() + "\n  </div>\n</section>\n\n" +
'<section class="section" id="reviews">\n  <div class="container">\n    ' + sectionHead("Reviews", 'What Drivers <span class="accent">Say</span>', "") + "\n    " + reviewCards(SITE.reviews.slice(0, 3)) + '\n    <div style="text-align:center;margin-top:30px"><a class="btn btn-ghost" href="/reviews/">Read More Reviews</a></div>\n  </div>\n</section>\n\n' +
'<section class="section section-alt" id="areas">\n  <div class="container split">\n    <div>\n      <span class="eyebrow">Service Areas</span>\n      <h2>Proudly Serving <span class="accent">' + esc(B.city) + "</span> &amp; The Ozarks</h2>\n" +
'      <p class="lead">Based at ' + esc(ADDRESS) + ", we detail and protect vehicles for drivers across " + esc(B.region) + '.</p>\n      ' + areaChips() + '\n    </div>\n    <div class="split-media"><img src="/images/interior-detailing-cockpit.webp" alt="Freshly detailed black leather interior" loading="lazy" width="1152" height="864"></div>\n  </div>\n</section>\n\n' +
'<section class="section" id="faq">\n  <div class="container">\n    ' + sectionHead("FAQ", 'Common <span class="accent">Questions</span>', "") + "\n    " + faqList() + "\n  </div>\n</section>\n\n" + ctaBand());

// Services index
add("/services/", "services/index.html", {
  nav: "/services/",
  title: "Detailing & Ceramic Coating Services | " + SITE.seo.titleSuffix,
  description: "Ceramic coating, full interior & exterior detailing, paint correction and specialty care from " + B.name + " in " + B.city + ", " + B.state + ".",
}, pageHero("Services", 'Our <span class="accent">Services</span>', B.tagline + " Explore our detailing, correction and ceramic coating services.", [{ label: "Services" }]) +
'\n<section class="section"><div class="container">' + serviceCards() + '</div></section>\n<section class="section section-alt"><div class="container">' + sectionHead("How It Works", 'Our <span class="accent">3-Step</span> Process') + steps() + "</div></section>\n" + ctaBand());

// Service detail pages
for (const s of SITE.services) {
  const cols = s.options.length === 3 ? "3" : s.options.length === 2 ? "2" : "4";
  add("/services/" + s.slug + "/", "services/" + s.slug + "/index.html", {
    nav: "/services/",
    title: s.name + " in " + B.city + ", " + B.state + " | " + B.name,
    description: s.short + " " + B.name + ", " + B.city + ", " + B.state + ". " + B.tagline,
  }, pageHero(s.name, esc(s.title).replace(/ in (Springfield, MO)$/, ' in <span class="accent">$1</span>'), s.intro, [{ label: "Services", href: "/services/" }, { label: s.name }], s.image) +
'\n<section class="section">\n  <div class="container split">\n    <div>\n      <span class="eyebrow">' + esc(s.name) + '</span>\n      <h2>What\'s <span class="accent">Included</span></h2>\n      ' +
s.body.map((p) => "<p>" + esc(p) + "</p>").join("\n      ") + '\n      <ul class="check-list">\n        ' + s.bullets.map((x) => "<li>" + ICONS.check + "<span>" + esc(x) + "</span></li>").join("\n        ") +
'\n      </ul>\n      <a class="btn btn-primary" href="/contact/">Get A Quote</a>\n    </div>\n    <div class="split-media"><img src="' + s.image + '" alt="' + esc(s.imageAlt) + '" width="1152" height="864"></div>\n  </div>\n</section>\n' +
'<section class="section section-alt">\n  <div class="container">\n    ' + sectionHead("Options", 'Choose Your <span class="accent">Option</span>') + '\n    <div class="grid grid-' + cols + '">\n      ' +
s.options.map((o) => '<div class="feature"><h3>' + esc(o.name) + "</h3><p>" + esc(o.detail) + '</p><a class="link-arrow" style="margin-top:14px" href="/contact/">Get A Quote →</a></div>').join("\n      ") +
'\n    </div>\n  </div>\n</section>\n<section class="section"><div class="container">' + sectionHead("How It Works", 'Our <span class="accent">3-Step</span> Process') + steps() + "</div></section>\n" + ctaBand());
}

// Packages
add("/packages/", "packages/index.html", {
  nav: "/packages/",
  title: "Detailing & Ceramic Coating Packages | " + SITE.seo.titleSuffix,
  description: "Signature Full Detail, Gloss Enhancement + 3-Year Ceramic, and 2-Stage Correction + 7-Year Flagship Ceramic packages from " + B.name + " in " + B.city + ", " + B.state + ".",
}, pageHero("Packages", 'Detailing <span class="accent">Packages</span>', "Straightforward packages built around what your vehicle needs. Request a free quote for exact pricing.", [{ label: "Packages" }], "/images/paint-correction-polishing.webp") +
'\n<section class="section"><div class="container">' + packageCards() + '\n<p class="muted" style="text-align:center;margin-top:26px">Pricing varies by vehicle size and condition. Larger vehicles such as trucks and SUVs may be quoted differently.</p></div></section>\n' +
'<section class="section section-alt"><div class="container">' + sectionHead("Add-Ons", 'Popular <span class="accent">Add-Ons</span>') + '\n<div class="grid grid-4">\n' +
'  <div class="feature"><h3>Glass Coating</h3><p>Hydrophobic glass for clearer visibility in rain.</p></div>\n  <div class="feature"><h3>Wheel Coating</h3><p>Coated wheel faces release brake dust with ease.</p></div>\n' +
'  <div class="feature"><h3>Headlight Restoration</h3><p>Restore clarity to cloudy, yellowed headlights.</p></div>\n  <div class="feature"><h3>Engine Bay Detail</h3><p>A clean, dressed engine bay to match the finish.</p></div>\n</div></div></section>\n' + ctaBand());

// About
add("/about/", "about/index.html", {
  nav: "/about/",
  title: "About " + B.name + " | " + B.city + ", " + B.state,
  description: "Learn about " + B.name + ", a premium detailing and ceramic coating studio in " + B.city + ", " + B.state + ". " + B.tagline,
}, pageHero("About Us", 'About <span class="accent">' + esc(B.shortName) + "</span>", B.tagline, [{ label: "About" }], "/images/interior-detailing-cockpit.webp") +
'\n<section class="section">\n  <div class="container split">\n    <div class="split-media"><img src="/images/paint-correction-polishing.webp" alt="Machine polishing a black sports car" loading="lazy" width="1152" height="864"></div>\n    <div>\n      <span class="eyebrow">Our Story</span>\n      <h2>' + esc(B.tagline) + "</h2>\n" +
'      <p class="lead">' + esc(B.name) + " is a premium automotive detailing and ceramic coating studio in " + esc(B.city) + ", " + esc(B.stateName) + '. We built our studio around one idea: every vehicle deserves paint-safe, meticulous care and protection that lasts.</p>\n' +
'      <p>From daily drivers to weekend exotics, we treat every vehicle as if it were our own — careful hand washing, proper decontamination, measured paint correction, and professional ceramic coatings installed under dedicated studio lighting.</p>\n' +
'      <p class="muted"><em>Demo copy — replace with the client\'s own story.</em></p>\n      <a class="btn btn-primary" href="/contact/">Get A Quote</a>\n    </div>\n  </div>\n</section>\n' +
'<section class="section section-alt"><div class="container">' + sectionHead("Why " + B.shortName, 'The <span class="accent">' + esc(B.shortName) + "</span> Difference") + whyUs() + "</div></section>\n" +
'<section class="section"><div class="container">' + sectionHead("Craftsmanship", 'Inside The <span class="accent">Studio</span>') + gallery() + "</div></section>\n" + ctaBand());

// Reviews
add("/reviews/", "reviews/index.html", {
  nav: "/reviews/",
  title: "Reviews | " + SITE.seo.titleSuffix,
  description: "See what drivers say about ceramic coating, paint correction and detailing from " + B.name + " in " + B.city + ", " + B.state + ".",
}, pageHero("Reviews", 'Customer <span class="accent">Reviews</span>', "Real results, happy drivers. Here's what customers say about our work.", [{ label: "Reviews" }]) +
'\n<section class="section"><div class="container">\n<div style="text-align:center;margin-bottom:40px"><div class="rating-summary"><span class="stars" style="margin:0">★★★★★</span><b>5.0</b><span class="muted">average rating (demo)</span></div></div>\n' + reviewCards(SITE.reviews) + "</div></section>\n" + ctaBand());

// Contact
add("/contact/", "contact/index.html", {
  nav: "/contact/",
  title: "Get a Free Quote | " + SITE.seo.titleSuffix,
  description: "Request a free quote for ceramic coating, paint correction or detailing from " + B.name + ". Call " + B.phone + " or visit " + ADDRESS + ".",
}, pageHero("Contact", 'Get A <span class="accent">Free Quote</span>', B.tagline + " Tell us about your vehicle and we'll recommend the right package.", [{ label: "Contact" }]) +
'\n<section class="section" id="quote"><div class="container contact-grid">\n  <div class="form-card">\n    <span class="eyebrow">Free Quote</span>\n    <h2>Request Your <span class="accent">Quote</span></h2>\n    <p class="muted">Fill out the form and we\'ll get back to you with a personalized quote.</p>\n    ' + quoteForm() + "\n  </div>\n  <div>" + contactInfo() + "</div>\n</div></section>");

// Service areas index
add("/service-areas/", "service-areas/index.html", {
  nav: "",
  title: "Service Areas | " + SITE.seo.titleSuffix,
  description: B.name + " serves " + SITE.serviceAreas.map((a) => a.name).join(", ") + " and surrounding " + B.region + ".",
}, pageHero("Service Areas", 'Areas We <span class="accent">Serve</span>', "Premium detailing and ceramic coating for drivers across " + B.region + ".", [{ label: "Service Areas" }]) +
'\n<section class="section"><div class="container"><div class="grid grid-3">\n' +
SITE.serviceAreas.map((a) => '  <article class="card area-card"><h3>' + ICONS.pin + esc(a.name) + ", " + esc(B.state) + "</h3><p>" + esc(a.blurb) + '</p><a class="link-arrow" href="/service-areas/' + a.slug + '/">Learn More →</a></article>').join("\n") +
"\n</div></div></section>\n" + ctaBand());

for (const a of SITE.serviceAreas) {
  add("/service-areas/" + a.slug + "/", "service-areas/" + a.slug + "/index.html", {
    nav: "",
    title: "Auto Detailing & Ceramic Coating in " + a.name + ", " + B.state + " | " + B.name,
    description: "Ceramic coating, paint correction and full detailing for " + a.name + ", " + B.state + " drivers from " + B.name + " in " + B.city + ". " + B.tagline,
  }, pageHero("Serving " + a.name + ", " + B.state, 'Detailing &amp; Ceramic Coating <span class="accent">in ' + esc(a.name) + "</span>", a.blurb, [{ label: "Service Areas", href: "/service-areas/" }, { label: a.name }]) +
'\n<section class="section"><div class="container split">\n  <div>\n    <span class="eyebrow">' + esc(a.name) + ", " + esc(B.state) + "</span>\n    <h2>" + esc(B.tagline) + "</h2>\n" +
'    <p class="lead">' + esc(a.blurb) + " Visit our studio at " + esc(ADDRESS) + ' for ceramic coating, paint correction, full interior and exterior detailing, and maintenance care.</p>\n' +
'    <ul class="check-list">' + SITE.services.map((s) => "<li>" + ICONS.check + '<span><a href="/services/' + s.slug + '/">' + esc(s.name) + "</a></span></li>").join("") + '</ul>\n    <a class="btn btn-primary" href="/contact/">Get A Quote</a>\n  </div>\n' +
'  <div class="split-media"><img src="/images/ceramic-coating-application.webp" alt="Ceramic coating application" loading="lazy" width="1152" height="864"></div>\n</div></section>\n' +
'<section class="section section-alt"><div class="container">' + sectionHead("Packages", 'Popular <span class="accent">Packages</span>') + packageCards() + "</div></section>\n" +
'<section class="section"><div class="container">' + sectionHead("Nearby", 'Other <span class="accent">Areas</span> We Serve') + areaChips() + "</div></section>\n" + ctaBand());
}

// Privacy
add("/privacy/", "privacy/index.html", {
  nav: "", title: "Privacy Policy | " + B.name, description: "Privacy policy for " + B.name + ".",
}, pageHero("Legal", "Privacy Policy", "", [{ label: "Privacy Policy" }]) +
'\n<section class="section"><div class="container" style="max-width:860px">\n  <p>' + esc(B.name) + ' ("we", "us") respects your privacy. This policy explains what information we collect through this website and how we use it.</p>\n' +
"  <h3>Information We Collect</h3><p>When you submit our quote form, we collect the details you provide, such as your name, phone number, email address, vehicle information and message.</p>\n" +
"  <h3>How We Use It</h3><p>We use your information to respond to your request, provide quotes, schedule services and communicate about your vehicle. We do not sell your personal information.</p>\n" +
"  <h3>Text Messaging</h3><p>If you opt in to receive text messages, you may opt out at any time by replying STOP.</p>\n" +
'  <h3>Contact</h3><p>Questions? Contact us at <a class="accent" href="mailto:' + esc(B.email) + '">' + esc(B.email) + "</a> or " + esc(B.phone) + ", " + esc(ADDRESS) + ".</p>\n" +
'  <p class="muted"><em>Template placeholder — have the client review before launch.</em></p>\n</div></section>');

// 404
add("/404", "404.html", { nav: "", title: "Page Not Found | " + B.name, description: "Page not found." },
  '<section class="section" style="text-align:center;padding:140px 0"><div class="container"><span class="eyebrow">404</span><h1>Page Not <span class="accent">Found</span></h1><p class="lead">The page you\'re looking for doesn\'t exist.</p><a class="btn btn-primary" href="/">Back Home</a></div></section>');

/* ───────────── write ───────────── */
for (const p of pages) {
  const out = join(ROOT, p.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, layout({ ...p.page, path: p.path }, p.body));
}

writeFileSync(join(ROOT, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.filter((p) => p.path !== "/404").map((p) => "  <url><loc>" + SITE.url + p.path + "</loc></url>").join("\n") + "\n</urlset>\n");
writeFileSync(join(ROOT, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + SITE.url + "/sitemap.xml\n");
writeFileSync(join(ROOT, "favicon.svg"),
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#09090B"/><path d="M32 6 54 19v26L32 58 10 45V19Z" fill="none" stroke="#F0127A" stroke-width="4"/><path d="M14 40c6-2 10-8 16-10 8-3 16 0 22 4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>\n');

console.log("Built " + pages.length + " pages for " + B.name);
