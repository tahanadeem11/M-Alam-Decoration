/* HTML page generator — called by build.cjs with the finished catalogue */
const fs = require("fs");
const path = require("path");
const { SHOP, LINKS, COLOUR_GUIDE, STEPS, SERVICES, HOME_FAQ, WHY, AREA_GROUPS, AREA_FAQ } = require("./content.cjs");
const { abs, route, cleanLinks, graph, writeSiteFiles } = require("./seo.cjs");
const { CITIES } = require("./cities.cjs");
const { EVENTS, EVENT_FAQ } = require("./events.cjs");

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const wa = (t) => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(t)}`;
const TEL = `tel:+${SHOP.whatsapp}`;
const MAPS_DIR = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SHOP.mapQuery)}`;
const ico = (id, cls = "ico") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.34A9.93 9.93 0 1 0 12.04 2Zm0 1.8a8.13 8.13 0 1 1-4.2 15.1l-.3-.18-3 .8.8-2.9-.2-.3A8.13 8.13 0 0 1 12.04 3.8Zm-3.2 3.8c-.2 0-.5.07-.75.35-.25.28-1 1-1 2.4s1.03 2.8 1.18 3c.14.2 2 3.2 4.95 4.35 2.45.96 2.95.77 3.48.72.53-.05 1.7-.7 1.94-1.37.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.56-.34s-1.7-.84-1.97-.94c-.26-.1-.46-.14-.65.15-.2.3-.75.94-.92 1.13-.17.2-.34.22-.63.07-.3-.14-1.23-.45-2.34-1.44-.87-.77-1.45-1.72-1.62-2.01-.17-.3-.02-.45.13-.6.13-.13.3-.34.43-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.14-.65-1.57-.9-2.14-.23-.55-.47-.48-.65-.49h-.55Z"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2Z"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 6v6l4 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></symbol>
<symbol id="i-diamond" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-star" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></symbol>
<symbol id="i-ig" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></symbol>
<symbol id="i-tt" viewBox="0 0 24 24"><path fill="currentColor" d="M16.6 2h-3.2v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.2a6.1 6.1 0 1 0 5.3 6.1V8.6a7.2 7.2 0 0 0 4.2 1.3V6.7a4.2 4.2 0 0 1-4.2-4.7Z"/></symbol>
<symbol id="i-g" viewBox="0 0 24 24"><path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.2Z"/><path fill="currentColor" opacity=".8" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z"/><path fill="currentColor" opacity=".6" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14Z"/><path fill="currentColor" opacity=".9" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.300 3-4.100 5.600-4.100Z"/></symbol>
</defs></svg>`;

const NAV = [
  ["index.html", "Home"],
  ["services.html", "Services", true],
  ["gallery.html", "Gallery"],
  ["about.html", "About"],
  ["contact.html", "Contact"],
];

function header(active) {
  const dd = SERVICES.map((s) => `<a href="${s.slug}.html">${esc(s.name)}</a>`).join("");
  const evDd = EVENTS.map((e) => `<a href="${e.file}">${esc(e.short)}</a>`).join("");
  const evOn = EVENTS.some((e) => e.file === active) ? ' class="active"' : "";
  const evMenu = `<div class="has-dd"><a href="${EVENTS[0].file}"${evOn}>Event Decor <span class="caret" aria-hidden="true"></span></a><button class="dd-toggle" aria-label="Show event decoration" aria-expanded="false"></button><div class="dd">${evDd}</div></div>`;
  const links = NAV.map(([href, label, drop]) => {
    const on = active === href || (drop && SERVICES.some((s) => s.slug + ".html" === active)) ? ' class="active"' : "";
    return drop
      ? `<div class="has-dd"><a href="${href}"${on}>${label} <span class="caret" aria-hidden="true"></span></a><button class="dd-toggle" aria-label="Show services" aria-expanded="false"></button><div class="dd">${dd}</div></div>${evMenu}`
      : `<a href="${href}"${on}>${label}</a>`;
  }).join("");
  return `<header class="header" id="top">
  <div class="topbar"><div class="wrap">
    <span class="tb-addr">${ico("pin")} ${esc(SHOP.street)}, ${esc(SHOP.city)}</span>
    <span class="tb-right">
      <a href="${TEL}" class="tb-call">${ico("phone")} ${esc(SHOP.phoneDisplay)}</a>
      <a href="${LINKS.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ico("ig")}</a>
      <a href="${LINKS.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${ico("tt")}</a>
      <a href="${LINKS.google}" target="_blank" rel="noopener" aria-label="Google Business Profile">${ico("g")}</a>
    </span>
  </div></div>
  <div class="wrap nav">
    <a href="index.html" class="brand" aria-label="M Alam Decoration — home">
      <img src="assets/logo-mark.svg" alt="" width="52" height="52">
      <span class="brand-text"><b>M Alam</b><small>Decoration · Gujar Khan</small></span>
    </a>
    <nav class="menu" id="menu" aria-label="Main">${links}
      <a class="btn btn-gold btn-sm menu-cta" href="${wa("Assalam o Alaikum! I'd like to know about your decoration items.")}" target="_blank" rel="noopener">${ico("wa")} Order on WhatsApp</a>
    </nav>
    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</header>`;
}

function footer() {
  const sv = SERVICES.map((s) => `<li><a href="${s.slug}.html">${esc(s.name)}</a></li>`).join("");
  return `<footer class="footer">
  <div class="wrap foot-grid">
    <div class="foot-brand">
      <img src="assets/logo-light.svg" alt="M Alam Decoration — Gujar Khan" width="300" height="88" loading="lazy">
      <p>Wedding, mehndi and party décor from Main Bazar, Gujar Khan. Mehndi thals, gany, mala, nikah plates, ghroli, doodh pilai glass, balloons and more — in the colours you choose.</p>
      <div class="socials">
        <a href="${LINKS.google}" target="_blank" rel="noopener" aria-label="Google Business Profile">${ico("g")}</a>
        <a href="${LINKS.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ico("ig")}</a>
        <a href="${LINKS.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${ico("tt")}</a>
        <a href="${wa("Assalam o Alaikum!")}" target="_blank" rel="noopener" aria-label="WhatsApp">${ico("wa")}</a>
      </div>
    </div>
    <div><h4>Explore</h4><ul><li><a href="index.html">Home</a></li><li><a href="services.html">All services</a></li><li><a href="gallery.html">Gallery</a></li><li><a href="about.html">About us</a></li><li><a href="contact.html">Contact</a></li><li><a href="areas.html">Areas we serve</a></li></ul></div>
    <div><h4>Services</h4><ul>${sv}</ul><h4>Event Decor</h4><ul>${EVENTS.map((e) => `<li><a href="${e.file}">${esc(e.short)}</a></li>`).join("")}</ul></div>
    <div><h4>Visit us</h4>
      <ul class="foot-contact">
        <li>${ico("pin")}<span>${esc(SHOP.street)}, ${esc(SHOP.city)} ${esc(SHOP.postal)}<br>${esc(SHOP.landmark)}</span></li>
        <li>${ico("phone")}<a href="${TEL}">${esc(SHOP.phoneDisplay)}</a></li>
        <li>${ico("wa")}<a href="${wa("Assalam o Alaikum!")}" target="_blank" rel="noopener">Chat on WhatsApp</a></li>
        <li>${ico("g")}<a href="${LINKS.google}" target="_blank" rel="noopener">Find &amp; review us on Google</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap foot-bottom"><small>© <span id="yr">${new Date().getFullYear()}</span> M Alam Decoration, ${esc(SHOP.city)}. All rights reserved.</small>
    <small>Follow: <a href="${LINKS.instagram}" target="_blank" rel="noopener">@alam.Decoration</a> · <a href="${LINKS.tiktok}" target="_blank" rel="noopener">@alam_mehndi_lounge</a></small></div>
