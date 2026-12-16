const LEVELS = [
  {id:"A1", name:"Beginner", uk:"Початковий", modules:12, lessons:60, hours:"60–80",
   purpose:"Закласти основи щоденного спілкування.", purposeEn:"Build the foundations of everyday communication.",
   candoEn:"Introduce yourself, ask and answer simple questions, share basic personal information, describe familiar people, things and places, talk about your daily routine and simple past events.",
   cando:"Представитися, ставити й відповідати на прості запитання, обмінюватися базовою особистою інформацією, описувати знайомих людей, речі й місця, говорити про розпорядок дня та прості події в минулому.",
   outcome:["Use familiar everyday expressions and basic phrases","Introduce yourself and others","Ask and answer questions about personal details","Interact simply when the other person speaks slowly and clearly"],
   outcomeUk:["Використовувати знайомі повсякденні вирази та базові фрази","Представляти себе та інших","Ставити запитання про особисту інформацію й відповідати на них","Спілкуватися на простому рівні, коли співрозмовник говорить повільно й чітко"]},
  {id:"A2", name:"Elementary", uk:"Елементарний", modules:8, lessons:40, hours:"70–90",
   purpose:"Розширити самостійне спілкування в знайомих ситуаціях.", purposeEn:"Communicate more independently in familiar situations.",
   candoEn:"Handle routine situations, describe experiences and plans, explain preferences, discuss everyday topics and understand the main point of simple, clear texts and audio.",
   cando:"Справлятися з типовими ситуаціями, описувати досвід і плани, пояснювати вподобання, обговорювати повсякденні теми та розуміти головне в простих, чітких текстах і аудіо."},
  {id:"B1", name:"Intermediate", uk:"Середній", modules:10, lessons:50, hours:"90–120",
   purpose:"Розвинути більш самостійне та зв'язне мовлення.", purposeEn:"Develop more independent and connected speech.",
   candoEn:"Handle most situations while travelling, at work and at home, describe experiences and events, give reasons, express opinions and understand the main points of clear standard speech.",
   cando:"Справлятися з більшістю ситуацій у подорожах, на роботі та в побуті, описувати досвід і події, пояснювати причини, висловлювати думку та розуміти головне в чіткому стандартному мовленні."}
];

