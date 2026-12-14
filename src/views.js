
/* =========================================================
   HELPERS
   ========================================================= */
const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s||"").toLowerCase().replace(/[’‘`]/g,"'").replace(/[.!?,;:]/g,"").replace(/\s+/g," ").trim();
const svg = (p, sw) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw||2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
/* icon set: the design system's Icons group */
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
  spark: svg('<path d="M7 17 17 7M9 7h8v8"/>', 2.2)
};
/* module tones, in the order the design system assigns them */
const TONES = ["violet","orange","pink","periwinkle","lime"];
const tone = n => TONES[(n-1) % TONES.length];
const MARK = `<svg class="oe-card__mark" viewBox="0 0 30 30" aria-hidden="true"><circle cx="8" cy="8" r="4" fill="currentColor" opacity=".55"/><circle cx="21" cy="8" r="5" fill="currentColor" opacity=".75"/><circle cx="8" cy="21" r="5" fill="currentColor" opacity=".75"/><circle cx="21" cy="21" r="6.5" fill="currentColor"/></svg>`;
const plural = (n, f) => { const a=Math.abs(n)%100, b=a%10; return a>10&&a<20 ? f[2] : b>1&&b<5 ? f[1] : b===1 ? f[0] : f[2]; };

/* isometric blocks illustration (design system: Illustration) */
function blocks(){
  const block = (cx, y, w, h, t, k) => {
    const hw = w/2, q = w/4;
    const L = `${cx-hw},${y+q} ${cx},${y+2*q} ${cx},${y+2*q+h} ${cx-hw},${y+q+h}`;
    const R = `${cx},${y+2*q} ${cx+hw},${y+q} ${cx+hw},${y+q+h} ${cx},${y+2*q+h}`;
    const T = `${cx},${y} ${cx+hw},${y+q} ${cx},${y+2*q} ${cx-hw},${y+q}`;
    return `<g class="oe-blocks__${k}"><polygon points="${L}" class="oe-blocks__${t}"/><polygon points="${L}" class="oe-blocks__shade" opacity=".14"/><polygon points="${R}" class="oe-blocks__${t}"/><polygon points="${R}" class="oe-blocks__shade" opacity=".28"/><polygon points="${T}" class="oe-blocks__${t}"/></g>`;
  };
  return `<svg class="oe-blocks" viewBox="0 0 160 180" aria-hidden="true">${block(80,86,120,30,"accent","b1")}${block(80,52,96,28,"pink","b2")}${block(80,22,70,26,"lime","b3")}</svg>`;
}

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
    if (!this.ok) { toast("Ваш браузер не підтримує озвучення."); return; }
    try {
      if (!opts.queue) speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/_+/g,""));
      const v = this.pick(opts.alt); if (v) u.voice = v;
      u.lang = v ? v.lang : "en-GB";
      u.rate = opts.rate || .9; u.pitch = opts.pitch || 1;
      if (opts.onstart) u.onstart = opts.onstart;
      if (opts.onend) { u.onend = opts.onend; u.onerror = opts.onend; }
      speechSynthesis.speak(u);
    } catch(e) { toast("Не вдалося відтворити звук."); }
  },
  stop(){ try{ speechSynthesis.cancel(); }catch(e){} }
};
if (TTS.ok){ TTS.load(); try{ speechSynthesis.onvoiceschanged = () => TTS.load(); }catch(e){} }
const speakBtn = (text, label) => `<button class="oe-icon-btn" data-say="${esc(text)}" aria-label="Послухати: ${esc(label||text)}" title="Послухати">${ICON.play}</button>`;

function toast(msg){
  const t = document.createElement("div"); t.className="oe-toast"; t.setAttribute("role","status"); t.textContent=msg;
  document.body.appendChild(t); setTimeout(()=>t.remove(), 2600);
}
function streak(){
  let n=0, d=today();
  if (!S.days[d]) d = addDays(d,-1);
  while (S.days[d] && S.days[d].steps>0){ n++; d=addDays(d,-1); }
  return n;
}
const totalMinutes = () => Object.values(S.days).reduce((a,d)=>a+(d.min||0),0);
const dueWords = () => { const t=today(); return Object.keys(S.words).filter(id=>S.words[id].due<=t); };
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
  if (!isAvailable(lid)) return `<span class="oe-badge">Готується</span>`;
  return {new:`<span class="oe-badge oe-badge--outline">Доступний</span>`, progress:`<span class="oe-badge oe-badge--progress">У процесі</span>`, review:`<span class="oe-badge oe-badge--review">Варто повторити</span>`, done:`<span class="oe-badge oe-badge--done">Пройдено</span>`}[status(lid)];
};

/* =========================================================
   ROUTER & SHELL
   ========================================================= */
let courseLevel = "A1";
let openModules = {};
let reviewSession = null;
let enterAnim = true;
const route = () => (location.hash||"#home").slice(1);
function go(h){ if (location.hash === "#"+h) render(); else location.hash = h; }
window.addEventListener("hashchange", ()=>{ TTS.stop(); enterAnim = true; render(); window.scrollTo(0,0); });

function render(){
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
function shell(active, content){
  const nav = [["home","Головна"],["course","Програма"],["words","Словник"],["progress","Прогрес"]];
  const due = dueWords().length;
  const name = S.name || "Learner";
  const st = streak();
  return `<header class="oe-topbar"><div class="oe-wrap oe-topbar__inner">
      <a class="oe-logo" href="#home" aria-label="Orchard English, головна">orchard<i></i></a>
      <nav class="oe-nav" aria-label="Основна навігація">${nav.map(([k,l])=>`<a class="oe-nav-pill" href="#${k}" ${active===k?'aria-current="page"':""}>${l}${k==="words"&&due?`<span class="oe-nav-pill__count oe-nums">${due}</span>`:""}</a>`).join("")}</nav>
      <div class="oe-account">
        <a class="oe-streak-pill oe-nums" href="#progress" aria-label="Серія: ${st} ${plural(st,["день","дні","днів"])} поспіль">${ICON.fire}${st}</a>
        <button class="oe-profile-btn" data-edit-profile aria-label="Профіль"><span class="oe-profile-btn__name">${esc(name)}</span><span class="oe-profile-btn__avatar">${esc(name.charAt(0).toUpperCase())}</span></button>
      </div>
    </div></header>
    <main class="view" id="main"><div class="oe-wrap">${content}</div></main>
    <nav class="oe-tabbar" aria-label="Основна навігація">${nav.map(([k,l])=>`<a href="#${k}" ${active===k?'aria-current="page"':""}>${ICON[k]}${l}</a>`).join("")}</nav>`;
}

function moduleCard(m){
  const done = moduleDone(m);
  const dots = m.lessons.map((_,i)=>{ const s=status(lessonId(m,i)); return `<i class="${s==="done"?"is-done":s==="progress"||s==="review"?"is-progress":""}"></i>`; }).join("");
  const ready = m.lessons.filter((_,i)=>isAvailable(lessonId(m,i))).length;
  return `<a class="oe-card oe-card--${tone(m.n)}" href="#module-${m.id}">
    <div class="oe-card__body"><div class="oe-card__head"><span class="oe-card__label">Модуль ${m.n}</span>${MARK}</div>
      <h3 class="oe-card__title">${esc(m.title)}</h3><p class="oe-card__text">${esc(m.uk)}. ${esc(m.outcome)}.</p></div>
    <div class="oe-card__foot"><div class="oe-card__meta"><b class="oe-nums">${done}/5</b> уроків<br>${ready?`${ready} доступно зараз`:"Готується"}</div><span class="oe-dots" aria-hidden="true">${dots}</span><span class="oe-card__arrow">${ICON.arrow}</span></div>
  </a>`;
}

/* StreakCard (design system) */
function streakCard(){
  const n = streak(), t = today();
  const doneToday = S.days[t] && S.days[t].steps > 0;
  const hint = n===0 ? "Пройдіть один крок уроку, щоб почати серію." : doneToday ? "Сьогодні вже зараховано. Повертайтеся завтра." : "Позаймайтеся сьогодні, щоб не перервати серію.";
  const dow = (new Date().getDay()+6)%7;
  const names = ["Пн","Вт","Ср","Чт","Пт","Сб","Нд"];
  const days = names.map((d,i)=>{
    const iso = addDays(t, i-dow); const on = S.days[iso] && S.days[iso].steps>0;
    return `<li class="oe-day ${on?"is-done":""} ${i===dow?"is-today":""}" aria-label="${d}${on?", є навчання":""}${i===dow?", сьогодні":""}"><span class="oe-day__dot">${ICON.check}</span><span class="oe-day__name">${d}</span></li>`;
  }).join("");
  return `<section class="oe-card oe-card--orange oe-streak" aria-label="Серія днів">
    <div class="oe-card__body"><div class="oe-card__head"><span class="oe-card__label">Серія днів</span>${ICON.fire.replace('aria-hidden="true"','class="oe-card__mark" aria-hidden="true"')}</div>
      <div class="oe-streak__count"><b class="oe-nums">${n}</b><span>${plural(n,["день","дні","днів"])} поспіль</span></div>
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
    const label = nx.review ? "Повторити урок" : doneN ? "Продовжити" : "Почати урок";
    cont = `<a class="oe-card oe-card--${tone(nx.m.n)} oe-card--lg" href="#lesson-${nx.id}" aria-label="${label}: ${esc(C.title)}">
      <div class="oe-card__body"><div class="oe-card__head"><span class="oe-card__label">Модуль ${nx.m.n} · Урок ${nx.i+1} · ${esc(nx.m.title)}</span>${MARK}</div>
        <h3 class="oe-card__title">${esc(C.title)}</h3><p class="oe-card__text">${esc(C.cando)}</p></div>
      <div class="oe-card__foot">
        <div class="oe-statline"><div><b class="oe-nums">${steps}</b><span>кроків</span></div><div><b class="oe-nums">35</b><span>хвилин</span></div><div><b class="oe-nums">16</b><span>фраз</span></div></div>
        <div class="grow stack-sm"><div class="oe-progress" role="progressbar" aria-valuenow="${doneN}" aria-valuemin="0" aria-valuemax="${steps}"><span style="width:${Math.round(doneN/steps*100)}%"></span></div><span class="body-sm oe-muted oe-nums">${doneN} з ${steps} кроків</span></div>
        <span class="oe-btn oe-btn--primary oe-btn--sm">${label}</span>
      </div></a>`;
  }
  return `<section class="hero">
    <div><h1 class="display-xl">${name?`Привіт, ${name}!<br>`:""}Англійська від A1 до B1 у власному темпі</h1>
      <p class="body-lg oe-muted">Короткі уроки, вправи з миттєвою перевіркою та повторення слів. Без викладача і без поспіху.</p>
      <div class="row">${nx?`<a class="oe-btn oe-btn--primary" href="#lesson-${nx.id}">${nx.review?"Повторити урок":S.lessons[nx.id]?"Продовжити навчання":"Почати перший урок"}</a>`:""}<a class="oe-btn oe-btn--outline" href="#course">Програма курсу</a></div></div>
    <section class="oe-panel oe-panel--outline hero-plan" aria-label="План на сьогодні">
      <div><span class="oe-kicker">План на сьогодні</span>
        <h2 class="heading-lg" style="margin-top:var(--space-2)">${S.goal||15} хвилин англійської</h2>
        <ul class="body-sm"><li><b class="oe-nums">1</b>урок або один його етап</li><li><b class="oe-nums">${due}</b>${due?`${plural(due,["слово","слова","слів"])} на повторення`:"слів на повторення, усе повторено"}</li></ul></div>
      <div class="plan-art oe-float">${blocks()}</div>
    </section>
  </section>
  <div class="home-row">${cont}
    <div class="home-side">
      ${streakCard()}
      <div class="oe-stat-list home-stats">
        <div class="oe-stat-list__row"><span>Уроків пройдено</span><b class="oe-nums">${lessonsCompleted()}<small>/60</small></b></div>
        <div class="oe-stat-list__row"><span>Слів у словнику</span><b class="oe-nums">${words}</b></div>
        ${due?`<div class="oe-stat-list__action"><a class="oe-btn oe-btn--primary oe-btn--sm oe-btn--block" href="#words" data-start-review>Повторити ${due} ${plural(due,["слово","слова","слів"])}</a></div>`:""}
      </div>
    </div>
  </div>
  <section class="section">
    <div class="section-head"><div><span class="oe-kicker">Рівень A1 · Beginner</span><h2 class="heading-lg">12 модулів, 60 уроків</h2></div><a class="oe-btn oe-btn--outline oe-btn--sm" href="#course">Уся програма</a></div>
    <div class="grid-cards">${MODULES.map(moduleCard).join("")}</div>
  </section>
  <section class="section oe-feature">
    <div><span class="oe-kicker">Мета рівня A1</span><h2 class="oe-feature__title">Наприкінці рівня ви зможете спілкуватися в простих щоденних ситуаціях</h2><p class="oe-feature__text">Прогрес вимірюється тим, що ви вмієте, а не кількістю сторінок. Після кожних двох модулів є контрольна точка з усіх чотирьох навичок.</p></div>
    <div class="oe-feature__list">${LEVELS[0].outcome.map(o=>`<div>${ICON.check}<span>${esc(o)}</span></div>`).join("")}</div>
  </section>`;
}

