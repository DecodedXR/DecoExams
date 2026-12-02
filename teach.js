/* Step-by-step lessons shared by the exam labs.
   A course's lessons.js sets window.TEACH = { topicKey: { words, method, ex, traps } }:
     words  [[term, plain meaning], ...]
     method ["step", ...]                      the recipe, in order
     ex     [{t: title, q: problem, steps: [[what to do, the detail and why], ...], a: answer}, ...]
     traps  ["mistake and how to avoid it", ...]
   A page calls teachHTML(k, "words") and teachHTML(k, "rest") inside its lesson template.
   Steps are added to the DOM only when revealed, so MathJax never typesets hidden math. */
function teachHTML(k, part) {
  const T = window.TEACH && TEACH[k];
  if (!T) return "";
  if (part === "words") return T.words ? `<h4>Words and symbols</h4><div class="refresh"><dl class="twords">${T.words.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></div>` : "";
  return `<h4>How to do it</h4><div class="refresh"><ol class="tmethod">${T.method.map(s => `<li>${s}</li>`).join("")}</ol></div>
  <h4>Worked examples</h4><div class="refresh"><p class="thint">Try each example on paper first. Then reveal one step at a time and compare. Each step says what to do and why.</p>${T.ex.map((e, i) => `<div class="wex" data-k="${k}" data-i="${i}"><p class="wq"><b>Example ${i + 1} · ${e.t}</b><br>${e.q}</p>${e.fig ? figSVG(e.fig) : ""}<ol class="wsteps"></ol><div class="wbtns"><button class="btn wnext">Show step 1 of ${e.steps.length}</button><button class="btn ghost wall">Show all steps</button></div></div>`).join("")}</div>
  <h4>Mistakes that cost points</h4><div class="refresh"><ul class="ttraps">${T.traps.map(s => `<li>${s}</li>`).join("")}</ul></div>`;
}
document.addEventListener("click", ev => {
  const b = ev.target.closest(".wex .wnext, .wex .wall");
  if (!b) return;
  const w = b.closest(".wex"), E = TEACH[w.dataset.k].ex[+w.dataset.i], ol = w.querySelector(".wsteps"), nx = w.querySelector(".wnext");
  const math = el => (typeof typeset === "function" ? typeset(el) : window.MathJax && MathJax.typesetPromise && MathJax.typesetPromise([el]));
  if (ol.children.length === E.steps.length + 1) {          // finished: start over
    ol.innerHTML = ""; nx.textContent = `Show step 1 of ${E.steps.length}`; w.querySelector(".wall").hidden = false; return;
  }
  const one = () => {
    const n = ol.children.length, li = document.createElement("li");
    if (n < E.steps.length) { const [d, why] = E.steps[n]; li.innerHTML = `<b>${d}</b>${why ? `<span>${why}</span>` : ""}`; }
    else { li.className = "wans"; li.innerHTML = `<b>Answer:</b> ${E.a}`; }
    ol.appendChild(li); math(li);
  };
  if (b.classList.contains("wall")) while (ol.children.length <= E.steps.length) one(); else one();
  const n = ol.children.length, done = n === E.steps.length + 1;
  nx.textContent = done ? "Hide the steps and try again" : n === E.steps.length ? "Show the answer" : `Show step ${n + 1} of ${E.steps.length}`;
  w.querySelector(".wall").hidden = done;
});

/* ---------- figures: plain SVG, colours from site.css variables ----------
   e.fig (or an array of them) is one of:
   {c:[...], w, h, cap}  circuit on a grid (1 unit = 60 px, y down). Two-terminal parts [type, x1,y1, x2,y2, label]:
       R resistor, V voltage source (+ at the 2nd point), I current source (arrow toward the 2nd point),
       J dependent current source, C capacitor, L inductor, D diode (anode at the 1st point), S switch,
       E generic element (+ at the 1st point), W wire, K transformer core, A current arrow on a wire.
       Points: [N|o|G|T, x, y, label] dot, open terminal, ground, text. [M, gx, gy] n-MOSFET with gate at (gx,gy).
   {x:[a,b], y:[c,d], ...plot}  2D plot in math coordinates, equal scale unless eq:false.
       shade:[{lo,hi,a,b}|{poly}|{r1,r2,t1,t2}], curves:[{f,a,b}|{p,a,b}] (+c:"hi"|"mut", d:dash, arr),
       vecs:[[x,y,dx,dy,label]], pts:[[x,y,label,dx,dy]], text:[[x,y,s]], field:{f,step,scale}, ax:["x","y"]
   {d3:{...}}  3D sketch: polys, curves:[{p,a,b}], segs, pts:[[x,y,z,label]], axes length ax. */