const MODULES = [
  {id:"m1", n:1, title:"First Contact", uk:"Перше знайомство", outcome:"Greet someone, introduce yourself, ask and exchange names", outcomeUk:"Вітатися, представлятися, питати ім'я та знайомитися", lessons:[
    ["Hello! Nice to meet you.","Greetings, names, basic introductions, leave-taking"],
    ["What's your name?","Subject pronouns and the first forms of be (I am / you are)"],
    ["Numbers and spelling","Numbers 0–10, alphabet, spelling names, asking for repetition"],
    ["Where are you from?","Countries, nationalities, he/she/it + be"],
    ["Your first conversation","Integrated listening, speaking and self-introduction"]]},
  {id:"m2", n:2, title:"Personal Information", uk:"Особиста інформація", outcome:"Exchange basic personal details and ask simple questions", outcomeUk:"Обмінюватися базовою особистою інформацією та ставити прості запитання", lessons:[
    ["People and nationalities","Countries, nationalities, basic personal profiles"],
    ["We are / They are","Plural forms of be"],
    ["Ask simple questions","What, where, who, how with be"],
    ["Numbers and contact details","Numbers 11–100, phone numbers, spelling"],
    ["Complete a personal profile","Ask and answer simple personal questions"]]},
  {id:"m3", n:3, title:"Things Around Me", uk:"Речі навколо мене", outcome:"Name everyday objects and identify things", outcomeUk:"Називати повсякденні предмети й розпізнавати речі", lessons:[
    ["Everyday objects","Common classroom, home and personal objects"],
    ["One or more?","Singular and plural nouns"],
    ["A, an and the: first use","Basic article patterns"],
    ["This, that, these, those","Identifying near and distant objects"],
    ["Shopping for simple items","Object vocabulary and demonstratives together"]]},
  {id:"m4", n:4, title:"Family & Descriptions", uk:"Сім'я та описи", outcome:"Talk about family and describe people and things", outcomeUk:"Розповідати про сім'ю, описувати людей і речі", lessons:[
    ["My family","Family-member vocabulary"],
    ["My, your, his, her","Possessive adjectives"],
    ["Whose is it?","Possessive 's"],
    ["Colours and adjectives","Descriptive language and adjective position"],
    ["Describe someone or something","Integrated description task"]]},
  {id:"m5", n:5, title:"Everyday Life: The Basics", uk:"Щоденне життя", outcome:"Talk about food, drinks and simple everyday actions", outcomeUk:"Говорити про їжу, напої та прості щоденні дії", lessons:[
    ["Food and drinks","Core food and drink vocabulary"],
    ["I eat / I don't eat","Present Simple + and − with I/you/we/they"],
    ["Everyday verbs","Common verb phrases and collocations"],
    ["Do you...?","Yes/no questions and short answers with do"],
    ["Food and daily choices","A simple daily eating routine and preferences"]]},
  {id:"m6", n:6, title:"Work & Daily Routine", uk:"Робота й розпорядок", outcome:"Describe jobs and typical routines", outcomeUk:"Описувати професії та звичний розпорядок дня", lessons:[
    ["Jobs and workplaces","Common jobs and workplace vocabulary"],
    ["He works / She lives","Present Simple third-person forms"],
    ["Questions about routines","Does / doesn't and short answers"],
    ["How often?","Frequency adverbs and routine expressions"],
    ["A typical day","Describe a weekday and ask about someone's routine"]]},
  {id:"m7", n:7, title:"Free Time & Social Life", uk:"Вільний час", outcome:"Talk about hobbies, films and free-time activities", outcomeUk:"Говорити про хобі, фільми та дозвілля", lessons:[
    ["Free-time activities","Hobbies and activity phrases"],
    ["Questions and word order","Build simple information questions"],
    ["Instructions and directions","Imperatives in everyday contexts"],
    ["Me, him, her, us, them","Object pronouns in useful phrases"],
    ["Weekend and film conversations","Simple preferences and plans"]]},
  {id:"m8", n:8, title:"What I Like & What I Can Do", uk:"Що я люблю й умію", outcome:"Talk about abilities, preferences and simple permission", outcomeUk:"Говорити про вміння, вподобання та просити дозволу", lessons:[
    ["I can / I can't","Abilities"],
    ["Can I...?","Simple requests and permission"],
    ["Activities and action verbs","More hobby and activity vocabulary"],
    ["I like cooking","Like / love / hate + -ing"],
    ["Talk about interests","Integrated speaking task"]]},
  {id:"m9", n:9, title:"Right Now", uk:"Прямо зараз", outcome:"Describe what is happening now and compare it with routines", outcomeUk:"Описувати, що відбувається зараз, і порівнювати це зі звичними діями", lessons:[
    ["What's happening?","Actions happening now"],
    ["Present Continuous","Form and use in + and −"],
    ["Clothes and appearance","Clothing vocabulary and simple descriptions"],
    ["Present Simple or Present Continuous?","Routine vs now"],
    ["Describe a picture","Integrated speaking and writing"]]},
  {id:"m10", n:10, title:"Places & The Past: First Steps", uk:"Місця й минуле", outcome:"Describe rooms and locations and say where someone was", outcomeUk:"Описувати кімнати й місця та розповідати, де хтось був", lessons:[
    ["Rooms and places to stay","Home, rooms and hotel vocabulary"],
    ["There is / there are","Describing what is in a place"],
    ["Where is it?","Basic prepositions of place"],
    ["Was / were","Past forms of be"],
    ["Describe a room; say where you were","Integrated task"]]},
  {id:"m11", n:11, title:"Past Experiences", uk:"Минулий досвід", outcome:"Describe simple completed past events", outcomeUk:"Описувати прості завершені події в минулому", lessons:[
    ["Yesterday: regular verbs","Past Simple regular, affirmative"],
    ["I didn't...","Past Simple negatives"],
    ["Common irregular verbs","High-frequency irregular forms"],
    ["Everyday past phrases","Verb combinations and time expressions"],
    ["How was your day?","Describe a recent day or experience"]]},
  {id:"m12", n:12, title:"Stories & Survival English", uk:"Історії та англійська для подорожей", outcome:"Ask about past events and tell a short simple story", outcomeUk:"Питати про минулі події та розповідати коротку просту історію", lessons:[
    ["Past Simple review","Regular and irregular verbs in context"],
    ["Questions about the past","Did + subject + base verb"],
    ["Tell a short story","Sequencing simple events"],
    ["Travel and practical communication","Travel and directions survival language"],
    ["A short story in the past","Integrated A1 task and course review"]]}
];

