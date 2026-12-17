/* ==========================================================================
   Python Programming Concepts: shared slide viewer for every session page.
   Each session page defines `const SLIDES = [...]` before loading this file,
   and sets <body data-session="N" data-total="10">.
   ========================================================================== */
(function(){
  "use strict";

  const SESSION = parseInt(document.body.dataset.session, 10) || 1;
  const TOTAL_SESSIONS = parseInt(document.body.dataset.total, 10) || 10;
  const slides = (typeof SLIDES !== "undefined") ? SLIDES : [];
  const N = slides.length;
  let current = 0;
  const seen = new Set();

  const $ = (id) => document.getElementById(id);
  const viewport = $("slideViewport");
  const listEl = $("slideList");
  const countLabel = $("countLabel");
  const prevBtn = $("prevBtn");
  const nextBtn = $("nextBtn");
  const bar = $("progressBar");
  const sidebar = $("sidebar");
  const menuBtn = $("menuBtn");
  const backdrop = $("backdrop");
  const presentBtn = $("presentBtn");

  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  /* ---------- Python syntax highlighting ---------- */
  const KW = new Set("and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
  const BOOL = new Set(["True", "False", "None"]);
  const BI = new Set("print input int float str len range list tuple set dict type round sum max min abs sorted bool enumerate zip open format isinstance reversed map filter".split(" "));
  const TOKEN = /(#[^\n]*)|([rRfFbBuU]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;

  function highlight(src){
    let out = "", last = 0, m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(src))){
      out += esc(src.slice(last, m.index));
      const t = m[0];
      if (m[1]) out += `<span class="c-com">${esc(t)}</span>`;
      else if (m[2]) out += `<span class="c-str">${esc(t)}</span>`;
      else if (m[3]) out += `<span class="c-num">${t}</span>`;
      else if (BOOL.has(t)) out += `<span class="c-bool">${t}</span>`;
      else if (KW.has(t)) out += `<span class="c-kw">${t}</span>`;
      else if (BI.has(t) || src[TOKEN.lastIndex] === "(") out += `<span class="c-fn">${t}</span>`;
      else out += t;
      last = TOKEN.lastIndex;
    }
    out += esc(src.slice(last));
    // Wrap each line so CSS can add line numbers. Spans never cross lines
    // except triple-quoted strings, which we close and reopen per line.
    const lines = out.split("\n");
    let open = null;
    return lines.map((line) => {
      let l = (open ? open : "") + line;
      const opens = (l.match(/<span[^>]*>/g) || []);
      const closes = (l.match(/<\/span>/g) || []).length;
      if (opens.length > closes){ open = opens[opens.length - 1]; l += "</span>"; } else open = null;
      return `<span class="ln">${l || " "}</span>`;
    }).join("");
  }

  function enhanceCode(root){
    root.querySelectorAll(".code-block").forEach((block) => {
      const pre = block.querySelector("pre");
      const label = block.querySelector(".code-label");
      if (!pre) return;
      const raw = pre.textContent.replace(/^\n+|\s+$/g, "");
      pre.innerHTML = highlight(raw);
      if (label && !label.querySelector(".copy-btn")){
        label.innerHTML = `<span class="lbl">${label.innerHTML}</span>`;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "copy-btn";
        btn.textContent = "Copy";
        btn.addEventListener("click", () => {
          const done = () => { btn.textContent = "Copied ✓"; btn.classList.add("copied");
            setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("copied"); }, 1600); };
          if (navigator.clipboard) navigator.clipboard.writeText(raw).then(done, () => {});
        });
        label.appendChild(btn);
      }
    });
  }

  /* ---------- Build one slide ---------- */
  function slideHTML(i, animate, dir){
    const s = slides[i];
    const isTitle = s.html.indexOf('class="title-slide"') !== -1;
    const cls = ["slide", isTitle ? "is-title" : "", animate ? "enter" : "", dir < 0 ? "back" : ""].join(" ").trim();
    const head = isTitle ? "" :
      `<div class="slide-head"><span class="chip">${esc(s.section || "")}</span>` +
      `<span class="slide-no">Slide <b>${pad(i + 1)}</b> / ${pad(N)}</span></div>`;
    return `<article class="${cls}" aria-label="Slide ${i + 1} of ${N}: ${esc(s.title)}">${head}${s.html}</article>`;
  }

  function decorate(root){
    root.querySelectorAll(".title-slide").forEach((t) => {
      t.setAttribute("data-num", pad(SESSION));
      if (!t.querySelector(".ts-hint")){
        t.insertAdjacentHTML("beforeend",
          `<div class="ts-hint"><kbd>←</kbd><kbd>→</kbd> to move between slides &nbsp;·&nbsp; <kbd>F</kbd> for presentation mode</div>`);
      }
    });
    enhanceCode(root);
    if (window.Flowchart) window.Flowchart.renderAll(root);
    if (window.Devices) window.Devices.renderAll(root);
  }

  /* ---------- Sidebar slide list, grouped by section ---------- */
  function buildList(){
    let html = "", section = null;
    slides.forEach((s, i) => {
      if (s.section !== section){
        if (section !== null) html += "</ol></div>";
        section = s.section;
        html += `<div class="slide-group"><div class="sg-title">${esc(section || "")}</div><ol class="slide-list">`;
      }
      html += `<li data-i="${i}" tabindex="0"><span class="sn">${i + 1}</span><span>${esc(s.title)}</span></li>`;
    });
    if (section !== null) html += "</ol></div>";
    listEl.innerHTML = html;
    const countEl = document.querySelector(".side-label small");
    if (countEl) countEl.textContent = `${N} slides`;
    listEl.querySelectorAll("li").forEach((li) => {
      const go = () => { goTo(parseInt(li.dataset.i, 10)); closeMenu(); };
      li.addEventListener("click", go);
      li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); go(); } });
    });
  }

  /* ---------- Where "Next" goes after the last slide ---------- */
  function finishTarget(){
    if (SESSION < TOTAL_SESSIONS) return { href: `session${SESSION + 1}.html`, text: `Session ${SESSION + 1}` };
    return { href: "index.html", text: "Course Home" };
  }

  /* ---------- Render ---------- */
  function render(animate, dir){
    if (!N) return;
    viewport.innerHTML = slideHTML(current, animate, dir);
    decorate(viewport);
    seen.add(current);
    // Reaching the last slide counts as finishing this session (earns XP, see js/account.js).
    if (current === N - 1) document.dispatchEvent(new CustomEvent("ppc:slides-done", { detail: { session: SESSION } }));

    countLabel.innerHTML = `Slide <b>${current + 1}</b> of ${N}`;
    bar.style.width = `${((current + 1) / N) * 100}%`;
    prevBtn.disabled = current === 0;

    const last = current === N - 1;
    nextBtn.classList.toggle("finish", last);
    nextBtn.innerHTML = last
      ? `<span class="lbl">Next: ${finishTarget().text}</span> →`
      : `<span class="lbl">Next</span> →`;

    listEl.querySelectorAll("li").forEach((li) => {
      const i = parseInt(li.dataset.i, 10);
      li.classList.toggle("active", i === current);
      li.classList.toggle("seen", seen.has(i) && i !== current);
      if (i === current) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    const active = listEl.querySelector("li.active");
    if (active) active.scrollIntoView({ block: "nearest" });

    viewport.scrollTop = 0;
    if (history.replaceState) history.replaceState(null, "", `#slide-${current + 1}`);
    document.title = document.title.replace(/^(\(\d+\/\d+\) )?/, `(${current + 1}/${N}) `);
  }

  function goTo(i){
    if (i < 0 || i >= N || i === current) return;
    const dir = i > current ? 1 : -1;
    current = i;
    render(true, dir);
  }
  function next(){
    if (current < N - 1) goTo(current + 1);
    else location.href = finishTarget().href;
  }
  function prev(){ goTo(current - 1); }

  /* ---------- Mobile menu ---------- */
  function openMenu(){ sidebar.classList.add("open"); menuBtn.setAttribute("aria-expanded", "true"); }
  function closeMenu(){ sidebar.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", () => sidebar.classList.contains("open") ? closeMenu() : openMenu());
  backdrop.addEventListener("click", closeMenu);

  /* ---------- Presentation mode ---------- */
  function togglePresent(){
    const on = !document.body.classList.contains("present");
    document.body.classList.toggle("present", on);
    presentBtn.setAttribute("aria-pressed", String(on));
    const el = document.documentElement;
    if (on && el.requestFullscreen && !document.fullscreenElement) el.requestFullscreen().catch(() => {});
    if (!on && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  }
  presentBtn.addEventListener("click", togglePresent);
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && document.body.classList.contains("present")){
      document.body.classList.remove("present");
      presentBtn.setAttribute("aria-pressed", "false");
    }
  });

  /* ---------- Controls & keyboard ---------- */
  prevBtn.addEventListener("click", prev);
  nextBtn.addEventListener("click", next);
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    switch (e.key){
      case "ArrowRight": case "PageDown": e.preventDefault(); if (current < N - 1) goTo(current + 1); break;
      case "ArrowLeft": case "PageUp": e.preventDefault(); prev(); break;
      case "Home": e.preventDefault(); goTo(0); break;
      case "End": e.preventDefault(); goTo(N - 1); break;
      case "f": case "F": togglePresent(); break;
      case "Escape": closeMenu(); break;
    }
  });

  /* ---------- Simple swipe on touch screens ---------- */
  let tx = null, ty = null;
  viewport.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  viewport.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5){ dx < 0 ? (current < N - 1 && goTo(current + 1)) : prev(); }
    tx = ty = null;
  });

  /* ---------- Quiz ticks in the session list (passed quizzes, from the student's account) ---------- */
  function markTicks(snap){
    document.querySelectorAll("ul.session-list a[data-s]").forEach((a) => {
      const old = a.querySelector(".done"); if (old) old.remove();
      const r = snap && snap.stats && snap.stats.results[a.dataset.s];
      if (r && r.attempts){
        const tick = document.createElement("span");
        tick.className = "done"; tick.textContent = "✓"; tick.title = r.passed ? "Quiz passed" : "Quiz attempted";
        a.appendChild(tick);
      }
    });
  }
  if (window.PPC) window.PPC.onChange(markTicks);

  /* ---------- Print every slide, not just the current one ---------- */
  window.addEventListener("beforeprint", () => {
    viewport.innerHTML = slides.map((_, i) => slideHTML(i, false, 0)).join("");
    decorate(viewport);
  });
  window.addEventListener("afterprint", () => render(false, 0));

  /* ---------- Start (supports links like session3.html#slide-7) ---------- */
  const m = location.hash.match(/^#slide-(\d+)$/);
  if (m){ const i = parseInt(m[1], 10) - 1; if (i >= 0 && i < N) current = i; }
  buildList();
  render(false, 0);
})();
