
/* =========================================================
   DIALOGS (design system: Modal)
   ========================================================= */
function closeLayer(){ document.getElementById("layer").innerHTML=""; }
function openOnboarding(edit){
  const layer = document.getElementById("layer");
  if (layer.innerHTML) return;
  let goal = S.goal || 15;
  layer.innerHTML = `<div class="oe-modal-backdrop"><form class="oe-modal" id="onb" role="dialog" aria-modal="true" aria-labelledby="onb-t">
    <div class="plan-art oe-float">${blocks()}</div>
    <h2 class="heading-md" id="onb-t">${edit?t("yourProfile"):t("welcome")}</h2>
    <p class="oe-muted">${edit?t("editText"):t("welcomeText")}</p>
    <div class="oe-field"><label for="onb-name">${t("nameLabel")}</label><input id="onb-name" maxlength="30" value="${esc(S.name)}" placeholder="Anna" autocomplete="given-name"></div>
    <div class="oe-field"><label id="goal-l">${t("goalLabel")}</label><div class="oe-tabs oe-tabs--fill" role="group" aria-labelledby="goal-l">${[10,15,30].map(g=>`<button type="button" data-goal="${g}" aria-pressed="${g===goal}">${g} ${t("minShort")}</button>`).join("")}</div></div>
    <div class="row">${edit?`<button class="oe-btn oe-btn--outline" type="button" id="onb-cancel">${t("cancel")}</button>`:""}<button class="oe-btn oe-btn--primary" type="submit" style="flex:1">${edit?t("save"):t("startLearning")}</button></div>
  </form></div>`;
  const f = document.getElementById("onb");
  f.querySelectorAll("[data-goal]").forEach(b=>b.addEventListener("click",()=>{ goal=+b.dataset.goal; f.querySelectorAll("[data-goal]").forEach(x=>x.setAttribute("aria-pressed", x===b)); }));
  const c = document.getElementById("onb-cancel"); if (c) c.onclick = closeLayer;
  f.addEventListener("submit", ev=>{ ev.preventDefault(); const n=document.getElementById("onb-name").value.trim(); S.name = n.charAt(0).toUpperCase()+n.slice(1); S.goal=goal; S.onboarded=true; save(); closeLayer(); render(); });
  setTimeout(()=>{ const i=document.getElementById("onb-name"); if(i) i.focus(); }, 50);
}
function openConfirmReset(){
  const layer = document.getElementById("layer");
  layer.innerHTML = `<div class="oe-modal-backdrop"><div class="oe-modal" role="alertdialog" aria-modal="true" aria-labelledby="rs-t">
    <h2 class="heading-md" id="rs-t">${t("resetQ")}</h2><p class="oe-muted">${t("resetText")}</p>
    <div class="row" style="justify-content:flex-end"><button class="oe-btn oe-btn--outline" id="rs-no">${t("cancel")}</button><button class="oe-btn oe-btn--primary" id="rs-yes">${t("resetProgress")}</button></div></div></div>`;
  document.getElementById("rs-no").onclick = closeLayer;
  document.getElementById("rs-yes").onclick = ()=>{ const keepName=S.name, g=S.goal; const keepLang=S.lang, keepTheme=S.theme; S=freshState(); S.name=keepName; S.goal=g; S.lang=keepLang; S.theme=keepTheme; S.onboarded=true; save(); closeLayer(); toast(t("resetDone")); render(); };
  document.getElementById("rs-no").focus();
}
document.addEventListener("keydown", e=>{ if (e.key==="Escape" && document.getElementById("layer").innerHTML && S.onboarded) closeLayer(); });

applyPrefs();
render();
initCloud();
</script>
</body>
</html>