</footer>
<div class="mbar" role="navigation" aria-label="Quick contact">
  <a href="${TEL}">${ico("phone")}<span>Call</span></a>
  <a class="mbar-wa" href="${wa("Assalam o Alaikum! I'd like to place an order from M Alam Decoration.")}" target="_blank" rel="noopener">${ico("wa")}<span>WhatsApp</span></a>
  <a href="${MAPS_DIR}" target="_blank" rel="noopener">${ico("pin")}<span>Directions</span></a>
</div>
<div class="lightbox" id="lb" hidden>
  <button class="lb-close" aria-label="Close">×</button>
  <button class="lb-nav prev" aria-label="Previous">‹</button>
  <figure><img id="lbImg" alt=""><figcaption id="lbCap"></figcaption><a class="btn btn-gold btn-sm" id="lbWa" target="_blank" rel="noopener">${ico("wa")} Order this on WhatsApp</a></figure>
  <button class="lb-nav next" aria-label="Next">›</button>
</div>`;
}

function layout({ file, title, desc, body, active, faq, ogImg, crumbs, pageType, service, noindex }) {
  const url = abs(route(file));
  const image = "assets/og-image.jpg";
  const meta = noindex
    ? `<meta name="robots" content="noindex, follow">`
    : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">`;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${meta}
<meta name="geo.region" content="PK-PB">
<meta name="geo.placename" content="${esc(SHOP.city)}">
<meta name="theme-color" content="#4a0b19">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SHOP.name)}">
<meta property="og:locale" content="en_PK">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${abs(image)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(SHOP.name)}, wedding and mehndi décor in Gujar Khan">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/logo-192.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Jost:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/site.css">
${noindex ? "" : graph({ file, title, desc, faq, crumbs, pageType, service, image: ogImg || image })}
</head>
<body>
${SPRITE}
<a class="skip" href="#main">Skip to content</a>
${header(active || file)}
<main id="main">
${body}
</main>
${footer()}
<script src="js/site.js" defer></script>
</body>
</html>
`;
  const out = cleanLinks(html);
  // the 404 page can be served from any depth, so its files need root paths
  return noindex ? out.replace(/(href|src)="(assets|css|js|img)\//g, '$1="/$2/') : out;
}

/* ---------- reusable blocks ---------- */
const secHead = (eyebrow, h, sub, dark) => `<header class="sec-head reveal">
  <p class="eyebrow${dark ? "" : " dark"}">${eyebrow}</p><h2>${h}</h2>
  <div class="divider">${ico("diamond", "")}</div>${sub ? `<p class="sub">${sub}</p>` : ""}</header>`;

function card(p, catName) {
  const multi = p.variants.length > 1;
  const data = esc(JSON.stringify(p.variants.map((v) => [v.label, v.hex, v.img])));
  const msg = `Assalam o Alaikum! I would like to order:\n*${p.name}*${multi ? "\nColour: Original" : ""}\n\nPlease share price and availability. Thank you!`;
  return `<article class="card" data-name="${esc(p.name)}" data-cat="${p.catSlug}" data-variants="${data}">
  <div class="card-img" role="button" tabindex="0" aria-label="View ${esc(p.name)}">
    <img src="${p.variants[0].img}" alt="${esc(p.name)}, ${esc(catName.toLowerCase())} in Gujar Khan" loading="lazy" decoding="async" width="${p.w || 600}" height="${p.h || 750}">
    ${p.best ? '<span class="badge">Best seller</span>' : ""}
  </div>
  <div class="card-body">
    <span class="card-cat">${esc(catName)}</span>
    <h3>${esc(p.name)}</h3>
    ${multi ? `<div class="swatches" role="group" aria-label="Colour options"></div>` : `<div class="single-note">${p.placeholder ? "Photo coming soon — ask us on WhatsApp" : "Price on WhatsApp"}</div>`}
    <a class="btn card-wa" href="${wa(msg)}" target="_blank" rel="noopener">${ico("wa")} Order on WhatsApp</a>
  </div>