const CHECKPOINTS = [
  {id:"A1.1", after:"m2", canEn:"I can introduce myself", canUk:"Я можу розповісти про себе", cover:"M1–M2", evidence:"Introductions, names, personal information, basic questions"},
  {id:"A1.2", after:"m4", canEn:"I can describe my family and home", canUk:"Я можу описати сім'ю та дім", cover:"M3–M4", evidence:"Objects, articles, demonstratives, family and descriptions"},
  {id:"A1.3", after:"m6", canEn:"I can talk about my day", canUk:"Я можу розповісти про свій день", cover:"M5–M6", evidence:"Food, Present Simple, jobs and routines"},
  {id:"A1.4", after:"m8", canEn:"I can talk about my hobbies", canUk:"Я можу говорити про хобі", cover:"M7–M8", evidence:"Free time, questions, abilities and preferences"},
  {id:"A1.5", after:"m10", canEn:"I can say what's happening", canUk:"Я можу описати, що відбувається", cover:"M9–M10", evidence:"Present Continuous, places, there is/are, was/were"},
  {id:"A1 Final", after:"m12", final:true, canEn:"I can tell a short story", canUk:"Я можу розповісти коротку історію", cover:"M11–M12 + повторення", coverEn:"M11–M12 + review", evidence:"Past Simple and integrated A1 communication"}
];

const STAGES = [
  {id:"learn", en:"Learn", uk:"Вчу"},
  {id:"understand", en:"Understand", uk:"Розумію"},
  {id:"practise", en:"Practise", uk:"Тренуюсь"},
  {id:"use", en:"Use", uk:"Використовую"},
  {id:"review", en:"Review", uk:"Повторюю"}
];

const WORDS = {
  "hello":{en:"Hello!", ipa:"/həˈləʊ/", uk:"Привіт! Вітаю!", g:"greet"},
  "hi":{en:"Hi!", ipa:"/haɪ/", uk:"Привіт! (неформально)", g:"greet"},
  "good-morning":{en:"Good morning!", ipa:"/ɡʊd ˈmɔːnɪŋ/", uk:"Доброго ранку!", g:"greet"},
  "good-afternoon":{en:"Good afternoon!", ipa:"/ɡʊd ˌɑːftəˈnuːn/", uk:"Добрий день!", g:"greet"},
  "good-evening":{en:"Good evening!", ipa:"/ɡʊd ˈiːvnɪŋ/", uk:"Добрий вечір! (привітання)", g:"greet"},
  "good-night":{en:"Good night!", ipa:"/ɡʊd naɪt/", uk:"Добраніч! (коли йдете або перед сном)", g:"greet"},
  "goodbye":{en:"Goodbye!", ipa:"/ˌɡʊdˈbaɪ/", uk:"До побачення!", g:"greet"},
  "bye":{en:"Bye!", ipa:"/baɪ/", uk:"Бувай!", g:"greet"},
  "my-name-is":{en:"My name is Anna.", uk:"Мене звати Анна.", g:"intro"},
  "im-anna":{en:"I'm Anna.", uk:"Я Анна.", g:"intro"},
  "whats-your-name":{en:"What's your name?", uk:"Як тебе/вас звати?", g:"intro"},
  "nice":{en:"Nice to meet you.", uk:"Приємно познайомитися.", g:"intro"},
  "nice-too":{en:"Nice to meet you, too.", uk:"Мені також приємно.", g:"intro"},
  "this-is":{en:"This is Alex.", uk:"Це Алекс.", g:"intro"},
  "thank-you":{en:"Thank you. / Thanks.", uk:"Дякую.", g:"intro"},
  "welcome":{en:"You're welcome.", uk:"Будь ласка (у відповідь на подяку).", g:"intro"}
};

