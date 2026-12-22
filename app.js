{
const $ = s => document.getElementById(s), range = n => [...Array(n).keys()];
const rs = n => "₹" + n.toLocaleString("en-IN"), home = location.href.split("#")[0];
const LINKS = { app: SITE.app, youtube: SITE.youtube, web: SITE.web, sub: SITE.youtube + "?sub_confirmation=1" };
document.querySelectorAll("[data-link]").forEach(a => { a.href = LINKS[a.dataset.link]; a.target = "_blank"; a.rel = "noopener"; });
$("star").href = SITE.web + "/330"; $("star").target = "_blank"; $("star").rel = "noopener";
const chipRow = (box, names, on, pick) => box.replaceChildren(...names.map(n => { const b = el("button", "", n); b.type = "button"; b.setAttribute("aria-pressed", n === on); b.onclick = () => pick(n); return b; }));

/* ---------- हवा महल (पहली स्क्रीन) ---------- */
const jh = (x, y, w, h, lit) => {                      // एक झरोखा: गुंबद, छज्जा, मेहराब
  const c = x + w / 2, d = w * .42, aw = w * .3, ax = c - aw / 2, ay = y + h * .4;
  return `<path d="M${x + 5} ${y}q${w * .06} ${-d} ${w / 2 - 5} ${-d}t${w / 2 - 5} ${d}z" fill="#e9876d"/><path d="M${c} ${y - d}q${w * .4} 0 ${w / 2 - 5} ${d}h${-w * .24}q0-${d * .7}-${w * .26 - 5}-${d}z" fill="#c9594a"/>
  <path d="M${c - 2.500} ${y - d - 14}h5v16h-5z" fill="#ffc83d"/><circle cx="${c}" cy="${y - d - 15}" r="4.500" fill="#ffc83d"/>
  <rect x="${x + 4}" y="${y}" width="${w - 8}" height="${h}" fill="#e07a62"/><rect x="${x + w * .72}" y="${y}" width="${w * .28 - 4}" height="${h}" fill="#c9594a"/>
  <rect x="${x}" y="${y - 2}" width="${w}" height="9" fill="#ffe9d8"/><rect x="${x + 2}" y="${y + h - 14}" width="${w - 4}" height="7" fill="#ffe9d8"/>
  <path d="M${ax} ${y + h - 20}V${ay}q0-${aw * .55} ${aw / 2}-${aw * .75}q${aw / 2} ${aw * .2} ${aw / 2} ${aw * .75}V${y + h - 20}z" fill="${lit ? "#ffd86b" : "#7a1c22"}" stroke="#ffe9d8" stroke-width="3"/>
  ${[.12, .76].map(k => `<path d="M${x + w * k} ${y + h - 24}v${-h * .32}q${w * .06}-${w * .1} ${w * .12} 0v${h * .32}z" fill="#8c2a2a"/>`).join("")}`;
};
const rows = [[8, 660, 140], [8, 505, 155], [6, 365, 140], [4, 240, 125], [2, 128, 112]];
document.querySelector(".palace").innerHTML = `<svg viewBox="0 0 1000 800">${rows.slice().reverse().map(([n, y, h], k) => range(n).map(i => jh(500 - n * 58 + i * 116, y, 116, h, (i * 3 + k * 2) % 5 === 1)).join("")).join("")}</svg>`;

/* ---------- खिड़कियाँ ---------- */
const dlg = $("dlg"), inner = $("dlg-in");
const open = node => { inner.replaceChildren(node); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; };
const windowSvg = i => `<svg viewBox="0 0 160 214" aria-hidden="true"><path d="M10 62q6-46 70-46t70 46z" fill="#d9654f"/><path d="M80 16q64 0 70 46h-36q-4-34-34-46z" fill="#b8483d"/><path d="M78 2h4v16h-4z" fill="#8f1118"/><circle cx="80" cy="5" r="5" fill="#8f1118"/>
<rect x="6" y="62" width="148" height="152" fill="#b8483d"/><rect x="0" y="58" width="160" height="10" fill="#fff1e6"/><rect x="0" y="204" width="160" height="10" fill="#8f1118"/>
<path id="a" d="M42 158V106q0-24 38-34q38 10 38 34v52z" fill="#ffd86b"/><path d="M71 104l24 14-24 14z" fill="#8f1118"/>
<path class="lid l" d="M42 158V106q0-24 38-34v86z" fill="${i % 2 ? "#17637d" : "#8f1118"}"/><path class="lid r" d="M118 158V106q0-24-38-34v86z" fill="${i % 2 ? "#124f66" : "#73090f"}"/>
<path d="M42 158V106q0-24 38-34q38 10 38 34v52z" fill="none" stroke="#fff1e6" stroke-width="4"/><path d="M16 150v-40q8-14 16 0v40zM128 150v-40q8-14 16 0v40z" fill="#8c2a2a"/></svg>`.replace(' id="a"', "");
const breaks = new Set([3, 7, 12]);
WINDOWS.forEach(([name, vid, by], i) => {
  if (breaks.has(i)) $("wins").append(el("i", "brk"));
  const b = el("button", "win"); b.type = "button"; b.innerHTML = windowSvg(i); b.append(el("span", "", name));
  const u = "https://www.youtube.com/watch?v=" + vid;
  b.onclick = () => open(postFull({ type: by, title: name, video: u, body: "" }, u));
  $("wins").append(b);
});

/* ---------- नेमप्लेट ---------- */
let exam = EXAMS[0];
const cv = $("cv"), g = cv.getContext("2d"), mark = new Image();
const fit = (text, font, size, max) => { do { g.font = font.replace("$", size); size -= 2; } while (g.measureText(text).width > max && size > 24); };
const box = (x, y, w, h, r, f) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); };
const paint = () => {
  const nm = $("nm").value.trim() || "आपका नाम";
  box(0, 0, 1200, 1200, 0, "#b8483d"); box(70, 60, 1060, 1140, [530, 530, 0, 0], "#ffe9d8"); box(100, 92, 1000, 1108, [500, 500, 0, 0], "#124f66");
  g.save(); g.beginPath(); g.roundRect(100, 92, 1000, 1108, [500, 500, 0, 0]); g.clip();
  for (const x of [130, 620]) { box(x, 60, 450, 1200, 10, "#1b7390"); for (const y of [150, 800]) { box(x + 50, y, 350, 330, 14, "#124f66"); box(x + 66, y + 16, 318, 298, 10, "#2488a6"); } }
  box(592, 60, 16, 1200, 0, "#0d3d50");
  for (const y of [200, 740, 1160]) for (let x = 170; x < 1080; x += 72) { g.beginPath(); g.arc(x, y - 72, 11, 0, 7); g.fillStyle = "#ffc83d"; g.fill(); }
  g.restore();
  box(152, 412, 908, 336, 26, "#0009"); const m = g.createLinearGradient(140, 400, 1060, 740); m.addColorStop(0, "#f9dc86"); m.addColorStop(.5, "#d79a2b"); m.addColorStop(1, "#f7d67a");
  box(140, 396, 920, 336, 26, m); g.lineWidth = 6; g.strokeStyle = "#6b3a08"; g.beginPath(); g.roundRect(162, 418, 876, 292, 16); g.stroke();
  for (const [x, y] of [[190, 446], [1010, 446], [190, 682], [1010, 682]]) { g.beginPath(); g.arc(x, y, 11, 0, 7); g.fillStyle = "#6b3a08"; g.fill(); }
  g.fillStyle = "#3b0508"; g.textAlign = "center"; g.textBaseline = "alphabetic";
  fit(nm, '$px "Rozha One",Hind,serif', 128, 780); g.fillText(nm, 600, 578);
  fit(exam.post, "700 $px Hind,sans-serif", 58, 760); g.fillText(exam.post, 600, 666);
  box(330, 1040, 540, 118, 59, "#fff"); if (mark.complete && mark.naturalWidth) g.drawImage(mark, 352, 1050, 98, 98);
  g.fillStyle = "#8f1118"; g.font = '46px "Rozha One",serif'; g.fillText("Booster Academy", 655, 1114);
  cv.setAttribute("aria-label", `नेमप्लेट: ${nm}, ${exam.post}`);
};
const plate = () => {
  chipRow($("chips"), EXAMS.map(e => e.name), exam.name, n => { exam = EXAMS.find(e => e.name === n); plate(); $("chips").querySelector("[aria-pressed=true]").focus({ preventScroll: true }); });
  const line = (t, h, x) => { const a = link("", "", h); a.append(el("span", "", t), el("span", "", x)); return a; };
  const cs = COURSES.filter(c => c.exam.split(", ").includes(exam.name));
  $("route").replaceChildren(line(exam.free, "https://www.youtube.com/playlist?list=" + exam.list, "फ्री"), ...(cs.length ? cs.map(c => line(c.name, `${SITE.web}/${c.id}`, rs(c.price))) : [line(exam.name + " के बैच देखें", SITE.web, "ऐप में")]));
  paint();
};
$("nm").oninput = paint; mark.onload = paint; mark.src = "img/mark.png"; plate();
Promise.all(['60px "Rozha One"', "700 40px Hind"].map(f => document.fonts.load(f, "अ A"))).then(paint, () => {});
const file = () => new Promise(ok => cv.toBlob(b => ok(new File([b], "nameplate.png", { type: "image/png" }))));
$("save").onclick = async () => { const a = el("a"), u = URL.createObjectURL(await file()); a.href = u; a.download = "meri-nameplate.png"; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); };
if (navigator.canShare && navigator.canShare({ files: [new File([""], "a.png", { type: "image/png" })] })) {
  $("share").hidden = false;
  $("share").onclick = async () => { try { await navigator.share({ files: [await file()], text: "मेरी नेमप्लेट तैयार है। अपनी बनाइए: " + home }); } catch {} };
}

