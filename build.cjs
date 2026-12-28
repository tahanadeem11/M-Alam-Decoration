/*
  M Alam Decoration — image + catalogue builder
  ---------------------------------------------
  1. Put product photos in   photos/<category>/1.jpg, 2.jpg ...
  2. Run                      npm run build
  The script resizes every photo, creates colour variants (unless the item is
  "single picture only"), makes elegant placeholders for empty categories and
  writes js/products.js which the website reads.
*/
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const OUT = path.join(ROOT, "img");
const MAXSIDE = 820;

// ---------- catalogue definition ----------
// single: true  -> only 1 picture, no colour variants (snow spray & similar)
const CATEGORIES = [
  { slug: "mehndi-thal", name: "Mehndi Thal", blurb: "Hand-decorated thals for mehndi night", names: ["Royal Velvet Mehndi Thal", "Red Bangle Mehndi Thal", "Mehndi Letters Thal", "Golden Mehndi Name Thal", "Golden Lattice Mehndi Thal", "Jhoola Mehndi Thal", "Chatri Mehndi Thal"], best: [0, 2, 4] },
  { slug: "gany", name: "Gany", blurb: "Bridal gany & hand-crafted ornaments", names: ["Bridal Beaded Gany"], best: [0] },
  { slug: "mala", name: "Mala", blurb: "Mala (haar) for the bride & groom", names: ["Pink Lotus & Motia Mala", "Red & White Rose Mala"], best: [0] },
  { slug: "nikah-plates", name: "Nikah Plates", blurb: "Resin & mirror nikah nama plates", names: ["Pearl Mirror Nikah Plate", "Nikah Nama Floral Frame", "Floral Resin Nikah Plate", "Golden Mirror Nikah Frame"], best: [0] },
  { slug: "ghroli", name: "Ghroli", blurb: "Decorated ghroli & matki sets", names: ["Pearl Drape Ghroli", "Beaded Green Ghroli", "Gota Red Ghroli", "Yellow Ghroli Set"], best: [0] },
  { slug: "doodh-pilai-glass", name: "Doodh Pilai Glass", blurb: "Decorated glass sets for doodh pilai", names: ["Pearl Ring Glass & Mirror Tray", "Rose Mirror Tray & Glass Set", "Pearl Glass & Pearl-Edge Tray"], best: [0] },
  { slug: "birthday-products", name: "Birthday Products", blurb: "Everything for a perfect birthday", names: [] , single: true },
  { slug: "snow-spray", name: "Snow Spray", blurb: "Party snow & foam spray", names: ["Party Snow Spray"], single: true },
  { slug: "party-popper", name: "Party Popper", blurb: "Poppers for big celebrations", names: ["Party Popper (Small 20cm)"], single: true },
  { slug: "balloons", name: "Balloons", blurb: "Latex, printed & confetti balloons", names: ["Party Balloons (100 pcs)", "Printed Balloon Bouquet (12 pcs)"], singles: [1], best: [0] },
  { slug: "balloon-theme", name: "Balloon Theme", blurb: "Complete themed balloon set-ups", names: ["Foil Happy Birthday Banner"], single: true, best: [0] },
  { slug: "candles", name: "Candles", blurb: "Birthday & decorative candles", names: ["Golden Wave Candles"], single: true, best: [0] },
];

// ---------- colour maths ----------
function rgb2hsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) {
    if (mx === r) h = ((g - b) / d) % 6;
    else if (mx === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60; if (h < 0) h += 360;
  }
  return [h, mx ? d / mx : 0, mx];
}
function hsv2rgb(h, s, v) {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  let r, g, b;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}
const smooth = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hdist = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };

// gold / skin / orange hues are protected so brass, jewellery and hands stay natural
let PROTECT = true;
function protect(h, s) {
  if (!PROTECT) return 0;
  let p = Math.min(smooth(h, 8, 20), 1 - smooth(h, 58, 70));            // gold / orange
  const inSkin = (h >= 340 || h <= 26) ? 1 : 0;
  p = Math.max(p, inSkin * (1 - smooth(s, 0.5, 0.68)) * 0.95);          // skin tones are low-saturation reds
  return p;
}
// weight of "recolourable colourful pixel"
function weight(h, s, v) { return smooth(s, 0.14, 0.3) * smooth(v, 0.05, 0.16) * (1 - protect(h, s)); }