const L1 = {
  id:"a1-m1-l1", level:"A1", module:"m1", n:1,
  title:"Hello! Nice to meet you.", time:"30–40 хв", timeEn:"30–40 min",
  skills:["Speaking","Listening","Vocabulary","Pronunciation"],
  objectives:["greet someone in English","introduce yourself","ask someone their name","respond to a basic introduction","say goodbye naturally","understand a short basic introduction","pronounce common greetings clearly"],
  cando:"I can greet someone, introduce myself, ask their name, and have a short first conversation in English.",
  steps:[
    {type:"intro", stage:"learn", en:"Lesson goals", uk:"Цілі уроку", min:2},
    {type:"warmup", stage:"learn", en:"Your first English words", uk:"Розминка", min:3},
    {type:"vocab", stage:"learn", en:"Greetings", uk:"Привітання", min:4, words:["hello","hi","good-morning","good-afternoon","good-evening","good-night","goodbye","bye"]},
    {type:"phrases", stage:"learn", en:"Introducing yourself", uk:"Як представитися", min:4, words:["my-name-is","im-anna","whats-your-name","nice","nice-too","this-is","thank-you","welcome"]},
    {type:"patterns", stage:"understand", en:"First sentence patterns", uk:"Перші моделі речень", min:3},
    {type:"pron", stage:"understand", en:"Sound natural", uk:"Вимова", min:4},
    {type:"dialogue", stage:"understand", en:"First meeting", uk:"Діалог", min:5},
    {type:"match", stage:"practise", en:"Match the phrases", uk:"Вправа 1. Знайди пару", min:2},
    {type:"gap", stage:"practise", en:"Complete the conversation", uk:"Вправа 2. Доповни розмову", min:3},
    {type:"mcq", stage:"practise", en:"Choose the correct answer", uk:"Вправа 3. Обери відповідь", min:2},
    {type:"listening", stage:"practise", en:"Listening practice", uk:"Аудіювання", min:8},
    {type:"speaking", stage:"use", en:"Your first conversation", uk:"Говоріння", min:5},
    {type:"writing", stage:"use", en:"Write your first introduction", uk:"Письмо", min:4},
    {type:"quiz", stage:"review", en:"Quick quiz", uk:"Швидкий тест", min:4},
    {type:"final", stage:"review", en:"Final challenge: no notes", uk:"Фінальний виклик", min:2},
    {type:"self", stage:"review", en:"Self-assessment", uk:"Самооцінка", min:2},
    {type:"homework", stage:"review", en:"Recap and homework", uk:"Підсумок і домашнє", min:2}
  ]
};
const LESSON_CONTENT = {"a1-m1-l1": L1};

