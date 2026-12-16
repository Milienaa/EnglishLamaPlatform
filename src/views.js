
/* =========================================================
   HELPERS
   ========================================================= */
const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s||"").toLowerCase().replace(/[’‘`]/g,"'").replace(/[.!?,;:]/g,"").replace(/\s+/g," ").trim();
const svg = (p, sw) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw||2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
/* icon set */
const ICON = {
  home: svg('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  course: svg('<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>'),
  words: svg('<rect x="3" y="6" width="14" height="14" rx="3"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/>'),
  progress: svg('<path d="M4 20V11M10 20V5M16 20v-6M22 20H2"/>'),
  play: svg('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'),
  check: svg('<path d="m5 12 5 5 9-10"/>', 3),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>', 2.4),
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  backArrow: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  bulb: svg('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'),
  help: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>'),
  flag: svg('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
  lock: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  fire: svg('<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2.5 2 3 0-3-.5-5.5 1-8.5z"/>'),
  heart: svg('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  spark: svg('<path d="M7 17 17 7M9 7h8v8"/>', 2.2)
};
const MARK = ICON.heart.replace('aria-hidden="true"', 'class="oe-card__mark" aria-hidden="true"');
/* brand assets: the logo is always white on black; the llama is the brand character */
const LOGO_SRC = "assets/brand/englishlama-logo.svg";
const LLAMA_SRC = "assets/brand/llama.svg";
const mascot = (cls) => `<img class="oe-mascot ${cls||""}" src="${LLAMA_SRC}" alt="" width="200" height="200">`;
/* kept for older calls: the illustration is now the llama */
const blocks = () => mascot();

/* text-to-speech: the browser's built-in voices, no AI involved */
const TTS = {
  ok: typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance !== "undefined",
  voices: [],
  load(){ if(!this.ok) return; try{ this.voices = speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)); }catch(e){} },
  pick(alt){
    const gb = this.voices.filter(v=>/en[-_]GB/i.test(v.lang));
    const pool = gb.length ? gb : this.voices;
    if (!pool.length) return null;
    return pool[alt ? Math.min(1, pool.length-1) : 0];
  },
  say(text, opts){
    opts = opts || {};
    if (!this.ok) { toast(t("ttsNo")); return; }
    try {
      if (!opts.queue) speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/_+/g,""));
      const v = this.pick(opts.alt); if (v) u.voice = v;
      u.lang = v ? v.lang : "en-GB";
      u.rate = opts.rate || .9; u.pitch = opts.pitch || 1;
      if (opts.onstart) u.onstart = opts.onstart;
      if (opts.onend) { u.onend = opts.onend; u.onerror = opts.onend; }
      speechSynthesis.speak(u);
    } catch(e) { toast(t("ttsFail")); }
  },
  stop(){ try{ speechSynthesis.cancel(); }catch(e){} }
};
if (TTS.ok){ TTS.load(); try{ speechSynthesis.onvoiceschanged = () => TTS.load(); }catch(e){} }
const speakBtn = (text, label) => `<button class="oe-icon-btn" data-say="${esc(text)}" aria-label="${esc(t("listenTo",{t:label||text}))}" title="${esc(t("listen"))}">${ICON.play}</button>`;

function toast(msg){
  const el = document.createElement("div"); el.className="oe-toast"; el.setAttribute("role","status"); el.textContent=msg;
  document.body.appendChild(el); setTimeout(()=>el.remove(), 2600);
}
function streak(){
  let n=0, d=today();
  if (!S.days[d]) d = addDays(d,-1);
  while (S.days[d] && S.days[d].steps>0){ n++; d=addDays(d,-1); }
  return n;
}
const totalMinutes = () => Object.values(S.days).reduce((a,d)=>a+(d.min||0),0);
const dueWords = () => { const td=today(); return Object.keys(S.words).filter(id=>S.words[id].due<=td); };
const lessonsCompleted = () => Object.values(S.lessons).filter(l=>l.completed).length;
const lessonId = (m, i) => `a1-${m.id}-l${i+1}`;
const isAvailable = lid => !!LESSON_CONTENT[lid];
/* status: new · progress · review (finished, goal not yet met) · done */
function status(lid){
  const l = S.lessons[lid];
  if (!l) return "new";
  if (l.completed) return l.pass ? "done" : "review";
  return Object.keys(l.done).length ? "progress" : "new";
}
const moduleDone = m => m.lessons.filter((_,i)=>S.lessons[lessonId(m,i)]&&S.lessons[lessonId(m,i)].completed).length;
function nextLesson(){
  for (const m of MODULES){ for (let i=0;i<5;i++){ const id=lessonId(m,i); if(isAvailable(id) && !(S.lessons[id]&&S.lessons[id].completed)) return {m,i,id}; } }
  for (const m of MODULES){ for (let i=0;i<5;i++){ const id=lessonId(m,i); if(isAvailable(id)) return {m,i,id,review:true}; } }
  return null;
}
const statusBadge = (lid) => {
  if (!isAvailable(lid)) return "";   /* all lessons will be open: no "available / coming soon" labels */
  return {new:"", progress:`<span class="oe-badge oe-badge--progress">${t("badgeProgress")}</span>`, review:`<span class="oe-badge oe-badge--review">${t("badgeReview")}</span>`, done:`<span class="oe-badge oe-badge--done">${t("badgeDone")}</span>`}[status(lid)];
};
/* module description: Ukrainian title + outcome in UA, the outcome alone in EN */
const moduleText = m => typo(lang()==="uk" ? `${esc(m.uk)}. ${esc(m.outcome)}.` : `${esc(m.outcome)}.`);
const stageName = sg => lang()==="uk" ? `${sg.en} · ${sg.uk}` : sg.en;

/* =========================================================
   ROUTER & SHELL
   ========================================================= */
let courseLevel = "A1";
let openModules = {};
let reviewSession = null;
let enterAnim = true;
const route = () => (location.hash||"#home").slice(1);
function go(h){ if (location.hash === "#"+h) render(); else location.hash = h; }
/* where each module / lesson page was opened from, so "back" returns there (kept for the browser tab) */
let navFrom = {};
try { navFrom = JSON.parse(sessionStorage.getItem("englishlama-from") || "{}"); } catch(e) {}
const isTop = r => ["home","course","words","progress"].includes(r);
function rememberOrigin(from, to){
  if (to.startsWith("module-")){
    if (isTop(from)) navFrom[to] = from;
    else if (from.startsWith("module-")) navFrom[to] = navFrom[from] || "course";   /* previous / next module keeps the origin */
  } else if (to.startsWith("lesson-")){
    if (isTop(from) || from.startsWith("module-")) navFrom[to] = from;
  } else return;
  try { sessionStorage.setItem("englishlama-from", JSON.stringify(navFrom)); } catch(e) {}
}
const backHref = (r, fallback) => "#" + (navFrom[r] || fallback);
function backLabel(href){
  const k = href.slice(1);
  if (k.startsWith("module-")){ const m = MODULES.find(x=>x.id===k.slice(7)); return m ? `${t("module")} ${m.n}` : t("courseProgram"); }
  return {home:t("navHome"), course:t("courseProgram"), words:t("navWords"), progress:t("navProgress")}[k] || t("courseProgram");
}
window.addEventListener("hashchange", e=>{
  let from = "home"; try { from = (new URL(e.oldURL).hash || "#home").slice(1); } catch(err) {}
  rememberOrigin(from, route());
  TTS.stop(); enterAnim = true; render(); window.scrollTo(0,0);
});

function render(){
  applyPrefs();
  const r = route();
  const app = document.getElementById("app");
  if (r.startsWith("lesson-")){ const lid=r.slice(7); if (LESSON_CONTENT[lid]){ app.innerHTML = renderLesson(lid); afterLesson(lid); startStudyClock(); return; } }
  stopStudyClock();
  if (reviewSession) startStudyClock();
  let key = r, html;
  if (r.startsWith("module-") && MODULES.find(m=>m.id===r.slice(7))){ key="course"; html=renderModule(r.slice(7)); }
  else {
    const views = {home:renderHome, course:renderCourse, words:renderWords, progress:renderProgress};
    key = views[r] ? r : "home"; html = views[key]();
  }
  app.innerHTML = shell(key, html);
  updateSync();
  if (!S.onboarded) openOnboarding();
}
/* language & theme switches, used in the top bar */
function prefButtons(){
  const dark = S.theme !== "light";
  return `<button class="oe-pref-btn" data-lang="${lang()==="uk"?"en":"uk"}" aria-label="${esc(t("switchLang"))}" title="${esc(t("switchLang"))}">${t("switchLangShort")}</button>
    <button class="oe-pref-btn" data-theme-set="${dark?"light":"dark"}" aria-label="${esc(dark?t("themeToLight"):t("themeToDark"))}" title="${esc(dark?t("themeToLight"):t("themeToDark"))}">${dark?ICON.sun:ICON.moon}</button>`;
}
function shell(active, content){
  const nav = [["home",t("navHome")],["course",t("navCourse")],["words",t("navWords")],["progress",t("navProgress")]];
  const due = dueWords().length;
  const name = S.name || "Learner";
  const st = streak();
  return `<header class="oe-topbar"><div class="oe-wrap oe-topbar__inner">
      <a class="oe-logo" href="#home" aria-label="${esc(t("logoHome"))}"><img src="${LOGO_SRC}" alt="EnglishLama" width="160" height="72"></a>
      <nav class="oe-nav" aria-label="${esc(t("mainNav"))}">${nav.map(([k,l])=>`<a class="oe-nav-pill" href="#${k}" ${active===k?'aria-current="page"':""}>${l}${k==="words"&&due?`<span class="oe-nav-pill__count oe-nums">${due}</span>`:""}</a>`).join("")}</nav>
      <div class="oe-account">
        ${prefButtons()}
        <a class="oe-streak-pill oe-nums" href="#progress" aria-label="${esc(t("streakAria",{n:st, days:pl(st,"days")}))}">${ICON.fire}${st}</a>
        <button class="oe-profile-btn" data-edit-profile aria-label="${esc(t("profile"))}"><span class="oe-profile-btn__name">${esc(name)}</span><span class="oe-profile-btn__avatar">${esc(name.charAt(0).toUpperCase())}</span></button>
      </div>
    </div></header>
    <main class="view" id="main"><div class="oe-wrap">${content}</div></main>
    <footer class="oe-footer"><div class="oe-wrap oe-footer__inner"><span class="tagline">${t("tagline")}</span><span class="body-sm oe-muted">© ${new Date().getFullYear()} EnglishLama</span></div></footer>
    <nav class="oe-tabbar" aria-label="${esc(t("mainNav"))}">${nav.map(([k,l])=>`<a href="#${k}" ${active===k?'aria-current="page"':""}>${ICON[k]}${l}</a>`).join("")}</nav>`;
}

function moduleCard(m){
  const done = moduleDone(m);
  const dots = m.lessons.map((_,i)=>{ const s=status(lessonId(m,i)); return `<i class="${s==="done"?"is-done":s==="progress"||s==="review"?"is-progress":""}"></i>`; }).join("");
  return `<a class="oe-card" href="#module-${m.id}">
    <div class="oe-card__body"><div class="oe-card__head"><span class="oe-card__label">${t("module")} ${m.n}</span></div>
      <h3 class="oe-card__title">${esc(m.title)}</h3><p class="oe-card__text">${moduleText(m)}</p></div>
    <div class="oe-card__foot"><div class="oe-card__meta"><b class="oe-nums">${done}/5</b> ${t("lessonsOf")}</div><span class="oe-dots" aria-hidden="true">${dots}</span><span class="oe-card__arrow">${ICON.arrow}</span></div>
  </a>`;
}

/* "Check yourself": a checkpoint in the student's words; locked until its modules' lessons are done */
const checkCan = c => lang()==="uk" ? c.canUk : c.canEn;
function checkInfo(c){
  const idx = MODULES.findIndex(m=>m.id===c.after);
  const mods = c.final ? MODULES : MODULES.slice(idx-1, idx+1);
  const total = mods.length*5;
  const done = mods.reduce((a,m)=>a+moduleDone(m),0);
  const passed = !!(S.checks && S.checks[c.id]);
  return {mods, total, done, passed, open: done>=total};
}
function checkCard(c, standalone){
  const k = checkInfo(c);
  const when = c.final ? t("checkAll") : t("checkModules",{a:k.mods[0].n, b:k.mods[1].n});
  const label = standalone ? `${t("checkYourself")} · ${when}` : when;
  const state = k.passed ? `<span class="oe-badge oe-badge--done">${ICON.check} ${t("checkPassed")}</span>`
    : k.open ? `<button class="oe-btn oe-btn--primary oe-btn--sm" data-start-check="${esc(c.id)}">${t("checkStart")}</button>`
    : `<div class="grow stack-sm"><div class="oe-progress"><span style="width:${Math.round(k.done/k.total*100)}%"></span></div><span class="body-sm oe-muted oe-nums">${ICON.lock.replace('aria-hidden','class="oe-inline-icon" aria-hidden')} ${t("checkProgress",{a:k.done,b:k.total})}</span></div>`;
  return `<section class="oe-card oe-check-card ${k.open||k.passed?"is-open":""} ${c.final?"is-final":""}" aria-label="${esc(t("checkYourself"))}: ${esc(checkCan(c))}">
    <div class="oe-card__body"><div class="oe-card__head"><span class="oe-card__label">${label}</span><img class="oe-check-card__llama" src="${LLAMA_SRC}" alt="" width="56" height="56"></div>
      <h3 class="oe-card__title">${typo(esc(checkCan(c)))}</h3>
      <p class="oe-card__text">${t("checkMeta")}</p></div>
    <div class="oe-card__foot">${state}</div>
  </section>`;
}
/* modules grid, and the "Check yourself" cards as their own block */
const moduleGrid = () => `<div class="grid-cards">${MODULES.map(moduleCard).join("")}</div>`;
const checkGrid = () => `<div class="grid-cards grid-cards--checks">${CHECKPOINTS.map(c=>checkCard(c)).join("")}</div>`;
function badgeList(){
  return `<div class="oe-badges">${CHECKPOINTS.map(c=>{ const p = !!(S.checks && S.checks[c.id]); return `<div class="oe-badge-item ${p?"is-earned":""}"><span class="oe-badge-item__disc"><img src="${LLAMA_SRC}" alt="" width="48" height="48"></span><span class="body-sm">${typo(esc(checkCan(c)))}</span></div>`; }).join("")}</div>`;
}

/* StreakCard */
function streakCard(){
  const n = streak(), td = today();
  const doneToday = S.days[td] && S.days[td].steps > 0;
  const hint = n===0 ? t("streakHint0") : doneToday ? t("streakHintDone") : t("streakHintGo");
  const dow = (new Date().getDay()+6)%7;
  const names = t("dayNames");
  const days = names.map((d,i)=>{
    const iso = addDays(td, i-dow); const on = S.days[iso] && S.days[iso].steps>0;
    return `<li class="oe-day ${on?"is-done":""} ${i===dow?"is-today":""}" aria-label="${d}${on?t("dayStudied"):""}${i===dow?t("dayToday"):""}"><span class="oe-day__dot">${ICON.check}</span><span class="oe-day__name">${d}</span></li>`;
  }).join("");
  return `<section class="oe-card oe-streak" aria-label="${esc(t("streakTitle"))}">
    <div class="oe-card__body"><div class="oe-card__head"><span class="oe-card__label">${t("streakTitle")}</span>${ICON.fire.replace('aria-hidden="true"','class="oe-card__mark" aria-hidden="true"')}</div>
      <div class="oe-streak__count"><b class="oe-nums">${n}</b><span>${pl(n,"days")} ${t("inARow")}</span></div>
      <p class="oe-streak__hint">${hint}</p></div>
    <div class="oe-card__foot"><ol class="oe-streak__week">${days}</ol></div>
  </section>`;
}

/* ---------- HOME ---------- */
function renderHome(){
  const nx = nextLesson();
  const name = S.name ? esc(S.name) : "";
  const due = dueWords().length;
  const words = Object.keys(S.words).length;
  let cont = "";
  if (nx){
    const C = LESSON_CONTENT[nx.id], l = S.lessons[nx.id];
    const doneN = l ? Object.keys(l.done).length : 0, steps = C.steps.length;
    const label = nx.review ? t("stReview") : doneN ? t("stContinue") : t("stStart");
    cont = `<a class="oe-card oe-card--soft oe-card--lg" href="#lesson-${nx.id}" aria-label="${esc(label)}: ${esc(C.title)}">
      <div class="oe-card__body"><div class="oe-card__row"><div>
        <span class="oe-card__label">${t("nextLesson")} · ${t("module")} ${nx.m.n} · ${t("lesson")} ${nx.i+1}</span>
        <h3 class="oe-card__title">${esc(C.title)}</h3><p class="oe-card__text">${typo(esc(C.cando))}</p>
        <p class="oe-card__voice">${t("voiceStart")}</p></div>
        <img class="oe-card__mascot" src="${LLAMA_SRC}" alt="" width="120" height="120"></div></div>
      <div class="oe-card__foot">
        <div class="oe-statline"><div><b class="oe-nums">${steps}</b><span>${t("steps")}</span></div><div><b class="oe-nums">35</b><span>${t("minutes")}</span></div><div><b class="oe-nums">16</b><span>${t("phrases")}</span></div></div>
        <div class="grow stack-sm"><div class="oe-progress" role="progressbar" aria-valuenow="${doneN}" aria-valuemin="0" aria-valuemax="${steps}"><span style="width:${Math.round(doneN/steps*100)}%"></span></div><span class="body-sm oe-muted oe-nums">${t("stepsOf",{a:doneN,b:steps})}</span></div>
        <span class="oe-btn oe-btn--primary oe-btn--sm">${label}</span>
      </div></a>`;
  }
  return `<section class="hero">
    <div><h1 class="display-xl hero-title">${name?`<span class="hero-hi">${t("hi",{name})}</span>`:""}<span>${t("heroTitle")}</span> <span class="hero-accent">${t("heroTitle2")}</span></h1>
      <p class="body-lg oe-muted">${t("heroText")}</p>
      <div class="row">${nx?`<a class="oe-btn oe-btn--primary" href="#lesson-${nx.id}">${nx.review?t("stReview"):S.lessons[nx.id]?t("continueStudy"):t("startFirst")}</a>`:""}<a class="oe-btn oe-btn--outline" href="#course">${t("courseProgram")}</a></div></div>
    <section class="oe-panel hero-plan" aria-label="${esc(t("planToday"))}">
      <div><span class="oe-kicker">${t("planToday")}</span>
        <h2 class="heading-lg" style="margin-top:var(--space-2)">${t("planMinutes",{n:S.goal||15})}</h2>
        <ul class="body-sm"><li><b class="oe-nums">1</b>${t("planLesson")}</li><li><b class="oe-nums">${due}</b>${due?t("planDue",{days:pl(due,"words")}):t("planDueNone")}</li></ul></div>
      <div class="plan-art oe-float">${mascot()}</div>
    </section>
  </section>
  <div class="home-row">${cont}
    <div class="home-side">
      ${streakCard()}
      <div class="oe-stat-list home-stats">
        <div class="oe-stat-list__row"><span>${t("lessonsDone")}</span><b class="oe-nums">${lessonsCompleted()}<small>/60</small></b></div>
        <div class="oe-stat-list__row"><span>${t("wordsInList")}</span><b class="oe-nums">${words}</b></div>
        ${due?`<div class="oe-stat-list__action"><a class="oe-btn oe-btn--primary oe-btn--sm oe-btn--block" href="#words" data-start-review>${t("reviewN",{n:due, words:pl(due,"words")})}</a></div>`:""}
      </div>
    </div>
  </div>
  <section class="section">
    <div class="section-head"><div><span class="oe-kicker">${t("levelA1")}</span><h2 class="heading-lg">${t("modulesLessons")}</h2></div><a class="oe-btn oe-btn--outline oe-btn--sm" href="#course">${t("fullProgram")}</a></div>
    ${moduleGrid()}
  </section>
  <section class="section oe-feature">
    <div><span class="oe-kicker">${t("goalKicker")}</span><h2 class="oe-feature__title">${t("goalTitle")}</h2><p class="oe-feature__text">${t("goalText")}</p></div>
    <div class="oe-feature__list">${(lang()==="uk" ? LEVELS[0].outcomeUk : LEVELS[0].outcome).map(o=>`<div>${ICON.check}<span>${typo(esc(o))}</span></div>`).join("")}</div>
  </section>`;
}

/* ---------- COURSE ---------- */
function renderCourse(){
  const lv = LEVELS.find(l=>l.id===courseLevel);
  const lvName = lang()==="uk" ? `${lv.name} · ${lv.uk}` : lv.name;
  const tabs = LEVELS.map(l=>`<button data-level="${l.id}" aria-pressed="${l.id===courseLevel}"><b>${l.id}</b><span>${l.name}</span></button>`).join("");
  const stats = (last) => `<div class="oe-feature__stats"><div><b class="oe-nums">${lv.modules}</b><span>${t("modulesWord")}</span></div><div><b class="oe-nums">${lv.lessons}</b><span>${t("lessonsWord2")}</span></div><div><b class="oe-nums">${lv.hours}</b><span>${t("hoursStudy")}</span></div>${last}</div>`;
  let body;
  if (courseLevel === "A1"){
    body = `<section class="oe-feature" style="margin-top:var(--space-8)">
        <div><span class="oe-kicker">A1 · ${lvName}</span><h2 class="oe-feature__title">${esc(loc(lv,"purpose"))}</h2><p class="oe-feature__text">${typo(esc(loc(lv,"cando")))}</p></div>
        ${stats(`<div><b class="oe-nums is-accent">${lessonsCompleted()}</b><span>${t("lessonsCompleted")}</span></div>`)}
      </section>
      <section class="section"><div class="section-head"><h2 class="heading-lg">${t("modulesH")}</h2><span class="body-sm oe-muted">${t("modulesHint")}</span></div>
        ${moduleGrid()}</section>
      <section class="section"><div class="section-head"><h2 class="heading-lg">${t("checkYourself")}</h2><span class="body-sm oe-muted">${t("checksHint")}</span></div>
        ${checkGrid()}</section>`;
  } else {
    body = `<section class="oe-feature" style="margin-top:var(--space-8)">
        <div><span class="oe-kicker">${lv.id} · ${lvName}</span><h2 class="oe-feature__title">${esc(loc(lv,"purpose"))}</h2><p class="oe-feature__text">${esc(loc(lv,"cando"))}</p><div class="row" style="margin-top:var(--space-5)"><span class="oe-badge oe-badge--info">${t("mapSoon")}</span></div></div>
        ${stats(`<div><b>${ICON.lock.replace('aria-hidden="true"','width="36" height="36" aria-hidden="true"')}</b><span>${t("afterPrev")}</span></div>`)}
      </section>`;
  }
  return `<div class="spread"><div class="page-head" style="margin:0"><span class="oe-kicker">${t("courseProgram")}</span><h1 class="display-lg">${t("courseTitle")}</h1></div><div class="oe-tabs oe-tabs--levels" role="group" aria-label="${esc(t("levels"))}">${tabs}</div></div>${body}`;
}

/* ---------- MODULE ---------- */
function renderModule(mid){
  const m = MODULES.find(x=>x.id===mid);
  const done = moduleDone(m);
  const cp = CHECKPOINTS.find(c=>c.after===m.id);
  const lessons = m.lessons.map(([title,d],i)=>{
    const id = lessonId(m,i), av = isAvailable(id), st = status(id);
    const C = LESSON_CONTENT[id];
    const act = !av ? "" : st==="done"||st==="review" ? `<a class="oe-btn oe-btn--outline oe-btn--sm" href="#lesson-${id}">${t("stOpen")}</a>` : `<a class="oe-btn oe-btn--primary oe-btn--sm" href="#lesson-${id}">${st==="progress"?t("stContinue"):t("stStart")}</a>`;
    return `<div class="oe-lesson-row ${av?"":"is-locked"}"><div><h3 class="oe-lesson-row__title"><span class="oe-nums">${t("lesson")} ${(m.n-1)*5+i+1}:</span> ${esc(title)}</h3><p class="oe-lesson-row__text">${typo(esc(d))}</p>${C?`<p class="oe-lesson-row__meta">${esc(loc(C,"time"))} · ${C.skills.join(", ")}</p>`:""}</div><div class="oe-lesson-row__actions">${statusBadge(id)}${act}</div></div>`;
  }).join("");
  const back = backHref("module-"+m.id, "course");
  return `<a class="back-link" href="${back}">${ICON.backArrow}${backLabel(back)}</a>
  <div class="oe-card oe-card--soft oe-card--lg">
    <div class="oe-card__body"><div class="oe-card__head"><span class="oe-card__label">${t("moduleOf",{n:m.n})}</span>${MARK}</div><h1 class="oe-card__title">${esc(m.title)}</h1><p class="oe-card__text">${moduleText(m)}</p></div>
    <div class="oe-card__foot"><div class="oe-statline"><div><b class="oe-nums">5</b><span>${t("lessonsWord2")}</span></div><div><b class="oe-nums">${done}</b><span>${t("lessonsDoneWord")}</span></div><div><b class="oe-nums">~3</b><span>${t("hoursApprox")}</span></div><div><b>A1</b><span>${t("levelWord")}</span></div></div></div>
  </div>
  <div class="oe-lesson-list section" style="margin-top:var(--space-8)">${lessons}</div>
  ${cp?`<div class="oe-check-row">${checkCard(cp, true)}</div>`:""}
  <div class="spread" style="margin-top:var(--space-8)">
    ${m.n>1?`<a class="oe-btn oe-btn--outline oe-btn--sm" href="#module-m${m.n-1}">${ICON.backArrow}${t("module")} ${m.n-1}</a>`:"<span></span>"}
    ${m.n<12?`<a class="oe-btn oe-btn--outline oe-btn--sm" href="#module-m${m.n+1}">${t("module")} ${m.n+1}${ICON.arrow}</a>`:""}
  </div>`;
}

/* ---------- WORDS ---------- */
function renderWords(){
  const ids = Object.keys(S.words);
  if (reviewSession) return renderFlash();
  const due = dueWords();
  const names = t("boxNames");
  if (!ids.length) return `<div class="page-head"><span class="oe-kicker">${t("myWords")}</span><h1 class="display-lg">${t("wordsEmptyTitle")}</h1></div>
    <section class="oe-feature"><div><h2 class="oe-feature__title">${t("emptyH")}</h2><p class="oe-feature__text">${t("emptyText")}</p><div class="row" style="margin-top:var(--space-5)"><a class="oe-btn oe-btn--primary" href="#lesson-a1-m1-l1">${t("openLesson1")}</a></div></div><div class="oe-float oe-feature__art">${mascot()}</div></section>`;
  const list = ids.map(id=>{ const w=WORDS[id], s=S.words[id]; return `<div class="oe-word">${speakBtn(w.en)}<div class="oe-word__text"><b>${esc(w.en)}</b><span>${esc(w.uk)}</span></div><span class="oe-dots" aria-label="${esc(t("levelOf",{n:s.box}))}">${[1,2,3,4,5].map(b=>`<i class="${b<=s.box?"is-done":""}"></i>`).join("")}</span></div>`; }).join("");
  return `<div class="spread"><div class="page-head" style="margin:0"><span class="oe-kicker">${t("myWords")}</span><h1 class="display-lg">${due.length?t("forToday",{n:due.length, words:pl(due.length,"words")}):t("allReviewed")}</h1></div>
    <div class="row">${due.length?`<button class="oe-btn oe-btn--primary" data-review="due">${t("startReview")}</button>`:""}<button class="oe-btn oe-btn--outline" data-review="all">${t("reviewAll")}</button></div></div>
  <p class="oe-muted" style="margin:var(--space-3) 0 var(--space-6);max-width:62ch">${t("srsText")}</p>
  <div class="oe-stat-strip">${[1,2,3,4,5].map(b=>`<div><b class="oe-nums">${ids.filter(id=>S.words[id].box===b).length}</b><span>${names[b-1]}</span></div>`).join("")}</div>
  <section class="section" style="margin-top:var(--space-10)"><div class="section-head"><h2 class="heading-lg">${t("allWords")}</h2><span class="body-sm oe-muted oe-nums">${t("inList",{n:ids.length})}</span></div><div class="oe-word-list">${list}</div></section>`;
}
function startReview(mode){
  const ids = mode==="all" ? Object.keys(S.words) : dueWords();
  if (!ids.length) return;
  reviewSession = {queue: ids.sort(()=>Math.random()-.5), i:0, flipped:false, dir:"en", right:0, wrong:0, retry:{}};
  go("words");
}
function renderFlash(){
  const r = reviewSession;
  if (r.i >= r.queue.length){
    return `<div class="flash"><div class="oe-card oe-card--lg oe-flashcard"><div class="oe-card__body"><div class="plan-art oe-drop">${mascot()}</div><div class="oe-flashcard__word">${t("reviewDone")}</div><p class="oe-card__voice">${t("voiceDone")}</p></div><div class="oe-card__foot"><div class="oe-statline" style="justify-content:center"><div><b class="oe-nums">${r.right}</b><span>${t("remember")}</span></div><div><b class="oe-nums">${r.wrong}</b><span>${t("again")}</span></div></div></div></div><button class="oe-btn oe-btn--primary" data-review-end>${t("backToWords")}</button></div>`;
  }
  const id = r.queue[r.i], w = WORDS[id];
  const front = r.dir==="en" ? `<div class="oe-flashcard__word">${esc(w.en)}</div>${speakBtn(w.en)}` : `<div class="oe-flashcard__word">${esc(w.uk)}</div>`;
  const back = r.dir==="en" ? `<strong>${esc(w.uk)}</strong>${w.ipa?`<span class="oe-ipa">${w.ipa}</span>`:""}` : `<strong>${esc(w.en)}</strong>${w.ipa?`<span class="oe-ipa">${w.ipa}</span>`:""}`;
  return `<div class="flash">
    <div class="spread"><button class="oe-btn oe-btn--outline oe-btn--sm" data-review-end>${ICON.close} ${t("finish")}</button><span class="body-sm oe-muted oe-nums">${r.i+1} / ${r.queue.length}</span></div>
    <div class="oe-progress"><span style="width:${r.i/r.queue.length*100}%"></span></div>
    <div class="oe-tabs" role="group" aria-label="${esc(t("direction"))}"><button data-dir="en" aria-pressed="${r.dir==="en"}">${t("dirEnUk")}</button><button data-dir="uk" aria-pressed="${r.dir==="uk"}">${t("dirUkEn")}</button></div>
    <div class="oe-card oe-card--lg oe-flashcard oe-enter"><div class="oe-card__body"><span class="oe-card__label">${r.dir==="en"?t("howTranslate"):t("howSay")}</span>${front}</div>
      <div class="oe-card__foot">${r.flipped?back:`<span class="body-sm oe-muted">${t("recallFirst")}</span>`}</div></div>
    ${r.flipped?`<div class="row" style="justify-content:center"><button class="oe-btn oe-btn--outline" data-grade="0">${t("notYet")}</button><button class="oe-btn oe-btn--primary" data-grade="1">${t("iRemember")}</button></div>`:`<button class="oe-btn oe-btn--primary" data-flip>${t("showAnswer")}</button>`}
  </div>`;
}
function grade(ok){
  const r = reviewSession, id = r.queue[r.i], w = S.words[id];
  const intervals = [0,1,2,4,7,14];
  if (ok){ w.box = Math.min(5, w.box+1); w.due = addDays(today(), intervals[w.box]); r.right++; }
  else { w.box = 1; w.due = today(); r.wrong++; if(!r.retry[id]){ r.retry[id]=1; r.queue.push(id); } }
  w.seen = (w.seen||0)+1;
  r.i++; r.flipped=false; markActive(); save(); render();
}

/* ---------- PROGRESS ---------- */
function renderProgress(){
  const comp = lessonsCompleted(), mins = totalMinutes();
  const l1 = S.lessons["a1-m1-l1"];
  const selfChecks = l1 && l1.ex.self ? l1.ex.self : {};
  const quiz = l1 && l1.quizBest!=null ? l1.quizBest : null;
  const known = Object.values(S.words).filter(w=>w.box>=3).length;
  const fin = l1 && l1.ex.final;
  const st = streak();
  const seg = (attr, cur, opts) => `<div class="oe-tabs" role="group">${opts.map(([v,l])=>`<button ${attr}="${v}" aria-pressed="${cur===v}">${l}</button>`).join("")}</div>`;
  return `<div class="page-head"><span class="oe-kicker">${t("myProgress")}</span><h1 class="display-lg">${t("whatWorked")}</h1></div>
  <section class="oe-feature">
    <div><span class="oe-kicker">${t("levelA1")}</span><h2 class="oe-feature__title">${t("lessonsOfTotal",{n:comp})}</h2><p class="oe-feature__text">${t("progressNote")}</p>
      <div class="oe-progress" style="margin-top:var(--space-5);max-width:380px"><span style="width:${comp/60*100}%"></span></div></div>
    <div class="oe-feature__stats"><div><b class="oe-nums is-accent">${comp}</b><span>${pl(comp,"lessonsPassed")}</span></div><div><b class="oe-nums">${mins<60?mins:(mins/60).toFixed(1)}</b><span>${mins<60?t("minStudy"):t("hoursStudy2")}</span></div><div><b class="oe-nums">${st}</b><span>${pl(st,"days")} ${t("inARow")}</span></div><div><b class="oe-nums">${known}/${Object.keys(S.words).length}</b><span>${t("wordsFixed")}</span></div></div>
  </section>
  <div class="two-col" style="margin-top:var(--space-6)">
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">${t("canDo")}</h2><p class="body-sm oe-muted">${t("canDoNote")}</p>
      <ul class="oe-checklist">${SELF.map((s,i)=>`<li><span class="oe-tick ${selfChecks[i]?"is-on":""}">${ICON.check}</span><span>${esc(s)}</span></li>`).join("")}</ul></section>
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">${t("results")}</h2>
      ${l1?`<div class="spread"><div><b>${t("lesson")} 1 · Hello! Nice to meet you.</b><div class="body-sm oe-muted">${t("module")} 1 · First Contact</div></div>${statusBadge("a1-m1-l1")}</div>
        <div class="oe-statline"><div><b class="oe-nums">${quiz==null?"–":quiz+"/6"}</b><span>${t("quickQuiz")}</span></div><div><b>${fin&&fin.checked?(fin.pass?t("yes"):t("no")):"–"}</b><span>${t("finalChallenge")}</span></div></div>`
        :`<p class="oe-muted">${t("startToSee")}</p><a class="oe-btn oe-btn--primary oe-btn--sm" href="#lesson-a1-m1-l1" style="align-self:flex-start">${t("startLesson1")}</a>`}
    </section>
  </div>
  <section class="oe-panel oe-panel--stack section" style="margin-top:var(--space-6)"><div class="spread"><h2 class="heading-md">${t("badgesH")}</h2><span class="body-sm oe-muted">${t("badgesNote")}</span></div>${badgeList()}</section>
  <section class="oe-panel section" style="margin-top:var(--space-6)"><h2 class="heading-md">${t("settings")}</h2>
    <div class="oe-setting"><b>${t("language")}</b>${seg("data-lang", lang(), [["en","English"],["uk","Українська"]])}</div>
    <div class="oe-setting"><b>${t("theme")}</b>${seg("data-theme-set", S.theme==="light"?"light":"dark", [["dark",t("dark")],["light",t("light")]])}</div>
    <div class="oe-setting"><p class="body-sm oe-muted" data-sync><span></span></p>
      <div class="row"><button class="oe-btn oe-btn--outline oe-btn--sm" data-edit-profile>${t("editProfile")}</button><button class="oe-btn oe-btn--soft oe-btn--sm" data-reset>${t("resetProgress")}</button></div></div>
  </section>`;
}

/* =========================================================
   LESSON PLAYER
   ========================================================= */
function renderLesson(lid){
  const C = LESSON_CONTENT[lid], st = L(lid);
  const m = MODULES.find(x=>x.id===C.module);
  if (st.step >= C.steps.length) st.step = C.steps.length-1;
  const step = C.steps[st.step];
  const curStage = STAGES.find(x=>x.id===step.stage);
  const stageBtns = STAGES.map(sg=>{
    const idx = C.steps.map((s,i)=>s.stage===sg.id?i:-1).filter(i=>i>=0);
    const d = idx.filter(i=>st.done[i]).length;
    return `<button class="oe-stepper__step ${d===idx.length?"is-complete":""}" ${step.stage===sg.id?'aria-current="step"':""} data-goto="${idx[0]}" aria-label="${esc(stageName(sg))}: ${t("scoreOf",{a:d,b:idx.length})}"><span class="oe-stepper__fill" style="width:${d/idx.length*100}%"></span><span>${stageName(sg)}</span></button>`;
  }).join("");
  const nav = STAGES.map(sg=>`<div><h4>${stageName(sg)}</h4>${C.steps.map((s,i)=>s.stage!==sg.id?"":`<button data-goto="${i}" ${i===st.step?'aria-current="step"':""}><span class="oe-tick ${st.done[i]?"is-on":""}">${ICON.check}</span>${esc(s.en)}</button>`).join("")}</div>`).join("");
  const last = st.step === C.steps.length-1;
  const mins = C.steps.slice(st.step).reduce((a,s)=>a+s.min,0);
  const html = `<div class="player">
    <header class="player-top"><div class="oe-wrap">
      <div class="player-top__bar">
        <a class="oe-icon-btn" href="${backHref("lesson-"+lid, "module-"+m.id)}" aria-label="${esc(t("closeLesson"))}">${ICON.close}</a>
        <div class="player-top__title"><b title="${esc(C.title)}">${esc(C.title)}</b><span class="body-sm oe-muted oe-nums">${t("leftAbout",{m:m.n, l:C.n, n:mins})}</span></div>
        <div class="row player-prefs" style="gap:var(--space-2)">${prefButtons()}</div>
      </div>
      <nav class="oe-stepper" aria-label="${esc(t("stages"))}">${stageBtns}</nav>
      <div class="player-stage oe-kicker">${stageName(curStage)} · ${t("stepOf",{a:st.step+1,b:C.steps.length})}</div>
    </div></header>
    <div class="oe-wrap player-body">
      <nav class="oe-step-list" aria-label="${esc(t("stepsNav"))}">${nav}</nav>
      <article class="step ${enterAnim?"oe-enter":""}" id="step">${renderStep(lid, C, st)}</article>
    </div>
    <footer class="player-foot"><div class="oe-wrap player-foot__bar">
      <button class="oe-btn oe-btn--outline" data-prev ${st.step===0?"disabled":""}>${t("back")}</button>
      <span class="body-sm oe-muted oe-nums">${t("StepOf",{a:st.step+1,b:C.steps.length})}</span>
      ${last ? (st.completed ? `<a class="oe-btn oe-btn--primary" href="#home">${t("toHome")}</a>` : `<button class="oe-btn oe-btn--primary" data-finish>${t("finishLesson")}</button>`) : `<button class="oe-btn oe-btn--primary" data-next>${t("next")}</button>`}
    </div></footer>
  </div>`;
  enterAnim = false;
  return html;
}
function renderDone(lid, C, st){
  return `<div class="done-screen">
    <div class="oe-drop done-art">${mascot()}</div>
    <h1 class="display-lg">${st.pass?t("passedTitle"):t("finishedTitle")}</h1>
    <p class="oe-muted" style="max-width:52ch">${st.pass?t("passedText"):t("finishedText")}</p>
    <div class="row" style="justify-content:center">
      ${st.pass?"":`<button class="oe-btn oe-btn--primary" data-goto="15">${t("whatReview")}</button>`}
      <a class="oe-btn oe-btn--outline" href="#words">${t("openWords")}</a>
      <a class="oe-btn ${st.pass?"oe-btn--primary":"oe-btn--outline"}" href="#module-${C.module}">${t("toModule")}</a>
    </div>
    <p class="body-sm oe-muted">${t("nextSoon")}</p>
  </div>`;
}