const SVGF = (a, b) => `${a.toFixed(1)},${b.toFixed(1)}`;
function figSVG(f) {
  if (Array.isArray(f)) return `<div class="tfigs">${f.map(figSVG).join("")}</div>`;
  return `<figure class="tfig">${f.c ? circSVG(f) : f.d3 ? d3SVG(f.d3) : plotSVG(f)}${f.cap ? `<figcaption>${f.cap}</figcaption>` : ""}</figure>`;
}
function svgHead(w, h) { return `<svg viewBox="0 0 ${w.toFixed(0)} ${h.toFixed(0)}" width="${w.toFixed(0)}" role="img" aria-hidden="true">`; }
function arrowHead(a, b, s = 7) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, u = [dx / l, dy / l], n = [-u[1], u[0]];
  return `<polygon class="ah" points="${SVGF(...b)} ${SVGF(b[0] - u[0] * s + n[0] * s * .5, b[1] - u[1] * s + n[1] * s * .5)} ${SVGF(b[0] - u[0] * s - n[0] * s * .5, b[1] - u[1] * s - n[1] * s * .5)}"/>`;
}
function circSVG(f) {
  const S = 60, M = 34, P = (x, y) => [x * S + M + 56, y * S + M];
  const ln = (a, b, c = "") => `<line ${c} x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
  const tx = (p, s, a = "middle") => s ? `<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" text-anchor="${a}" dominant-baseline="middle">${s}</text>` : "";
  let o = "";
  for (const e of f.c) {
    const t = e[0];
    if ("NoGT".includes(t)) {
      const p = P(e[1], e[2]);
      if (t === "N") o += `<circle class="dot" cx="${p[0]}" cy="${p[1]}" r="3.5"/>` + tx([p[0] + 7, p[1] - 11], e[3], "start");
      if (t === "o") o += `<circle class="open" cx="${p[0]}" cy="${p[1]}" r="4.5"/>` + tx([p[0] + 10, p[1]], e[3], "start");
      if (t === "G") o += ln(p, [p[0], p[1] + 10]) + [11, 7, 3].map((w, i) => ln([p[0] - w, p[1] + 10 + i * 4], [p[0] + w, p[1] + 10 + i * 4])).join("");
      if (t === "T") o += tx(p, e[3]);
      continue;
    }
    if (t === "M") {
      const [x, y] = P(e[1], e[2]);
      o += ln([x, y], [x + 28, y]) + ln([x + 28, y - 18], [x + 28, y + 18]) + ln([x + 35, y - 22], [x + 35, y + 22])
        + `<polyline points="${SVGF(x + 35, y - 14)} ${SVGF(x + 60, y - 14)} ${SVGF(x + 60, y - 60)}"/>`
        + `<polyline points="${SVGF(x + 35, y + 14)} ${SVGF(x + 60, y + 14)} ${SVGF(x + 60, y + 60)}"/>` + arrowHead([x + 40, y + 14], [x + 52, y + 14])
        + tx([x + 68, y - 34], "D", "start") + tx([x + 8, y - 10], "G") + tx([x + 68, y + 34], "S", "start");
      continue;
    }
    const A = P(e[1], e[2]), B = P(e[3], e[4]), dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy), u = [dx / l, dy / l], n = [-u[1], u[0]];
    const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], pt = (s, q) => [m[0] + u[0] * s + n[0] * q, m[1] + u[1] * s + n[1] * q];
    const h = { R: 20, V: 17, I: 17, J: 18, C: 5, L: 20, D: 9, S: 13, E: 16 }[t] || 0;
    if (t === "K") { o += ln(A, B, 'class="core"'); continue; }
    if (t === "A") { o += arrowHead(pt(-6, 0), pt(6, 0), 9); }
    else o += ln(A, pt(-h, 0)) + ln(pt(h, 0), B);
    const poly = (ps, c = "") => `<polyline ${c} points="${ps.map(p => SVGF(...p)).join(" ")}"/>`;
    if (t === "R") o += poly([pt(-20, 0), ...[1, 2, 3, 4, 5].map(i => pt(-20 + i * 40 / 6, i % 2 ? 7 : -7)), pt(20, 0)]);
    if (t === "V" || t === "I") o += `<circle cx="${m[0]}" cy="${m[1]}" r="17"/>`;
    if (t === "V") o += tx(pt(8, 0), "+") + tx(pt(-8, 0), "−");
    if (t === "I") o += ln(pt(-10, 0), pt(6, 0)) + arrowHead(pt(0, 0), pt(11, 0));
    if (t === "J") o += poly([pt(-18, 0), pt(0, 14), pt(18, 0), pt(0, -14), pt(-18, 0)]) + ln(pt(-9, 0), pt(5, 0)) + arrowHead(pt(0, 0), pt(10, 0));
    if (t === "C") o += ln(pt(-5, -13), pt(-5, 13)) + ln(pt(5, -13), pt(5, 13));
    if (t === "L") o += `<path d="M${SVGF(...pt(-20, 0))}${[0, 1, 2, 3].map(i => ` Q${SVGF(...pt(-15 + 10 * i, -14))} ${SVGF(...pt(-10 + 10 * i, 0))}`).join("")}"/>`;
    if (t === "D") o += `<polygon class="fillk" points="${[pt(-9, -10), pt(-9, 10), pt(9, 0)].map(p => SVGF(...p)).join(" ")}"/>` + ln(pt(9, -10), pt(9, 10));
    if (t === "S") o += `<circle class="dot" cx="${pt(-13, 0)[0]}" cy="${pt(-13, 0)[1]}" r="2.5"/><circle class="dot" cx="${pt(13, 0)[0]}" cy="${pt(13, 0)[1]}" r="2.5"/>` + ln(pt(-13, 0), pt(10, -14));
    let side = Math.abs(n[0]) > .5 ? (n[0] < 0 ? -1 : 1) : (n[1] > 0 ? -1 : 1), lab = e[5] || "";
    if (lab[0] === "<") { side = -side; lab = lab.slice(1); }
    if (t === "E") o += poly([pt(-16, -10), pt(16, -10), pt(16, 10), pt(-16, 10), pt(-16, -10)]) + tx(pt(-24, -side * 13), "+") + tx(pt(24, -side * 13), "−");
    if (lab) { const off = h ? (t === "C" || t === "D" ? 20 : 27) : 13, p = pt(0, side * off), vert = Math.abs(n[0]) > .5;
      o += tx(vert ? [p[0] + (p[0] > m[0] ? -4 : 4), p[1]] : p, lab, vert ? (p[0] > m[0] ? "start" : "end") : "middle"); }
  }
  return svgHead(f.w * S + 2 * M + 116, f.h * S + 2 * M) + `<g class="circ">${o}</g></svg>`;
}
/* shared 2D emitter: prims in math coords (y up) mapped into a box */
function emit(prims, x0, x1, y0, y1, sx, sy, pad = 30) {
  const X = x => pad + (x - x0) * sx, Y = y => pad + (y1 - y) * sy, P = p => [X(p[0]), Y(p[1])];
  let o = "";
  for (const q of prims) {
    if (q.F) o += `<polygon class="${q.c || "sh"}" points="${q.F.map(p => SVGF(...P(p))).join(" ")}"/>`;
    if (q.L) { const ps = q.L.map(P); o += `<polyline class="${q.c || ""}" ${q.d ? 'stroke-dasharray="5 4"' : ""} points="${ps.map(p => SVGF(...p)).join(" ")}"/>`;
      if (q.arr && ps.length > 1) o += arrowHead(ps[ps.length - 2], ps[ps.length - 1], q.as || 8).replace('class="ah"', `class="ah ${q.c || ""}"`); }
    if (q.P) { const p = P(q.P); o += `<circle class="${q.open ? "open" : "dot"}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5"/>`;
      if (q.t) o += `<text x="${(p[0] + (q.dx ?? 7)).toFixed(1)}" y="${(p[1] + (q.dy ?? -9)).toFixed(1)}" text-anchor="${q.a || "start"}">${q.t}</text>`; }
    if (q.T) { const p = P(q.T); o += `<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" text-anchor="${q.a || "middle"}" dominant-baseline="middle">${q.t}</text>`; }
  }
  return svgHead((x1 - x0) * sx + 2 * pad, (y1 - y0) * sy + 2 * pad) + `<g class="plot">${o}</g></svg>`;
}
const samp = (g, a, b, n = 90) => Array.from({ length: n + 1 }, (_, i) => g(a + (b - a) * i / n));
function plotSVG(f) {
  const [x0, x1] = f.x, [y0, y1] = f.y, W = f.W || 300, sx = W / (x1 - x0), sy = f.eq === false ? (f.H || 200) / (y1 - y0) : sx, pr = [];
  for (const s of f.shade || []) {
    if (s.poly) pr.push({ F: s.poly, c: s.c });
    else if (s.r2 != null) { const t1 = s.t1 ?? 0, t2 = s.t2 ?? 2 * Math.PI, r1 = s.r1 || 0;
      pr.push({ F: [...samp(t => [s.r2 * Math.cos(t), s.r2 * Math.sin(t)], t1, t2), ...samp(t => [r1 * Math.cos(t), r1 * Math.sin(t)], t2, t1)], c: s.c }); }
    else pr.push({ F: [...samp(x => [x, s.lo(x)], s.a, s.b), ...samp(x => [x, s.hi(x)], s.b, s.a)], c: s.c });
  }
  const ax = f.ax || ["x", "y"];
  const labs = [];
  if (y0 <= 0 && y1 >= 0) pr.push({ L: [[x0, 0], [x1, 0]], c: "axis", arr: 1, as: 6 }), labs.push({ T: [x1 - (x1 - x0) * .02, (y1 - y0) * .06], t: ax[0], a: "end" });
  if (x0 <= 0 && x1 >= 0) pr.push({ L: [[0, y0], [0, y1]], c: "axis", arr: 1, as: 6 }), labs.push({ T: [(x1 - x0) * .04, y1 - (y1 - y0) * .03], t: ax[1], a: "start" });
  for (const [x, t] of f.tx || []) pr.push({ L: [[x, -(y1 - y0) * .015], [x, (y1 - y0) * .015]], c: "axis" }, { T: [x, -(y1 - y0) * .07], t: t });
  for (const [y, t] of f.ty || []) pr.push({ L: [[-(x1 - x0) * .015, y], [(x1 - x0) * .015, y]], c: "axis" }, { T: [-(x1 - x0) * .03, y], t: t, a: "end" });
  if (f.field) { const { f: F, step = 1, scale = .3 } = f.field;
    for (let x = x0 + step / 2; x < x1; x += step) for (let y = y0 + step / 2; y < y1; y += step) { const [u, v] = F(x, y); pr.push({ L: [[x, y], [x + u * scale, y + v * scale]], c: "mut", arr: 1, as: 5 }); } }
  for (const c of f.curves || []) pr.push({ L: c.p ? samp(c.p, c.a, c.b, c.n || 120) : samp(x => [x, c.f(x)], c.a, c.b, c.n || 120).filter(p => isFinite(p[1]) && p[1] >= y0 - 1 && p[1] <= y1 + 1), c: c.c || "ink", d: c.d, arr: c.arr });
  for (const [x, y, dx, dy, t] of f.vecs || []) pr.push({ L: [[x, y], [x + dx, y + dy]], c: "hi", arr: 1 }, ...(t ? [{ T: [x + dx * 1.08 + (dx >= 0 ? .04 : -.04) * (x1 - x0), y + dy * 1.08], t, a: dx >= 0 ? "start" : "end" }] : []));
  for (const [x, y, t, dx, dy] of f.pts || []) pr.push({ P: [x, y], t, dx, dy });
  for (const [x, y, t, a] of f.text || []) pr.push({ T: [x, y], t, a });
  return emit([...pr, ...labs], x0, x1, y0, y1, sx, sy);
}
function d3SVG(f) {
  const pj = ([x, y, z]) => [y - .5 * x, z - .38 * x], pr = [], A = f.ax ?? 1.3;
  if (A) [[A, 0, 0, "x"], [0, A, 0, "y"], [0, 0, A, "z"]].forEach(([x, y, z, t]) => pr.push({ L: [pj([0, 0, 0]), pj([x, y, z])], c: "axis", arr: 1, as: 6 }, { T: pj([x * 1.12, y * 1.12, z * 1.12]), t }));
  for (const p of f.polys || []) pr.push({ F: p.pts.map(pj), c: p.c || "sh" }, { L: [...p.pts, p.pts[0]].map(pj), c: "ink" });
  for (const c of f.curves || []) pr.push({ L: samp(c.p, c.a, c.b, c.n || 120).map(pj), c: c.c || "ink", d: c.d, arr: c.arr });
  for (const s of f.segs || []) pr.push({ L: s.pts.map(pj), c: s.c || "ink", d: s.d, arr: s.arr });
  for (const [x, y, z, t, dx, dy] of f.pts || []) pr.push({ P: pj([x, y, z]), t, dx, dy });
  const all = pr.flatMap(q => q.F || q.L || [q.P || q.T]);
  const xs = all.map(p => p[0]), ys = all.map(p => p[1]), m = .15;
  const x0 = Math.min(...xs) - m, x1 = Math.max(...xs) + m, y0 = Math.min(...ys) - m, y1 = Math.max(...ys) + m, s = (f.W || 260) / (x1 - x0);
  return emit(pr, x0, x1, y0, y1, s, s, 18);
}