/* exercises */
const COMP = [
  {q:"What's the woman's name?", o:["Emma","Jack","Anna"], a:0, why:"Жінка каже: I'm Emma."},
  {q:"What's the man's name?", o:["Ben","Jack","Alex"], a:1, why:"Чоловік відповідає: I'm Jack."},
  {q:"What does Jack say after introducing himself?", o:["Goodbye!","Nice to meet you.","What's your name?"], a:1, why:"Після I'm Jack він додає: Nice to meet you."},
  {q:"How does Emma respond?", o:["Nice to meet you, too.","Hello!","I'm Emma."], a:0, why:"На Nice to meet you відповідають: Nice to meet you, too."},
  {q:"What do they say when they leave?", o:["Hi! / Hello!","Goodbye! / Bye!","Thank you!"], a:1, why:"Прощаються словами Goodbye! і Bye!"}
];
const MATCH = {left:["Good morning","What's your name?","Nice to meet you","Goodbye","I'm Alex"], right:["Приємно познайомитися","До побачення","Як тебе звати?","Доброго ранку","Я Алекс"], key:[3,2,0,1,4]};
const GAPS = [
  {a:"A: Hi! I'm Tom.", pre:"B: Hello!", post:"Anna.", ans:["i'm","i am"], show:"I'm", hint:"Представ себе: I'm + ім'я."},
  {pre:"A: What's", post:"name?", b:"B: My name is Peter.", ans:["your"], show:"your", hint:"your = твій / ваш. What's your name?"},
  {a:"A: Nice to meet you.", pre:"B: Nice to meet you,", post:".", ans:["too"], show:"too", hint:"too = також. Відповідь на Nice to meet you."},
  {pre:"A: Good", post:"! (08:30)", b:"B: Good morning!", ans:["morning"], show:"morning", hint:"08:30 — це ранок, тому Good morning."},
  {a:"A: Goodbye!", pre:"B:", post:"!", ans:["bye","goodbye","bye bye","bye-bye"], show:"Bye", hint:"На прощання кажуть Bye! або Goodbye!"}
];
const EX3 = [
  {q:"It's 9 a.m. You meet your colleague:", o:["Good night!","Good morning!","Goodbye!"], a:1, why:"9 ранку, тож Good morning. Good night кажуть увечері, коли йдуть або лягають спати."},
  {q:"Someone says “Nice to meet you.”", o:["Nice to meet you, too.","Good morning.","What's your name?"], a:0, why:"Природна відповідь: Nice to meet you, too (або You too)."},
  {q:"Which is a natural introduction?", o:["I name Alex.","I'm Alex.","My Alex."], a:1, why:"Правильно: I'm Alex або My name is Alex. У варіантах a і c бракує дієслова."},
  {q:"You leave your friend:", o:["Hi!","Nice to meet you.","Bye!"], a:2, why:"Hi вітає, а не прощається. Коли йдете, кажіть Bye!"}
];
const QUIZ = [
  {q:"What do you say when you meet someone in the morning?", o:["Good night.","Good morning.","Goodbye."], a:1, why:"Ранкове привітання: Good morning.", review:2},
  {q:"Complete: “_____ name is Anna.”", o:["My","I","You"], a:0, why:"My name is... = Мене звати...", review:3},
  {q:"Complete: “I'm Alex. What's _____ name?”", o:["I","you","your"], a:2, why:"your name = твоє ім'я. You не можна поставити перед name.", review:4},
  {q:"Someone says: “Nice to meet you.” What do you reply?", o:["Nice to meet you, too.","Good night.","What's your name?"], a:0, why:"Відповідаємо тим самим плюс too.", review:4},
  {q:"What is the natural contraction of “I am”?", o:["I's","I'm","Im'"], a:1, why:"Апостроф стоїть замість пропущеної літери a: I'm.", review:3},
  {q:"You are leaving. What do you say?", o:["Hello!","Nice to meet you!","Goodbye!"], a:2, why:"Коли йдемо, прощаємося: Goodbye!", review:2}
];
const FINAL = [
  {s:"A", pre:"", post:"!", ans:["hi","hello"], show:"Hi / Hello"},
  {s:"B", fixed:"Hello!"},
  {s:"A", pre:"I'm", post:". What's your name?", any:true, show:"(your name)"},
  {s:"B", pre:"I'm", post:".", any:true, show:"(a name)"},
  {s:"A", pre:"Nice to", post:"you.", ans:["meet"], show:"meet"},
  {s:"B", pre:"Nice to meet you,", post:".", ans:["too"], show:"too"},
  {s:"A", pre:"", post:"!", ans:["goodbye","bye"], show:"Goodbye / Bye"},
  {s:"B", fixed:"Bye!"}
];
const SELF = ["I can greet someone in English.","I can introduce myself.","I can ask another person's name.","I can respond to “Nice to meet you”.","I can say goodbye.","I can pronounce these phrases clearly."];
const HOMEWORK = ["Review all greetings.","Say your introduction aloud three times.","Complete the final challenge without looking.","Repeat “Nice to meet you” and “What's your name?” until they feel natural."];

