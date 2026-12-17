/* ==========================================================================
   Python Programming Concepts: flowchart renderer
   Draws standard flowchart symbols (ISO 5807 / ANSI) as SVG from a small,
   indentation-based text description written inside <pre class="fc-src">.

   Statements (one per line; indent children by 2 spaces):
     start [text]            Terminator (default "Start")
     end [text]              Terminator (default "End")
     io TEXT                 Input / Output parallelogram
     process TEXT            Process rectangle
     call TEXT               Predefined process (function call)
     note TEXT               Annotation attached to the previous symbol
     label TEXT              Label for the next flow line
     if CONDITION            Decision with children:  yes / no  (each optional)
     while CONDITION         Pre-test loop; children are the loop body (runs on Yes)
     loop                    Loop whose exit test is in the middle:
                               steps..., exit-if CONDITION (children run on exit), steps...
     switch CONDITION        Multi-way decision with children:  case LABEL
   ========================================================================== */
(function(){
  "use strict";

  const FONT = '13px "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
  const LH = 17;        // line height of symbol text
  const PADX = 14, PADY = 10;
  const GAP = 30;       // length of a straight flow line between symbols
  const SKEW = 14;      // parallelogram slant
  const RAIL = 28;      // distance of loop / bypass lines from the symbols
  let ctx = null, uid = 0;

  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function measure(t){
    if (!ctx){ ctx = document.createElement("canvas").getContext("2d"); }
    ctx.font = FONT;
    return ctx.measureText(t).width;
  }
  function wrap(text, max){
    const out = [];
    String(text).split(/\\n/).forEach((par) => {
      const words = par.split(/\s+/).filter(Boolean);
      let line = "";
      words.forEach((w) => {
        const t = line ? line + " " + w : w;
        if (line && measure(t) > max){ out.push(line); line = w; } else line = t;
      });
      out.push(line);
    });
    return { lines: out, w: Math.max(...out.map(measure), 0), h: out.length * LH };
  }

  /* ---------------- Parser ---------------- */
  function parse(src){
    const rows = src.replace(/\t/g, "  ").split("\n")
      .map((l) => ({ ind: l.match(/^ */)[0].length, txt: l.trim() }))
      .filter((l) => l.txt && !l.txt.startsWith("//"));
    let i = 0;
    function block(ind){
      const items = [];
      while (i < rows.length && rows[i].ind >= ind){
        const row = rows[i++];
        const m = row.txt.match(/^(\S+)\s*(.*)$/);
        const kw = m[1].toLowerCase(), arg = m[2];
        const kids = () => (i < rows.length && rows[i].ind > row.ind) ? block(rows[i].ind) : [];
        switch (kw){
          case "start": items.push({ t: "term", text: arg || "Start" }); break;
          case "end": case "stop": items.push({ t: "term", text: arg || "End", end: true }); break;
          case "io": case "input": case "output": items.push({ t: "io", text: arg }); break;
          case "process": items.push({ t: "proc", text: arg }); break;
          case "call": items.push({ t: "call", text: arg }); break;
          case "label": items.push({ t: "label", text: arg }); break;
          case "note": if (items.length) items[items.length - 1].note = arg; break;
          case "yes": case "no": items.push({ t: "branch", which: kw, label: arg || null, items: kids() }); break;
          case "case": items.push({ t: "case", label: arg, items: kids() }); break;
          case "exit-if": items.push({ t: "exitif", text: arg, items: kids() }); break;
          case "if": {
            const node = { t: "if", text: arg, yes: [], no: [], yl: "Yes", nl: "No" };
            kids().forEach((c) => { if (c.t === "branch"){ node[c.which] = c.items; if (c.label) node[c.which === "yes" ? "yl" : "nl"] = c.label; } });
            items.push(node); break;
          }
          case "while": items.push({ t: "loop", pre: [], text: arg, exitOn: "No", body: kids(), exit: [] }); break;
          case "loop": {
            const ch = kids();
            const k = ch.findIndex((c) => c.t === "exitif");
            if (k < 0){ items.push(...ch); break; }
            items.push({ t: "loop", pre: ch.slice(0, k), text: ch[k].text, exitOn: "Yes", body: ch.slice(k + 1), exit: ch[k].items });
            break;
          }
          case "switch": items.push({ t: "switch", text: arg, cases: kids().filter((c) => c.t === "case") }); break;
          default: items.push({ t: "proc", text: row.txt });
        }
      }
      return items;
    }
    return block(rows.length ? rows[0].ind : 0);
  }

  /* ---------------- Drawing helpers ---------------- */
  function Out(){ this.s = []; }
  Out.prototype.push = function(x){ this.s.push(x); };

  const r1 = (n) => Math.round(n * 10) / 10;
  function line(o, pts, arrow){
    const d = pts.map((p, k) => (k ? "L" : "M") + r1(p[0]) + " " + r1(p[1])).join(" ");
    o.push(`<path class="fc-line" d="${d}"${arrow ? ` marker-end="url(#${o.mid})"` : ""}/>`);
  }
  function label(o, text, x, y, anchor){
    o.push(`<text class="fc-lbl" x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor || "start"}">${esc(text)}</text>`);
  }
  function dot(o, x, y){ o.push(`<circle class="fc-dot" cx="${r1(x)}" cy="${r1(y)}" r="3.2"/>`); }
  function textBlock(o, lines, cx, cy){
    const y0 = cy - (lines.length - 1) * LH / 2;
    o.push(`<text class="fc-t" text-anchor="middle">` +
      lines.map((l, k) => `<tspan x="${r1(cx)}" y="${r1(y0 + k * LH)}" dominant-baseline="central">${esc(l)}</tspan>`).join("") + `</text>`);
  }

  /* ---------------- Symbol sizes ---------------- */
  function size(n){
    if (n.t === "dec"){
      const T = wrap(n.text, 170);
      const b = T.h / 2 + 22;
      const a = (T.w / 2 + 8) / (1 - (T.h / 2) / b);
      return { T, w: Math.max(2 * a, 120), h: Math.max(2 * b, 60) };
    }
    const T = wrap(n.text, n.t === "term" ? 200 : 190);
    let w = T.w + 2 * PADX, h = Math.max(T.h + 2 * PADY, 38);
    if (n.t === "term"){ w = Math.max(w + 12, 96); h = Math.max(T.h + 16, 36); }
    if (n.t === "proc") w = Math.max(w, 112);
    if (n.t === "io") w = Math.max(w + 2 * SKEW, 124);
    if (n.t === "call") w = Math.max(w + 18, 130);
    return { T, w, h };
  }

  function drawSymbol(o, n, S, x, y){
    const cx = x + S.w / 2, cy = y + S.h / 2;
    if (n.t === "term") o.push(`<rect class="fc-term" x="${r1(x)}" y="${r1(y)}" width="${r1(S.w)}" height="${r1(S.h)}" rx="${r1(S.h / 2)}"/>`);
    else if (n.t === "proc") o.push(`<rect class="fc-proc" x="${r1(x)}" y="${r1(y)}" width="${r1(S.w)}" height="${r1(S.h)}" rx="2"/>`);
    else if (n.t === "call"){
      o.push(`<rect class="fc-call" x="${r1(x)}" y="${r1(y)}" width="${r1(S.w)}" height="${r1(S.h)}" rx="2"/>`);
      o.push(`<path class="fc-call-side" d="M${r1(x + 9)} ${r1(y)}V${r1(y + S.h)}M${r1(x + S.w - 9)} ${r1(y)}V${r1(y + S.h)}"/>`);
    }
    else if (n.t === "io") o.push(`<polygon class="fc-io" points="${r1(x + SKEW)},${r1(y)} ${r1(x + S.w)},${r1(y)} ${r1(x + S.w - SKEW)},${r1(y + S.h)} ${r1(x)},${r1(y + S.h)}"/>`);
    else if (n.t === "dec") o.push(`<polygon class="fc-dec" points="${r1(cx)},${r1(y)} ${r1(x + S.w)},${r1(cy)} ${r1(cx)},${r1(y + S.h)} ${r1(x)},${r1(cy)}"/>`);
    textBlock(o, S.T.lines, cx, cy);
  }

  /* ---------------- Layout ----------------
     Every layout returns { w, h, ax, term, draw(o, x, y) }:
       w, h  size of the block;  ax  x of the flow axis from the block's left edge
       term  true if the block ends in an End terminator (no outgoing line)
       draw  renders the block with its top-left corner at (x, y)             */
  const EMPTY = { w: 0, h: 0, ax: 0, empty: true, term: false, draw(){} };

  function lay(n, cascade){
    if (n.t === "if") return layIf(n, cascade);
    if (n.t === "loop") return layLoop(n);
    if (n.t === "switch") return laySwitch(n);
    return layShape(n);
  }

  function layShape(n){
    const S = size(n);
    let noteW = 0, N = null;
    if (n.note){ N = wrap(n.note, 170); noteW = 34 + N.w + 6; }
    return {
      w: S.w + noteW, h: Math.max(S.h, N ? N.h + 10 : 0), ax: S.w / 2, term: !!(n.t === "term" && n.end),
      draw(o, x, y){
        drawSymbol(o, n, S, x, y);
        if (N){
          const lx = x + S.w, cy = y + S.h / 2, bx = lx + 22, top = cy - N.h / 2 - 5, bot = cy + N.h / 2 + 5;
          o.push(`<path class="fc-note-line" d="M${r1(lx)} ${r1(cy)}H${r1(bx)}"/>`);
          o.push(`<path class="fc-note" d="M${r1(bx + 8)} ${r1(top)}H${r1(bx)}V${r1(bot)}H${r1(bx + 8)}"/>`);
          const y0 = cy - (N.lines.length - 1) * LH / 2;
          o.push(`<text class="fc-note-t">` + N.lines.map((l, k) => `<tspan x="${r1(bx + 12)}" y="${r1(y0 + k * LH)}" dominant-baseline="central">${esc(l)}</tspan>`).join("") + `</text>`);
        }
      }
    };
  }

  function laySeq(items, cascade){
    const parts = [];
    let pending = null;
    (items || []).forEach((n) => {
      if (n.t === "label"){ pending = n.text; return; }
      if (n.t === "branch" || n.t === "case" || n.t === "exitif") return;
      const L = lay(n, cascade && items.length === 1);
      L.inLabel = pending; pending = null;
      parts.push(L);
    });
    if (!parts.length) return EMPTY;
    const left = Math.max(...parts.map((p) => p.ax));
    const right = Math.max(...parts.map((p) => p.w - p.ax));
    let h = 0;
    parts.forEach((p, k) => { h += (k ? GAP : 0) + p.h; });
    return {
      w: left + right, h, ax: left, term: parts[parts.length - 1].term, junctionTop: parts[0].junctionTop,
      draw(o, x, y){
        let cy = y;
        parts.forEach((p, k) => {
          if (k){
            line(o, [[x + left, cy], [x + left, cy + GAP]], !p.junctionTop);
            if (p.inLabel) label(o, p.inLabel, x + left + 6, cy + GAP / 2 + 4);
            cy += GAP;
          }
          p.draw(o, x + left - p.ax, cy);
          cy += p.h;
        });
      }
    };
  }

  /* if: picks the clearest of three standard layouts */
  function layIf(n, cascadeCtx){
    const D = size({ t: "dec", text: n.text });
    const hasIf = (arr) => arr.some((c) => c.t === "if");
    const elifChain = n.no.length === 1 && n.no[0].t === "if" && !hasIf(n.yes);
    const Y = laySeq(n.yes);
    if (elifChain || cascadeCtx) return layCascade(n, D, Y, elifChain);
    const N = laySeq(n.no);
    if (N.empty && !Y.empty) return layOneSided(D, Y, n.yl, n.nl);
    if (Y.empty && !N.empty) return layOneSided(D, N, n.nl, n.yl);
    return laySides(D, Y, N, n.yl, n.nl);
  }

  // One branch continues straight down, the other bypasses it on the right.
  function layOneSided(D, B, downLbl, sideLbl){
    const X = Math.max(D.w / 2, B.ax);
    const topB = D.h + GAP;
    const railX = X + Math.max(D.w / 2, B.w - B.ax) + RAIL;
    const my = topB + B.h + 20;
    return {
      w: railX + 4, h: my, ax: X, term: false,
      draw(o, x, y){
        drawSymbol(o, { t: "dec", text: "" }, D, x + X - D.w / 2, y);
        line(o, [[x + X, y + D.h], [x + X, y + topB]], true);
        label(o, downLbl, x + X + 6, y + D.h + 13);
        B.draw(o, x + X - B.ax, y + topB);
        if (!B.term) line(o, [[x + X, y + topB + B.h], [x + X, y + my]]);
        line(o, [[x + X + D.w / 2, y + D.h / 2], [x + railX, y + D.h / 2], [x + railX, y + my], [x + X, y + my]]);
        label(o, sideLbl, x + X + D.w / 2 + 6, y + D.h / 2 - 6);
        dot(o, x + X, y + my);
      },
      dec: D
    };
  }

  // Yes on the left, No on the right, both rejoin underneath.
  function laySides(D, Y, N, yl, nl){
    const colY = Y.empty ? { ...EMPTY, w: 24, ax: 12, empty: true } : Y;
    const colN = N.empty ? { ...EMPTY, w: 24, ax: 12, empty: true } : N;
    let ya = colY.ax, na = colY.w + 40 + colN.ax;
    if (na - ya < D.w + 36) na += D.w + 36 - (na - ya);
    let X = (ya + na) / 2;
    let shift = Math.max(0, D.w / 2 - X);
    ya += shift; na += shift; X += shift;
    const topB = D.h + 16;
    const my = topB + Math.max(colY.h, colN.h) + 20;
    const term = Y.term && N.term;
    return {
      w: Math.max(na + colN.w - colN.ax, X + D.w / 2), h: term ? topB + Math.max(Y.h, N.h) : my, ax: X, term,
      draw(o, x, y){
        drawSymbol(o, { t: "dec", text: "" }, D, x + X - D.w / 2, y);
        const cy = y + D.h / 2;
        line(o, [[x + X - D.w / 2, cy], [x + ya, cy], [x + ya, y + topB]], !Y.empty);
        line(o, [[x + X + D.w / 2, cy], [x + na, cy], [x + na, y + topB]], !N.empty);
        label(o, yl, x + X - D.w / 2 - 6, cy - 6, "end");
        label(o, nl, x + X + D.w / 2 + 6, cy - 6);
        colY.draw(o, x + ya - colY.ax, y + topB);
        colN.draw(o, x + na - colN.ax, y + topB);
        if (!Y.term) line(o, [[x + ya, y + topB + colY.h], [x + ya, y + my], [x + X, y + my]]);
        if (!N.term) line(o, [[x + na, y + topB + colN.h], [x + na, y + my], [x + X, y + my]]);
        if (!term) dot(o, x + X, y + my);
      }
    };
  }

  // if / elif / else chain: Yes goes right, No continues down to the next test.
  function layCascade(n, D, Y, elifChain){
    const N = elifChain ? layIf(n.no[0], true) : laySeq(n.no);
    const X = Math.max(D.w / 2, N.ax);
    const topN = D.h + GAP;
    const nRight = N.empty ? 0 : N.w - N.ax;
    const yLeft = X + Math.max(D.w / 2 + 34, nRight + RAIL + 8);
    const ya = yLeft + (Y.empty ? 0 : Y.ax);
    const topY = D.h / 2 + 22;
    const nb = N.empty ? D.h : topN + N.h, yb = topY + Y.h;
    const my = Math.max(nb, yb) + 20;
    const term = Y.term && N.term;
    return {
      w: ya + (Y.empty ? 4 : Y.w - Y.ax), h: term ? Math.max(nb, yb) : my, ax: X, term,
      draw(o, x, y){
        drawSymbol(o, { t: "dec", text: "" }, D, x + X - D.w / 2, y);
        const cy = y + D.h / 2;
        line(o, [[x + X + D.w / 2, cy], [x + ya, cy], [x + ya, y + (Y.empty ? my : topY)]], !Y.empty);
        label(o, n.yl, x + X + D.w / 2 + 6, cy - 6);
        if (!Y.empty){
          Y.draw(o, x + ya - Y.ax, y + topY);
          if (!Y.term) line(o, [[x + ya, y + yb], [x + ya, y + my]]);
        }
        if (!Y.term) line(o, [[x + ya, y + my], [x + X, y + my]]);
        label(o, n.nl, x + X + 6, y + D.h + 13);
        if (N.empty) line(o, [[x + X, y + D.h], [x + X, y + my]]);
        else {
          line(o, [[x + X, y + D.h], [x + X, y + topN]], !N.junctionTop);
          N.draw(o, x + X - N.ax, y + topN);
          if (!N.term) line(o, [[x + X, y + nb], [x + X, y + my]]);
        }
        if (!term) dot(o, x + X, y + my);
      }
    };
  }

  // Loops: optional steps, the test, the body, and a flow line back to the top.
  function layLoop(n){
    const P = laySeq(n.pre), B = laySeq(n.body), E = laySeq(n.exit);
    const D = size({ t: "dec", text: n.text });
    const contLbl = n.exitOn === "No" ? "Yes" : "No";
    const leftExt = Math.max(P.ax, D.w / 2, B.ax);
    const rightExt = Math.max(P.w - P.ax, D.w / 2, B.w - B.ax);
    const X = leftExt + RAIL;
    const pTop = GAP;
    const dTop = P.empty ? GAP : pTop + P.h + GAP;
    const bTop = dTop + D.h + GAP;
    const bBot = B.empty ? dTop + D.h : bTop + B.h;
    const backY = bBot + 18;
    const exitX = X + rightExt + RAIL + (E.empty ? 0 : E.ax);
    const eTop = dTop + D.h / 2 + 22;
    const eBot = E.empty ? eTop : eTop + E.h;
    const my = Math.max(backY + 20, eBot + 20);
    const term = E.term;
    return {
      w: exitX + (E.empty ? 6 : E.w - E.ax), h: term ? Math.max(backY, eBot) : my, ax: X, term, junctionTop: true,
      draw(o, x, y){
        const ax = x + X;
        dot(o, ax, y);
        if (!P.empty){
          line(o, [[ax, y], [ax, y + pTop]], true);
          P.draw(o, ax - P.ax, y + pTop);
        }
        line(o, [[ax, y + (P.empty ? 0 : pTop + P.h)], [ax, y + dTop]], true);
        drawSymbol(o, { t: "dec", text: "" }, D, ax - D.w / 2, y + dTop);
        label(o, contLbl, ax + 6, y + dTop + D.h + 13);
        if (!B.empty){
          line(o, [[ax, y + dTop + D.h], [ax, y + bTop]], !B.junctionTop);
          B.draw(o, ax - B.ax, y + bTop);
        }
        if (!B.term) line(o, [[ax, y + bBot], [ax, y + backY], [x + 6, y + backY], [x + 6, y], [ax - 4, y]], true);
        const cy = y + dTop + D.h / 2;
        label(o, n.exitOn, ax + D.w / 2 + 6, cy - 6);
        if (E.empty){
          line(o, [[ax + D.w / 2, cy], [x + exitX, cy], [x + exitX, y + my], [ax, y + my]]);
        } else {
          line(o, [[ax + D.w / 2, cy], [x + exitX, cy], [x + exitX, y + eTop]], true);
          E.draw(o, x + exitX - E.ax, y + eTop);
          if (!E.term) line(o, [[x + exitX, y + eBot], [x + exitX, y + my], [ax, y + my]]);
        }
        if (!term) dot(o, ax, y + my);
      }
    };
  }

  // Multi-way decision: one test, several labelled exits.
  function laySwitch(n){
    const D = size({ t: "dec", text: n.text });
    const cols = n.cases.map((c) => {
      const L = laySeq(c.items);
      const lw = measure(c.label) + 14;
      return L.empty ? { ...EMPTY, w: Math.max(24, lw), ax: 12, empty: true, label: c.label } : { ...L, w: Math.max(L.w, L.ax + lw), label: c.label };
    });
    let cx = 0;
    const axes = cols.map((c) => { const a = cx + c.ax; cx += c.w + 26; return a; });
    let X = (axes[0] + axes[axes.length - 1]) / 2;
    const shift = Math.max(0, D.w / 2 - X);
    X += shift;
    const busY = D.h + 16, top = busY + 30;
    const bodyH = Math.max(...cols.map((c) => c.h));
    const my = top + bodyH + 20;
    return {
      w: Math.max(cx - 26 + shift, X + D.w / 2), h: my, ax: X, term: false,
      draw(o, x, y){
        drawSymbol(o, { t: "dec", text: "" }, D, x + X - D.w / 2, y);
        const a0 = x + axes[0] + shift, a1 = x + axes[axes.length - 1] + shift;
        line(o, [[x + X, y + D.h], [x + X, y + busY]]);
        line(o, [[a0, y + busY], [a1, y + busY]]);
        line(o, [[a0, y + my], [a1, y + my]]);
        cols.forEach((c, k) => {
          const a = x + axes[k] + shift;
          line(o, [[a, y + busY], [a, y + top]], !c.empty);
          label(o, c.label, a + 6, y + busY + 16);
          c.draw(o, a - c.ax, y + top);
          line(o, [[a, y + top + c.h], [a, y + my]]);
        });
        dot(o, x + X, y + my);
      }
    };
  }

  /* ---------------- Public API ---------------- */
  function usedKinds(items, set){
    (items || []).forEach((n) => {
      if (n.t === "term" || n.t === "io" || n.t === "proc" || n.t === "call") set.add(n.t);
      if (n.t === "if" || n.t === "loop" || n.t === "switch") set.add("dec");
      if (n.t === "if"){ usedKinds(n.yes, set); usedKinds(n.no, set); }
      if (n.t === "loop"){ usedKinds(n.pre, set); usedKinds(n.body, set); usedKinds(n.exit, set); }
      if (n.t === "switch") n.cases.forEach((c) => usedKinds(c.items, set));
    });
    return set;
  }

  const NAMES = { term: "Terminator", io: "Input / Output", proc: "Process", dec: "Decision", call: "Predefined process", flow: "Flow line" };

  function symbol(kind, w, h){
    w = w || 46; h = h || 26;
    let shape = "";
    if (kind === "term") shape = `<rect class="fc-term" x="2" y="3" width="${w - 4}" height="${h - 6}" rx="${(h - 6) / 2}"/>`;
    else if (kind === "io") shape = `<polygon class="fc-io" points="10,3 ${w - 2},3 ${w - 10},${h - 3} 2,${h - 3}"/>`;
    else if (kind === "proc") shape = `<rect class="fc-proc" x="3" y="3" width="${w - 6}" height="${h - 6}" rx="1.5"/>`;
    else if (kind === "call") shape = `<rect class="fc-call" x="3" y="3" width="${w - 6}" height="${h - 6}" rx="1.5"/><path class="fc-call-side" d="M9 3V${h - 3}M${w - 9} 3V${h - 3}"/>`;
    else if (kind === "dec") shape = `<polygon class="fc-dec" points="${w / 2},1 ${w - 2},${h / 2} ${w / 2},${h - 1} 2,${h / 2}"/>`;
    else if (kind === "flow") shape = `<path class="fc-line" d="M4 ${h / 2}H${w - 8}"/><path class="fc-arrowhead" d="M${w - 10} ${h / 2 - 5}L${w - 2} ${h / 2}L${w - 10} ${h / 2 + 5}z"/>`;
    else if (kind === "loop") shape = `<path class="fc-line" d="M${w - 6} ${h - 4}H4V5H${w - 12}"/><path class="fc-arrowhead" d="M${w - 13} 0.5L${w - 5} 5L${w - 13} 9.5z"/>`;
    return `<svg class="fc-sym-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${shape}</svg>`;
  }

  function render(pre){
    const src = pre.textContent;
    const items = parse(src);
    const hasTerm = items.some((n) => n.t === "term");
    const body = laySeq(items);
    const stub = hasTerm ? 0 : 24;
    const M = 14;
    const o = new Out();
    o.mid = "fcArrow" + (++uid);
    const W = Math.ceil(body.w + 2 * M + 8), H = Math.ceil(body.h + 2 * M + stub * (body.term ? 1 : 2));
    if (stub) line(o, [[M + body.ax, M], [M + body.ax, M + stub]], !body.junctionTop);
    body.draw(o, M, M + stub);
    if (stub && !body.term) line(o, [[M + body.ax, M + stub + body.h], [M + body.ax, M + stub * 2 + body.h]], true);
    const title = pre.getAttribute("data-title") || "Flowchart";
    const svg = `<svg class="fc-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="--w:${W}" role="img" aria-label="${esc(title)}">` +
      `<title>${esc(title)}</title>` +
      `<defs><marker id="${o.mid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">` +
      `<path class="fc-arrowhead" d="M0 0L10 5L0 10z"/></marker></defs>` + o.s.join("") + `</svg>`;

    const fig = document.createElement("figure");
    fig.className = "fc-figure";
    let html = `<div class="fc-canvas">${svg}</div>`;
    const cap = pre.getAttribute("data-caption");
    if (cap) html = `<figcaption class="fc-caption">${esc(cap)}</figcaption>` + html;
    if (!pre.hasAttribute("data-nolegend")){
      const kinds = usedKinds(items, new Set());
      const order = ["term", "io", "proc", "call", "dec"].filter((k) => kinds.has(k)).concat(["flow"]);
      html += `<div class="fc-legend">` + order.map((k) => `<span>${symbol(k, 30, 18)}${NAMES[k]}</span>`).join("") + `</div>`;
    }
    fig.innerHTML = html;
    pre.replaceWith(fig);
    // On narrow screens wide charts scroll sideways: start centred on the main flow.
    const cv = fig.querySelector(".fc-canvas");
    requestAnimationFrame(() => { if (cv.scrollWidth > cv.clientWidth) cv.scrollLeft = (cv.scrollWidth - cv.clientWidth) / 2; });
  }

  function renderAll(root){
    (root || document).querySelectorAll("pre.fc-src").forEach((pre) => {
      try { render(pre); } catch (e){ pre.classList.add("fc-failed"); console.error("Flowchart error", e); }
    });
    (root || document).querySelectorAll(".fc-sym[data-sym]").forEach((el) => {
      if (!el.firstChild) el.innerHTML = symbol(el.getAttribute("data-sym"), 58, 32);
    });
  }

  window.Flowchart = { render, renderAll, symbol, parse };
})();
