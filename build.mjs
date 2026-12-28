// Builds the site: node build.mjs   (no packages to install)
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { ui, home, servicesPage, contact, work, alt } from "./src/content.mjs";
const SITE = "https://flanelacriativa.com", LANG = ["en", "pt-PT"];
const mark = readFileSync("assets/wordmark.svg", "utf8").replace("<svg", '<svg aria-hidden="true"');
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const size = {};
function dims(n) {               // reads width and height from the JPEG itself
  if (size[n]) return size[n];
  const b = readFileSync(`assets/img/${n}.jpg`);
  for (let i = 2; i < b.length;) { const m = b[i + 1]; if (m >= 0xc0 && m <= 0xc3) return (size[n] = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]); i += 2 + b.readUInt16BE(i + 2); }
}
const light = new Set(["polly-work", "polly-services", "lisboa-logos", "lisboa-beer", "rir-stickers", "cineark-palette"]);  // pale images get a hairline
for (const l of [0, 1]) {
  const t = (x) => esc(x[l]), up = l ? "../" : "", f = contact.form;
  const img = (n, eager) => { const [w, h] = dims(n); return `<img src="${up}assets/img/${n}.jpg" width="${w}" height="${h}" alt="${t(alt[n])}"${eager ? "" : ' loading="lazy"'}${light.has(n) ? ' class="line"' : ""}>`; };
  const page = (file, title, desc, body, og = "polly-home") => {
    const path = (k) => "/" + (k ? "pt/" : "") + (file === "index.html" ? "" : file.replace(".html", ""));
    const h = (id) => (file === "index.html" ? "" : "index.html") + "#" + id, isContact = file === "contact.html";
    writeFileSync((l ? "pt/" : "") + file, `<!DOCTYPE html>
<html lang="${LANG[l]}">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${esc(desc)}">
<meta name="claude:search" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path(l)}">
<link rel="alternate" hreflang="en" href="${SITE}${path(0)}"><link rel="alternate" hreflang="pt" href="${SITE}${path(1)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${SITE}/assets/img/${og}.jpg"><meta property="og:type" content="website">
<link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}assets/style.css">
</head>
<body>
<a class="skip" href="#main">${t(ui.skip)}</a>
<header>
<a class="logo" href="index.html" aria-label="Flanela Criativa">${mark}</a>
<nav aria-label="${l ? "Principal" : "Main"}"><a href="${h("work")}">${t(ui.work)}</a><a href="services.html"${file === "services.html" ? ' aria-current="page"' : ""}>${t(ui.services)}</a><a href="contact.html"${isContact ? ' aria-current="page"' : ""}>${t(ui.contact)}</a><a class="lang" href="${(l ? "../" : "pt/") + file}" hreflang="${l ? "en" : "pt"}" lang="${l ? "en" : "pt"}" aria-label="${t(ui.other)}">${t(ui.otherShort)}</a></nav>
</header>
<main id="main">
${body}
</main>
<footer><span>Flanela Criativa ${ui.years}</span><a data-mail href="#" hidden></a><span class="grey">${t(ui.place)}</span></footer>
<script src="${up}assets/main.js"></script>
</body>
</html>
`);
  };
  mkdirSync("pt", { recursive: true });

  page("index.html", home.title[l], home.desc[l], `<div class="intro"><h1>${t(home.h1)}</h1><p>${t(home.lead)}</p><a class="btn" href="contact.html">${t(home.button)}</a></div>
<section id="work" aria-label="${t(ui.work)}"><div class="grid">
${work.map((w, i) => `<a href="${w.id}.html">${img(w.cover, i < 2)}<h2>${w.name}</h2><p class="grey">${t(w.kind)}</p></a>`).join("\n")}
</div></section>
<section class="three" id="services" aria-label="${t(ui.services)}">
${home.services.map((s) => `<div><h2><a href="services.html#${s.id}">${t(s.name)}</a></h2><p>${t(s.text)}</p></div>`).join("\n")}
</section>`);

  const right = (s) => {
    if (s.levels) return `<dl class="levels">${s.levels.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl>`;
    const w = work.find((x) => x.id === s.project);
    return `<a href="${w.id}.html">${img(s.shot)}<p class="grey">${w.name}</p></a>`;
  };
  page("services.html", servicesPage.title[l], servicesPage.desc[l], `<div class="intro"><h1>${t(servicesPage.h1)}</h1></div>
${home.services.map((s) => `<section class="service" id="${s.id}"><div><h2>${t(s.name)}</h2><p>${t(s.page)}</p>${s.list ? `<ul>${s.list.map((x) => `<li>${t(x)}</li>`).join("")}</ul>` : ""}</div>${right(s)}</section>`).join("\n")}
<section class="how"><h2>${t(servicesPage.stepsH)}</h2><ol class="three">${servicesPage.steps.map(([a, b]) => `<li><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join("")}</ol><a class="btn" href="contact.html">${t(home.button)}</a></section>`);

  const opt = (type, name, value, label, on) => `<label class="opt"><input type="${type}" name="${name}" value="${value}" id="${name}-${value.replace(/\W/g, "")}"${on ? " checked" : ""}>${label}</label>`;
  page("contact.html", contact.title[l], home.desc[l], `<div class="two"><h1>${t(contact.h1)}</h1>
<div class="who"><h2>${t(contact.aboutH)}</h2>${contact.about.map((p) => `<p>${t(p)}</p>`).join("")}<a class="link" data-mail href="#" hidden></a></div>
<form id="contact-form" novalidate data-missing="${t(f.missing)}" data-off="${t(f.off)}" data-sending="${t(f.sending)}" data-ok="${t(f.ok)}" data-fail="${t(f.fail)}">
<p class="hp" aria-hidden="true"><input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></p>
<label>${t(f.name)}<input type="text" id="f-name" name="name" autocomplete="name" required></label>
<label>${t(f.email)}<input type="email" id="f-email" name="email" autocomplete="email" required></label>
<fieldset><legend>${t(f.need)}</legend>${home.services.map((s) => opt("checkbox", "need", s.name[0], t(s.name))).join("")}</fieldset>
<fieldset><legend>${t(f.way)}</legend>${opt("radio", "start", "quote", t(f.byQuote), 1)}${opt("radio", "start", "call", t(f.byCall))}</fieldset>
<label id="when" hidden>${t(f.when)}<input type="text" id="f-when" name="call_details"></label>
<label>${t(f.msg)}<textarea id="f-msg" name="message" required></textarea></label>
<button type="submit">${t(f.send)}</button><p id="status" role="status"></p><p class="grey">${t(f.privacy)}</p>
</form></div>`);

  work.forEach((w, i) => {
    const n = work[(i + 1) % work.length];
    const rows = (r) => r.map((x) => `<div class="row${x.length > 2 ? " many" : ""}">${x.map((k) => { const [a, b] = dims(k); return `<div style="flex:${(a / b).toFixed(3)} 1 0">${img(k)}</div>`; }).join("")}</div>`).join("");
    page(`${w.id}.html`, `${w.name} | Flanela Criativa`, w.line[l], `<div class="head"><h1>${w.name}</h1><p>${t(w.line)}</p>${w.url ? `<a class="link" href="${w.url}">${t(ui.visit)}</a>` : ""}</div>
${img(w.cover, 1)}
<dl class="facts">${w.facts.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl>
${w.parts.map((p) => `<section class="part"><div class="txt"><h2>${t(p.h)}</h2><div>${p.p.map((x) => `<p>${t(x)}</p>`).join("")}</div></div>${rows(p.imgs)}</section>`).join("\n")}
<p class="part">${t(ui.next)}: <a class="link" href="${n.id}.html">${n.name}</a></p>`, w.cover);
  });
}
copyFileSync("src/style.css", "assets/style.css"); copyFileSync("src/main.js", "assets/main.js");
writeFileSync("assets/favicon.svg", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#111"/><path fill="#fff" d="M19 14h27v9.5H31v5h12.5v8.7H31V48H19z"/></svg>');
// old Adobe Portfolio addresses keep working
for (const [a, b] of [["work", "./#work"]]) writeFileSync(a + ".html", `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>Flanela Criativa</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${b}"><a href="${b}">Flanela Criativa</a></html>\n`);
writeFileSync("404.html", `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Flanela Criativa</title><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/assets/style.css"></head><body><main class="intro"><h1>${ui.lostTitle[0]}</h1><p><a class="link" href="/">${ui.home[0]}</a></p><h1 lang="pt" style="margin-top:40px">${ui.lostTitle[1]}</h1><p lang="pt"><a class="link" href="/pt/">${ui.home[1]}</a></p></main></body></html>\n`);
const urls = ["", "services", "contact", ...work.map((w) => w.id)].flatMap((p) => [`${SITE}/${p}`, `${SITE}/pt/${p}`]);
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(".nojekyll", "");
console.log("Built", urls.length, "pages");
