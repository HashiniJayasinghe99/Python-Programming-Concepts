/* ==========================================================================
   Certificates: draws an A4 landscape certificate on a <canvas>, then saves
   it as a PDF (jsPDF, loaded only when needed) or a PNG image for sharing.
   window.Certificate = { draw, downloadPDF, downloadPNG, shareText, fileName }
   ========================================================================== */
(function(){
  "use strict";

  const W = 2339, H = 1654;           // A4 landscape at 200 dpi
  const NAVY = "#0a2f6b", NAVY2 = "#0d47a1", TEAL = "#00838f", AMBER = "#ff8f00", INK = "#1c2430", SOFT = "#5a6472";
  const SERIF = 'Georgia, "Times New Roman", serif';
  const SANS = '"Segoe UI", system-ui, -apple-system, Arial, sans-serif';
  const SCRIPT = '"Segoe Script", "Brush Script MT", "Lucida Handwriting", cursive';
  const JSPDF = "https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js";

  const fmtDate = t => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  function texts(c, cfg){
    const course = c.course || cfg.courseName || "Python Programming Concepts";
    if (c.kind === "course") return {
      title: "Certificate of Completion",
      line1: "has successfully completed all ten sessions and quizzes of the course",
      line2: course,
      seal: "COMPLETED"
    };
    return {
      title: "Certificate of Achievement",
      line1: `has passed the Session ${c.session} Quiz of ${course}`,
      line2: c.title ? `“${c.title}”` : "",
      seal: "PASSED"
    };
  }

  function spaced(ctx, text, x, y, gap){
    // centred text with extra letter spacing (works in every browser)
    const chars = [...text];
    const widths = chars.map(ch => ctx.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + gap * (chars.length - 1);
    let cx = x - total / 2;
    const align = ctx.textAlign; ctx.textAlign = "left";
    chars.forEach((ch, i) => { ctx.fillText(ch, cx, y); cx += widths[i] + gap; });
    ctx.textAlign = align;
  }

  function fit(ctx, text, maxW, size, weight, family, min){
    let s = size;
    do { ctx.font = `${weight} ${s}px ${family}`; s -= 4; } while (ctx.measureText(text).width > maxW && s > (min || 40));
  }

  function roundRect(ctx, x, y, w, h, r){
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  async function draw(canvas, c, cfg, verifyUrl){
    cfg = cfg || {};
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const t = texts(c, cfg);
    const cx = W / 2;

    // paper
    ctx.fillStyle = "#fffdf8"; ctx.fillRect(0, 0, W, H);
    let g = ctx.createRadialGradient(W * .92, H * .05, 0, W * .92, H * .05, 900);
    g.addColorStop(0, "rgba(0,131,143,.10)"); g.addColorStop(1, "rgba(0,131,143,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(W * .06, H * .98, 0, W * .06, H * .98, 900);
    g.addColorStop(0, "rgba(255,143,0,.10)"); g.addColorStop(1, "rgba(255,143,0,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // faint grid watermark, like the site header
    ctx.save(); ctx.strokeStyle = "rgba(13,71,161,.035)"; ctx.lineWidth = 2;
    for (let x = 0; x < W; x += 64){ ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 64){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.restore();

    // frames
    ctx.strokeStyle = NAVY; ctx.lineWidth = 26; ctx.strokeRect(46, 46, W - 92, H - 92);
    ctx.strokeStyle = AMBER; ctx.lineWidth = 5; ctx.strokeRect(86, 86, W - 172, H - 172);
    ctx.strokeStyle = "rgba(10,47,107,.55)"; ctx.lineWidth = 2; ctx.strokeRect(100, 100, W - 200, H - 200);

    // corner ornaments
    ctx.fillStyle = AMBER;
    [[100, 100, 1, 1], [W - 100, 100, -1, 1], [100, H - 100, 1, -1], [W - 100, H - 100, -1, -1]].forEach(([x, y, sx, sy]) => {
      ctx.fillRect(x, y, 120 * sx, 12 * sy); ctx.fillRect(x, y, 12 * sx, 120 * sy);
      ctx.save(); ctx.translate(x + 40 * sx, y + 40 * sy); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = NAVY2; ctx.fillRect(-11, -11, 22, 22); ctx.restore();
    });

    // logo
    const ls = 132;
    g = ctx.createLinearGradient(cx - ls / 2, 170, cx + ls / 2, 170 + ls);
    g.addColorStop(0, "#ffd54f"); g.addColorStop(1, AMBER);
    ctx.save(); ctx.shadowColor = "rgba(255,143,0,.35)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 8;
    roundRect(ctx, cx - ls / 2, 168, ls, ls, 34); ctx.fillStyle = g; ctx.fill(); ctx.restore();
    ctx.fillStyle = "#1a1a1a"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `900 58px ${SANS}`; ctx.fillText("Py", cx, 168 + ls / 2 + 3);
    ctx.textBaseline = "alphabetic";

    // course line
    ctx.fillStyle = TEAL; ctx.font = `700 34px ${SANS}`;
    const sub = cfg.courseSubtitle ? ` · ${cfg.courseSubtitle}` : "";
    spaced(ctx, ((c.course || cfg.courseName || "Python Programming Concepts") + sub).toUpperCase(), cx, 375, 7);

    // title
    ctx.fillStyle = NAVY; ctx.font = `400 112px ${SERIF}`;
    ctx.fillText(t.title, cx, 510);

    ctx.fillStyle = SOFT; ctx.font = `italic 400 40px ${SERIF}`;
    ctx.fillText("This is to certify that", cx, 610);

    // name
    fit(ctx, c.fullName, 1750, 132, "italic 700", SERIF, 60);
    ctx.fillStyle = INK; ctx.fillText(c.fullName, cx, 770);
    g = ctx.createLinearGradient(cx - 620, 0, cx + 620, 0);
    g.addColorStop(0, "rgba(255,143,0,0)"); g.addColorStop(.2, AMBER); g.addColorStop(.8, AMBER); g.addColorStop(1, "rgba(255,143,0,0)");
    ctx.fillStyle = g; ctx.fillRect(cx - 620, 812, 1240, 5);

    // what was achieved
    fit(ctx, t.line1, 1800, 44, "400", SERIF, 30);
    ctx.fillStyle = "#38414e"; ctx.fillText(t.line1, cx, 912);
    if (t.line2){
      fit(ctx, t.line2, 1800, 58, "700", SANS, 34);
      ctx.fillStyle = NAVY2; ctx.fillText(t.line2, cx, 1000);
    }

    // bottom: date | seal | signature
    const by = 1330, colW = 560;
    ctx.strokeStyle = "rgba(28,36,48,.55)"; ctx.lineWidth = 3;
    [[cx - 640], [cx + 640]].forEach(([x]) => { ctx.beginPath(); ctx.moveTo(x - colW / 2, by); ctx.lineTo(x + colW / 2, by); ctx.stroke(); });

    ctx.fillStyle = INK; ctx.font = `600 46px ${SERIF}`;
    ctx.fillText(fmtDate(c.issuedAt || Date.now()), cx - 640, by - 26);
    ctx.fillStyle = SOFT; ctx.font = `600 28px ${SANS}`;
    spaced(ctx, "DATE ISSUED", cx - 640, by + 52, 4);

    fit(ctx, cfg.issuerName || "", colW, 64, "400", SCRIPT, 36);
    ctx.fillStyle = NAVY; ctx.fillText(cfg.issuerName || "", cx + 640, by - 24);
    ctx.fillStyle = SOFT; ctx.font = `600 28px ${SANS}`;
    spaced(ctx, (cfg.issuerTitle || "Course Lecturer").toUpperCase(), cx + 640, by + 52, 4);

    // seal with ribbons
    const sy = by - 30, r = 150;
    ctx.fillStyle = NAVY2;
    [[-1], [1]].forEach(([s]) => {
      ctx.beginPath(); ctx.moveTo(cx + s * 40, sy + 60); ctx.lineTo(cx + s * 110, sy + 270); ctx.lineTo(cx + s * 70, sy + 240);
      ctx.lineTo(cx + s * 40, sy + 285); ctx.lineTo(cx + s * -10, sy + 80); ctx.closePath(); ctx.fill();
    });
    ctx.beginPath();
    for (let i = 0; i < 48; i++){
      const a = (i / 48) * Math.PI * 2, rr = i % 2 ? r : r + 14;
      ctx[i ? "lineTo" : "moveTo"](cx + Math.cos(a) * rr, sy + Math.sin(a) * rr);
    }
    ctx.closePath();
    g = ctx.createLinearGradient(cx - r, sy - r, cx + r, sy + r);
    g.addColorStop(0, "#ffd54f"); g.addColorStop(1, AMBER);
    ctx.save(); ctx.shadowColor = "rgba(168,84,0,.35)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 6; ctx.fillStyle = g; ctx.fill(); ctx.restore();
    ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx, sy, r - 22, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, sy, r - 32, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#1a1a1a"; ctx.textBaseline = "middle";
    ctx.font = `900 64px ${SANS}`; ctx.fillText(c.kind === "course" ? "🎓" : "✓", cx, sy - 28);
    ctx.font = `800 30px ${SANS}`; spaced(ctx, t.seal, cx, sy + 38, 4);
    ctx.font = `700 24px ${SANS}`; ctx.fillText(String(new Date(c.issuedAt || Date.now()).getFullYear()), cx, sy + 80);
    ctx.textBaseline = "alphabetic";

    // footer
    ctx.fillStyle = "#8a94a3"; ctx.font = `500 26px ${SANS}`;
    // left and right of the seal's ribbons
    ctx.textAlign = "left"; ctx.fillText(`Certificate ID: ${c.id || ""}`, 180, H - 150);
    if (verifyUrl){ ctx.textAlign = "right"; fit(ctx, "Verify at " + verifyUrl, 820, 26, "500", SANS, 18); ctx.fillText("Verify at " + verifyUrl, W - 180, H - 150); }
    ctx.textAlign = "center";
    return canvas;
  }

  function fileName(c, ext){
    const who = String(c.fullName || "student").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
    const what = c.kind === "course" ? "Course-Completion" : `Session-${c.session}-Quiz`;
    return `PPC-Certificate-${what}-${who}.${ext}`;
  }

  function loadScript(src){
    return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  }

  async function downloadPDF(canvas, c){
    if (!(window.jspdf && window.jspdf.jsPDF)) await loadScript(JSPDF);
    const doc = new window.jspdf.jsPDF({ orientation: "landscape", unit: "mm", format: "a4", compress: true });
    doc.setProperties({ title: `${c.kind === "course" ? "Certificate of Completion" : "Certificate of Achievement"} · ${c.fullName}`, subject: c.course || "", creator: "Python Programming Concepts" });
    doc.addImage(canvas.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, 297, 210);
    doc.save(fileName(c, "pdf"));
  }

  function pngBlob(canvas){ return new Promise(res => canvas.toBlob(res, "image/png")); }
  async function downloadPNG(canvas, c){
    const url = URL.createObjectURL(await pngBlob(canvas));
    const a = document.createElement("a"); a.href = url; a.download = fileName(c, "png");
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function shareText(c, cfg){
    const course = c.course || (cfg && cfg.courseName) || "Python Programming Concepts";
    return c.kind === "course"
      ? `I have completed the ${course} course! 🎓🐍`
      : `I passed the Session ${c.session} quiz${c.title ? ` (${c.title})` : ""} in ${course}! 🐍✅`;
  }

  window.Certificate = { draw, downloadPDF, downloadPNG, pngBlob, shareText, fileName, fmtDate };
})();
