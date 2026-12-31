/* ==========================================================================
   Student accounts: Google or username sign-in, registration, cloud progress,
   leaderboard and certificates.

   Needs js/config.js and js/gamify.js loaded first. Exposes window.PPC:
     PPC.onChange(cb)          cb({user, profile, stats}) now and on every change
     PPC.requireUser()         Promise -> {user, profile}; shows the sign-in gate
     PPC.signIn() / signOut()
     PPC.quizKey(n)            localStorage key for this student's quiz n
     PPC.recordQuiz(n, {id, a, total})
     PPC.recordSlides(n)
     PPC.updateNames({fullName, nickname})
     PPC.issueCertificate(kind, title)   kind "q1".."q10" or "course" -> id
     PPC.getCertificate(id)
     PPC.leaders(limit) / PPC.myRank()
   Pages can put <div data-account></div> where the account button goes.
   With no Firebase keys in js/config.js it runs in demo mode (this browser only).
   ========================================================================== */
(function(){
  "use strict";

  const CFG = window.PPC_CONFIG || {};
  const G = window.Gamify;
  const DEMO = !(CFG.firebase && CFG.firebase.apiKey);
  const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  const UID_KEY = "ppcUid";

  const esc = s => String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const clone = o => JSON.parse(JSON.stringify(o || {}));
  const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  const randomId = (n = 12) => {
    const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", b = new Uint8Array(n);
    crypto.getRandomValues(b);
    return Array.from(b, x => abc[x % abc.length]).join("");
  };
  const NICK_RE = /^[\p{L}\p{N} _.\-]{2,20}$/u;
  // Username accounts: Firebase needs an email, so each username gets a placeholder one.
  const USER_DOMAIN = "@students.ppc.example.com";
  const USER_RE = /^(?=.{3,20}$)[a-z0-9]+([._-][a-z0-9]+)*$/;

  /* ======================= Backends ======================= */

  // Demo: everything lives in this browser's localStorage.
  function demoBackend(){
    const KEY = "ppcDemo";
    const db = () => { try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ return {}; } };
    const put = d => localStorage.setItem(KEY, JSON.stringify(d));
    const tbl = (d, t) => (d[t] = d[t] || {});
    let cb = null;
    const current = () => { const d = db(); return d.current ? { uid: d.current, email: "demo@example.com", displayName: "" } : null; };
    return {
      onAuth(fn){ cb = fn; setTimeout(() => fn(current()), 0); },
      async signIn(fresh){
        const d = db();
        d.current = (!fresh && d.last) || "demo-" + randomId(8).toLowerCase();
        d.last = d.current; put(d); cb && cb(current());
      },
      async signOut(){ const d = db(); d.current = null; put(d); cb && cb(null); },
      async getProfile(uid){ const u = tbl(db(), "users")[uid]; return u ? clone(u) : null; },
      async saveProfile(uid, p){ const d = db(); tbl(d, "users")[uid] = clone(p); put(d); },
      async saveLeader(uid, l){ const d = db(); tbl(d, "leaders")[uid] = clone(l); put(d); },
      async leaders(n){
        return Object.entries(tbl(db(), "leaders")).map(([uid, l]) => ({ uid, ...l }))
          .sort((a, b) => b.xp - a.xp).slice(0, n);
      },
      async rank(xp){ return 1 + Object.values(tbl(db(), "leaders")).filter(l => l.xp > xp).length; },
      async count(){ return Object.keys(tbl(db(), "leaders")).length; },
      async createCert(id, c){ const d = db(); tbl(d, "certs")[id] = clone(c); put(d); },
      async getCert(id){ const c = tbl(db(), "certs")[id]; return c ? clone(c) : null; }
    };
  }

  // Firebase: Google sign-in + Cloud Firestore.
  async function firebaseBackend(){
    const [appM, authM, fs] = await Promise.all([
      import(SDK + "firebase-app.js"), import(SDK + "firebase-auth.js"), import(SDK + "firebase-firestore.js")
    ]);
    const app = appM.initializeApp(CFG.firebase);
    const auth = authM.getAuth(app);
    const db = fs.getFirestore(app);
    const provider = new authM.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    authM.getRedirectResult(auth).catch(() => {});
    const strip = o => JSON.parse(JSON.stringify(o)); // drop undefined values
    return {
      onAuth(fn){
        authM.onAuthStateChanged(auth, u => {
          if (!u) return fn(null);
          const mail = u.email || "", named = mail.endsWith(USER_DOMAIN);
          fn({ uid: u.uid, email: named ? "" : mail, username: named ? mail.slice(0, -USER_DOMAIN.length) : "", displayName: u.displayName || "" });
        });
      },
      signInName(name, pw){ return authM.signInWithEmailAndPassword(auth, name + USER_DOMAIN, pw); },
      signUpName(name, pw){ return authM.createUserWithEmailAndPassword(auth, name + USER_DOMAIN, pw); },
      async signIn(){
        try{ await authM.signInWithPopup(auth, provider); }
        catch(e){
          if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) return authM.signInWithRedirect(auth, provider);
          throw e;
        }
      },
      signOut(){ return authM.signOut(auth); },
      async getProfile(uid){ const s = await fs.getDoc(fs.doc(db, "ppc_users", uid)); return s.exists() ? s.data() : null; },
      saveProfile(uid, p){ return fs.setDoc(fs.doc(db, "ppc_users", uid), strip(p)); },
      saveLeader(uid, l){ return fs.setDoc(fs.doc(db, "ppc_leaderboard", uid), strip(l)); },
      async leaders(n){
        const q = fs.query(fs.collection(db, "ppc_leaderboard"), fs.orderBy("xp", "desc"), fs.limit(n));
        return (await fs.getDocs(q)).docs.map(d => ({ uid: d.id, ...d.data() }));
      },
      async rank(xp){
        const q = fs.query(fs.collection(db, "ppc_leaderboard"), fs.where("xp", ">", xp));
        return 1 + (await fs.getCountFromServer(q)).data().count;
      },
      async count(){ return (await fs.getCountFromServer(fs.collection(db, "ppc_leaderboard"))).data().count; },
      createCert(id, c){ return fs.setDoc(fs.doc(db, "ppc_certificates", id), strip(c)); },
      async getCert(id){ const s = await fs.getDoc(fs.doc(db, "ppc_certificates", id)); return s.exists() ? s.data() : null; }
    };
  }

  /* ======================= State ======================= */

  let backend = null, user = null, profile = null, stats = null, authKnown = false;
  const listeners = [];
  let gateWaiters = [];
  let backendReady;

  function emit(){
    const snap = { user, profile, stats, demo: DEMO };
    listeners.forEach(fn => { try{ fn(snap); }catch(e){ console.error(e); } });
    document.dispatchEvent(new CustomEvent("ppc:change", { detail: snap }));
    renderChips();
  }

  function leaderRow(p, s){
    return { nickname: p.nickname, xp: s.xp, level: s.level, passed: s.passed, badges: s.badges.length, updatedAt: Date.now() };
  }

  let saveTimer = null, saving = Promise.resolve(), saveOk = true;
  function save(now){
    if (!user || !profile) return saving;
    clearTimeout(saveTimer);
    const run = () => {
      const uid = user.uid, p = clone(profile), s = G.compute(p);
      p.updatedAt = Date.now();
      saving = saving.then(() => Promise.all([backend.saveProfile(uid, p), backend.saveLeader(uid, leaderRow(p, s))]))
        .then(() => { saveOk = true; })
        .catch(err => { saveOk = false; console.error(err); toast("⚠️ Could not save your progress. Check your connection.", "bad"); });
      return saving;
    };
    if (now) return run();
    saveTimer = setTimeout(run, 900);
    return saving;
  }
  addEventListener("pagehide", () => { if (saveTimer){ clearTimeout(saveTimer); saveTimer = null; save(true); } });

  // Re-compute stats, show XP / level / badge toasts, save and notify.
  function changed(opts = {}){
    const before = stats;
    stats = G.compute(profile);
    if (before && !opts.quiet) celebrate(before, stats);
    if (!opts.nosave) save(opts.now);
    emit();
  }

  function touchDay(){
    const t = today(), y = today(new Date(Date.now() - 864e5));
    if (profile.lastDay === t) return false;
    profile.streak = profile.lastDay === y ? (profile.streak || 0) + 1 : 1;
    profile.bestStreak = Math.max(profile.bestStreak || 0, profile.streak);
    profile.days = (profile.days || 0) + 1;
    profile.lastDay = t;
    return true;
  }

  // Quiz answers saved before accounts existed ("ppcQuiz:N") move to the student who registers here.
  function adoptLegacy(uid){
    for (let n = 1; n <= G.QUIZZES; n++){
      const old = localStorage.getItem("ppcQuiz:" + n);
      if (old === null) continue;
      if (localStorage.getItem(`ppcQuiz:${uid}:${n}`) === null) localStorage.setItem(`ppcQuiz:${uid}:${n}`, old);
      localStorage.removeItem("ppcQuiz:" + n);
    }
  }

  function applyAttempt(n, att){
    profile.quizzes = profile.quizzes || {};
    const q = clone(profile.quizzes[n] || { attempts: 0 });
    const id = Number(att.id) || 0;
    if (q.lastId && id < q.lastId) return false; // an older attempt than the one on record
    if (q.lastId !== id){
      if (q.last){
        q.best = { a: Math.max((q.best||{}).a || 0, q.last.a || 0), total: Math.max((q.best||{}).total || 0, q.last.total || 0) };
        if (G.passes(q.last.a, q.last.total)) q.passedEver = true;
      }
      q.attempts = (q.attempts || 0) + 1;
      q.lastId = id;
      q.firstAt = q.firstAt || id;
    }
    q.last = { a: Number(att.a) || 0, total: Number(att.total) || 0 };
    if (G.passes(q.last.a, q.last.total) && !q.passedAt) q.passedAt = Date.now();
    const same = JSON.stringify(q) === JSON.stringify(profile.quizzes[n] || null);
    profile.quizzes[n] = q;
    return !same;
  }

  /* ------- Marks earned in demo mode, still stored in this browser ------- */
  function demoData(){ try{ return JSON.parse(localStorage.getItem("ppcDemo")) || {}; }catch(e){ return {}; } }
  const demoStudents = () => DEMO ? [] : Object.entries(demoData().users || {});

  // Copy the demo student's saved quiz answers to the real account.
  function copyDemoAnswers(from, to){
    for (let n = 1; n <= G.QUIZZES; n++){
      const old = localStorage.getItem(`ppcQuiz:${from}:${n}`);
      if (old !== null && localStorage.getItem(`ppcQuiz:${to}:${n}`) === null) localStorage.setItem(`ppcQuiz:${to}:${n}`, old);
    }
  }
  // Called only after the cloud save worked, so marks can be imported once and are never lost.
  function removeDemo(id){
    const d = demoData();
    if (d.users) delete d.users[id];
    if (d.leaders) delete d.leaders[id];
    if (d.current === id) delete d.current;
    if (d.last === id) delete d.last;
    localStorage.setItem("ppcDemo", JSON.stringify(d));
    for (let n = 1; n <= G.QUIZZES; n++) localStorage.removeItem(`ppcQuiz:${id}:${n}`);
  }

  // Results saved in this browser that the cloud has not seen yet.
  function syncLocal(){
    let any = false;
    for (let n = 1; n <= G.QUIZZES; n++){
      try{
        const s = JSON.parse(localStorage.getItem(`ppcQuiz:${user.uid}:${n}`));
        if (s && s.submitted && s.summary) any = applyAttempt(n, { id: s.submittedAt, a: s.summary.a, total: s.summary.total }) || any;
      }catch(e){}
    }
    return any;
  }

  async function loadProfile(){
    try{ profile = await backend.getProfile(user.uid); }
    catch(e){ console.error(e); profile = null; toast("⚠️ Could not load your profile. Check your connection.", "bad"); }
    if (profile){
      localStorage.setItem(UID_KEY, user.uid);
      const a = touchDay(), b = syncLocal(), c = applySlides();
      stats = G.compute(profile);
      if (a || b || c) save(true);
      emit();
      gateWaiters.forEach(w => w({ user, profile })); gateWaiters = [];
      closeGate();
    } else {
      stats = null; emit();
      if (gateWaiters.length || gateOpen) showGate("register");
    }
  }

  /* ======================= UI: toasts ======================= */

  let toastBox = null;
  function toast(html, kind){
    if (!toastBox){ toastBox = document.createElement("div"); toastBox.className = "ppc-toasts"; toastBox.setAttribute("aria-live", "polite"); document.body.appendChild(toastBox); }
    const t = document.createElement("div");
    t.className = "ppc-toast" + (kind ? " " + kind : "");
    t.innerHTML = html;
    toastBox.appendChild(t);
    setTimeout(() => t.classList.add("out"), 4200);
    setTimeout(() => t.remove(), 4700);
  }
  function celebrate(a, b){
    if (b.xp > a.xp) toast(`<b>+${b.xp - a.xp} XP</b> <span>${b.xp} XP total</span>`, "xp");
    if (b.level > a.level) toast(`<b>🎉 Level up!</b> <span>Level ${b.level} · ${esc(b.name)}</span>`, "lvl");
    b.badges.filter(id => !a.badges.includes(id)).forEach(id => {
      const bd = G.BADGES.find(x => x.id === id);
      toast(`<b>${bd.icon} Badge unlocked</b> <span>${esc(bd.name)}</span>`, "badge");
    });
  }

  /* ======================= UI: account button ======================= */

  const initials = s => (String(s || "?").trim().split(/\s+/).map(w => w[0]).join("").slice(0, 2) || "?").toUpperCase();
  function avatarColor(id){
    let h = 2166136261; // FNV-1a, so similar ids still get different colours
    for (const c of String(id)){ h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
    const P = ["#0d47a1", "#00838f", "#6a3fb5", "#c2185b", "#2e7d32", "#ef6c00", "#5d4037", "#1565c0", "#ad1457", "#00695c", "#4527a0", "#d84315"];
    return P[(h >>> 0) % P.length];
  }
  const avatar = (nick, uid, cls = "") => `<span class="ppc-av ${cls}" style="background:${avatarColor(uid)}">${esc(initials(nick))}</span>`;

  function renderChips(){
    document.querySelectorAll("[data-account]").forEach(slot => {
      if (!authKnown){ slot.innerHTML = ""; return; }
      if (!user || !profile){
        slot.innerHTML = `<button type="button" class="ppc-chip signin">${GLOGO}<span>Sign in</span></button>`;
        slot.querySelector("button").onclick = () => requireUser({ optional: true });
        return;
      }
      slot.innerHTML = `
        <button type="button" class="ppc-chip" aria-haspopup="true" aria-expanded="false">
          ${avatar(profile.nickname, user.uid)}
          <span class="ppc-chip-meta"><b>${esc(profile.nickname)}</b><small>Lv ${stats.level} · ${stats.xp} XP</small></span>
        </button>
        <div class="ppc-menu" role="menu">
          <div class="ppc-menu-head">${avatar(profile.nickname, user.uid, "lg")}<div><b>${esc(profile.fullName)}</b><small>${esc(stats.name)} · Level ${stats.level}</small></div></div>
          <div class="ppc-menu-xp"><span style="width:${Math.round(stats.progress * 100)}%"></span></div>
          <small class="ppc-menu-next">${stats.next ? `${stats.next - stats.xp} XP to ${esc(stats.nextName)}` : "Top level reached!"}</small>
          <a role="menuitem" href="profile.html">📊 My Progress</a>
          <a role="menuitem" href="leaderboard.html">🏆 Leaderboard</a>
          <a role="menuitem" href="quizzes.html">📝 Quizzes</a>
          <button role="menuitem" type="button" data-out>↪ Sign out</button>
          ${DEMO ? `<small class="ppc-demo-note">Demo mode: saved in this browser only</small>` : ""}
        </div>`;
      const btn = slot.querySelector(".ppc-chip"), menu = slot.querySelector(".ppc-menu");
      btn.onclick = e => { e.stopPropagation(); const open = !menu.classList.contains("open"); closeMenus(); menu.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
      slot.querySelector("[data-out]").onclick = () => signOut();
    });
  }
  function closeMenus(){ document.querySelectorAll(".ppc-menu.open").forEach(m => { m.classList.remove("open"); m.previousElementSibling.setAttribute("aria-expanded", "false"); }); }
  document.addEventListener("click", e => { if (!e.target.closest(".ppc-menu")) closeMenus(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenus(); });

  /* ======================= UI: sign-in gate ======================= */

  const GLOGO = `<svg class="g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.5-.8-3-.8-4.6s.3-3.1.8-4.6l-7.9-6.2C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>`;

  let gate = null, gateOpen = false, gateOptional = false, creating = false, typedName = "";
  function closeGate(){ if (gate){ gate.remove(); gate = null; } gateOpen = false; document.documentElement.classList.remove("ppc-locked"); }
  function showGate(step, err){
    gateOpen = true;
    if (!gate){
      gate = document.createElement("div");
      gate.className = "ppc-gate";
      gate.setAttribute("role", "dialog"); gate.setAttribute("aria-modal", "true"); gate.setAttribute("aria-labelledby", "ppcGateTitle");
      document.body.appendChild(gate);
      document.documentElement.classList.add("ppc-locked");
    }
    const close = gateOptional ? `<button type="button" class="ppc-x" aria-label="Close">✕</button>` : "";
    const demo = DEMO ? `<div class="ppc-demo"><b>Demo mode.</b> Firebase is not connected yet (see <code>FIREBASE_SETUP.md</code>), so accounts are saved in this browser only.</div>` : "";
    if (step === "register"){
      const suggest = (user && user.displayName) || "";
      const demos = demoStudents(), only = demos.length === 1 ? demos[0][0] : "";
      const importBox = demos.length ? `<label>Bring over your practice marks <small>Marks saved in this browser before accounts went online. Pick only your own.</small>
            <select name="demo"><option value="">Don't import any marks</option>${demos.map(([id, p]) =>
              `<option value="${esc(id)}"${id === only ? " selected" : ""}>${esc(p.fullName)} (${esc(p.nickname)}) · ${G.compute(p).xp} XP</option>`).join("")}</select></label>` : "";
      const who = user && (user.username || user.email);
      gate.innerHTML = `<div class="ppc-gate-card">${close}
        <div class="ppc-gate-logo">Py</div>
        <h2 id="ppcGateTitle">Create your student profile</h2>
        <p class="ppc-gate-sub">One last step. Tell us your name so we can put it on your certificates.</p>
        <form class="ppc-form" novalidate>
          ${importBox}
          <label>Full name <small>Printed on your certificates. Use your real name.</small>
            <input name="full" maxlength="60" autocomplete="name" required value="${esc(suggest)}"></label>
          <label>Leaderboard nickname <small>Shown to other students. 2–20 letters, numbers, spaces, _ . -</small>
            <input name="nick" maxlength="20" autocomplete="nickname" required value="${esc(suggest.split(" ")[0] || "")}"></label>
          <p class="ppc-err" role="alert">${esc(err || "")}</p>
          <button class="ppc-btn" type="submit">Start learning →</button>
        </form>
        <p class="ppc-fine">${who && !DEMO ? `Signed in as ${esc(who)}. ` : ""}<button type="button" class="ppc-link" data-out>Use a different account</button></p>
        ${demo}
      </div>`;
      const f = gate.querySelector("form");
      const fill = () => {
        const found = demos.find(([id]) => f.demo && id === f.demo.value);
        if (found){ f.full.value = found[1].fullName || ""; f.nick.value = found[1].nickname || ""; }
      };
      if (f.demo){ f.demo.onchange = fill; fill(); }
      f.onsubmit = async e => {
        e.preventDefault();
        const fullName = f.full.value.trim().replace(/\s+/g, " "), nickname = f.nick.value.trim().replace(/\s+/g, " ");
        const bad = fullName.length < 3 ? "Please enter your full name." : !NICK_RE.test(nickname) ? "Nickname must be 2–20 letters, numbers, spaces, _ . or -" : "";
        if (bad){ f.querySelector(".ppc-err").textContent = bad; return; }
        f.querySelector("button[type=submit]").disabled = true;
        try{ await register(fullName, nickname, f.demo ? f.demo.value : ""); }
        catch(ex){ console.error(ex); showGate("register", "Could not save your profile. Please try again."); }
      };
      setTimeout(() => f.full.focus(), 30);
    } else {
      gate.innerHTML = `<div class="ppc-gate-card">${close}
        <div class="ppc-gate-logo">Py</div>
        <h2 id="ppcGateTitle">Sign in to continue</h2>
        <p class="ppc-gate-sub">Sign in to take the quizzes, track your marks and earn rewards.</p>
        <ul class="ppc-perks">
          <li><span>⭐</span>Earn XP and level up</li>
          <li><span>🏆</span>Climb the class leaderboard</li>
          <li><span>🎓</span>Unlock shareable certificates</li>
          <li><span>☁️</span>Your progress on every device</li>
        </ul>
        <button type="button" class="ppc-gbtn" data-in>${GLOGO}<span>${DEMO ? "Continue as demo student" : "Continue with Google"}</span></button>
        ${DEMO ? `<button type="button" class="ppc-link" data-new>Create another demo student</button>` : ""}
        ${DEMO ? "" : `<p class="ppc-fine">or use a username</p>
        <form class="ppc-form" novalidate>
          <label>Username <small>3–20 letters or numbers. You may use . _ - between them.</small>
            <input name="username" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" value="${esc(typedName)}"></label>
          <label>Password <small>At least 6 characters.</small>
            <input name="password" type="password" autocomplete="${creating ? "new-password" : "current-password"}"></label>
          ${creating ? `<label>Password again <small>Write it down: a forgotten password cannot be reset.</small>
            <input name="again" type="password" autocomplete="new-password"></label>` : ""}
          <button class="ppc-btn" type="submit">${creating ? "Create account" : "Sign in"}</button>
        </form>
        <button type="button" class="ppc-link" data-mode>${creating ? "I already have an account" : "New here? Create a username account"}</button>`}
        <p class="ppc-err" role="alert">${esc(err || "")}</p>
        <p class="ppc-fine">We use your name and sign-in details only to save your progress. Other students see just your nickname, level and XP.</p>
        ${demo}
      </div>`;
      const go = async fresh => {
        gate.querySelectorAll("button").forEach(b => b.disabled = true);
        try{ await (await backendReady).signIn(fresh); }
        catch(e){ showGate("signin", authError(e)); }
      };
      gate.querySelector("[data-in]").onclick = () => go(false);
      const nb = gate.querySelector("[data-new]"); if (nb) nb.onclick = () => go(true);
      const f = gate.querySelector("form");
      if (f){
        gate.querySelector("[data-mode]").onclick = () => { typedName = f.username.value; creating = !creating; showGate("signin"); };
        f.onsubmit = async e => {
          e.preventDefault();
          const name = f.username.value.trim().toLowerCase(), pw = f.password.value;
          const bad = !USER_RE.test(name) ? "Username must be 3–20 letters or numbers, with . _ - only between them."
            : pw.length < 6 ? "Password must be at least 6 characters."
            : creating && pw !== f.again.value ? "The two passwords do not match." : "";
          if (bad){ gate.querySelector(".ppc-err").textContent = bad; return; }
          typedName = name;
          gate.querySelectorAll("button").forEach(b => b.disabled = true);
          try{ const b = await backendReady; await (creating ? b.signUpName(name, pw) : b.signInName(name, pw)); }
          catch(ex){ showGate("signin", authError(ex)); }
        };
      }
    }
    const x = gate.querySelector(".ppc-x"); if (x) x.onclick = () => { closeGate(); gateWaiters = []; };
    const out = gate.querySelector("[data-out]"); if (out) out.onclick = () => signOut();
  }
  function authError(e){
    const c = (e && e.code) || "";
    if (c === "auth/popup-closed-by-user" || c === "auth/cancelled-popup-request") return "";
    if (c === "auth/unauthorized-domain") return "This website address is not yet allowed to sign in. Ask your lecturer to add it in Firebase (Authentication → Settings → Authorized domains).";
    if (c === "auth/email-already-in-use") return "That username is taken. Please choose another.";
    if (c === "auth/invalid-credential" || c === "auth/wrong-password" || c === "auth/user-not-found") return "Wrong username or password.";
    if (c === "auth/too-many-requests") return "Too many attempts. Please wait a few minutes and try again.";
    if (c === "auth/network-request-failed") return "No internet connection. Please try again.";
    console.error(e);
    return `Sign-in failed (${c || (e && e.message) || "unknown error"}). Please try again.`;
  }

  async function register(fullName, nickname, demoId){
    adoptLegacy(user.uid);
    profile = { fullName, nickname, email: user.email || "", createdAt: Date.now(), quizzes: {}, slides: {}, certs: {}, days: 0, streak: 0, bestStreak: 0 };
    if (user.username) profile.username = user.username;
    const old = demoId && (demoData().users || {})[demoId];
    if (old){
      // Certificates are not copied: demo ones exist only in this browser. They can be claimed again.
      ["quizzes", "slides", "days", "streak", "bestStreak", "lastDay"].forEach(k => { if (old[k] !== undefined) profile[k] = old[k]; });
      copyDemoAnswers(demoId, user.uid);
    }
    touchDay(); syncLocal(); applySlides();
    localStorage.setItem(UID_KEY, user.uid);
    stats = G.compute(profile);
    await save(true);
    if (!saveOk){ profile = null; stats = null; throw new Error("Profile was not saved"); }
    if (old) removeDemo(demoId);
    emit();
    closeGate();
    toast(`<b>👋 Welcome, ${esc(nickname)}!</b> <span>Finish slides and quizzes to earn XP.</span>`, "lvl");
    gateWaiters.forEach(w => w({ user, profile })); gateWaiters = [];
  }

  /* ======================= Public API ======================= */

  function requireUser(opts = {}){
    return new Promise(resolve => {
      if (user && profile) return resolve({ user, profile });
      gateWaiters.push(resolve);
      gateOptional = !!opts.optional;
      if (authKnown) showGate(user ? "register" : "signin");
    });
  }

  async function signOut(){
    closeMenus();
    await save(true);
    localStorage.removeItem(UID_KEY);
    await (await backendReady).signOut();
  }

  function onChange(fn){ listeners.push(fn); if (authKnown) fn({ user, profile, stats, demo: DEMO }); }

  function recordQuiz(n, att){
    if (!profile || !att || !att.id) return;
    const isNew = !profile.quizzes || !profile.quizzes[n] || profile.quizzes[n].lastId !== Number(att.id);
    if (applyAttempt(n, att)) changed({ now: isNew });
  }

  // Finished slide decks seen before the profile has loaded are kept until it has.
  const pendingSlides = new Set();
  function applySlides(){
    profile.slides = profile.slides || {};
    let any = false;
    pendingSlides.forEach(n => { if (!profile.slides[n]){ profile.slides[n] = Date.now(); any = true; } });
    pendingSlides.clear();
    return any;
  }
  function recordSlides(n){
    pendingSlides.add(n);
    if (profile && applySlides()) changed({ now: true });
  }

  async function updateNames({ fullName, nickname }){
    fullName = String(fullName || "").trim().replace(/\s+/g, " ");
    nickname = String(nickname || "").trim().replace(/\s+/g, " ");
    if (fullName.length < 3) throw new Error("Please enter your full name.");
    if (!NICK_RE.test(nickname)) throw new Error("Nickname must be 2–20 letters, numbers, spaces, _ . or -");
    profile.fullName = fullName; profile.nickname = nickname;
    changed({ now: true, quiet: true });
    await saving;
  }

  async function issueCertificate(kind, title){
    if (!profile) throw new Error("Not signed in");
    profile.certs = profile.certs || {};
    if (profile.certs[kind]) return profile.certs[kind];
    const s = G.compute(profile);
    const m = /^q(\d+)$/.exec(kind);
    const ok = kind === "course" ? s.passed >= G.QUIZZES : (m && s.results[m[1]] && s.results[m[1]].passed);
    if (!ok) throw new Error("Not eligible yet");
    const id = randomId(12);
    await saving;
    await backend.createCert(id, {
      uid: user.uid, kind, session: m ? Number(m[1]) : null, title: String(title || "").slice(0, 120),
      fullName: profile.fullName, issuedAt: Date.now(), course: CFG.courseName || "Python Programming Concepts"
    });
    profile.certs[kind] = id;
    changed({ now: true, quiet: true });
    await saving;
    return id;
  }

  async function getCertificate(id){ return (await backendReady).getCert(id); }
  async function leaders(n = 50){ return (await backendReady).leaders(n); }
  async function myRank(){
    if (!stats) return null;
    const b = await backendReady;
    const [rank, total] = await Promise.all([b.rank(stats.xp), b.count()]);
    return { rank, total };
  }

  function quizKey(n){
    const uid = (user && user.uid) || localStorage.getItem(UID_KEY);
    return uid ? `ppcQuiz:${uid}:${n}` : `ppcQuiz:${n}`;
  }

  window.PPC = {
    demo: DEMO, config: CFG,
    onChange, requireUser, signIn: () => requireUser({ optional: true }), signOut,
    recordQuiz, recordSlides, updateNames, issueCertificate, getCertificate, leaders, myRank, quizKey,
    avatar, toast, esc,
    get user(){ return user; }, get profile(){ return profile; }, get stats(){ return stats; }
  };

  // Session pages announce when the last slide is reached.
  document.addEventListener("ppc:slides-done", e => recordSlides(e.detail.session));

  /* ======================= Boot ======================= */

  backendReady = (DEMO ? Promise.resolve(demoBackend()) : firebaseBackend()).then(b => {
    backend = b;
    b.onAuth(async u => {
      authKnown = true;
      user = u;
      if (!u){
        profile = null; stats = null;
        localStorage.removeItem(UID_KEY);
        emit();
        if (gateWaiters.length) showGate("signin");
        return;
      }
      await loadProfile();
    });
    return b;
  }).catch(err => {
    console.error(err);
    authKnown = true; emit();
    toast("⚠️ Could not connect to the sign-in service. Check your internet connection and reload.", "bad");
    throw err;
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderChips); else renderChips();
})();