/* ---------- COURSE ---------- */
function renderCourse(){
  const lv = LEVELS.find(l=>l.id===courseLevel);
  const tabs = LEVELS.map(l=>`<button data-level="${l.id}" aria-pressed="${l.id===courseLevel}">${l.id} · ${l.name}</button>`).join("");
  let body;
  if (courseLevel === "A1"){
    body = `<section class="oe-feature" style="margin-top:var(--space-8)">
        <div><span class="oe-kicker">A1 · ${lv.name} · ${lv.uk}</span><h2 class="oe-feature__title">${esc(lv.purpose)}</h2><p class="oe-feature__text">${esc(lv.cando)}</p></div>
        <div class="oe-feature__stats"><div><b class="oe-nums">${lv.modules}</b><span>модулів</span></div><div><b class="oe-nums">${lv.lessons}</b><span>уроків</span></div><div><b class="oe-nums">${lv.hours}</b><span>годин навчання</span></div><div><b class="oe-nums is-accent">${lessonsCompleted()}</b><span>уроків пройдено</span></div></div>
      </section>
      <section class="section"><div class="section-head"><h2 class="heading-lg">Модулі</h2><span class="body-sm oe-muted">Оберіть модуль, щоб побачити уроки</span></div>
        <div class="grid-cards">${MODULES.map(moduleCard).join("")}</div></section>
      <section class="section"><div class="section-head"><h2 class="heading-lg">Контрольні точки</h2><span class="body-sm oe-muted">Граматика, лексика, аудіювання, читання, письмо й говоріння</span></div>
        <div class="oe-checkpoint-list">${CHECKPOINTS.map(c=>`<div><b>${c.id}</b><span class="body-sm"><b style="font-family:var(--font-body)">${c.cover}</b> · ${esc(c.evidence)}</span><span class="oe-badge">${ICON.lock} Відкриється пізніше</span></div>`).join("")}</div></section>`;
  } else {
    body = `<section class="oe-feature" style="margin-top:var(--space-8)">
        <div><span class="oe-kicker">${lv.id} · ${lv.name} · ${lv.uk}</span><h2 class="oe-feature__title">${esc(lv.purpose)}</h2><p class="oe-feature__text">${esc(lv.cando)}</p><div class="row" style="margin-top:var(--space-5)"><span class="oe-badge oe-badge--info">Детальна карта модулів готується</span></div></div>
        <div class="oe-feature__stats"><div><b class="oe-nums">${lv.modules}</b><span>модулів</span></div><div><b class="oe-nums">${lv.lessons}</b><span>уроків</span></div><div><b class="oe-nums">${lv.hours}</b><span>годин навчання</span></div><div><b>${ICON.lock.replace('aria-hidden="true"','width="40" height="40" aria-hidden="true"')}</b><span>відкриється після попереднього рівня</span></div></div>
      </section>`;
  }
  return `<div class="spread"><div class="page-head" style="margin:0"><span class="oe-kicker">Програма курсу</span><h1 class="display-lg">Від A1 до B1</h1></div><div class="oe-tabs" role="group" aria-label="Рівні">${tabs}</div></div>${body}`;
}