/* ---------- बैच, टीम, नए वीडियो ---------- */
$("courses").replaceChildren(...COURSES.map(c => { const a = link("course", "", `${SITE.web}/${c.id}`), e = el("em", "", rs(c.price)); if (c.mrp) e.append(el("s", "", rs(c.mrp))); a.append(el("b", "", c.name), el("span", "", c.exam), e); return a; }));
$("faces").replaceChildren(...[["rituraj", "डॉ. ऋतुराज सर", "इतिहास"], ["pushpa", "डॉ. पुष्पा मैम", "नीतिशास्त्र"], ["rathore", "डॉ. राजेंद्र राठौड़ सर", "भूगोल"], ["shyam", "डॉ. श्याम जांगिड़ सर", "विज्ञान एवं प्रौद्योगिकी"], ["gajendra", "गजेंद्र कविया सर", "राजस्थान कला एवं संस्कृति"], ["sandeep", "संदीप शर्मा सर", "सामान्य विज्ञान"]].map(([i, n, s]) => { const f = el("figure"), d = el("div"), m = el("img"), c = el("figcaption"); m.src = `img/${i}.webp`; m.alt = ""; m.loading = "lazy"; d.append(m); c.append(el("b", "", n), s); f.append(d, c); return f; }));
$("up").src = "https://www.youtube-nocookie.com/embed/videoseries?list=" + SITE.uploads;

