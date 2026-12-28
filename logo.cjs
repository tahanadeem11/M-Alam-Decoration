/* Logo generator — writes assets/*.svg and PNG exports. Called by build.cjs */
const fs = require("fs");
const path = require("path");

const defs = (id) => `
  <defs>
    <linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fbe7a6"/><stop offset=".45" stop-color="#c9a24a"/><stop offset=".75" stop-color="#e9cd82"/><stop offset="1" stop-color="#a07d2c"/>
    </linearGradient>
    <radialGradient id="m${id}" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#9a1d36"/><stop offset=".6" stop-color="#6b1224"/><stop offset="1" stop-color="#3d0915"/></radialGradient>
  </defs>`;

// 200 x 200 emblem
function emblem(id = "a") {
  const diamonds = Array.from({ length: 24 }, (_, i) => `<path d="M0 -5 L2.6 0 L0 5 L-2.6 0Z" transform="rotate(${i * 15} 100 100) translate(100 20)" />`).join("");
  return `${defs(id)}
  <circle cx="100" cy="100" r="97" fill="url(#m${id})" stroke="url(#g${id})" stroke-width="3.5"/>
  <circle cx="100" cy="100" r="90.5" fill="none" stroke="url(#g${id})" stroke-width="1"/>
  <g fill="url(#g${id})">${diamonds}</g>
  <circle cx="100" cy="100" r="69" fill="#4a0b19" stroke="url(#g${id})" stroke-width="1.6"/>
  <circle cx="100" cy="100" r="65" fill="none" stroke="url(#g${id})" stroke-width=".7" stroke-dasharray="1.5 3"/>
  <path d="M52 142V100A48 48 0 0 1 148 100V142Z" fill="#5e0f20" stroke="url(#g${id})" stroke-width="2"/>
  <path d="M59 142V101A41 41 0 0 1 141 101V142" fill="none" stroke="url(#g${id})" stroke-width=".8" opacity=".7"/>
  <g fill="none" stroke="url(#g${id})" stroke-width="7" stroke-linejoin="miter" stroke-linecap="butt">
    <path d="M62 134V86L78 112L94 86V134"/>
    <path d="M106 134L123 86L140 134"/>
    <path d="M113.5 119H132.5" stroke="#dcb85c" stroke-width="5"/>
  </g>
  <path d="M100 36l4.6 7-4.6 7-4.6-7z" fill="url(#g${id})"/>
  <path d="M74 150H126" stroke="#dcb85c" stroke-width="1.4"/>
  <path d="M100 145.5l4 4.5-4 4.5-4-4.5z" fill="url(#g${id})"/>
  <circle cx="68" cy="150" r="1.6" fill="url(#g${id})"/><circle cx="132" cy="150" r="1.6" fill="url(#g${id})"/>`;
}

const markSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200" role="img" aria-label="M Alam Decoration logo">${emblem("a")}</svg>\n`;

function lockup(variant) {
  const dark = variant === "dark"; // dark text for light backgrounds
  const main = dark ? "#5e0f20" : "#f3dc9b";
  const sub = dark ? "#8a6a20" : "#e6c36d";
  const bg = "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 200" width="680" height="200" role="img" aria-label="M Alam Decoration — Gujar Khan">${bg}
  <g>${emblem("b" + variant)}</g>
  <g font-family="Cinzel, 'Cormorant Garamond', Georgia, 'Times New Roman', serif" fill="${main}">
    <text x="224" y="98" font-size="62" font-weight="700" letter-spacing="5">M ALAM</text>
    <text x="226" y="136" font-size="27" font-weight="600" letter-spacing="13" fill="${sub}">DECORATION</text>
    <path d="M226 152H650" stroke="${sub}" stroke-width="1" opacity=".7"/>
    <path d="M438 147l5 5-5 5-5-5z" fill="${sub}"/>
    <text x="226" y="178" font-size="14.5" letter-spacing="4.6" fill="${sub}" font-family="Jost, Arial, sans-serif">WEDDINGS · MEHNDI · CELEBRATIONS</text>
  </g></svg>\n`;
}

async function writeLogos(root, sharp) {
  const dir = path.join(root, "assets");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "logo-mark.svg"), markSvg());
  fs.writeFileSync(path.join(dir, "favicon.svg"), markSvg());
  fs.writeFileSync(path.join(dir, "logo-light.svg"), lockup("light"));
  fs.writeFileSync(path.join(dir, "logo-dark.svg"), lockup("dark"));
  const m = Buffer.from(markSvg());
  await sharp(m, { density: 288 }).resize(512, 512).png().toFile(path.join(dir, "logo-512.png"));
  await sharp(m, { density: 288 }).resize(192, 192).png().toFile(path.join(dir, "logo-192.png"));
  await sharp(Buffer.from(lockup("dark")), { density: 200 }).resize(1280).flatten({ background: "#fbf4e6" }).png().toFile(path.join(dir, "logo-on-ivory.png"));
  await sharp(Buffer.from(lockup("light")), { density: 200 }).resize(1280).flatten({ background: "#4a0b19" }).png().toFile(path.join(dir, "logo-on-maroon.png"));
  // 1200 x 630 picture shown when a page is shared
  const logo = await sharp(Buffer.from(lockup("light")), { density: 200 }).resize(960).png().toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#4a0b19" } })
    .composite([{ input: logo, gravity: "centre" }]).jpeg({ quality: 86 }).toFile(path.join(dir, "og-image.jpg"));
}

module.exports = { markSvg, writeLogos };
