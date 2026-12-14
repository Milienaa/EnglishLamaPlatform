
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
    <h2 class="heading-md" id="onb-t">${edit?"Ваш профіль":"Вітаємо в Orchard English"}</h2>
    <p class="oe-muted">${edit?"Змініть ім'я або денну мету.":"Курс англійської від A1 до B1 для самостійного навчання. Два простих налаштування, і можна починати."}</p>
    <div class="oe-field"><label for="onb-name">Ваше ім'я англійською (для діалогів)</label><input id="onb-name" maxlength="30" value="${esc(S.name)}" placeholder="Anna" autocomplete="given-name"></div>
    <div class="oe-field"><label id="goal-l">Скільки хвилин на день?</label><div class="oe-tabs" role="group" aria-labelledby="goal-l">${[10,15,30].map(g=>`<button type="button" data-goal="${g}" aria-pressed="${g===goal}">${g} хв</button>`).join("")}</div></div>
    <div class="row">${edit?`<button class="oe-btn oe-btn--outline" type="button" id="onb-cancel">Скасувати</button>`:""}<button class="oe-btn oe-btn--primary" type="submit" style="flex:1">${edit?"Зберегти":"Почати навчання"}</button></div>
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
    <h2 class="heading-md" id="rs-t">Скинути весь прогрес?</h2><p class="oe-muted">Буде видалено результати уроків, словник і серію днів. Цю дію не можна скасувати.</p>
    <div class="row" style="justify-content:flex-end"><button class="oe-btn oe-btn--outline" id="rs-no">Скасувати</button><button class="oe-btn oe-btn--primary" id="rs-yes">Скинути прогрес</button></div></div></div>`;
  document.getElementById("rs-no").onclick = closeLayer;
  document.getElementById("rs-yes").onclick = ()=>{ const keepName=S.name, g=S.goal; S=freshState(); S.name=keepName; S.goal=g; S.onboarded=true; save(); closeLayer(); toast("Прогрес скинуто"); render(); };
  document.getElementById("rs-no").focus();
}
document.addEventListener("keydown", e=>{ if (e.key==="Escape" && document.getElementById("layer").innerHTML && S.onboarded) closeLayer(); });

render();
initCloud();
</script>
</body>
</html>