/* ---------- पोस्ट ---------- */
let posts = [], type = "सभी";
const draw = () => {
  chipRow($("filters"), ["सभी", ...new Set(posts.map(x => x.type))], type, n => { type = n; draw(); });
  const q = $("q").value.trim().toLowerCase(), hit = posts.filter(x => (type === "सभी" || x.type === type) && (x.title + " " + x.body).toLowerCase().includes(q));
  $("list").replaceChildren(...(hit.length ? hit.map(x => { const c = postCard(x); c.onclick = () => { location.hash = "post=" + x.id; }; return c; }) : [el("p", "", posts.length ? "इस खोज से कोई पोस्ट नहीं मिली।" : "अभी कोई पोस्ट नहीं है।")]));
};
const route = () => { const m = location.hash.match(/^#post=(.+)$/), x = m && posts.find(y => y.id === decodeURIComponent(m[1])); if (x) open(postFull(x, home + "#post=" + x.id)); };
$("q").oninput = draw; addEventListener("hashchange", route);
dlg.querySelector(".x").onclick = () => dlg.close();
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
dlg.onclose = () => { inner.replaceChildren(); if (location.hash.startsWith("#post=")) history.replaceState(null, "", home); };
fetch("data/posts.json?t=" + Date.now()).then(x => { if (!x.ok) throw 0; return x.json(); }).then(d => { posts = d; draw(); route(); })
  .catch(() => $("list").replaceChildren(el("p", "", "पोस्ट लोड नहीं हुईं। पेज दोबारा खोलें।")));
}
