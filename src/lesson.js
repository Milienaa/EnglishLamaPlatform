
/* ---------- lesson step building blocks (all classes come from the design system) ---------- */
const head = (s, kicker) => `<div class="step-head"><span class="oe-kicker">${kicker||STAGES.find(x=>x.id===s.stage).en+" · "+s.uk}</span><h1 class="display-lg">${esc(s.en)}</h1></div>`;
const instr = (en, uk) => `<div class="oe-instruction"><strong>${en}</strong>${uk?`<span>${uk}</span>`:""}</div>`;
const helpBox = (txt) => `<details class="oe-help"><summary>${ICON.help}Якщо складно</summary><div>${txt}</div></details>`;
const note = (html) => `<div class="oe-callout"><span class="oe-callout__icon">${ICON.bulb}</span><div>${html}</div></div>`;
const tick = (on) => `<span class="oe-tick ${on?"is-on":""}">${ICON.check}</span>`;
const fbGood = (t, extra) => `<div class="oe-feedback oe-feedback--good"><strong>${t}</strong>${extra?`<span>${extra}</span>`:""}</div>`;
const fbBad = (t, extra) => `<div class="oe-feedback oe-feedback--bad"><strong>${t}</strong>${extra?`<span>${extra}</span>`:""}</div>`;
const line = (who, text, side, extra) => `<div class="oe-line oe-line--${side} ${extra||""}"><span class="oe-line__who">${who}</span><span class="oe-line__text">${text}</span></div>`;
const optLetter = i => "abc"[i];
const check = (attr, checked, html) => `<label class="oe-check"><input type="checkbox" ${attr} ${checked?"checked":""}><span>${html}</span></label>`;
const resource = (badges, title, text, href, label) => `<div class="oe-resource"><div class="row">${badges}</div><h3 class="heading-sm">${title}</h3><p class="body-sm oe-muted">${text}</p><a href="${href}" target="_blank" rel="noopener">${label}</a></div>`;
const vocabTable = (cols, rows) => `<div class="oe-table-wrap"><table class="oe-table"><thead><tr><th></th>${cols.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;

function mcqBlock(lid, key, items, opts){
  opts = opts || {};
  const ans = EX(lid, key, {});
  return items.map((it,qi)=>{
    const pick = ans[qi];
    const reveal = opts.deferred ? opts.submitted : pick!==undefined;
    const options = it.o.map((o,oi)=>{
      let cls = "";
      if (reveal){ if (oi===it.a) cls="is-correct"; else if (oi===pick) cls="is-wrong"; }
      else if (oi===pick) cls="is-selected";
      return `<button class="oe-option ${cls}" data-mcq="${key}" data-q="${qi}" data-o="${oi}" ${reveal?"disabled":""} aria-pressed="${oi===pick}"><span class="oe-option__key">${optLetter(oi)}</span>${esc(o)}</button>`;
    }).join("");
    let fb = "";
    if (reveal && pick!==undefined) fb = pick===it.a ? fbGood("Правильно.", esc(it.why)) : fbBad("Не зовсім.", esc(it.why));
    else if (reveal) fb = fbBad("Без відповіді.", esc(it.why));
    return `<div class="oe-question"><div class="oe-question__title"><span class="oe-question__num oe-nums">${qi+1}</span><span>${esc(it.q)}</span></div><div class="oe-options">${options}</div>${fb}</div>`;
  }).join("");
}

function renderStep(lid, C, st){
  const s = C.steps[st.step];
  const name = S.name || "Anna";
  switch(s.type){
  case "intro": return `${head(s,"A1 · Module 1 · Lesson 1")}
    <p class="oe-muted">${C.time} · ${C.skills.join(", ")}</p>
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">By the end of this lesson, you can:</h2>
      <ul class="oe-checklist">${C.objectives.map(o=>`<li>${tick(true)}<span>${esc(o)}</span></li>`).join("")}</ul></section>
    <div class="oe-result oe-result--good"><span class="oe-kicker">Can-do</span><p class="body-lg">${esc(C.cando)}</p><p class="oe-muted">Я можу привітатися, представитися, запитати ім'я та провести коротку першу розмову англійською.</p></div>
    ${note(`<p><b>Як працює урок.</b> П'ять етапів: Learn, Understand, Practise, Use, Review. Кожна вправа одразу показує правильну відповідь і пояснення.</p><p>Прогрес зберігається автоматично. Можна зупинитися будь-коли й повернутися пізніше.</p>`)}`;
  case "warmup": {
    const w = ["Hello!","Hi!","OK.","Yes.","No.","Thank you.","Bye!"];
    return `${head(s)}${instr("Read these words aloud.","Прочитайте ці слова вголос. Ви вже знаєте деякі англійські слова, навіть якщо ніколи не вчили мову.")}
    <div class="oe-chips">${w.map(x=>`<span class="oe-chip">${esc(x)}${speakBtn(x)}</span>`).join("")}</div>
    <section class="oe-panel oe-panel--stack"><h3 class="heading-sm">Say out loud</h3><p class="oe-muted">Скажіть уголос:</p>
      <div class="oe-chips">${["Hello!","Hi!","Thank you!","Bye!"].map(x=>`<span class="oe-chip oe-chip--static">${esc(x)}</span>`).join("")}</div></section>
    ${note(`<p><b>Do not worry about making mistakes.</b> The goal is to start speaking from the first minute.</p><p class="oe-muted">Не бійтеся помилок. Мета — заговорити з першої хвилини.</p>`)}`;
  }
  case "vocab": return `${head(s)}${instr("Listen and repeat each greeting.","Натисніть на динамік, послухайте й повторіть уголос. Слова автоматично додаються у ваш словник.")}
    ${vocabTable(["English","Pronunciation","Meaning / use"], s.words.map(id=>{const w=WORDS[id];return `<tr><td>${speakBtn(w.en)}</td><td class="oe-table__en">${esc(w.en)}</td><td class="oe-ipa">${w.ipa}</td><td>${esc(w.uk)}</td></tr>`;}))}
    ${note(`<p><b>Important difference.</b> <i>Good evening</i> is used to greet someone in the evening. <i>Good night</i> is generally used when leaving at night or going to bed.</p><p class="oe-muted">Good evening — привітання ввечері. Good night — коли йдете ввечері або лягаєте спати.</p>`)}
    <section class="oe-panel oe-panel--stack"><h3 class="heading-sm">Examples</h3>
      <div class="row">${speakBtn("Good evening! Nice to meet you.")}<span>Good evening! Nice to meet you.</span></div>
      <div class="row">${speakBtn("Good night! See you tomorrow.")}<span>Good night! See you tomorrow.</span></div></section>
    ${TTS.ok?"":`<p class="body-sm oe-muted">Ваш браузер не підтримує озвучення. Скористайтеся транскрипцією або аудіо з кроку «Аудіювання».</p>`}`;
  case "phrases": {
    const c = EX(lid,"contract",{});
    const items = [["I am Anna.","I'm Anna."],["What is your name?","What's your name?"],["You are welcome.","You're welcome."]];
    return `${head(s)}${instr("Learn these phrases. Listen and say them aloud.","Вивчіть фрази, послухайте та повторіть.")}
    ${vocabTable(["English","Meaning"], s.words.map(id=>{const w=WORDS[id];return `<tr><td>${speakBtn(w.en)}</td><td class="oe-table__en">${esc(w.en)}</td><td>${esc(w.uk)}</td></tr>`;}))}
    ${note(`<p>Both <b>My name is Anna</b> and <b>I'm Anna</b> are correct. <b>I'm Anna</b> is very common in everyday conversation.</p>`)}
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">Contractions</h2><p class="oe-muted">Скорочення: I am → I'm, What is → What's, You are → You're. Апостроф замінює пропущену літеру.</p>
      <h3 class="heading-sm">Practise: write the short form</h3>
      ${items.map(([full,short],i)=>{const v=c[i]||"";const checked=c["c"+i];const ok=checked&&norm(v)===norm(short);return `<div class="oe-gap-row"><div class="oe-gap-row__line"><span>${esc(full)} →</span><input class="oe-gap ${checked?(ok?"is-correct":"is-wrong"):""}" style="width:13em" data-contract="${i}" value="${esc(v)}" aria-label="Скорочена форма для ${esc(full)}" autocomplete="off" spellcheck="false"></div>${checked?(ok?fbGood("Правильно."):fbBad("Правильно так:", esc(short))):""}</div>`;}).join("")}
      <button class="oe-btn oe-btn--soft oe-btn--sm" data-check-contract style="align-self:flex-start">Перевірити</button>
    </section>`;
  }
  case "patterns": return `${head(s)}${instr("At this stage, learn useful patterns.","На цьому етапі вивчаємо готові моделі речень, а не всю граматику дієслова to be.")}
    <div class="oe-rule"><span class="oe-rule__formula">Pattern 1: I'm + name</span><ul><li>I'm Maria.</li><li>I'm Alex.</li><li>I'm David.</li></ul><p class="oe-muted">Використовуйте, щоб представитися.</p></div>
    <div class="oe-rule"><span class="oe-rule__formula">Pattern 2: What's your name?</span><ul><li>What's your name?</li><li>My name is Kate.</li><li>I'm Kate.</li></ul><p class="oe-muted">Питання про ім'я та дві можливі відповіді.</p></div>
    <div class="oe-rule"><span class="oe-rule__formula">Pattern 3: Nice to meet you</span>
      <div class="oe-dialogue oe-dialogue--bare">${line("A","Hi, I'm Ben.","a")}${line("B","Hello, I'm Lisa. Nice to meet you.","b")}${line("A","Nice to meet you, too.","a")}</div>
      <p class="oe-muted">Природна відповідь на «Nice to meet you» — «Nice to meet you, too» або коротко «You too».</p></div>
    <section class="oe-panel oe-panel--stack"><h3 class="heading-sm">Try it with your name</h3><div class="row">${speakBtn(`Hi, I'm ${name}. Nice to meet you.`)}<span class="body-lg">Hi, I'm <b>${esc(name)}</b>. Nice to meet you.</span></div></section>`;
  case "pron": {
    const p = EX(lid,"pron",{});
    const words = [["Hello","/həˈləʊ/"],["Hi","/haɪ/"],["I'm","/aɪm/"],["What's","/wɒts/"],["Name","/neɪm/"],["Nice","/naɪs/"],["Meet","/miːt/"]];
    const stress = [["Hi, I'm Anna.","<em>HI</em>, I'm <em>AN</em>na."],["Nice to meet you.","<em>NICE</em> to meet you."],["What's your name?","What's your <em>NAME</em>?"]];
    return `${head(s)}${instr("Listen, then say each word slowly, at normal speed, and then without looking.","Послухайте, потім вимовте повільно, у звичайному темпі та без підглядання.")}
    ${vocabTable(["Word / phrase","IPA",""], words.map(([w,i])=>`<tr><td>${speakBtn(w)}</td><td class="oe-table__en">${w}</td><td class="oe-ipa">${i}</td><td><button class="oe-btn oe-btn--soft oe-btn--sm" data-say="${w}" data-rate=".55">Повільно</button></td></tr>`))}
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">Tips</h2>
      <ul class="oe-checklist">
        <li>${tick(true)}<span>Keep the /h/ in <b>Hello</b>. It is a soft breath sound. <span class="oe-muted">Звук /h/ — легкий видих, не «г» і не «х».</span></span></li>
        <li>${tick(true)}<span><b>I'm</b> is one connected syllable: <span class="oe-ipa">/aɪm/</span>.</span></li>
        <li>${tick(true)}<span>Stress the important words. <span class="oe-muted">Виділені склади вимовляйте голосніше й довше.</span></span></li>
      </ul>
      ${stress.map(([t,h])=>`<div class="row oe-stress body-lg">${speakBtn(t)}<span>${h}</span></div>`).join("")}
    </section>
    <div class="stack-sm"><h3 class="heading-sm">My practice</h3>
      ${["I practised slowly.","I practised at normal speed.","I said the phrases without looking."].map((t,i)=>check(`data-pcheck="${i}"`, p[i], t)).join("")}</div>`;
  }
  case "dialogue": {
    const lines = [["Emma","Hi!","a"],["Jack","Hello!","b"],["Emma","I'm Emma. What's your name?","a"],["Jack","I'm Jack. Nice to meet you.","b"],["Emma","Nice to meet you, too.","a"],["Jack","Goodbye!","b"],["Emma","Bye!","a"]];
    return `${head(s)}${instr("Read once silently. Then read aloud, playing both roles.","Прочитайте один раз про себе. Потім уголос, граючи обидві ролі.")}
    <div class="oe-dialogue" id="dlg">${lines.map(([w,t,c])=>line(w, esc(t), c)).join("")}
      <div class="row" style="margin-top:var(--space-2)"><button class="oe-btn oe-btn--soft oe-btn--sm" data-play-dialogue>${ICON.play} Прослухати діалог</button><button class="oe-btn oe-btn--outline oe-btn--sm" data-hide-dialogue>Сховати текст</button></div></div>
    <div class="step-head"><h2 class="heading-lg">Comprehension questions</h2><p class="oe-muted">Оберіть відповідь: одразу побачите, чи правильно.</p></div>
    ${mcqBlock(lid,"comp",COMP)}`;
  }
  case "match": {
    const m = EX(lid,"match",{pairs:{}, mistakes:0});
    const doneAll = Object.keys(m.pairs).length === 5;
    return `${head(s)}${instr("Match each phrase to its meaning.","Натисніть фразу ліворуч, потім її значення праворуч.")}
    <div class="oe-match">
      <div class="oe-match__col">${MATCH.left.map((t,i)=>`<button class="oe-match__item ${m.pairs[i]!==undefined?"is-matched":""}" data-ml="${i}" ${m.pairs[i]!==undefined?"disabled":""}>${esc(t)}</button>`).join("")}</div>
      <div class="oe-match__col">${MATCH.right.map((t,j)=>{const used=Object.values(m.pairs).includes(j);return `<button class="oe-match__item ${used?"is-matched":""}" data-mr="${j}" ${used?"disabled":""}>${esc(t)}</button>`;}).join("")}</div>
    </div>
    ${doneAll?`${fbGood("Готово!", `Усі пари знайдено. Помилок: ${m.mistakes}.`)}<button class="oe-btn oe-btn--outline oe-btn--sm" data-reset-ex="match" style="align-self:flex-start">Пройти ще раз</button>`:""}
    ${helpBox("Поверніться до кроків «Greetings» та «Introducing yourself» і перегляньте таблиці. Потім спробуйте знову.")}`;
  }
  case "gap": {
    const g = EX(lid,"gap",{a:{}, checked:false});
    const items = GAPS.map((it,i)=>{
      const v = g.a[i]||"", ok = g.checked && it.ans.includes(norm(v));
      return `<div class="oe-gap-row">${it.a?`<div class="oe-gap-row__line"><b class="oe-gap-row__num oe-nums">${i+1}</b>${esc(it.a)}</div>`:""}
        <div class="oe-gap-row__line">${it.a?`<b class="oe-gap-row__num"></b>`:`<b class="oe-gap-row__num oe-nums">${i+1}</b>`}<span>${esc(it.pre)}</span><input class="oe-gap ${g.checked?(ok?"is-correct":"is-wrong"):""}" data-gap="${i}" value="${esc(v)}" aria-label="Пропуск ${i+1}" autocomplete="off" spellcheck="false"><span>${esc(it.post)}</span></div>
        ${it.b?`<div class="oe-gap-row__line"><b class="oe-gap-row__num"></b>${esc(it.b)}</div>`:""}
        ${g.checked?(ok?fbGood("Правильно."):fbBad(`Відповідь: ${esc(it.show)}.`, esc(it.hint))):""}</div>`;
    }).join("");
    const score = g.checked ? GAPS.filter((it,i)=>it.ans.includes(norm(g.a[i]))).length : 0;
    return `${head(s)}${instr("Complete the conversation. Write one word in each gap.","Впишіть пропущене слово. Регістр і розділові знаки не важливі.")}
    ${items}
    <div class="row"><button class="oe-btn oe-btn--primary oe-btn--sm" data-check-gap>Перевірити</button>${g.checked?`<span class="oe-badge ${score===5?"oe-badge--done":"oe-badge--progress"} oe-nums">${score} з 5</span><button class="oe-btn oe-btn--outline oe-btn--sm" data-reset-ex="gap">Спробувати ще раз</button>`:""}</div>`;
  }
  case "mcq": return `${head(s)}${instr("Choose the correct answer.","Оберіть правильний варіант.")}${mcqBlock(lid,"ex3",EX3)}`;
  case "listening": {
    const c = EX(lid,"listen",{});
    const proc = ["Complete the preparation exercise.","Watch once without subtitles and identify the situation.","Watch again and note greetings you recognise.","Read the transcript.","Repeat useful phrases aloud.","Complete the exercises on the page."];
    return `${head(s)}${instr("Use the video lesson below and follow the steps.","Відкрийте відеоурок (відкриється в новій вкладці) і виконуйте кроки, відмічаючи зроблене.")}
    ${resource(`<span class="oe-badge oe-badge--outline">Обов'язково</span><span class="oe-badge">A1</span><span class="oe-badge">Безкоштовно</span><span class="oe-badge oe-badge--info">Потребує перевірки</span>`, "British Council: Meeting new people", "A1 speaking/listening lesson with video, transcript, preparation activity and comprehension exercises.", "https://learnenglish.britishcouncil.org/free-resources/speaking/a1/meeting-new-people", "learnenglish.britishcouncil.org › Meeting new people")}
    <div class="stack-sm"><h3 class="heading-sm">Suggested procedure</h3>
      ${proc.map((t,i)=>check(`data-lcheck="${i}"`, c[i], `<b class="oe-nums">${i+1}.</b> ${t}`)).join("")}</div>
    <section class="oe-panel oe-panel--stack"><h3 class="heading-sm">Focus on these phrases</h3><div class="oe-chips">${["Hi.","Hello.","Nice to meet you.","You too.","This is ...","Welcome!"].map(x=>`<span class="oe-chip">${esc(x)}${speakBtn(x)}</span>`).join("")}</div></section>
    ${resource(`<span class="oe-badge">Додатково</span><span class="oe-badge oe-badge--info">Потребує перевірки</span>`, "Beginner greetings and introductions video", "YouTube. Додатковий матеріал: подивіться, якщо хочете більше практики.", "https://www.youtube.com/watch?v=9hUAEmywJsE", "youtube.com/watch?v=9hUAEmywJsE")}
    ${helpBox("Якщо відео здається швидким: увімкніть субтитри на другому перегляді, прочитайте транскрипт, а потім подивіться ще раз без нього.")}`;
  }
  case "speaking": {
    const sp = EX(lid,"speak",{a:0, c:{}});
    const hide = sp.a >= 2;
    const rp = [["You",`Hi!`],["Other person","Hello!"],["You",`I'm ${name}. What's your name?`],["Other person","I'm Sam."],["You","Nice to meet you."],["Other person","Nice to meet you, too."],["You","Bye!"],["Other person","Goodbye!"]];
    return `${head(s)}
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">Part A. Introduce yourself</h2>
      ${instr("Say these sentences aloud three times. On the third attempt, try without reading.","Скажіть уголос тричі. Третій раз — без тексту.")}
      <div class="oe-dialogue oe-dialogue--bare ${hide?"is-hidden":""}">${["Hi!",`I'm ${name}.`,`My name is ${name}.`,"Nice to meet you!"].map(t=>line("You", esc(t), "b")).join("")}</div>
      <div class="spread"><div class="oe-counter" aria-label="Спроб: ${Math.min(sp.a,3)} з 3">${[0,1,2].map(i=>`<i class="${i<sp.a?"is-on":""}"></i>`).join("")}</div>
        ${sp.a<3?`<button class="oe-btn oe-btn--primary oe-btn--sm" data-speak-a>${sp.a===2?"Сказав(ла) без тексту":"Я сказав(ла) вголос"}</button>`:`<span class="oe-badge oe-badge--done">Виконано</span>`}</div>
      ${hide&&sp.a<3?`<p class="body-sm oe-muted">Текст сховано. Скажіть вступ по пам'яті.</p>`:""}
    </section>
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">Part B. Role-play</h2>
      ${instr("You meet someone at a language course.","Ви зустрічаєте когось на мовних курсах. Платформа озвучує співрозмовника, ви говорите свої репліки вголос.")}
      <div class="oe-dialogue oe-dialogue--bare" id="rp">${rp.map(([w,t],i)=>line(w==="You"?"You":"Sam", esc(t), w==="You"?"b":"a", w==="You"?"is-you":"")).join("")}</div>
      <div class="row" id="rp-controls"><button class="oe-btn oe-btn--soft oe-btn--sm" data-rp-start>Почати рольову гру</button></div>
      <p class="body-sm oe-muted">Без звуку? Зіграйте обидві ролі самостійно, читаючи вголос.</p>
    </section>
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">Part C. Speaking challenge</h2>
      ${instr("Record a voice message of 15–30 seconds.","Запишіть голосове повідомлення 15–30 секунд, наприклад у диктофоні на телефоні. Таймер нижче допоможе вкластися в час.")}
      <div class="row"><span class="number-lg oe-nums" id="timer">0:30</span><button class="oe-btn oe-btn--primary oe-btn--sm" data-timer>Запустити таймер</button></div>
      <p class="body-sm oe-muted">Include / Включіть:</p>
      ${["a greeting","your name","the question “What's your name?”","“Nice to meet you”","a goodbye"].map((t,i)=>check(`data-scheck="${i}"`, sp.c[i], t)).join("")}
      <p class="body-sm oe-muted">Прослухайте свій запис. Чи зрозуміло вас? Якщо ні, повторіть крок «Sound natural».</p>
    </section>`;
  }
  case "writing": {
    const w = EX(lid,"write",{text:"", read:false});
    return `${head(s)}${instr("Write 3–4 short lines about yourself.","Напишіть 3–4 короткі рядки за зразком. Перевірка оновлюється, поки ви пишете.")}
    <div class="oe-example"><small>Model</small>Hello! My name is Anna.<br>I'm Anna.<br>Nice to meet you!<br>Goodbye!</div>
    <label class="sr" for="write-box">Ваш текст</label>
    <textarea class="oe-textarea" id="write-box" data-write placeholder="Hello! My name is ...">${esc(w.text)}</textarea>
    <div class="stack-sm" id="write-checks">${writeChecks(w)}</div>
    ${resource(`<span class="oe-badge">Необов'язково</span><span class="oe-badge oe-badge--info">Потребує перевірки</span>`, "British Council: Online course introductions", "Трохи ширше завдання A1 з читання й письма для розширення.", "https://learnenglish.britishcouncil.org/free-resources/writing/a1/online-course-introductions", "learnenglish.britishcouncil.org › Online course introductions")}`;
  }
  case "quiz": {
    const q = EX(lid,"quiz",{submitted:false});
    const ans = EX(lid,"quizA",{});
    const open = EX(lid,"quizOpen",{text:"", shown:false});
    const answered = Object.keys(ans).length;
    const score = QUIZ.filter((it,i)=>ans[i]===it.a).length;
    return `${head(s)}${instr("Answer all questions, then check your score.","Дайте відповіді на всі питання, потім перевірте результат. Мета: щонайменше 5 з 6.")}
    ${mcqBlock(lid,"quizA",QUIZ,{deferred:true, submitted:q.submitted})}
    <div class="oe-question"><div class="oe-question__title"><span class="oe-question__num">7</span><span>Explain in your own words: What is the difference between “Good evening” and “Good night”?</span></div>
      <textarea class="oe-textarea" style="min-height:90px" data-open aria-label="Ваша відповідь">${esc(open.text)}</textarea>
      ${open.shown?fbGood("Зразок відповіді.", "Good evening is a greeting; Good night is usually said when leaving at night or going to bed. Порівняйте зі своєю відповіддю."):`<button class="oe-btn oe-btn--soft oe-btn--sm" data-show-open style="align-self:flex-start">Порівняти зі зразком</button>`}</div>
    ${q.submitted?`<div class="oe-score"><div class="oe-score__value oe-nums">${score}/6</div><div><b>${score>=5?"Чудовий результат!":"Варто повторити кілька тем."}</b><p>${score>=5?"Можна переходити до фінального виклику.":"Перегляньте пояснення під неправильними відповідями, потім спробуйте ще раз."}</p></div></div>
      <button class="oe-btn oe-btn--outline oe-btn--sm" data-retry-quiz style="align-self:flex-start">Пройти тест ще раз</button>`
    :`<div class="row"><button class="oe-btn oe-btn--primary" data-submit-quiz ${answered<6?"disabled":""}>Перевірити тест</button><span class="body-sm oe-muted oe-nums">Відповідей: ${answered} з 6</span></div>`}`;
  }
  case "final": {
    const f = EX(lid,"final",{a:{}, checked:false, pass:false});
    let gi = 0;
    const rows = FINAL.map((r)=>{
      if (r.fixed) return line(r.s, esc(r.fixed), r.s==="A"?"a":"b");
      const i = gi++; const v = f.a[i]||"";
      const ok = f.checked && (r.any ? norm(v).length>0 : r.ans.includes(norm(v)));
      return line(r.s, `${r.pre?esc(r.pre)+" ":""}<input class="oe-gap ${f.checked?(ok?"is-correct":"is-wrong"):""}" data-final="${i}" value="${esc(v)}" aria-label="Пропуск ${i+1}" autocomplete="off" spellcheck="false">${esc(r.post)}${f.checked&&!ok?` <span class="body-sm oe-correction">${esc(r.show)}</span>`:""}`, r.s==="A"?"a":"b");
    }).join("");
    return `${head(s)}${instr("Complete the conversation from memory.","Доповніть розмову по пам'яті, не підглядаючи в попередні кроки. Потім прочитайте діалог уголос.")}
    <div class="oe-dialogue">${rows}</div>
    <div class="row"><button class="oe-btn oe-btn--primary oe-btn--sm" data-check-final>Перевірити</button>${f.checked?`<button class="oe-btn oe-btn--outline oe-btn--sm" data-reset-ex="final">Спробувати ще раз</button>`:""}</div>
    ${f.checked?(f.pass?`<div class="oe-result oe-result--good"><h2>Main goal achieved!</h2><p>Якщо ви можете провести цю розмову природно, головну мету уроку 1 досягнуто.</p></div>`:`<div class="oe-result oe-result--wait"><h2>Майже!</h2><p>Перегляньте підказки поруч із пропусками, повторіть кроки «First meeting» та «Your first conversation», потім спробуйте ще раз.</p></div>`):""}`;
  }
  case "self": {
    const sc = EX(lid,"self",{});
    const quizBest = st.quizBest;
    const fin = st.ex.final || {};
    const pass = fin.pass && quizBest!=null && quizBest>=5;
    const reviewSteps = [];
    if (!(quizBest>=5)) reviewSteps.push([2,"Greetings"],[3,"Introducing yourself"],[6,"First meeting"]);
    if (!fin.pass) reviewSteps.push([11,"Speaking"]);
    const uniq = reviewSteps.filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i);
    return `${head(s)}${instr("Tick each statement you can do confidently.","Відмітьте те, що вже робите впевнено.")}
    <div class="stack-sm">${SELF.map((t,i)=>check(`data-self="${i}"`, sc[i], esc(t))).join("")}</div>
    <div class="oe-result ${pass?"oe-result--good":"oe-result--wait"}"><h2>${pass?"Можна рухатися далі":"Що варто повторити"}</h2>
      <ul class="oe-checklist">
        <li>${tick(quizBest>=5)}<span class="oe-nums">Швидкий тест: ${quizBest==null?"ще не складено":quizBest+" з 6"} (потрібно щонайменше 5)</span></li>
        <li>${tick(fin.pass)}<span>Фінальний виклик без підказок ${fin.pass?"виконано":"ще не виконано"}</span></li>
      </ul>
      ${pass?`<p>Ви досягли мети уроку. Це орієнтир для самоперевірки, а не формальний сертифікат CEFR.</p>`:`<p>Повторіть ці кроки й поверніться:</p><div class="row">${uniq.map(([i,t])=>`<button class="oe-btn oe-btn--outline oe-btn--sm" data-goto="${i}">${t}</button>`).join("")}${quizBest==null||quizBest<5?`<button class="oe-btn oe-btn--outline oe-btn--sm" data-goto="13">Quick quiz</button>`:""}${!fin.pass?`<button class="oe-btn oe-btn--outline oe-btn--sm" data-goto="14">Final challenge</button>`:""}</div>`}
    </div>`;
  }
  case "homework": {
    const h = EX(lid,"hw",{});
    if (st.completed) return renderDone(lid, C, st);
    return `${head(s)}
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">Lesson recap</h2>
      ${[["Greetings","Hello · Hi · Good morning · Good afternoon · Good evening"],["Introducing yourself","I'm ... · My name is ..."],["Asking a question","What's your name?"],["Meeting someone","Nice to meet you. · Nice to meet you, too."],["Saying goodbye","Goodbye · Bye · See you later."]].map(([t,x])=>`<div class="stack-sm"><b>${t}</b><div class="oe-chips">${x.split(" · ").map(p=>`<span class="oe-chip">${esc(p)}${speakBtn(p)}</span>`).join("")}</div></div>`).join("")}
    </section>
    <section class="oe-panel oe-panel--stack"><h2 class="heading-md">Homework: 5 minutes tomorrow</h2><p class="oe-muted">Домашнє завдання на завтра. Слова з уроку вже чекають у словнику.</p>
      ${HOMEWORK.map((t,i)=>check(`data-hw="${i}"`, h[i], esc(t))).join("")}
    </section>
    ${note(`<p>Натисніть <b>Завершити урок</b>, щоб зберегти результат.</p>`)}`;
  }
  }
  return "";
}
function writeChecks(w){
  const t = w.text || "";
  const lines = t.split(/\n/).map(x=>x.trim()).filter(Boolean);
  const checks = [
    [/^\s*(hello|hi)\b/i.test(t), "I started with Hello or Hi."],
    [/\b(?:[Ii]['’]m|[Ii] am|[Mm]y name is)\s+[A-ZА-ЯІЇЄҐ]/.test(t), "I wrote my name correctly (with a capital letter)."],
    [/\b(i'm|i’m|my name is)\b/i.test(t), "I used “I'm” or “My name is”."],
    [lines.length>0 && lines.every(l=>/[.!?]$/.test(l)), "I used correct punctuation (. ! ? at the end of each line)."]
  ];
  return checks.map(([ok,label])=>`<div class="oe-check oe-check--auto">${tick(ok)}<span>${label}</span></div>`).join("")
    + check("data-write-read", w.read, "I can read my text aloud.");
}