/* =========================================================
   STATE & SAVING
   ========================================================= */
const LS_KEY = "englishlama-v1";
const today = () => { const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const addDays = (iso,n) => { const d=new Date(iso+"T12:00:00"); d.setDate(d.getDate()+n); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
function freshState(){ return {v:1, lang:"en", theme:"dark", name:"", goal:15, onboarded:false, updatedAt:0, days:{}, lessons:{}, words:{}, checks:{}}; }
let S = freshState();
try { const raw = localStorage.getItem(LS_KEY); if (raw) S = Object.assign(freshState(), JSON.parse(raw)); } catch(e) {}

let cloud = {db:null, ref:null, on:false, writing:false, dirty:false};
let saveTimer = null;
function save(){
  S.updatedAt = Date.now();
  try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch(e) {}
  clearTimeout(saveTimer);
  saveTimer = setTimeout(pushCloud, 1500);
}
async function pushCloud(){
  if (!cloud.ref) return;
  if (cloud.writing){ cloud.dirty = true; return; }
  cloud.writing = true;
  try { await cloud.ref.set(JSON.parse(JSON.stringify(S))); cloud.on = true; }
  catch(e){ if (e && e.code === "invalid_argument") { cloud.ref = null; cloud.on = false; } }
  cloud.writing = false; updateSync();
  if (cloud.dirty){ cloud.dirty = false; pushCloud(); }
}
async function initCloud(){
  if (!window.claude || typeof window.claude.use !== "function") return;
  try {
    const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
    if (!db || !user) return;
    const id = await user.id();
    if (!id) return;
    cloud.db = db;
    cloud.ref = db.doc("data/users/" + id + "/progress");
    const snap = await cloud.ref.get();
    if (snap.exists){
      const remote = snap.data();
      if (remote && (remote.updatedAt||0) > (S.updatedAt||0)){
        S = Object.assign(freshState(), JSON.parse(JSON.stringify(remote)));
        try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch(e) {}
        applyPrefs(); render();
      }
      cloud.on = true;
    } else if (S.updatedAt){ await pushCloud(); }
    else cloud.on = true;
    updateSync();
  } catch(e) {}
}
function updateSync(){
  document.querySelectorAll("[data-sync]").forEach(el => {
    el.classList.toggle("on", cloud.on);
    el.querySelector("span").textContent = cloud.on ? t("syncCloud") : t("syncLocal");
  });
}

function L(id){ if(!S.lessons[id]) S.lessons[id] = {step:0, done:{}, ex:{}, completed:false, pass:false, quizBest:null}; return S.lessons[id]; }
function EX(lid, key, init){ const l=L(lid); if(l.ex[key]===undefined) l.ex[key]=init; return l.ex[key]; }
function markActive(){ const t=today(); S.days[t] = S.days[t] || {min:0, steps:0}; S.days[t].steps++; }
function addWords(ids){ const t=today(); let n=0; ids.forEach(id=>{ if(!S.words[id]){ S.words[id]={box:1, due:t, seen:0}; n++; } }); return n; }

/* time tracking: counts minutes while a lesson or review is open and the tab is visible */
let studyTick = null;
function startStudyClock(){
  if (studyTick) return;
  studyTick = setInterval(()=>{ if (document.visibilityState === "visible"){ const t=today(); S.days[t]=S.days[t]||{min:0,steps:0}; S.days[t].min++; save(); } }, 60000);
}
function stopStudyClock(){ clearInterval(studyTick); studyTick = null; }