const HUE_TARGETS = [
  { label: "Maroon", hex: "#7b1428", h: 348, s: 1.0, v: 0.78 },
  { label: "Emerald", hex: "#0f7a4f", h: 152, s: 1.0, v: 0.9 },
  { label: "Royal Blue", hex: "#1f3f9e", h: 224, s: 1.0, v: 0.95 },
  { label: "Rose Pink", hex: "#d6457f", h: 332, s: 0.85, v: 1.08 },
  { label: "Royal Purple", hex: "#6b2a97", h: 275, s: 0.95, v: 0.92 },
  { label: "Teal", hex: "#0e8a91", h: 184, s: 1.0, v: 0.95 },
];
const TINT_TARGETS = [
  { label: "Blush Pink", hex: "#f3b9c6", h: 345, s: 0.3 },
  { label: "Champagne", hex: "#e9d29a", h: 42, s: 0.34 },
  { label: "Sage Mint", hex: "#a9d6bd", h: 150, s: 0.26 },
  { label: "Sky Blue", hex: "#a4c8ec", h: 208, s: 0.3 },
  { label: "Lavender", hex: "#c5b0e6", h: 266, s: 0.27 },
  { label: "Royal Maroon", hex: "#8e2438", h: 348, s: 0.55 },
];

function analyse(data, n) {
  // dominant hue of recolourable pixels + share of colourful pixels
  const run = () => {
    const bins = new Float64Array(36);
    let cnt = 0;
    for (let i = 0; i < n; i += 3) {
      const k = i * 3;
      const [h, s, v] = rgb2hsv(data[k], data[k + 1], data[k + 2]);
      const w = weight(h, s, v);
      if (w > 0.5) { bins[Math.floor(h / 10) % 36] += w; cnt++; }
    }
    let best = 0;
    for (let b = 1; b < 36; b++) if (bins[b] > bins[best]) best = b;
    return { dominant: best * 10 + 5, share: cnt / (n / 3) };
  };
  PROTECT = true;
  let r = run();
  r.protect = true;
  if (r.share < 0.06) {           // maybe the main colour IS gold/yellow/orange -> recolour it
    PROTECT = false;
    const r2 = run();
    if (r2.share >= 0.15) { r2.protect = false; return r2; }
    PROTECT = true;
  }
  return r;
}

function recolourHue(src, t) {
  const out = Buffer.from(src);
  for (let k = 0; k < src.length; k += 3) {
    const [h, s, v] = rgb2hsv(src[k], src[k + 1], src[k + 2]);
    const w = weight(h, s, v);
    if (w <= 0.002) continue;
    const [r, g, b] = hsv2rgb(t.h, Math.min(1, s * t.s), Math.min(1, v * t.v));
    out[k] = src[k] + (r - src[k]) * w;
    out[k + 1] = src[k + 1] + (g - src[k + 1]) * w;
    out[k + 2] = src[k + 2] + (b - src[k + 2]) * w;
  }
  return out;
}
function recolourTint(src, t) {
  const out = Buffer.from(src);
  for (let k = 0; k < src.length; k += 3) {
    const [, s, v] = rgb2hsv(src[k], src[k + 1], src[k + 2]);
    const white = smooth(v, 0.93, 0.98) * (1 - smooth(s, 0.03, 0.09));   // keep pure white backdrops white
    const w = smooth(v, 0.25, 0.5) * 0.9 * (1 - white);
    const ns = Math.max(s, t.s) ; // lift neutral areas to the tint
    const [r, g, b] = hsv2rgb(t.h, ns, v * (t.s > 0.5 ? 0.9 : 1));
    out[k] = src[k] + (r - src[k]) * w;
    out[k + 1] = src[k + 1] + (g - src[k + 1]) * w;
    out[k + 2] = src[k + 2] + (b - src[k + 2]) * w;
  }
  return out;
}

async function writeJpg(raw, info, file) {
  await sharp(raw, { raw: { width: info.width, height: info.height, channels: 3 } })
    .jpeg({ quality: 78, mozjpeg: true }).toFile(file);
}

