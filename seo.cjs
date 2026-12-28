/* SEO helpers: URLs, structured data, sitemap, robots, llms.txt, manifest. Used by pages.cjs */
const fs = require("fs");
const path = require("path");
const { SHOP, LINKS, SERVICES, AREA_CENTRE, AREA_GROUPS, AREA_RADIUS_KM } = require("./content.cjs");

const BASE = SHOP.siteUrl.replace(/\/+$/, "");
// vercel.json uses cleanUrls, so the public address of about.html is /about
const route = (file) => (file === "index.html" ? "/" : "/" + file.replace(/\.html$/, ""));
const abs = (p) => BASE + (p.startsWith("/") ? p : "/" + p);
const cleanLinks = (html) =>
  html.replace(/href="([a-z0-9-]+)\.html(#[^"]*)?"/g, (_, n, hash) => `href="${route(n + ".html")}${hash || ""}"`);

const ORG = () => abs("/#shop");
const PLACES = AREA_GROUPS.flatMap((g) => g.places.map((p) => p[0]));

const areaServed = () => [
  { "@type": "GeoCircle", geoMidpoint: { "@type": "GeoCoordinates", latitude: AREA_CENTRE.lat, longitude: AREA_CENTRE.lng }, geoRadius: AREA_RADIUS_KM * 1000 },
  ...PLACES.map((name) => ({ "@type": "Place", name })),
];

const shopLd = () => ({
  "@type": "Store",
  "@id": ORG(),
  name: SHOP.name,
  url: abs("/"),
  description: "Wedding, mehndi and party decoration shop in Main Bazar, Gujar Khan, with delivery available within about 50 miles.",
  logo: abs("assets/logo-512.png"),
  image: abs("assets/og-image.jpg"),
  telephone: "+" + SHOP.whatsapp,
  currenciesAccepted: "PKR",
  address: { "@type": "PostalAddress", streetAddress: `${SHOP.street}, ${SHOP.landmark}`, addressLocality: SHOP.city, addressRegion: SHOP.region, postalCode: SHOP.postal, addressCountry: "PK" },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SHOP.mapQuery)}`,
  areaServed: areaServed(),
  contactPoint: { "@type": "ContactPoint", telephone: "+" + SHOP.whatsapp, contactType: "sales", areaServed: "PK", availableLanguage: ["English", "Urdu"] },
  sameAs: [LINKS.google, LINKS.instagram, LINKS.tiktok],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Wedding and party décor",
    itemListElement: [...SERVICES.map((s) => [s.name, s.slug + ".html"]), ...require("./events.cjs").EVENTS.map((e) => [e.name, e.file])].map(([name, file]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url: abs(route(file)) } })),
  },
});

/* crumbs: [[file, label], ...] ; pageType: WebPage, AboutPage, ContactPage, CollectionPage */
function graph({ file, title, desc, faq, crumbs, pageType = "WebPage", service, image }) {
  const url = abs(route(file));
  const g = [
    shopLd(),
    { "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: SHOP.name, inLanguage: "en", publisher: { "@id": ORG() } },
    {
      "@type": pageType, "@id": url + "#webpage", url, name: title, description: desc, inLanguage: "en",
      isPartOf: { "@id": abs("/#website") }, about: { "@id": ORG() },
      primaryImageOfPage: { "@type": "ImageObject", url: abs(image) },
    },
  ];
  if (crumbs) g.push({ "@type": "BreadcrumbList", itemListElement: crumbs.map(([f, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(route(f)) })) });
  if (service) g.push({ "@type": "Service", "@id": url + "#service", name: `${service.name} in ${SHOP.city}`, serviceType: service.name, description: desc, url, provider: { "@id": ORG() }, areaServed: areaServed() });
  if (faq) g.push({ "@type": "FAQPage", "@id": url + "#faq", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  // "<" is escaped so that no text can close the script tag
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c")}</script>`;
}

const xml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* pages: [{ file, title, desc, html }] */
function writeSiteFiles(root, pages) {
  const write = (f, text) => fs.writeFileSync(path.join(root, f), text);
  const today = new Date().toISOString().slice(0, 10);

  const urls = pages.map((p) => {
    const imgs = [...new Set([...p.html.matchAll(/<img[^>]*\ssrc="((?:img)\/[^"]+)"/g)].map((m) => m[1]))];
    return `  <url>\n    <loc>${xml(abs(route(p.file)))}</loc>\n    <lastmod>${today}</lastmod>\n${imgs.map((i) => `    <image:image><image:loc>${xml(abs(i))}</image:loc></image:image>\n`).join("")}  </url>`;
  });
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`);

  // search engines and AI assistants are all welcome
  const bots = ["*", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];
  write("robots.txt", bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n") + `\nSitemap: ${abs("sitemap.xml")}\n`);

  write("llms.txt", [
    `# ${SHOP.name}`,
    ``,
    `> Wedding, mehndi and party decoration shop at ${SHOP.address} (${SHOP.landmark}), ${SHOP.region}, Pakistan. Customers can visit the shop or order on WhatsApp; delivery is available within about 50 miles (${AREA_RADIUS_KM} km) of ${SHOP.city}, with charges and timing confirmed on WhatsApp.`,
    ``,
    `- Phone and WhatsApp: +${SHOP.whatsapp} (${SHOP.phoneDisplay})`,
    `- Prices: quoted on WhatsApp; they depend on design, size and colour`,
    `- Areas: ${PLACES.join(", ")}`,
    ``,
    `## Pages`,
    ...pages.map((p) => `- [${p.title}](${abs(route(p.file))}): ${p.desc}`),
    ``,
    `## Profiles`,
    `- [Google Business Profile](${LINKS.google})`,
    `- [Instagram](${LINKS.instagram})`,
    `- [TikTok](${LINKS.tiktok})`,
    ``,
  ].join("\n"));

  write("site.webmanifest", JSON.stringify({
    name: SHOP.name, short_name: "M Alam", start_url: "/", display: "browser",
    background_color: "#fbf4e6", theme_color: "#4a0b19",
    icons: [192, 512].map((s) => ({ src: `/assets/logo-${s}.png`, sizes: `${s}x${s}`, type: "image/png" })),
  }, null, 2) + "\n");
}

module.exports = { route, abs, cleanLinks, graph, writeSiteFiles };
