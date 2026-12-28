/* Shared behaviour for every page */
(() => {
  const SHOP_WA = "923175524224";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const waUrl = (t) => `https://wa.me/${SHOP_WA}?text=${encodeURIComponent(t)}`;
  document.documentElement.classList.add("js");

  /* ---- mobile menu + dropdown ---- */
  const burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  $$(".dd-toggle").forEach((b) => b.addEventListener("click", () => {
    const p = b.parentElement, o = p.classList.toggle("open"); b.setAttribute("aria-expanded", o);
  }));
  $$("#menu a").forEach((a) => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

  /* ---- reveal on scroll ---- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.06, rootMargin: "0px 0px -30px 0px" })
    : null;
  $$(".reveal").forEach((n) => (io ? io.observe(n) : n.classList.add("in")));

  /* ---- product cards: colour swatches ---- */
  const orderMsg = (name, label, multi) =>
    `Assalam o Alaikum! I would like to order:\n*${name}*` + (multi ? `\nColour: ${label}` : "") + `\n\nPlease share price and availability. Thank you!`;

  const cards = $$(".card[data-variants]");
  cards.forEach((c) => {
    const vs = JSON.parse(c.dataset.variants), name = c.dataset.name, multi = vs.length > 1;
    const img = $("img", c), btn = $(".card-wa", c), box = $(".swatches", c);
    c._sel = 0; c._vs = vs;
    const set = (i) => {
      c._sel = i;
      img.style.opacity = 0.2;
      const pre = new Image();
      pre.onload = () => { img.src = vs[i][2]; img.alt = `${name} — ${vs[i][0]}`; img.style.opacity = 1; };
      pre.src = vs[i][2];
      btn.href = waUrl(orderMsg(name, vs[i][0], multi));
      $$(".sw", c).forEach((s, k) => s.setAttribute("aria-pressed", k === i));
      const l = $(".sw-label", c); if (l) l.textContent = vs[i][0];
    };
    if (box) {
      vs.forEach((v, i) => {
        const b = document.createElement("button");
        b.className = "sw" + (i === 0 ? " orig" : "");
        if (i) b.style.background = v[1];
        b.title = v[0]; b.setAttribute("aria-label", `${name}: ${v[0]}`); b.setAttribute("aria-pressed", i === 0);
        b.addEventListener("click", () => set(i));
        box.appendChild(b);
      });
      const l = document.createElement("span"); l.className = "sw-label"; l.textContent = "Original"; box.appendChild(l);
    }
    const open = () => {
      const group = cards.filter((k) => k.parentElement === c.parentElement && !k.classList.contains("hide"));
      openLb(group.map((k) => ({ img: k._vs[k._sel][2], cap: k.dataset.name, wa: orderMsg(k.dataset.name, k._vs[k._sel][0], k._vs.length > 1) })), group.indexOf(c));
    };
    const wrap = $(".card-img", c);
    wrap.addEventListener("click", open);
    wrap.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });

  /* ---- home products: category filter + show all ---- */
  const shopCards = $$("#pGrid .card"), more = $("#pMore");
  if (shopCards.length) {
    const FIRST = 12;
    let filter = "all", all = false;
    const draw = () => {
      shopCards.forEach((c, i) => c.classList.toggle("hide", filter === "all" ? !all && i >= FIRST : !filter.split(" ").includes(c.dataset.cat)));
      more.hidden = filter !== "all" || all || shopCards.length <= FIRST;
    };
    $$("#pChips .chip").forEach((chip) => chip.addEventListener("click", () => {
      $$("#pChips .chip").forEach((c) => c.setAttribute("aria-pressed", c === chip));
      filter = chip.dataset.f; draw();
    }));
    more.addEventListener("click", () => { all = true; draw(); });
    draw();
  }

  /* ---- gallery figures + home strip ---- */
  const figs = $$("figure[data-img]");
  figs.forEach((f) => f.addEventListener("click", () => {
    const vis = figs.filter((x) => !x.classList.contains("gone") && x.closest(".masonry,.strip,.ev-grid") === f.closest(".masonry,.strip,.ev-grid"));
    openLb(vis.map((x) => ({ img: x.dataset.img, cap: x.dataset.name, wa: x.dataset.wa || `Assalam o Alaikum! I saw this on your website and would like to order:\n*${x.dataset.name}*\n\nPlease share price and availability.` })), vis.indexOf(f));
  }));

  /* ---- gallery filter chips ---- */
  $$("#gChips .chip").forEach((chip) => chip.addEventListener("click", () => {
    $$("#gChips .chip").forEach((c) => c.setAttribute("aria-pressed", c === chip));
    const f = chip.dataset.f.split(" ");
    $$("#gGrid figure").forEach((fg) => fg.classList.toggle("gone", chip.dataset.f !== "all" && !f.includes(fg.dataset.cat)));
  }));

  /* ---- hero colour dots ---- */
  const hd = $("#heroDots"), hi = $("#heroImg");
  if (hd && hi) JSON.parse(hd.dataset.variants).forEach((v, i) => {
    const d = document.createElement("i");
    d.style.background = i ? v[1] : "conic-gradient(#c9a24a,#7b1428,#0f7a4f,#1f3f9e,#c9a24a)";
    d.title = v[0];
    d.addEventListener("click", () => { hi.style.opacity = 0; setTimeout(() => { hi.src = v[2]; hi.style.opacity = 1; }, 200); });
    hd.appendChild(d);
  });

  /* ---- lightbox ---- */
  const lb = $("#lb"); let list = [], idx = 0;
  function show() { const it = list[idx]; $("#lbImg").src = it.img; $("#lbImg").alt = it.cap; $("#lbCap").textContent = it.cap; $("#lbWa").href = waUrl(it.wa); }
  function openLb(l, i) { list = l; idx = Math.max(0, i); show(); lb.hidden = false; document.body.style.overflow = "hidden"; }
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  const step = (d) => { idx = (idx + d + list.length) % list.length; show(); };
  $(".lb-close").onclick = close; $(".lb-nav.prev").onclick = () => step(-1); $(".lb-nav.next").onclick = () => step(1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  addEventListener("keydown", (e) => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });

  /* ---- stage booking form -> WhatsApp ---- */
  $$(".ev-enq").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(f), sel = f.elements.design, opt = sel.options[sel.selectedIndex];
    const need = d.getAll("need");
    const lines = [
      "Assalam o Alaikum M Alam Decoration!",
      `I would like to book: *${f.dataset.service}*`,
      sel.value ? `Design: ${sel.value} (${opt.dataset.img})` : "Design: not decided yet",
      "",
      `Name: ${d.get("name") || ""}`,
      `Event date: ${d.get("date") || ""}`,
      `Venue / address: ${d.get("venue") || ""}`,
      `Number of guests: ${d.get("guests") || ""}`,
      need.length ? "\nI need:\n" + need.map((n) => "• " + n).join("\n") : null,
      d.get("msg") ? `\nSpecial request: ${d.get("msg")}` : null,
      "",
      "Please share availability and price. Thank you!",
    ].filter((l) => l !== null);
    window.open(waUrl(lines.join("\n")), "_blank", "noopener");
  }));

  /* ---- enquiry form -> WhatsApp ---- */
  const form = $("#enq");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const lines = ["Assalam o Alaikum! I'd like to enquire / order from M Alam Decoration.", d.name && `Name: ${d.name}`, `Looking for: ${d.what}`, d.date && `Event date: ${d.date}`, d.colour && `Colour: ${d.colour}`, d.msg && `Message: ${d.msg}`].filter(Boolean);
    window.open(waUrl(lines.join("\n")), "_blank", "noopener");
  });
})();