// ---------- placeholder ----------
async function placeholder(cat, file) {
  const W = 800, H = 1000, name = cat.name.toUpperCase();
  const words = name.split(" ");
  const lines = words.length > 2 ? [words.slice(0, 2).join(" "), words.slice(2).join(" ")] : words.length === 2 ? words : [name];
  const tspans = lines.map((l, i) => `<text x="400" y="${500 + i * 70}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="url(#g)" letter-spacing="4">${l}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#8d1a30"/><stop offset="1" stop-color="#3a0812"/></radialGradient>
    <linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#f6dc93"/><stop offset=".5" stop-color="#c9a24a"/><stop offset="1" stop-color="#f6dc93"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect x="38" y="38" width="${W - 76}" height="${H - 76}" fill="none" stroke="url(#g)" stroke-width="3"/>
  <rect x="54" y="54" width="${W - 108}" height="${H - 108}" fill="none" stroke="#c9a24a" stroke-opacity=".5" stroke-width="1.5"/>
  <g transform="translate(400 330)" fill="none" stroke="url(#g)" stroke-width="3">
    <circle r="86"/><circle r="60" stroke-opacity=".7"/>
    ${Array.from({ length: 12 }, (_, i) => `<ellipse rx="14" ry="44" transform="rotate(${i * 30}) translate(0 -112)"/>`).join("")}
    <circle r="14" fill="url(#g)"/>
  </g>
  ${tspans}
  <text x="400" y="${500 + lines.length * 70 + 20}" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#f0d58a" fill-opacity=".8" letter-spacing="6">PHOTO COMING SOON</text>
</svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 85 }).toFile(file);
}

// ---------- main ----------
(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const catalog = [];

  for (const cat of CATEGORIES) {
    const dir = path.join(ROOT, "photos", cat.slug);
    fs.mkdirSync(dir, { recursive: true });
    const files = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    const outDir = path.join(OUT, cat.slug);
    fs.mkdirSync(outDir, { recursive: true });
    const products = [];

    if (!files.length) {
      const f = `${cat.slug}-soon.jpg`;
      await placeholder(cat, path.join(outDir, f));
      products.push({ id: `${cat.slug}-1`, name: cat.name, placeholder: true, variants: [{ label: "Original", hex: "#c9a24a", img: `img/${cat.slug}/${f}` }] });
      console.log(`${cat.slug}: placeholder (no photos yet)`);
    }

    for (let i = 0; i < files.length; i++) {
      const id = `${cat.slug}-${i + 1}`;
      const { data, info } = await sharp(path.join(dir, files[i])).rotate()
        .resize({ width: MAXSIDE, height: MAXSIDE, fit: "inside", withoutEnlargement: true })
        .flatten({ background: "#ffffff" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      const variants = [];
      const origName = `${i + 1}-original.jpg`;
      await writeJpg(data, info, path.join(outDir, origName));
      variants.push({ label: "Original", hex: "#c9a24a", img: `img/${cat.slug}/${origName}` });

      const single = cat.single || (cat.singles || []).includes(i);
      if (!single) {
        const n = info.width * info.height;
        const { dominant, share, protect: prot } = analyse(data, n);
        PROTECT = prot;
        const useTint = share < 0.06;
        let targets = useTint ? TINT_TARGETS : HUE_TARGETS.filter((t) => hdist(t.h, dominant) > 38);
        targets = targets.slice(0, 5);
        for (const t of targets) {
          const buf = useTint ? recolourTint(data, t) : recolourHue(data, t);
          const fn = `${i + 1}-${t.label.toLowerCase().replace(/\s+/g, "-")}.jpg`;
          await writeJpg(buf, info, path.join(outDir, fn));
          variants.push({ label: t.label, hex: t.hex, img: `img/${cat.slug}/${fn}` });
        }
      }
      products.push({
        id,
        name: cat.names[i] || `${cat.name} ${i + 1}`,
        best: (cat.best || []).includes(i),
        w: info.width, h: info.height,
        variants,
      });
      console.log(`${id}: ${variants.length - 1} variants`);
    }
    catalog.push({ slug: cat.slug, name: cat.name, blurb: cat.blurb, products });
  }

  // event / stage photos: resized only, no colour variants
  const events = {};
  for (const ev of require("./events.cjs").EVENTS) {
    const dir = path.join(ROOT, "photos", "events", ev.slug);
    const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })) : [];
    fs.mkdirSync(path.join(OUT, "events", ev.slug), { recursive: true });
    events[ev.slug] = [];
    for (let i = 0; i < files.length; i++) {
      const out = `img/events/${ev.slug}/${i + 1}.jpg`;
      const info = await sharp(path.join(dir, files[i])).rotate().resize({ width: 1200, height: 1200, fit: "inside", withoutEnlargement: true })
        .flatten({ background: "#ffffff" }).jpeg({ quality: 76, mozjpeg: true }).toFile(path.join(ROOT, out));
      events[ev.slug].push({ img: out, w: info.width, h: info.height });
    }
    console.log(`${ev.slug}: ${files.length} photos`);
  }

  fs.writeFileSync(path.join(ROOT, "js", "products.js"), "window.CATALOG = " + JSON.stringify(catalog, null, 1) + ";\n");
  await require("./logo.cjs").writeLogos(ROOT, sharp);
  require("./pages.cjs")(ROOT, catalog, events);
  console.log("done");
})();
