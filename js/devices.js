/* ==========================================================================
   Python Programming Concepts: hardware illustrations (flat SVG, 64 x 64)
   Use in slide HTML as:  <span class="dev-ico" data-dev="keyboard"></span>
   ========================================================================== */
(function(){
  "use strict";
  const D = "#2b3a55", M = "#5b6b85", L = "#c9d6ea", S = "#4fc3f7", A = "#ff8f00", G = "#2fd27d", W = "#ffffff";

  function keys(){
    let k = "";
    [[9, 23, 7], [11, 30, 7], [9, 37, 7]].forEach(([x0, y, n]) => {
      for (let i = 0; i < n; i++) k += `<rect x="${x0 + i * 6.6}" y="${y}" width="5" height="5" rx="1" fill="#e8eef7"/>`;
    });
    return k + `<rect x="19" y="43" width="26" height="2.5" rx="1" fill="#e8eef7"/>`;
  }
  function gear(){
    let t = "";
    for (let i = 0; i < 8; i++) t += `<rect x="28.5" y="6" width="7" height="10" rx="1.5" fill="${D}" transform="rotate(${i * 45} 32 32)"/>`;
    return t + `<circle cx="32" cy="32" r="17" fill="${D}"/><circle cx="32" cy="32" r="11" fill="${A}"/>` +
      `<text x="32" y="36.5" text-anchor="middle" font-family="Segoe UI,Arial" font-size="12" font-weight="900" fill="#1a1a1a">Py</text>`;
  }
  function pins(){
    let p = "";
    [20, 28, 36, 44].forEach((v) => {
      p += `<rect x="${v - 1.5}" y="6" width="3" height="8" fill="${M}"/><rect x="${v - 1.5}" y="50" width="3" height="8" fill="${M}"/>`;
      p += `<rect x="6" y="${v - 1.5}" width="8" height="3" fill="${M}"/><rect x="50" y="${v - 1.5}" width="8" height="3" fill="${M}"/>`;
    });
    return p;
  }
  function contacts(){
    let c = "";
    for (let x = 7; x < 58; x += 4) if (x < 29 || x > 34) c += `<rect x="${x}" y="40" width="2.2" height="6" fill="#ffc107"/>`;
    return c;
  }

  const ICONS = {
    keyboard: () => `<rect x="3" y="18" width="58" height="31" rx="5" fill="${D}"/>` + keys(),
    mouse: () => `<path d="M32 4c4 0 8 2 8 7" stroke="${D}" stroke-width="2.5" fill="none" stroke-linecap="round"/>` +
      `<path d="M32 13c-10 0-16 7-16 17v12c0 10 7 17 16 17s16-7 16-17V30c0-10-6-17-16-17z" fill="${D}"/>` +
      `<path d="M32 13v15M16.5 28h31" stroke="${M}" stroke-width="2"/><rect x="30" y="17" width="4" height="8" rx="2" fill="${A}"/>`,
    microphone: () => `<rect x="23" y="4" width="18" height="30" rx="9" fill="${D}"/>` +
      `<path d="M23 14h18M23 20h18M23 26h18" stroke="${M}" stroke-width="1.6"/>` +
      `<path d="M15 26v4a17 17 0 0 0 34 0v-4" fill="none" stroke="${M}" stroke-width="3.2" stroke-linecap="round"/>` +
      `<path d="M32 47v9M21 58h22" stroke="${D}" stroke-width="3.2" stroke-linecap="round"/>`,
    scanner: () => `<path d="M7 25L55 9l2 5L11 28z" fill="${M}"/><rect x="4" y="27" width="56" height="23" rx="4" fill="${D}"/>` +
      `<rect x="8" y="31" width="48" height="8" rx="1" fill="${S}"/><rect x="8" y="34" width="48" height="2" fill="${A}"/>` +
      `<circle cx="52" cy="44.5" r="2" fill="${G}"/><rect x="9" y="43" width="20" height="3" rx="1.5" fill="${M}"/>`,
    webcam: () => `<circle cx="32" cy="26" r="19" fill="${D}"/><circle cx="32" cy="26" r="11" fill="${M}"/>` +
      `<circle cx="32" cy="26" r="6" fill="#14213a"/><circle cx="34.5" cy="23.5" r="2" fill="${L}"/><circle cx="46" cy="13" r="2" fill="${G}"/>` +
      `<path d="M32 45v7" stroke="${D}" stroke-width="5"/><rect x="19" y="52" width="26" height="6" rx="3" fill="${D}"/>`,
    sensor: () => `<rect x="25" y="5" width="14" height="38" rx="7" fill="${D}"/><circle cx="32" cy="48" r="11" fill="${D}"/>` +
      `<rect x="30" y="14" width="4" height="32" rx="2" fill="#ef5350"/><circle cx="32" cy="48" r="6.5" fill="#ef5350"/>` +
      `<path d="M43 13h6M43 20h4M43 27h6M43 34h4" stroke="${M}" stroke-width="2.2" stroke-linecap="round"/>`,
    touchscreen: () => `<rect x="17" y="3" width="30" height="58" rx="6" fill="${D}"/><rect x="20.5" y="9" width="23" height="43" rx="1.5" fill="${S}"/>` +
      `<circle cx="32" cy="30" r="7" fill="none" stroke="${W}" stroke-width="2" opacity=".85"/><circle cx="32" cy="30" r="2.4" fill="${W}"/>` +
      `<rect x="28" y="55" width="8" height="2.5" rx="1.2" fill="${M}"/>`,
    monitor: () => `<rect x="3" y="7" width="58" height="39" rx="4" fill="${D}"/><rect x="7" y="11" width="50" height="31" rx="1.5" fill="${S}"/>` +
      `<path d="M12 18h18M12 24h28M12 30h22M12 36h14" stroke="${W}" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>` +
      `<rect x="28" y="46" width="8" height="8" fill="${M}"/><rect x="17" y="54" width="30" height="5" rx="2.5" fill="${D}"/>`,
    printer: () => `<rect x="18" y="5" width="28" height="17" fill="${W}" stroke="${L}" stroke-width="1.5"/>` +
      `<rect x="5" y="19" width="54" height="25" rx="5" fill="${D}"/><circle cx="51" cy="26" r="2.2" fill="${G}"/>` +
      `<rect x="13" y="35" width="38" height="4" rx="1" fill="#14213a"/>` +
      `<rect x="16" y="37" width="32" height="22" fill="${W}" stroke="${L}" stroke-width="1.5"/>` +
      `<path d="M21 44h22M21 49h22M21 54h14" stroke="#9fb0c8" stroke-width="2" stroke-linecap="round"/>`,
    speaker: () => `<rect x="15" y="3" width="34" height="58" rx="6" fill="${D}"/>` +
      `<circle cx="32" cy="17" r="7" fill="${M}"/><circle cx="32" cy="17" r="3" fill="${L}"/>` +
      `<circle cx="32" cy="41" r="13" fill="${M}"/><circle cx="32" cy="41" r="6" fill="${L}"/><circle cx="32" cy="41" r="2" fill="${D}"/>`,
    headphones: () => `<path d="M12 38v-6a20 20 0 0 1 40 0v6" fill="none" stroke="${D}" stroke-width="5" stroke-linecap="round"/>` +
      `<rect x="7" y="33" width="13" height="22" rx="5.5" fill="${D}"/><rect x="44" y="33" width="13" height="22" rx="5.5" fill="${D}"/>` +
      `<rect x="11.5" y="37" width="4.5" height="14" rx="2" fill="${A}"/><rect x="48" y="37" width="4.5" height="14" rx="2" fill="${A}"/>`,
    projector: () => `<path d="M13 31L1 15v32z" fill="#ffd54f" opacity=".55"/><rect x="7" y="22" width="52" height="24" rx="6" fill="${D}"/>` +
      `<circle cx="21" cy="34" r="8.5" fill="${M}"/><circle cx="21" cy="34" r="4.5" fill="${S}"/>` +
      `<path d="M36 29h17M36 34h17M36 39h17" stroke="${M}" stroke-width="2.2" stroke-linecap="round"/>` +
      `<rect x="13" y="46" width="6" height="4" rx="1" fill="${M}"/><rect x="47" y="46" width="6" height="4" rx="1" fill="${M}"/>`,
    cpu: () => pins() + `<rect x="13" y="13" width="38" height="38" rx="4" fill="${D}"/><rect x="21" y="21" width="22" height="22" rx="2" fill="${A}"/>` +
      `<text x="32" y="35.5" text-anchor="middle" font-family="Segoe UI,Arial" font-size="9" font-weight="900" fill="#1a1a1a">CPU</text>`,
    ram: () => `<rect x="3" y="19" width="58" height="22" rx="2" fill="#00838f"/>` +
      [8, 21, 35, 48].map((x) => `<rect x="${x}" y="23" width="9" height="11" rx="1" fill="#14213a"/>`).join("") + contacts(),
    storage: () => `<rect x="8" y="5" width="48" height="54" rx="5" fill="${D}"/><circle cx="32" cy="27" r="16" fill="${L}"/>` +
      `<circle cx="32" cy="27" r="9" fill="none" stroke="#aebcd3" stroke-width="1"/><circle cx="32" cy="27" r="3.2" fill="${D}"/>` +
      `<path d="M48 51L37 33" stroke="${A}" stroke-width="3.2" stroke-linecap="round"/><circle cx="48" cy="51" r="3.4" fill="${M}"/>`,
    code: () => `<path d="M13 3h27l12 12v46H13z" fill="${W}" stroke="${D}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<path d="M40 3v12h12" fill="none" stroke="${D}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<path d="M19 22h14M19 28h22M23 34h16M23 40h12M19 46h18" stroke="#7aa2d6" stroke-width="2.4" stroke-linecap="round"/>` +
      `<rect x="30" y="49" width="18" height="9" rx="2" fill="${A}"/><text x="39" y="56" text-anchor="middle" font-family="Consolas,monospace" font-size="7" font-weight="700" fill="#1a1a1a">.py</text>`,
    interpreter: () => gear()
  };

  function icon(name){
    const f = ICONS[name];
    return f ? `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">${f()}</svg>` : "";
  }
  function renderAll(root){
    (root || document).querySelectorAll(".dev-ico[data-dev]").forEach((el) => {
      if (!el.firstChild) el.innerHTML = icon(el.getAttribute("data-dev"));
    });
  }
  window.Devices = { icon, renderAll, names: Object.keys(ICONS) };
})();