</article>`;
}

const ctaBand = (h, p) => `<section class="cta-band"><div class="wrap cta-inner">
  <div><h2>${h}</h2><p>${p}</p></div>
  <div class="cta-btns"><a class="btn btn-maroon" href="${wa("Assalam o Alaikum! I'd like to place an order.")}" target="_blank" rel="noopener">${ico("wa")} Order on WhatsApp</a><a class="btn btn-outline" href="${TEL}">${ico("phone")} Call ${esc(SHOP.phoneDisplay)}</a></div>
</div></section>`;

const stepsBlock = () => `<section class="section steps-sec"><div class="wrap">${secHead("Simple &amp; quick", "How to Order", "Three easy steps from choosing a design to collecting it from our shop.")}
  <ol class="steps">${STEPS.map(([h, p], i) => `<li class="step reveal"><span>${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}</ol></div></section>`;

const townLink = (name, inner) => { const c = CITIES.find((x) => x.name === name); return `<a href="${c ? c.file : "index.html"}">${inner}</a>`; };
const areaList = () => AREA_GROUPS.flatMap((g) => g.places.map((p) => p[0]));
const areaBlock = (heading, text, cls = "section section-ivory") => `<section class="${cls}"><div class="wrap narrow">${secHead("Gujar Khan &amp; within 50 miles", heading, text)}
  <ul class="area-chips">${areaList().map((n) => `<li>${townLink(n, ico("pin") + esc(n))}</li>`).join("")}</ul>
  <p class="center-cta"><a class="btn btn-maroon" href="areas.html">Delivery areas &amp; details ${ico("arrow")}</a></p></div></section>`;

const faqBlock = (faq, title = "Frequently Asked Questions") => `<section class="section faq-sec"><div class="wrap narrow">${secHead("Good to know", title)}
  <div class="faq">${faq.map(([q, a], i) => `<details class="reveal"${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></div></section>`;

const googleBand = () => `<section class="google-band"><div class="wrap gb-inner">
  <div class="gb-text"><p class="eyebrow">Find us online</p><h2>We're on Google, Instagram &amp; TikTok</h2>
  <p>See our location, photos and customer reviews on our Google Business Profile, and follow our latest wedding and party work on Instagram and TikTok.</p></div>
  <div class="gb-links">
    <a class="gb-card" href="${LINKS.google}" target="_blank" rel="noopener">${ico("g")}<span><b>Google Business Profile</b><small>Directions · photos · reviews</small></span></a>
    <a class="gb-card" href="${LINKS.instagram}" target="_blank" rel="noopener">${ico("ig")}<span><b>Instagram</b><small>@alam.Decoration</small></span></a>
    <a class="gb-card" href="${LINKS.tiktok}" target="_blank" rel="noopener">${ico("tt")}<span><b>TikTok</b><small>@alam_mehndi_lounge</small></span></a>
  </div></div></section>`;

const contactCards = () => `<div class="contact-cards">
  <a class="c-card" href="${wa("Assalam o Alaikum! I'd like to order from M Alam Decoration.")}" target="_blank" rel="noopener"><span class="c-ico wa">${ico("wa", "")}</span><div><small>WhatsApp</small><b>${esc(SHOP.phoneDisplay)}</b></div></a>
  <a class="c-card" href="${TEL}"><span class="c-ico">${ico("phone", "")}</span><div><small>Call us</small><b>${esc(SHOP.phoneDisplay)}</b></div></a>
  <a class="c-card" href="${MAPS_DIR}" target="_blank" rel="noopener"><span class="c-ico">${ico("pin", "")}</span><div><small>Shop address</small><b>${esc(SHOP.address)}</b><em>${esc(SHOP.landmark)}</em></div></a>
  <div class="c-card"><span class="c-ico">${ico("clock", "")}</span><div><small>Timings</small><b>${esc(SHOP.hours)}</b></div></div>
</div>`;

const mapBlock = () => `<div class="map"><iframe title="M Alam Decoration on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(SHOP.mapQuery)}&output=embed"></iframe></div>`;

const pageBanner = (crumbs, h1, tagline) => `<section class="banner"><div class="banner-pattern" aria-hidden="true"></div><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb">${crumbs.map(([h, l]) => (h ? `<a href="${h}">${l}</a>` : `<span>${l}</span>`)).join(" / ")}</nav>
  <h1>${h1}</h1>${tagline ? `<p class="lead">${tagline}</p>` : ""}</div></section>`;

/* ---------- main ---------- */
module.exports = function buildPages(root, catalog, events) {
  const cat = Object.fromEntries(catalog.map((c) => [c.slug, c]));
  const prod = {};
  catalog.forEach((c) => c.products.forEach((p) => (prod[p.id] = { ...p, catSlug: c.slug, catName: c.name })));
  const img = (id, i = 0) => (prod[id] ? prod[id].variants[i].img : "");
  const write = (f, html) => fs.writeFileSync(path.join(root, f), html);
  const pages = [];

  const evImg = (e) => events[e.slug][0]?.img || "assets/og-image.jpg";
  const eventCards = (list) => list.map((e) => `<a class="svc reveal" href="${e.file}">
    <img src="${evImg(e)}" alt="${esc(e.name)} design idea" loading="lazy" width="600" height="450">
    <div class="svc-info"><h3>${esc(e.short)}</h3><p>${esc(e.tagline)}</p><span class="svc-more">View designs ${ico("arrow")}</span></div></a>`).join("");

  /* ===== HOME ===== */
  const best = Object.values(prod).filter((p) => p.best && !p.placeholder);
  const galleryPicks = Object.values(prod).filter((p) => !p.placeholder).slice(0, 40).filter((_, i) => i % 3 === 0).slice(0, 8);
  const shelves = catalog.map((c) => c.products.filter((p) => !p.placeholder).map((p) => ({ ...p, catSlug: c.slug, catName: c.name })));
  const shop = Array.from({ length: Math.max(...shelves.map((s) => s.length)) }, (_, i) => shelves.map((s) => s[i]).filter(Boolean)).flat();
  const shopChips = SERVICES.map((s) => `<button class="chip" type="button" aria-pressed="false" data-f="${s.cats.join(" ")}">${esc(s.name)}</button>`).join("");
  const home = `
<section class="hero">
  <div class="hero-pattern" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Weddings · Mehndi · Birthdays</p>
      <h1>Where every <em>celebration</em> turns golden <span class="h1-sub">Wedding &amp; mehndi decoration in Gujar Khan</span></h1>
      <p class="lead">Handcrafted mehndi thals, mala, nikah plates, ghroli and party décor from Main Bazar, Gujar Khan — in the colours you choose, with delivery available within about 50 miles.</p>
      <div class="hero-actions">
        <a class="btn btn-gold" href="${wa("Assalam o Alaikum! I'd like to place an order.")}" target="_blank" rel="noopener">${ico("wa")} Order on WhatsApp</a>
        <a class="btn btn-ghost" href="services.html">Explore Services ${ico("arrow")}</a>
      </div>
      <ul class="hero-points">
        <li><b>5+</b><span>colour choices per design</span></li>
        <li><b>12</b><span>decoration categories</span></li>
        <li><b>1 tap</b><span>to order on WhatsApp</span></li>
      </ul>
    </div>
    <div class="hero-art">
      <div class="arch"><img id="heroImg" src="${img("mehndi-thal-1")}" alt="Royal velvet mehndi thal with golden bowls" fetchpriority="high" width="640" height="800"></div>
      <div class="float-card fc1"><span class="dots" id="heroDots" data-variants="${esc(JSON.stringify(prod["mehndi-thal-1"].variants.map((v) => [v.label, v.hex, v.img])))}"></span><small>Pick your colour</small></div>
      <div class="float-card fc2"><b>Mehndi Thal</b><small>Most loved</small></div>
    </div>
  </div>
  <svg class="hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C240 90 480 0 720 40 S1200 80 1440 30 V80 H0Z" fill="#fbf4e6"/></svg>
</section>

<section class="section shop-sec" id="products"><div class="wrap">
  ${secHead("Shop the collection", "Our Products", "Pick a design and a colour, then order it on WhatsApp.")}
  <div class="chips" id="pChips"><button class="chip" type="button" aria-pressed="true" data-f="all">All</button>${shopChips}</div>
  <div class="grid" id="pGrid">${shop.map((p) => card(p, p.catName)).join("")}</div>
  <p class="center-cta"><button class="btn btn-maroon" type="button" id="pMore" hidden>Show all products</button></p>
</div></section>

<section class="trust"><div class="wrap trust-grid">
  <div>${ico("pin")}<b>Main Bazar, Gujar Khan</b><span>Visit us — ${esc(SHOP.landmark.toLowerCase())}</span></div>
  <div>${ico("star")}<b>Choose your colour</b><span>5+ shades on our designs</span></div>
  <div>${ico("wa")}<b>Order on WhatsApp</b><span>Design &amp; colour sent in one tap</span></div>
  <div>${ico("g")}<b>On Google, Instagram &amp; TikTok</b><span>Photos, reviews and videos</span></div>
</div></section>

<section class="section section-ivory" id="event-decor"><div class="wrap">
  ${secHead("Stages &amp; events", "Event &amp; Stage Decoration", "Mehndi, baraat, walima, party and birthday stages. Pick a style and send us your date.")}
  <div class="svc-grid">${eventCards(EVENTS)}</div>
</div></section>

<section class="section" id="services"><div class="wrap">
  ${secHead("What we do", "Our Services", "Five collections covering every ceremony — from the mehndi night to the birthday party.")}
  <div class="svc-grid">${SERVICES.map((s) => `<a class="svc reveal" href="${s.slug}.html">
    <img src="${img(s.hero)}" alt="${esc(s.name)}" loading="lazy" width="500" height="625">
    <div class="svc-info"><h3>${esc(s.name)}</h3><p>${esc(s.tagline)}</p><span class="svc-more">View designs ${ico("arrow")}</span></div></a>`).join("")}</div>
</div></section>

<section class="section section-dark" id="bestsellers"><div class="wrap">
  ${secHead("Customer favourites", "Best Sellers", "", true)}
  <div class="rail">${best.map((p) => card(p, p.catName)).join("")}</div>
  <p class="center-cta"><a class="btn btn-ghost" href="services.html">See all designs ${ico("arrow")}</a></p>
</div></section>

<section class="section"><div class="wrap">
  ${secHead("Why families choose us", "The M Alam Difference")}
  <div class="why-grid">${WHY.map(([h, p], i) => `<div class="why reveal"><span class="why-n">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("")}</div>
</div></section>

<section class="section colour-sec"><div class="wrap">
  ${secHead("Made to match", "Pick Your Colour", "Most wedding designs are available in these shades. Tap the colour dots on any design to preview it.")}
  <div class="colour-grid">${COLOUR_GUIDE.map(([n, hex, t]) => `<div class="colour reveal"><span style="background:${hex}"></span><h3>${n}</h3><p>${esc(t)}</p></div>`).join("")}</div>
</div></section>

${stepsBlock()}

<section class="section"><div class="wrap">
  ${secHead("A glimpse of our work", "From Our Gallery")}
  <div class="strip">${galleryPicks.map((p) => `<figure class="reveal" data-name="${esc(p.name)}" data-img="${p.variants[0].img}"><img src="${p.variants[0].img}" alt="${esc(p.name)}" loading="lazy" width="300" height="375"></figure>`).join("")}</div>
  <p class="center-cta"><a class="btn btn-maroon" href="gallery.html">Open full gallery ${ico("arrow")}</a></p>
</div></section>

${areaBlock("Areas We Serve", "Visit the shop in Main Bazar, or order on WhatsApp from any of these places and ask us about delivery.")}

${googleBand()}

${faqBlock(HOME_FAQ)}

<section class="section section-dark contact"><div class="wrap">
  ${secHead("Visit or message us", "Contact &amp; Address", "", true)}
  <div class="contact-grid">${contactCards()}${mapBlock()}</div>
</div></section>`;
  pages.push({ file: "index.html", title: "Wedding & Mehndi Decoration in Gujar Khan | M Alam Decoration", desc: "Mehndi thals, mala, nikah plates, ghroli, balloons and party décor from Main Bazar, Gujar Khan. Order on WhatsApp; delivery within 50 miles.", body: home, faq: HOME_FAQ });

  /* ===== SERVICES HUB ===== */
  const hub = `${pageBanner([["index.html", "Home"], [null, "Services"]], "Our Services", "Wedding and party décor for every ceremony, all from one shop in Main Bazar, Gujar Khan.")}
<section class="section"><div class="wrap">
  <div class="hub">${SERVICES.map((s, i) => `<a class="hub-item reveal" href="${s.slug}.html">
    <img src="${img(s.hero)}" alt="${esc(s.name)}" loading="lazy" width="500" height="625">
    <div><span class="hub-n">0${i + 1}</span><h2>${esc(s.name)}</h2><p>${esc(s.intro[0].slice(0, 190))}…</p>
    <ul>${s.offer.slice(0, 3).map((o) => `<li>${ico("check")}${esc(o[0])}</li>`).join("")}</ul><span class="svc-more">Explore ${esc(s.name)} ${ico("arrow")}</span></div></a>`).join("")}</div>
</div></section>
${ctaBand("Not sure what you need?", "Tell us the occasion and date on WhatsApp and we will suggest designs and colours.")}
${stepsBlock()}`;
  pages.push({ file: "services.html", title: "Wedding & Party Décor Services, Gujar Khan | M Alam", desc: "All services from M Alam Decoration, Gujar Khan: mehndi thal, gany & mala, nikah plates, ghroli & doodh pilai, birthday & balloons.", body: hub, pageType: "CollectionPage", crumbs: [["index.html", "Home"], ["services.html", "Services"]] });

  /* ===== SERVICE PAGES ===== */
  SERVICES.forEach((s) => {
    const groups = s.cats.map((slug) => cat[slug]).filter(Boolean);
    const sections = groups.map((c) => `<div class="grp reveal"><h3 class="grp-h">${esc(c.name)}<small>${esc(c.blurb)}</small></h3>
      <div class="grid">${c.products.map((p) => card({ ...p, catSlug: c.slug }, c.name)).join("")}</div></div>`).join("");
    const rel = s.related.map((r) => SERVICES.find((x) => x.slug === r)).filter(Boolean);
    const body = `${pageBanner([["index.html", "Home"], ["services.html", "Services"], [null, esc(s.name)]], `${esc(s.name)} in Gujar Khan`, esc(s.tagline))}
<section class="section"><div class="wrap intro-grid">
  <div class="prose">${secHeadLeft("About this collection", `Our ${esc(s.name)} collection`)}${s.intro.map((t) => `<p>${esc(t)}</p>`).join("")}
    <div class="intro-cta"><a class="btn btn-gold" href="${wa(`Assalam o Alaikum! I'm interested in ${s.name}. Please share designs and prices.`)}" target="_blank" rel="noopener">${ico("wa")} Ask about ${esc(s.name)}</a><a class="btn btn-outline-dark" href="${TEL}">${ico("phone")} Call us</a></div></div>
  <div class="intro-art"><div class="arch small"><img src="${img(s.hero)}" alt="${esc(s.name)} design from M Alam Decoration, Gujar Khan" width="640" height="800"></div></div>
</div></section>

<section class="section section-ivory"><div class="wrap">
  ${secHead("What you can choose", "What We Offer")}
  <div class="offer-grid">${s.offer.map(([h, p]) => `<div class="offer reveal"><span>${ico("check")}</span><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></div>`).join("")}</div>
</div></section>

<section class="section" id="designs"><div class="wrap">
  ${secHead("Browse &amp; order", `${esc(s.name)} Designs`, "Tap a colour dot to preview a design in that shade, then send it to us on WhatsApp.")}
  ${sections}
</div></section>

<section class="section colour-sec"><div class="wrap">
  ${secHead("Choosing colours", `Colour Guide for ${esc(s.name)}`, esc(s.colourNote))}
  <div class="colour-grid">${COLOUR_GUIDE.map(([n, hex, t]) => `<div class="colour reveal"><span style="background:${hex}"></span><h3>${n}</h3><p>${esc(t)}</p></div>`).join("")}</div>
  <div class="occ reveal"><h3>Perfect for</h3><ul>${s.occasions.map((o) => `<li>${ico("diamond")}${esc(o)}</li>`).join("")}</ul></div>
</div></section>

${stepsBlock()}
${faqBlock(s.faq, `${esc(s.name)} — Questions &amp; Answers`)}
${areaBlock(`${esc(s.name)} near Gujar Khan, Rawalpindi &amp; Jhelum`, `Order ${esc(s.name.toLowerCase())} items on WhatsApp from these areas. Delivery can be arranged; charges and timing are confirmed before you order.`, "section")}

<section class="section section-ivory"><div class="wrap">
  ${secHead("Complete the look", "You May Also Like")}
  <div class="svc-grid three">${rel.map((r) => `<a class="svc reveal" href="${r.slug}.html"><img src="${img(r.hero)}" alt="${esc(r.name)}" loading="lazy" width="500" height="625"><div class="svc-info"><h3>${esc(r.name)}</h3><p>${esc(r.tagline)}</p><span class="svc-more">View designs ${ico("arrow")}</span></div></a>`).join("")}</div>
</div></section>

${ctaBand(`Ready to order ${esc(s.name)}?`, `Send us the design and colour you like on WhatsApp, or visit us at ${esc(SHOP.address)}.`)}`;
    pages.push({ file: s.slug + ".html", title: s.title, desc: s.desc, body, faq: s.faq, ogImg: img(s.hero), service: s, crumbs: [["index.html", "Home"], ["services.html", "Services"], [s.slug + ".html", s.name]] });
  });

  /* ===== GALLERY ===== */
  const gItems = [];
  Object.values(prod).forEach((p) => {
    if (p.placeholder) return;
    gItems.push({ img: p.variants[0].img, name: p.name, cat: p.catSlug });
    if (p.variants.length > 2) { const v = p.variants[2]; gItems.push({ img: v.img, name: `${p.name} — ${v.label}`, cat: p.catSlug }); }
  });
  const gcats = SERVICES.map((s) => [s.slug, s.name, s.cats]);
  const gallery = `${pageBanner([["index.html", "Home"], [null, "Gallery"]], "Gallery", "A look at our mehndi thals, mala, nikah plates, ghroli, glass sets and party décor — including colour variations.")}
<section class="section"><div class="wrap">
  <div class="chips" id="gChips"><button class="chip" aria-pressed="true" data-f="all">All</button>${gcats.map(([slug, name, cs]) => `<button class="chip" aria-pressed="false" data-f="${cs.join(" ")}">${esc(name)}</button>`).join("")}</div>
  <div class="masonry" id="gGrid">${gItems.map((g) => `<figure data-cat="${g.cat}" data-name="${esc(g.name)}" data-img="${g.img}"><img src="${g.img}" alt="${esc(g.name)}" loading="lazy" width="400" height="500"></figure>`).join("")}</div>
  <p class="note-center">Colour variations are previews of the same design in another shade. Ask us on WhatsApp for what is available.</p>
</div></section>
${googleBand()}
${ctaBand("Like what you see?", "Send us the design you love on WhatsApp and we will confirm colour, price and timing.")}`;
  pages.push({ file: "gallery.html", title: "Mehndi Thal & Wedding Décor Gallery | M Alam, Gujar Khan", desc: "Photos of decorated mehndi thals, mala, nikah plates, ghroli, doodh pilai glasses and party décor from M Alam Decoration, Gujar Khan.", body: gallery, pageType: "CollectionPage", crumbs: [["index.html", "Home"], ["gallery.html", "Gallery"]] });

  /* ===== ABOUT ===== */
  const about = `${pageBanner([["index.html", "Home"], [null, "About us"]], "About M Alam Decoration", "A decoration shop in the heart of Main Bazar, Gujar Khan, for weddings, mehndi nights and birthdays.")}
<section class="section"><div class="wrap intro-grid">
  <div class="prose">${secHeadLeft("Our story", "Décor for life's big days")}
    <p>M Alam Decoration is a decoration shop at ${esc(SHOP.address)}, ${esc(SHOP.landmark.toLowerCase())}. We bring together the items families look for when they plan a wedding or a celebration: mehndi thals, gany, mala, nikah plates, ghroli and doodh pilai glass sets, along with birthday supplies, balloons, candles, snow spray and party poppers.</p>
    <p>Weddings in Pakistan are a series of ceremonies — dholki, mehndi, nikah, baraat, walima — and each one has its own traditions and its own look. We focus on the decorated pieces that appear in those moments, and on giving customers a choice of colour so each piece matches the outfits, flowers and theme of the event.</p>
    <p>You can see our work on our Google Business Profile, Instagram and TikTok pages, and you can order any design in a single tap on WhatsApp. If you prefer to see things in person, the shop is open for you to visit in Main Bazar.</p></div>
  <div class="intro-art"><div class="arch small"><img src="${img("nikah-plates-1")}" alt="Pearl mirror nikah plate" width="640" height="800"></div></div>
</div></section>
<section class="section section-ivory"><div class="wrap">${secHead("What guides us", "Our Promise")}
  <div class="why-grid">${[
    ["Colour that fits your event", "We show designs in several shades because the right colour makes the whole event look put together."],
    ["Details done with care", "Pearls, gota, beads, velvet and mirror work are finished by hand, with attention to the small things."],
    ["Clear, friendly ordering", "Tell us the design, colour and date on WhatsApp. We answer with price and availability — no confusion."],
    ["Everything under one roof", "Wedding décor and party supplies together, so one visit covers your whole list."],
  ].map(([h, p], i) => `<div class="why reveal"><span class="why-n">0${i + 1}</span><h3>${h}</h3><p>${p}</p></div>`).join("")}</div></div></section>
<section class="section"><div class="wrap">${secHead("Find us", "Visit the Shop")}
  <div class="contact-grid">${contactCards()}${mapBlock()}</div></div></section>
${googleBand()}
${ctaBand("Let's plan your celebration", "Message us on WhatsApp with your date and the colours you have in mind.")}`;
  pages.push({ file: "about.html", title: "About M Alam Decoration | Main Bazar, Gujar Khan", desc: "About M Alam Decoration, a wedding and party decoration shop in Main Bazar, Gujar Khan. Visit Shop No 26 or order on WhatsApp.", body: about, pageType: "AboutPage", crumbs: [["index.html", "Home"], ["about.html", "About us"]] });

  /* ===== CONTACT ===== */
  const contact = `${pageBanner([["index.html", "Home"], [null, "Contact"]], "Contact &amp; Address", "Visit the shop, call us or send your order on WhatsApp.")}
<section class="section"><div class="wrap">
  <div class="contact-grid big">${contactCards()}${mapBlock()}</div>
</div></section>
<section class="section section-ivory"><div class="wrap narrow">
  ${secHead("Send an enquiry", "Order or Ask Us Anything", "Fill in the details and we will open WhatsApp with your message ready to send.")}
  <form class="enq" id="enq" novalidate>
    <label>Your name<input name="name" autocomplete="name" placeholder="e.g. Ayesha"></label>
    <label>What do you need?<select name="what"><option>Mehndi Thal</option>${SERVICES.slice(1).map((s) => `<option>${esc(s.name)}</option>`).join("")}${EVENTS.map((e) => `<option>${esc(e.name)}</option>`).join("")}<option>Something else</option></select></label>
    <label>Event date<input name="date" type="date"></label>
    <label>Preferred colour<select name="colour"><option value="">Not sure yet</option>${COLOUR_GUIDE.map((c) => `<option>${c[0]}</option>`).join("")}<option>Other</option></select></label>
    <label class="full">Message<textarea name="msg" rows="4" placeholder="Design name, quantity, any special request…"></textarea></label>
    <button class="btn btn-gold full" type="submit">${ico("wa")} Send on WhatsApp</button>
  </form>
</div></section>
${googleBand()}`;
  pages.push({ file: "contact.html", title: "Contact M Alam Decoration, Gujar Khan | Call or WhatsApp", desc: `Contact M Alam Decoration: ${SHOP.address}, ${SHOP.landmark}. Call or WhatsApp ${SHOP.phoneDisplay}.`, body: contact, pageType: "ContactPage", crumbs: [["index.html", "Home"], ["contact.html", "Contact"]] });

  /* ===== AREAS ===== */
  const areas = `${pageBanner([["index.html", "Home"], [null, "Areas we serve"]], "Wedding &amp; Mehndi Décor around Gujar Khan", "One shop in Main Bazar, serving families within about 50 miles.")}
<section class="section"><div class="wrap narrow prose">
  <p>M Alam Decoration is at ${esc(SHOP.address)}, ${esc(SHOP.landmark.toLowerCase())}. Customers within about 50 miles (80 km) of Gujar Khan can order mehndi thals, gany, mala, nikah plates, ghroli, doodh pilai sets and party items on WhatsApp. Collect from the shop, or ask us to arrange delivery.</p>
  <p>Distances below are approximate straight-line distances from Gujar Khan; the road journey is longer. Delivery charges and timing are confirmed on WhatsApp for each order.</p>
</div></section>
<section class="section section-ivory"><div class="wrap">
  ${secHead("Where we serve", "Towns &amp; Cities")}
  <div class="area-grid">${AREA_GROUPS.map((g) => `<div class="area reveal"><h3>${esc(g.name)}</h3><p>${esc(g.text)}</p><ul>${g.places.map(([n, km]) => `<li><b>${townLink(n, esc(n))}</b><span>${km ? "about " + km + " km" : "our shop"}</span></li>`).join("")}</ul></div>`).join("")}</div>
</div></section>
<section class="section"><div class="wrap">
  ${secHead("What you can order", "Popular for Weddings &amp; Parties")}
  <div class="svc-grid">${SERVICES.map((s) => `<a class="svc reveal" href="${s.slug}.html"><img src="${img(s.hero)}" alt="${esc(s.name)} from Gujar Khan" loading="lazy" width="500" height="625"><div class="svc-info"><h3>${esc(s.name)}</h3><p>${esc(s.tagline)}</p><span class="svc-more">View designs ${ico("arrow")}</span></div></a>`).join("")}</div>
</div></section>
${stepsBlock()}
${faqBlock(AREA_FAQ, "Delivery &amp; Areas — Questions")}
${ctaBand("Is your area on the list?", "Send us your town and event date on WhatsApp and we will confirm delivery.")}`;
  pages.push({ file: "areas.html", title: "Wedding Décor Delivery near Gujar Khan (50 Miles) | M Alam", desc: "Mehndi thals, mala and wedding décor for Gujar Khan, Rawalpindi, Islamabad, Jhelum, Chakwal and Mirpur. Order on WhatsApp; delivery available.", body: areas, faq: AREA_FAQ, crumbs: [["index.html", "Home"], ["areas.html", "Areas we serve"]] });

  /* ===== EVENT / STAGE DECORATION PAGES ===== */
  EVENTS.forEach((e) => {
    const photos = events[e.slug];
    const faq = EVENT_FAQ(e);
    // the message that opens in WhatsApp
    const message = (design, link) => [
      "Assalam o Alaikum M Alam Decoration!",
      `I would like to book: *${e.name}*`,
      design ? `Design: ${design}` : null,
      link ? `Design photo: ${link}` : null,
      "",
      "Details needed:",
      ...e.items.map((i) => `• ${i}`),
      "",
      "Event date: ",
      "Venue / address: ",
      "Number of guests: ",
      "",
      "Please share availability and price. Thank you!",
    ].filter((l) => typeof l === "string").join("\n");
    const designs = photos.map((p, i) => {
      const name = `${e.short} design ${i + 1}`;
      const msg = message(name, abs(p.img));
      return `<div class="ev-item reveal"><figure data-name="${esc(name)}" data-img="${p.img}" data-wa="${esc(msg)}"><img src="${p.img}" alt="${esc(e.name)} idea ${i + 1}" loading="lazy" width="${p.w}" height="${p.h}"></figure>
      <div class="ev-bar"><b>Design ${i + 1}</b><a class="btn btn-maroon btn-sm" href="${wa(msg)}" target="_blank" rel="noopener">${ico("wa")} Book this design</a></div></div>`;
    }).join("");
    const body = `${pageBanner([["index.html", "Home"], [null, esc(e.short)]], `${esc(e.name)} in Gujar Khan`, esc(e.tagline))}
<section class="section"><div class="wrap">
  ${secHead("Choose a style", `${esc(e.short)} Design Ideas`, "These are reference designs to help you choose. Tap a photo to enlarge it, or book it on WhatsApp.")}
  <div class="ev-grid">${designs}</div>
</div></section>
<section class="section section-ivory"><div class="wrap intro-grid">
  <div class="prose">${secHeadLeft("About this service", esc(e.name))}${e.paras.map((t) => `<p>${esc(t)}</p>`).join("")}
    <h3>You can ask for</h3><ul class="ev-list">${e.items.map((i) => `<li>${ico("check")}${esc(i)}</li>`).join("")}</ul></div>
  <form class="enq ev-enq" data-service="${esc(e.name)}" novalidate>
    <label>Your name<input name="name" autocomplete="name"></label>
    <label>Design<select name="design"><option value="">Not sure yet</option>${photos.map((p, i) => `<option value="${i + 1}" data-img="${abs(p.img)}">Design ${i + 1}</option>`).join("")}</select></label>
    <label>Event date<input name="date" type="date"></label>
    <label>Number of guests<input name="guests" type="number" min="1" inputmode="numeric"></label>
    <label class="full">Venue / address<input name="venue" placeholder="Home, marquee or hall, and the area"></label>
    <fieldset class="full"><legend>What do you need?</legend>${e.items.map((i) => `<label class="chk"><input type="checkbox" name="need" value="${esc(i)}"> ${esc(i)}</label>`).join("")}</fieldset>
    <label class="full">Colours or special request<textarea name="msg" rows="3"></textarea></label>
    <button class="btn btn-gold full" type="submit">${ico("wa")} Send booking on WhatsApp</button>
  </form>
</div></section>
${faqBlock(faq, `${esc(e.name)} — Questions`)}
<section class="section section-ivory"><div class="wrap">
  ${secHead("Other functions", "More Event Decoration")}
  <div class="svc-grid">${eventCards(EVENTS.filter((x) => x !== e))}</div>
</div></section>
${ctaBand(`Planning a ${esc(e.short.toLowerCase())}?`, "Send us your date and venue on WhatsApp.")}`;
    pages.push({ file: e.file, title: e.title, desc: e.desc, body, faq, ogImg: evImg(e), service: { name: e.name }, crumbs: [["index.html", "Home"], [e.file, e.name]] });
  });

  /* ===== ONE PAGE PER TOWN ===== */
  CITIES.forEach((c) => {
    const group = AREA_GROUPS.find((g) => g.places.some(([n]) => n === c.name));
    const km = group.places.find(([n]) => n === c.name)[1];
    const picks = c.picks.map((slug) => SERVICES.find((s) => s.slug === slug));
    const others = SERVICES.filter((s) => !c.picks.includes(s.slug));
    const near = group.places.map(([n]) => n).filter((n) => n !== c.name && n !== SHOP.city);
    const faq = c.faq.some(([q]) => q.startsWith("Do you have a shop")) ? c.faq : [...c.faq, [`Do you have a shop in ${c.name}?`, `No. Our shop is at ${SHOP.address}, about ${km} km from ${c.name} in a straight line. You can order on WhatsApp from ${c.name} or visit us.`]];
    const message = wa(`Assalam o Alaikum! I am in ${c.name} and would like to order. My event date is:`);
    const body = `${pageBanner([["index.html", "Home"], ["areas.html", "Areas we serve"], [null, esc(c.name)]], `Wedding &amp; Mehndi Décor for ${esc(c.name)}`, esc(c.tagline))}
<section class="section"><div class="wrap narrow prose">
  ${secHeadLeft(`About ${km} km from our shop`, `Ordering from ${esc(c.name)}`)}
  ${c.paras.map((t) => `<p>${esc(t)}</p>`).join("")}
  <p><strong>Local tip:</strong> ${esc(c.tip)}</p>
  <div class="intro-cta"><a class="btn btn-gold" href="${message}" target="_blank" rel="noopener">${ico("wa")} Order from ${esc(c.name)}</a><a class="btn btn-outline-dark" href="${TEL}">${ico("phone")} Call us</a></div>
</div></section>
<section class="section section-ivory"><div class="wrap">
  ${secHead("Start here", `Popular choices for ${esc(c.name)}`)}
  <div class="svc-grid three">${picks.map((s) => `<a class="svc reveal" href="${s.slug}.html"><img src="${img(s.hero)}" alt="${esc(s.name)} for ${esc(c.name)} orders" loading="lazy" width="500" height="625"><div class="svc-info"><h3>${esc(s.name)}</h3><p>${esc(s.tagline)}</p><span class="svc-more">View designs ${ico("arrow")}</span></div></a>`).join("")}</div>
  <p class="center-cta">Also available: ${others.map((s) => `<a href="${s.slug}.html">${esc(s.name)}</a>`).join(" · ")}</p>
</div></section>
${faqBlock(faq, `Ordering from ${esc(c.name)} — Questions`)}
${near.length ? `<section class="section section-ivory"><div class="wrap narrow">${secHead("Nearby", "Other places we serve")}<ul class="area-chips">${near.map((n) => `<li>${townLink(n, ico("pin") + esc(n))}</li>`).join("")}</ul><p class="center-cta"><a class="btn btn-maroon" href="areas.html">All areas ${ico("arrow")}</a></p></div></section>` : ""}
${ctaBand(`Planning an event in ${esc(c.name)}?`, "Send us your date and the designs you like on WhatsApp.")}`;
    const place = c.name.replace(" (AJK)", " AJK");
    const long = `Wedding & Mehndi Décor for ${place} | M Alam Decoration`;
    pages.push({ file: c.file, title: long.length <= 62 ? long : `Wedding & Mehndi Décor for ${place} | M Alam`, desc: `${c.tagline} Order on WhatsApp.`, body, faq, city: c.name, ogImg: img(picks[0].hero), crumbs: [["index.html", "Home"], ["areas.html", "Areas we serve"], [c.file, c.name]] });
  });

  /* ---------- write ---------- */
  pages.forEach((p) => {
    p.html = layout(p);
    write(p.file, p.html);
  });
  writeSiteFiles(root, pages);
  write("404.html", layout({
    file: "404.html", noindex: true,
    title: "Page not found | M Alam Decoration", desc: "This page could not be found.",
    body: `${pageBanner([["index.html", "Home"], [null, "Not found"]], "Page not found", "The page may have moved.")}
<section class="section"><div class="wrap narrow"><p class="center-cta"><a class="btn btn-maroon" href="index.html">Go to the home page</a> <a class="btn btn-gold" href="services.html">See all services</a></p></div></section>`,
  }));
  console.log("pages:", pages.map((p) => p.file).join(", "));
};

function secHeadLeft(eyebrow, h) {
  return `<p class="eyebrow dark">${eyebrow}</p><h2 class="h-left">${h}</h2>`;
}
