(() => {
  const $ = id => document.getElementById(id), all = s => [...document.querySelectorAll(s)];
  const icon = '<svg class="ic"><use href="#i-wa"/></svg>';
  let lang = "gu"; // language the site opens in: "gu", "ur" or "en"
  const t = k => TEXT[lang][k];

  /* WhatsApp message, written in the chosen language (words: MSG in catalog.js) */
  const link = lines => `https://wa.me/${SHOP.whatsapp}?text=` + encodeURIComponent([t("salam"), "", ...lines].join("\n"));
  const ask = (k, v = "") => `${MSG[lang][k]}: ${v}`;
  const general = () => link([MSG[lang].general, ask("which")]);
  const itemLink = name => link([MSG[lang].want, ask("item", name), ask("size"), ask("qty")]);
  const customLink = () => link([MSG[lang].custom, ...["kind", "name", "size", "colour", "cloth", "qty"].map(k => ask(k))]);
  const parchamLink = p => {
    const pick = $("size-" + p.no);
    return link([MSG[lang].want, ask("no", p.no), ask("design", p[lang]), ask("size", pick ? pick.value : ""), ask("qty")]);
  };

  /* Draw the page in the chosen language */
  let photos = [];
  /* each waving parcham is one canvas that is kept when the language changes */
  const cloths = {};
  const waving = id => {
    if (!cloths[id]) {
      const c = cloths[id] = document.createElement("canvas");
      c.dataset.flag = id; c.className = id === "9" ? "waving tall" : "waving"; c.setAttribute("aria-hidden", "true");
      c.style.backgroundImage = `url(img/wave-${id}.webp)`;
    }
    return cloths[id];
  };
  function draw() {
    const picked = Object.fromEntries(all(".flag select").map(s => [s.id, s.selectedIndex]));
    photos = [];
    const h = document.documentElement;
    h.lang = lang; h.dir = lang === "ur" ? "rtl" : "ltr";
    document.title = t("title");
    const [first, ...rest] = t("title").split(" ");
    document.querySelector("#name .z").textContent = first;
    document.querySelector("#name .e").textContent = rest.join(" ");
    all("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
    all("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $("own").innerHTML = t("custom_list").map(x => `<li>${x}</li>`).join("");
    $("also").innerHTML = t("also").map(x => `<li>${x}</li>`).join("");
    $("roman").innerHTML = (VERSE[lang] || []).join("<br>");
    $("rates").innerHTML = RATES.map(r => `<tr><td><span dir="ltr">${r.size}</span></td><td>${t(r.side)}</td><td>${r.rate}</td></tr>`).join("");

    const roof = () => {
      const g = { img: "roof", en: TEXT.en.roof, ur: TEXT.ur.roof, gu: TEXT.gu.roof }, i = photos.push({ ...g, href: () => itemLink(PARCHAMS[0][lang]) }) - 1;
      return `<article class="flag roof"><button type="button" class="pic" data-i="${i}" aria-label="${t("open")}: ${g[lang]}"><img src="img/roof.webp" width="880" height="960" loading="lazy" alt="${g[lang]}"></button><h3>${g[lang]}</h3></article>`;
    };
    $("flags").innerHTML = PARCHAMS.map(p => {
      const i = photos.push({ ...p, pale: +p.no < 9, href: () => parchamLink(p) }) - 1;
      const opts = p.sizes ? `<select id="size-${p.no}" aria-label="${t("pick")}"><option value="">${t("pick")}</option>` +
        RATES.map(r => `<option value="${r.size}, ${t(r.side)}">\u2066${r.size}\u2069, ${t(r.side)}</option>`).join("") +
        `<option value="${t("custom")}">${t("custom")}</option></select>` : "";
      return `<article class="flag f${p.no}">
        <button type="button" class="pic" data-i="${i}" aria-label="${t("open")}: ${p[lang]}">${p.wave ? `<i data-wave="${p.wave}"></i>` : `<img src="img/${p.img}.webp" width="${p.w}" height="${p.h}" loading="lazy" alt="${p[lang]}">`}</button>
        <div class="bar"><span class="no">${p.no}</span><a class="btn" data-no="${p.no}" target="_blank" rel="noopener" aria-label="${t("order_no")} ${p.no}">${icon}<span>${t("order")}</span></a></div>
        <h3>${p[lang]}</h3>${p.ar && lang !== "ur" ? `<p class="ar" lang="ar" dir="rtl" style="text-align:left">${p.ar}</p>` : ""}${opts}</article>` + (p.no === "08" ? roof() : "");
    }).join("");
    all("[data-wave]").forEach(i => i.replaceWith(waving(i.dataset.wave)));
    Object.entries(picked).forEach(([id, n]) => { if ($(id)) $(id).selectedIndex = n; });

    all(".wall").forEach(w => {
      w.innerHTML = GALLERY[w.dataset.g].map(g => {
        const i = photos.push({ ...g, href: () => itemLink(g[lang]) }) - 1;
        return `<figure style="--r:${(g.w / g.h).toFixed(3)}"><button type="button" class="pic" data-i="${i}" aria-label="${t("open")}: ${g[lang]}"><img src="img/${g.img}.webp" width="${g.w}" height="${g.h}" loading="lazy" alt="${g[lang]}"></button>
          <figcaption><span>${g[lang]}</span><a class="ask" href="${itemLink(g[lang])}" target="_blank" rel="noopener">${icon}${t("order")}</a></figcaption></figure>`;
      }).join("");
    });
    links();
    ["close", "prev", "next"].forEach(k => $("v-" + k).setAttribute("aria-label", t(k)));
  }
  function links() {
    all(".wa-general").forEach(a => a.href = general());
    all(".wa-custom").forEach(a => a.href = customLink());
    all(".wa-item").forEach(a => a.href = itemLink(t(a.dataset.item)));
    all("[data-no]").forEach(a => a.href = parchamLink(PARCHAMS.find(p => p.no === a.dataset.no)));
  }

  $("tel").href = "tel:" + SHOP.phone.replace(/\s/g, ""); $("tel").textContent = SHOP.phone;
  $("mail").href = "mailto:" + SHOP.email; $("mail").textContent = SHOP.email;
  $("video").href = SHOP.video;

  try { const s = localStorage.getItem("zahra-lang-2"); if (TEXT[s]) lang = s; } catch {}
  all("[data-lang]").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try { localStorage.setItem("zahra-lang-2", lang); } catch {}
    draw();
  }));
  $("flags").addEventListener("change", links);
  draw();

  /* Larger photo */
  const box = $("view"); let at = 0, lent = null;
  const giveBack = () => {                  // return a waving parcham from the large view to its card
    if (!lent) return;
    lent.home.append(lent.cloth); lent.home.style.minHeight = ""; window.parchamFocus = null;
    window.parcham?.reset?.(lent.cloth);
    lent = null;
  };
  box.addEventListener("close", giveBack);
  const show = i => {
    at = (i + photos.length) % photos.length;
    const p = photos[at];
    giveBack();
    $("v-img").hidden = !!p.wave; $("v-live").hidden = !p.wave;
    if (p.wave) {
      const cloth = cloths[p.wave], home = cloth.parentElement;
      home.style.minHeight = home.offsetHeight + "px"; lent = { cloth, home };
      $("v-live").append(cloth); window.parchamFocus = cloth;
      window.parcham?.reset?.(cloth);
    } else { $("v-img").src = `img/${p.img}.webp`; $("v-img").alt = p[lang]; $("v-img").className = p.pale ? "pale" : ""; }
    $("v-cap").textContent = (p.no ? p.no + "  " : "") + p[lang]; $("v-order").href = p.href();
  };
  document.addEventListener("click", e => {
    const b = e.target.closest(".pic");
    if (b) { show(+b.dataset.i); box.showModal(); }
  });
  $("v-close").onclick = () => box.close();
  $("v-prev").onclick = () => show(at - 1);
  $("v-next").onclick = () => show(at + 1);
  box.addEventListener("keydown", e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) show(at + (lang === "ur" ? -d : d));
  });

  /* the cloth engine is fetched only when the parchams are close */
  const near = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    near.disconnect();
    ["js/lettering.js", "js/parcham.js"].forEach(src => { const s = document.createElement("script"); s.src = src; s.async = false; document.body.append(s); });
  }, { rootMargin: "500px" });
  near.observe($("flags"));

  /* Names on the wall light up under the pointer */
  const wall = document.querySelector(".names"), lit = document.querySelector(".lit");
  const place = (x, y) => { const r = lit.getBoundingClientRect(); lit.style.setProperty("--x", x - r.left + "px"); lit.style.setProperty("--y", y - r.top + "px"); };
  wall.addEventListener("pointermove", e => place(e.clientX, e.clientY));
})();