/* ---------- MODULE ---------- */
function renderModule(mid){
  const m = MODULES.find(x=>x.id===mid);
  const done = moduleDone(m);
  const cp = CHECKPOINTS.find(c=>c.after===m.id);
  const lessons = m.lessons.map(([t,d],i)=>{
    const id = lessonId(m,i), av = isAvailable(id), st = status(id);
    const C = LESSON_CONTENT[id];
    const act = !av ? "" : st==="done"||st==="review" ? `<a class="oe-btn oe-btn--outline oe-btn--sm" href="#lesson-${id}">Відкрити</a>` : `<a class="oe-btn oe-btn--accent oe-btn--sm" href="#lesson-${id}">${st==="progress"?"Продовжити":"Почати урок"}</a>`;
    return `<div class="oe-lesson-row ${av?"":"is-locked"}"><div><h3 class="oe-lesson-row__title"><span class="oe-nums">Урок ${(m.n-1)*5+i+1}:</span> ${esc(t)}</h3><p class="oe-lesson-row__text">${esc(d)}</p>${C?`<p class="oe-lesson-row__meta">${C.time} · ${C.skills.join(", ")}</p>`:""}</div><div class="oe-lesson-row__actions">${statusBadge(id)}${act}</div></div>`;
  }).join("");
  return `<a class="back-link" href="#course">${ICON.backArrow}Програма курсу</a>
  <div class="oe-card oe-card--${tone(m.n)} oe-card--lg">
    <div class="oe-card__body"><div class="oe-card__head"><span class="oe-card__label">A1 · Модуль ${m.n} з 12</span>${MARK}</div><h1 class="oe-card__title">${esc(m.title)}</h1><p class="oe-card__text">${esc(m.uk)}. ${esc(m.outcome)}.</p></div>
    <div class="oe-card__foot"><div class="oe-statline"><div><b class="oe-nums">5</b><span>уроків</span></div><div><b class="oe-nums">${done}</b><span>пройдено</span></div><div><b class="oe-nums">~3</b><span>години</span></div><div><b>A1</b><span>рівень</span></div></div></div>
  </div>
  <div class="oe-lesson-list section" style="margin-top:var(--space-8)">${lessons}</div>
  ${cp?`<div class="oe-checkpoint" style="margin-top:var(--space-6)"><span class="oe-checkpoint__icon">${ICON.flag}</span><div><b>Контрольна точка ${cp.id}</b> · ${cp.cover}<br><span class="body-sm oe-muted">${esc(cp.evidence)}. Відкриється після проходження модулів ${cp.cover.split(" ")[0]}.</span></div></div>`:""}
  <div class="spread" style="margin-top:var(--space-8)">
    ${m.n>1?`<a class="oe-btn oe-btn--outline oe-btn--sm" href="#module-m${m.n-1}">${ICON.backArrow}Модуль ${m.n-1}</a>`:"<span></span>"}
    ${m.n<12?`<a class="oe-btn oe-btn--outline oe-btn--sm" href="#module-m${m.n+1}">Модуль ${m.n+1}${ICON.arrow}</a>`:""}
  </div>`;
}

