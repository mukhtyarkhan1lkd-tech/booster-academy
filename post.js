/* पोस्ट दिखाने का साझा कोड (वेबसाइट और एडमिन दोनों में)। सारा टेक्स्ट textContent से जाता है। */
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const safeUrl = u => { try { const x = new URL(u, location.href); return /^https?:$/.test(x.protocol) ? x.href : ""; } catch { return ""; } };
const ytEmbed = u => {
  try {
    const x = new URL(u), h = x.hostname.replace(/^(www|m)\./, "");
    if (!["youtube.com", "youtu.be"].includes(h)) return "";
    const ok = s => s && /^[\w-]{8,60}$/.test(s);
    const id = h === "youtu.be" ? x.pathname.slice(1) : x.searchParams.get("v") || (x.pathname.match(/^\/(?:live|shorts|embed)\/([\w-]+)/) || [])[1];
    if (ok(id)) return "https://www.youtube-nocookie.com/embed/" + id;
  } catch {}
  return "";
};
/* सिर्फ प्लेलिस्ट का लिंक हो तो वीडियो अंदर नहीं चलता, "YouTube पर देखें" बटन आता है */
const ytLink = u => !!ytEmbed(u) || /^https:\/\/(www\.|m\.)?youtube\.com\/playlist\?list=[\w-]+/.test(u);
const niceDate = d => { const [y, m, n] = String(d).split("-").map(Number); return y && m && n ? new Date(y, m - 1, n).toLocaleDateString("hi-IN-u-nu-latn", { day: "numeric", month: "long", year: "numeric" }) : ""; };
const frame = (src, title) => { const d = el("div", "frame"), f = el("iframe"); f.src = src; f.title = title; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; d.append(f); return d; };
const link = (cls, text, href) => { const a = el("a", cls, text); a.href = href; a.target = "_blank"; a.rel = "noopener"; return a; };

function bodyNodes(text) {
  const out = []; let ul = null;
  for (const raw of String(text || "").split("\n")) {
    const line = raw.trim();
    if (!/^[-•*] /.test(line)) ul = null;
    if (!line) continue;
    let node;
    if (/^#+ /.test(line)) { out.push(el("h3", "", line.replace(/^#+ /, ""))); continue; }
    if (/^[-•*] /.test(line)) { if (!ul) out.push(ul = el("ul")); node = el("li"); ul.append(node); }
    else out.push(node = el("p"));
    for (const part of line.replace(/^[-•*] /, "").split(/(https?:\/\/[^\s]+)/)) node.append(/^https?:/.test(part) ? link("", part, part) : part);
  }
  return out;
}

function postCard(p) {
  const b = el("button", "post"); b.type = "button";
  const img = p.image && safeUrl(p.image);
  if (img) { const i = el("img", "pic"); i.src = img; i.alt = ""; i.loading = "lazy"; b.append(i); }
  else b.append(el("div", "face", p.type));
  const t = el("div", "txt");
  t.append(el("p", "meta", [p.type, niceDate(p.date), p.pdf ? "PDF" : ""].filter(Boolean).join(" · ")), el("h3", "", p.title),
    el("p", "cut", String(p.body || "").replace(/^#+ |^[-•*] /gm, "").replace(/\s+/g, " ").slice(0, 170)));
  b.append(t); return b;
}

function postFull(p, share) {
  const d = el("article", "full");
  d.append(el("p", "meta", [p.type, niceDate(p.date)].filter(Boolean).join(" · ")), el("h2", "", p.title));
  if (p.image && safeUrl(p.image)) { const i = el("img"); i.src = safeUrl(p.image); i.alt = p.title; d.append(i); }
  const emb = p.video && ytEmbed(p.video); if (emb) d.append(frame(emb, p.title));
  d.append(...bodyNodes(p.body));
  const r = el("div", "row");
  if (p.pdf && safeUrl(p.pdf)) r.append(link("btn dark", "PDF खोलें", safeUrl(p.pdf)));
  r.append(link("btn gold", "ऐप में पढ़ें", SITE.app));
  if (p.video && safeUrl(p.video)) r.append(link("btn dark", "YouTube पर देखें", safeUrl(p.video)));
  r.append(link("btn wa", "WhatsApp पर भेजें", "https://wa.me/?text=" + encodeURIComponent(p.title + "\n" + share)));
  d.append(r); return d;
}
