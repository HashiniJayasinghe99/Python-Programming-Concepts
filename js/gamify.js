/* ==========================================================================
   Game rules: XP, levels, badges and the pass mark.
   Everything here is worked out from a student's saved progress, so the
   numbers can be changed at any time and every student's XP updates.
   ========================================================================== */
(function(){
  "use strict";

  const QUIZZES = 10;

  // XP awarded for each kind of work. Parts B and C are self-marked, so they
  // never add XP: the leaderboard only rewards what the site can mark itself.
  const XP = {
    quizDone: 50,      // submitting a quiz (once per quiz)
    perMcqMark: 5,     // per Part A mark, best attempt (30 marks -> up to 150)
    perfectMcq: 25,    // 30/30 in Part A (once per quiz)
    slides: 20,        // reaching the last slide of a session (once per session)
    day: 5,            // each day you study on the site
    dayCap: 60         // ...counted for up to 60 days
  };
  const MAX_XP = QUIZZES * (XP.quizDone + 30 * XP.perMcqMark + XP.perfectMcq) + QUIZZES * XP.slides + XP.day * XP.dayCap;

  // Pass mark: 50/100 overall AND at least half of the auto-marked Part A.
  const PASS_TOTAL = 50, PASS_MCQ = 15;
  const passes = (a, total) => (Number(total) || 0) >= PASS_TOTAL && (Number(a) || 0) >= PASS_MCQ;

  const LEVELS = [
    { xp: 0,    name: "Hello World" },
    { xp: 100,  name: "Variable Voyager" },
    { xp: 250,  name: "Loop Learner" },
    { xp: 500,  name: "Function Fan" },
    { xp: 800,  name: "Code Crafter" },
    { xp: 1200, name: "Bug Hunter" },
    { xp: 1700, name: "Pythonista" },
    { xp: 2300, name: "Python Master" }
  ];

  const BADGES = [
    { id: "first",   icon: "🚀", name: "First Steps",    desc: "Submit your first quiz" },
    { id: "pass1",   icon: "✅", name: "Pass Mark",      desc: "Pass any quiz" },
    { id: "perfect", icon: "🎯", name: "Sharp Shooter",  desc: "Score 30/30 in a Part A" },
    { id: "gradeA",  icon: "🏅", name: "Top Grade",      desc: "Earn an A (75+) in a quiz" },
    { id: "retry",   icon: "🔁", name: "Never Give Up",  desc: "Retake a quiz" },
    { id: "streak3", icon: "🔥", name: "On Fire",        desc: "Study 3 days in a row" },
    { id: "streak7", icon: "⚡", name: "Week Warrior",   desc: "Study 7 days in a row" },
    { id: "half",    icon: "⭐", name: "Halfway Hero",   desc: "Pass 5 quizzes" },
    { id: "read",    icon: "📚", name: "Bookworm",       desc: "Finish all 10 slide decks" },
    { id: "grad",    icon: "🎓", name: "Graduate",       desc: "Pass all 10 quizzes" }
  ];

  /* Best result for one quiz. A record keeps the best of earlier attempts in
     `best` and the current attempt in `last`, so a student can still adjust
     their self-marks on the latest attempt. */
  function quizResult(q){
    if (!q) return null;
    const last = q.last || { a: 0, total: 0 };
    const best = q.best || { a: 0, total: 0 };
    return {
      attempts: q.attempts || 0,
      a: Math.max(best.a || 0, last.a || 0),
      total: Math.max(best.total || 0, last.total || 0),
      passed: !!q.passedEver || passes(last.a, last.total)
    };
  }

  function grade(t){ return t >= 75 ? "A" : t >= 65 ? "B" : t >= 50 ? "C" : "F"; }

  function levelFor(xp){
    let i = 0;
    while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].xp) i++;
    const cur = LEVELS[i], nxt = LEVELS[i + 1] || null;
    return {
      level: i + 1, name: cur.name, floor: cur.xp,
      next: nxt ? nxt.xp : null, nextName: nxt ? nxt.name : null,
      progress: nxt ? (xp - cur.xp) / (nxt.xp - cur.xp) : 1
    };
  }

  function compute(profile){
    const p = profile || {};
    const quizzes = p.quizzes || {}, slides = p.slides || {};
    let xp = 0, done = 0, passed = 0, perfect = false, gradeA = false, retry = false;
    const results = {};
    for (let n = 1; n <= QUIZZES; n++){
      const r = quizResult(quizzes[n]);
      results[n] = r;
      if (!r || !r.attempts) continue;
      done++;
      xp += XP.quizDone + Math.min(30, r.a) * XP.perMcqMark;
      if (r.passed) passed++;
      if (r.a >= 30){ perfect = true; xp += XP.perfectMcq; }
      if (r.total >= 75) gradeA = true;
      if (r.attempts >= 2) retry = true;
    }
    let slidesDone = 0;
    for (let n = 1; n <= QUIZZES; n++) if (slides[n]) slidesDone++;
    xp += slidesDone * XP.slides;
    xp += Math.min(XP.dayCap, p.days || 0) * XP.day;
    xp = Math.round(Math.min(xp, MAX_XP));

    const best = Math.max(p.bestStreak || 0, p.streak || 0);
    const has = {
      first: done >= 1, pass1: passed >= 1, perfect, gradeA, retry,
      streak3: best >= 3, streak7: best >= 7,
      half: passed >= 5, read: slidesDone >= QUIZZES, grad: passed >= QUIZZES
    };
    const badges = BADGES.filter(b => has[b.id]).map(b => b.id);
    return { xp, ...levelFor(xp), done, passed, slidesDone, badges, results, streak: p.streak || 0, bestStreak: best };
  }

  window.Gamify = { XP, MAX_XP, LEVELS, BADGES, QUIZZES, PASS_TOTAL, PASS_MCQ, passes, grade, levelFor, compute, quizResult };
})();