/* ---------- WORDS ---------- */
function renderWords(){
  const ids = Object.keys(S.words);
  if (reviewSession) return renderFlash();
  const due = dueWords();
  const names = ["Нові","Знайомі","Впевнені","Міцні","Вивчені"];
  if (!ids.length) return `<div class="page-head"><span class="oe-kicker">Мій словник</span><h1 class="display-lg">Слова й фрази з уроків</h1></div>
    <section class="oe-feature"><div><h2 class="oe-feature__title">Поки що порожньо</h2><p class="oe-feature__text">Слова додаються автоматично, коли ви проходите кроки зі словником в уроці. Потім система сама підкаже, коли їх повторити.</p><div class="row" style="margin-top:var(--space-5)"><a class="oe-btn oe-btn--on-dark" href="#lesson-a1-m1-l1">Відкрити урок 1</a></div></div><div class="oe-float" style="max-width:220px;justify-self:center">${blocks()}</div></section>`;
  const list = ids.map(id=>{ const w=WORDS[id], s=S.words[id]; return `<div class="oe-word">${speakBtn(w.en)}<div class="oe-word__text"><b>${esc(w.en)}</b><span>${esc(w.uk)}</span></div><span class="oe-dots" aria-label="Рівень ${s.box} з 5">${[1,2,3,4,5].map(b=>`<i class="${b<=s.box?"is-done":""}"></i>`).join("")}</span></div>`; }).join("");
  return `<div class="spread"><div class="page-head" style="margin:0"><span class="oe-kicker">Мій словник</span><h1 class="display-lg">${due.length?`${due.length} ${plural(due.length,["слово","слова","слів"])} на сьогодні`:"Сьогодні все повторено"}</h1></div>
    <div class="row">${due.length?`<button class="oe-btn oe-btn--primary" data-review="due">Почати повторення</button>`:""}<button class="oe-btn oe-btn--outline" data-review="all">Повторити все</button></div></div>
  <p class="oe-muted" style="margin:var(--space-3) 0 var(--space-6);max-width:62ch">Інтервальне повторення: слово, яке ви пам'ятаєте, повертається через 1, 2, 4, 7, а потім 14 днів. Забуте слово починає спочатку.</p>
  <div class="oe-stat-strip">${[1,2,3,4,5].map(b=>`<div><b class="oe-nums">${ids.filter(id=>S.words[id].box===b).length}</b><span>${names[b-1]}</span></div>`).join("")}</div>
  <section class="section" style="margin-top:var(--space-10)"><div class="section-head"><h2 class="heading-lg">Усі слова й фрази</h2><span class="body-sm oe-muted oe-nums">${ids.length} у словнику</span></div><div class="oe-word-list">${list}</div></section>`;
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
    return `<div class="flash"><div class="oe-card oe-card--lime oe-card--lg oe-flashcard"><div class="oe-card__body"><div class="plan-art oe-drop">${blocks()}</div><div class="oe-flashcard__word">Повторення завершено</div></div><div class="oe-card__foot"><div class="oe-statline" style="justify-content:center"><div><b class="oe-nums">${r.right}</b><span>пам'ятаю</span></div><div><b class="oe-nums">${r.wrong}</b><span>ще раз</span></div></div></div></div><button class="oe-btn oe-btn--primary" data-review-end>Повернутися до словника</button></div>`;
  }
  const id = r.queue[r.i], w = WORDS[id];
  const t = TONES[r.i % 4];
  const front = r.dir==="en" ? `<div class="oe-flashcard__word">${esc(w.en)}</div>${speakBtn(w.en)}` : `<div class="oe-flashcard__word">${esc(w.uk)}</div>`;
  const back = r.dir==="en" ? `<strong>${esc(w.uk)}</strong>${w.ipa?`<span class="oe-ipa">${w.ipa}</span>`:""}` : `<strong>${esc(w.en)}</strong>${w.ipa?`<span class="oe-ipa">${w.ipa}</span>`:""}`;
  return `<div class="flash">
    <div class="spread"><button class="oe-btn oe-btn--outline oe-btn--sm" data-review-end>${ICON.close} Завершити</button><span class="body-sm oe-muted oe-nums">${r.i+1} / ${r.queue.length}</span></div>
    <div class="oe-progress"><span style="width:${r.i/r.queue.length*100}%"></span></div>
    <div class="oe-tabs" role="group" aria-label="Напрям"><button data-dir="en" aria-pressed="${r.dir==="en"}">English → Українська</button><button data-dir="uk" aria-pressed="${r.dir==="uk"}">Українська → English</button></div>
    <div class="oe-card oe-card--${t} oe-card--lg oe-flashcard oe-enter"><div class="oe-card__body"><span class="oe-card__label">${r.dir==="en"?"Як перекласти?":"Як сказати англійською?"}</span>${front}</div>
      <div class="oe-card__foot">${r.flipped?back:`<span class="body-sm oe-muted">Згадайте відповідь, потім перевірте себе</span>`}</div></div>
    ${r.flipped?`<div class="row" style="justify-content:center"><button class="oe-btn oe-btn--outline" data-grade="0">Ще не пам'ятаю</button><button class="oe-btn oe-btn--primary" data-grade="1">Пам'ятаю</button></div>`:`<button class="oe-btn oe-btn--primary" data-flip>Показати відповідь</button>`}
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
  return `<div class="page-head"><span class="oe-kicker">Мій прогрес</span><h1 class="display-lg">Що вже вийшло</h1></div>
  <section class="oe-feature">
    <div><span class="oe-kicker">Рівень A1 · Beginner</span><h2 class="oe-feature__title">${comp} з 60 уроків</h2><p class="oe-feature__text">Результати тестів тут орієнтир для самоперевірки, а не формальна оцінка CEFR. Рухайтеся далі, коли можете виконати завдання без підказок.</p>
      <div class="oe-progress" style="margin-top:var(--space-5);max-width:380px"><span style="width:${comp/60*100}%"></span></div></div>
    <div class="oe-feature__stats"><div><b class="oe-nums is-accent">${comp}</b><span>${plural(comp,["урок пройдено","уроки пройдено","уроків пройдено"])}</span></div><div><b class="oe-nums">${mins<60?mins:(mins/60).toFixed(1)}</b><span>${mins<60?"хвилин навчання":"годин навчання"}</span></div><div><b class="oe-nums">${st}</b><span>${plural(st,["день","дні","днів"])} поспіль</span></div><div><b class="oe-nums">${known}/${Object.keys(S.words).length}</b><span>слів закріплено</span></div></div>
  </section>
  <div class="two-col" style="margin-top:var(--space-6)">
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">Що я вже вмію</h2><p class="body-sm oe-muted">Відмічається в кроці «Самооцінка» уроку 1.</p>
      <ul class="oe-checklist">${SELF.map((s,i)=>`<li><span class="oe-tick ${selfChecks[i]?"is-on":""}">${ICON.check}</span><span>${esc(s)}</span></li>`).join("")}</ul></section>
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">Результати уроків</h2>
      ${l1?`<div class="spread"><div><b>Урок 1 · Hello! Nice to meet you.</b><div class="body-sm oe-muted">Модуль 1 · First Contact</div></div>${statusBadge("a1-m1-l1")}</div>
        <div class="oe-statline"><div><b class="oe-nums">${quiz==null?"–":quiz+"/6"}</b><span>швидкий тест</span></div><div><b>${fin&&fin.checked?(fin.pass?"так":"ні"):"–"}</b><span>фінальний виклик</span></div></div>`
        :`<p class="oe-muted">Почніть перший урок, і тут з'являться результати.</p><a class="oe-btn oe-btn--accent oe-btn--sm" href="#lesson-a1-m1-l1" style="align-self:flex-start">Почати урок 1</a>`}
      <h3 class="heading-sm" style="margin-top:var(--space-3)">Контрольні точки</h3>
      <div class="oe-checkpoint-list">${CHECKPOINTS.map(c=>`<div style="grid-template-columns:90px 1fr auto"><b>${c.id}</b><span class="body-sm oe-muted">${c.cover}</span><span class="oe-badge">Попереду</span></div>`).join("")}</div>
    </section>
  </div>
  <section class="oe-panel section spread" style="margin-top:var(--space-6)"><div><h2 class="heading-md">Налаштування</h2><p class="body-sm oe-muted" data-sync style="margin-top:var(--space-1)"><span></span></p></div>
    <div class="row"><button class="oe-btn oe-btn--outline oe-btn--sm" data-edit-profile>Змінити ім'я та денну мету</button><button class="oe-btn oe-btn--soft oe-btn--sm" data-reset>Скинути прогрес</button></div></section>`;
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
    return `<button class="oe-stepper__step ${d===idx.length?"is-complete":""}" ${step.stage===sg.id?'aria-current="step"':""} data-goto="${idx[0]}" aria-label="${sg.en}, ${sg.uk}: ${d} з ${idx.length}"><span class="oe-stepper__fill" style="width:${d/idx.length*100}%"></span><span>${sg.en} · ${sg.uk}</span></button>`;
  }).join("");
  const nav = STAGES.map(sg=>`<div><h4>${sg.en} · ${sg.uk}</h4>${C.steps.map((s,i)=>s.stage!==sg.id?"":`<button data-goto="${i}" ${i===st.step?'aria-current="step"':""}><span class="oe-tick ${st.done[i]?"is-on":""}">${ICON.check}</span>${esc(s.en)}</button>`).join("")}</div>`).join("");
  const last = st.step === C.steps.length-1;
  const mins = C.steps.slice(st.step).reduce((a,s)=>a+s.min,0);
  const html = `<div class="player">
    <header class="player-top"><div class="oe-wrap">
      <div class="player-top__bar">
        <a class="oe-icon-btn" href="#module-${m.id}" aria-label="Закрити урок">${ICON.close}</a>
        <div class="player-top__title"><b>${esc(C.title)}</b><span class="body-sm oe-muted oe-nums">Модуль ${m.n} · Урок ${C.n} · залишилось близько ${mins} хв</span></div>
      </div>
      <nav class="oe-stepper" aria-label="Етапи уроку">${stageBtns}</nav>
      <div class="player-stage oe-kicker">${curStage.en} · ${curStage.uk} · крок ${st.step+1} з ${C.steps.length}</div>
    </div></header>
    <div class="oe-wrap player-body">
      <nav class="oe-step-list" aria-label="Кроки уроку">${nav}</nav>
      <article class="step ${enterAnim?"oe-enter":""}" id="step">${renderStep(lid, C, st)}</article>
    </div>
    <footer class="player-foot"><div class="oe-wrap player-foot__bar">
      <button class="oe-btn oe-btn--outline" data-prev ${st.step===0?"disabled":""}>Назад</button>
      <span class="body-sm oe-muted oe-nums">Крок ${st.step+1} з ${C.steps.length}</span>
      ${last ? (st.completed ? `<a class="oe-btn oe-btn--primary" href="#home">На головну</a>` : `<button class="oe-btn oe-btn--accent" data-finish>Завершити урок</button>`) : `<button class="oe-btn oe-btn--primary" data-next>Далі</button>`}
    </div></footer>
  </div>`;
  enterAnim = false;
  return html;
}
function renderDone(lid, C, st){
  return `<div class="done-screen">
    <div class="oe-drop">${blocks()}</div>
    <h1 class="display-lg">${st.pass?"Урок пройдено!":"Урок завершено"}</h1>
    <p class="oe-muted" style="max-width:52ch">${st.pass?"Чудова робота. Завтра приділіть 5 хвилин домашньому завданню та повторенню слів у словнику.":"Майже готово. Повторіть рекомендовані кроки, складіть тест і фінальний виклик, щоб урок зарахувався повністю."}</p>
    <div class="row" style="justify-content:center">
      ${st.pass?"":`<button class="oe-btn oe-btn--accent" data-goto="15">Що повторити</button>`}
      <a class="oe-btn oe-btn--outline" href="#words">Відкрити словник</a>
      <a class="oe-btn oe-btn--primary" href="#module-${C.module}">До модуля</a>
    </div>
    <p class="body-sm oe-muted">Наступні уроки модуля готуються й з'являться в програмі курсу.</p>
  </div>`;
}
