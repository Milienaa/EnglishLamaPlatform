/* lesson interactions that need DOM after render */
let rpIndex = -1, timerInt = null, matchSel = null;
function afterLesson(lid){
  rpIndex = -1; matchSel = null; clearInterval(timerInt);
  updateSync();
}
function recomputePass(st){ if (st.completed){ const fin = st.ex.final || {}; st.pass = !!(fin.pass && st.quizBest!=null && st.quizBest>=5); } }
function lessonGo(lid, i, markDone){
  const C = LESSON_CONTENT[lid], st = L(lid);
  if (markDone && !st.done[st.step]){ st.done[st.step] = true; markActive(); }
  st.step = Math.max(0, Math.min(C.steps.length-1, i));
  const sTo = C.steps[st.step];
  if (sTo.words){ const n = addWords(sTo.words); if (n) toast(tx("addedWords",{n})); }
  save(); TTS.stop(); enterAnim = true; render(); window.scrollTo(0,0);
}
function rerenderStep(lid){
  const C = LESSON_CONTENT[lid], st = L(lid);
  const y = window.scrollY;
  document.getElementById("app").innerHTML = renderLesson(lid);
  window.scrollTo(0,y); updateSync();
}

/* =========================================================
   EVENTS
   ========================================================= */
const curLesson = () => { const r=route(); return r.startsWith("lesson-") ? r.slice(7) : null; };
document.addEventListener("click", e=>{
  const t = e.target.closest("button, a"); if (!t) return;
  const lid = curLesson();
  const d = t.dataset;
  if (d.lang){ setLang(d.lang); return; }
  if (d.startCheck){ toast(tx("checkSoon")); return; }
  if (d.themeSet){ setTheme(d.themeSet); return; }
  if (d.say !== undefined){ t.classList.add("is-playing"); TTS.say(d.say, {rate: d.rate?parseFloat(d.rate):.9, onend:()=>t.classList.remove("is-playing")}); return; }
  if (d.openModule){ openModules[d.openModule]=true; courseLevel="A1"; setTimeout(()=>{ const el=document.getElementById("mod-"+d.openModule); if(el) el.scrollIntoView({block:"start"}); },60); return; }
  if (d.level){ courseLevel=d.level; render(); return; }
  if (d.toggleModule){ openModules[d.toggleModule]=!openModules[d.toggleModule]; const el=document.getElementById("mod-"+d.toggleModule); el.classList.toggle("open"); t.setAttribute("aria-expanded", !!openModules[d.toggleModule]); return; }
  if (d.startReview !== undefined){ e.preventDefault(); startReview("due"); return; }
  if (d.review){ startReview(d.review); return; }
  if (d.reviewEnd !== undefined){ reviewSession=null; render(); return; }
  if (d.flip !== undefined){ reviewSession.flipped=true; render(); return; }
  if (d.dir){ reviewSession.dir=d.dir; reviewSession.flipped=false; render(); return; }
  if (d.grade !== undefined){ grade(d.grade==="1"); return; }
  if (d.editProfile !== undefined){ openOnboarding(true); return; }
  if (d.reset !== undefined){ openConfirmReset(); return; }
  if (!lid) return;
  const st = L(lid), C = LESSON_CONTENT[lid];
  if (d.next !== undefined){ lessonGo(lid, st.step+1, true); return; }
  if (d.prev !== undefined){ lessonGo(lid, st.step-1, false); return; }
  if (d.goto !== undefined){ lessonGo(lid, parseInt(d.goto,10), false); return; }
  if (d.finish !== undefined){
    st.done[st.step] = true; markActive();
    const fin = st.ex.final || {};
    st.completed = true; st.pass = !!(fin.pass && st.quizBest!=null && st.quizBest>=5);
    st.completedAt = Date.now(); save(); rerenderStep(lid); window.scrollTo(0,0); return;
  }
  if (d.mcq){
    const ans = EX(lid, d.mcq, {}); const q = +d.q;
    const deferred = d.mcq === "quizA";
    if (!deferred && ans[q] !== undefined) return;
    ans[q] = +d.o; save(); rerenderStep(lid); return;
  }
  if (d.submitQuiz !== undefined){
    const ans = EX(lid,"quizA",{}); const score = QUIZ.filter((it,i)=>ans[i]===it.a).length;
    st.ex.quiz.submitted = true; st.quizBest = Math.max(st.quizBest==null?0:st.quizBest, score);
    recomputePass(st); markActive(); save(); rerenderStep(lid); return;
  }
  if (d.retryQuiz !== undefined){ st.ex.quiz.submitted=false; st.ex.quizA={}; save(); rerenderStep(lid); return; }
  if (d.showOpen !== undefined){ EX(lid,"quizOpen",{}).shown=true; save(); rerenderStep(lid); return; }
  if (d.resetEx){ if (d.resetEx==="match") st.ex.match={pairs:{},mistakes:0}; if (d.resetEx==="gap") st.ex.gap={a:{},checked:false}; if (d.resetEx==="final") st.ex.final={a:{},checked:false,pass:false}; save(); rerenderStep(lid); return; }
  if (d.checkGap !== undefined){ EX(lid,"gap",{}).checked=true; save(); rerenderStep(lid); return; }
  if (d.checkContract !== undefined){ const c=EX(lid,"contract",{}); [0,1,2].forEach(i=>c["c"+i]=true); save(); rerenderStep(lid); return; }
  if (d.checkFinal !== undefined){
    const f = EX(lid,"final",{a:{}}); let gi=0, all=true;
    FINAL.forEach(r=>{ if(r.fixed) return; const v=f.a[gi++]||""; const ok = r.any ? norm(v).length>0 : r.ans.includes(norm(v)); if(!ok) all=false; });
    f.checked = true; f.pass = all; recomputePass(st); markActive(); save(); rerenderStep(lid); return;
  }
  if (d.ml !== undefined){ document.querySelectorAll(".oe-match__item.is-selected").forEach(x=>x.classList.remove("is-selected")); matchSel=+d.ml; t.classList.add("is-selected"); return; }
  if (d.mr !== undefined){
    if (matchSel===null){ toast(tx("pickLeft")); return; }
    const m = EX(lid,"match",{pairs:{},mistakes:0});
    if (MATCH.key[matchSel] === +d.mr){ m.pairs[matchSel] = +d.mr; matchSel=null; save(); rerenderStep(lid); }
    else { m.mistakes++; save(); t.classList.add("is-error"); setTimeout(()=>t.classList.remove("is-error"),400); }
    return;
  }
  if (d.speakA !== undefined){ const sp=EX(lid,"speak",{a:0,c:{}}); sp.a=Math.min(3,sp.a+1); save(); rerenderStep(lid); return; }
  if (d.timer !== undefined){
    clearInterval(timerInt); let left=30; const el=document.getElementById("timer"); el.textContent="0:30"; t.textContent=tx("speakNow");
    timerInt=setInterval(()=>{ left--; el.textContent="0:"+String(left).padStart(2,"0"); if(left<=0){ clearInterval(timerInt); t.textContent=tx("again2"); toast(tx("timeUp")); } },1000);
    return;
  }
  if (d.rpStart !== undefined || d.rpNext !== undefined){ rpAdvance(); return; }
  if (d.playDialogue !== undefined){ playDialogue(); return; }
  if (d.hideDialogue !== undefined){ const dl=document.getElementById("dlg"); dl.classList.toggle("is-hidden"); t.textContent = dl.classList.contains("is-hidden") ? tx("showText") : tx("hideText"); return; }
});
function playDialogue(){
  const lines = [...document.querySelectorAll("#dlg .oe-line")];
  TTS.stop();
  lines.forEach((el,i)=>{
    const alt = el.classList.contains("oe-line--b");
    TTS.say(el.querySelector(".oe-line__text").textContent, {queue:true, alt, pitch: alt?.85:1.15, rate:.85,
      onstart:()=>{ lines.forEach(x=>x.classList.remove("is-active")); el.classList.add("is-active"); },
      onend:()=>{ if(i===lines.length-1) el.classList.remove("is-active"); }});
  });
}
function rpAdvance(){
  const rows = [...document.querySelectorAll("#rp .oe-line")];
  rpIndex++;
  rows.forEach((r,i)=>r.classList.toggle("is-active", i===rpIndex));
  const ctl = document.getElementById("rp-controls");
  if (rpIndex >= rows.length){ ctl.innerHTML = `<span class="oe-badge oe-badge--done">${tx("rpDone")}</span><button class="oe-btn oe-btn--outline oe-btn--sm" data-rp-start>${tx("again2")}</button>`; rpIndex=-1; return; }
  const row = rows[rpIndex];
  if (row.classList.contains("is-you")){
    ctl.innerHTML = `<span class="body-sm"><b>${tx("rpYourLine")}</b> ${tx("rpSayIt")}</span><button class="oe-btn oe-btn--primary oe-btn--sm" data-rp-next>${tx("rpNext")}</button>`;
  } else {
    ctl.innerHTML = `<span class="body-sm oe-muted">${tx("rpSpeaking")}</span>`;
    let advanced = false; const next = () => { if(!advanced){ advanced=true; rpAdvance(); } };
    if (TTS.ok){ TTS.say(row.querySelector(".oe-line__text").textContent, {pitch:.85, rate:.85, alt:true, onend:()=>setTimeout(next,350)}); setTimeout(next, 6000); }
    else setTimeout(next, 1400);
  }
}
document.addEventListener("input", e=>{
  const t = e.target, d = t.dataset, lid = curLesson(); if (!lid) return;
  if (d.gap !== undefined){ EX(lid,"gap",{a:{}}).a[d.gap]=t.value; save(); }
  if (d.final !== undefined){ EX(lid,"final",{a:{}}).a[d.final]=t.value; save(); }
  if (d.contract !== undefined){ EX(lid,"contract",{})[d.contract]=t.value; save(); }
  if (d.write !== undefined){ const w=EX(lid,"write",{text:"",read:false}); w.text=t.value; document.getElementById("write-checks").innerHTML=writeChecks(w); save(); }
  if (d.open !== undefined){ EX(lid,"quizOpen",{text:""}).text=t.value; save(); }
});
document.addEventListener("change", e=>{
  const t = e.target, d = t.dataset, lid = curLesson(); if (!lid) return;
  const map = {pcheck:"pron", lcheck:"listen", self:"self", hw:"hw"};
  for (const k in map){ if (d[k] !== undefined){ EX(lid,map[k],{})[d[k]] = t.checked; save(); if (k==="self") rerenderStep(lid); return; } }
  if (d.scheck !== undefined){ EX(lid,"speak",{a:0,c:{}}).c[d.scheck]=t.checked; save(); return; }
  if (d.writeRead !== undefined){ EX(lid,"write",{}).read=t.checked; save(); return; }
});
document.addEventListener("keydown", e=>{
  if (e.key==="Enter" && e.target.classList && e.target.classList.contains("oe-gap")){
    const ins=[...document.querySelectorAll(".oe-gap")]; const i=ins.indexOf(e.target);
    if (ins[i+1]) ins[i+1].focus(); else { const b=document.querySelector("[data-check-gap],[data-check-final],[data-check-contract]"); if(b) b.click(); }
  }
});

