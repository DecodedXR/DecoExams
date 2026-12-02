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
  <h4>Worked examples</h4><div class="refresh"><p class="thint">Try each example on paper first. Then reveal one step at a time and compare. Each step says what to do and why.</p>${T.ex.map((e, i) => `<div class="wex" data-k="${k}" data-i="${i}"><p class="wq"><b>Example ${i + 1} · ${e.t}</b><br>${e.q}</p><ol class="wsteps"></ol><div class="wbtns"><button class="btn wnext">Show step 1 of ${e.steps.length}</button><button class="btn ghost wall">Show all steps</button></div></div>`).join("")}</div>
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
