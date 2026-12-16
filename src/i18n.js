
/* =========================================================
   INTERFACE LANGUAGE (English by default, Ukrainian on request)
   Interface text lives here. Lesson content stays bilingual by design:
   English material with Ukrainian support lines, whatever the interface language.
   ========================================================= */
const I18N = {
  en: {
    // brand & voice (approved voice lines)
    tagline: "feel love and comfort with us",
    voiceStart: "Breathe. You can do this.",
    voiceMistake: "Almost. Every try counts.",
    voiceDone: "Barrier broken. Keep going.",
    // shell
    navHome: "Home", navCourse: "Course", navWords: "Words", navProgress: "Progress",
    mainNav: "Main navigation", logoHome: "EnglishLama, home", profile: "Profile",
    streakAria: "Streak: {n} {days} in a row", switchLang: "Українська", switchLangShort: "UA",
    themeToLight: "Switch to light theme", themeToDark: "Switch to dark theme",
    // common
    module: "Module", lesson: "Lesson", lessonsWord: ["lesson", "lessons"], steps: "steps", minutes: "minutes", phrases: "phrases",
    days: ["day", "days"], words: ["word", "words"], minShort: "min",
    stOpen: "Open", stStart: "Start lesson", stContinue: "Continue", stReview: "Review lesson",
    badgeSoon: "Coming soon", badgeNew: "Available", badgeProgress: "In progress", badgeReview: "Needs review", badgeDone: "Done",
    // module card
    lessonsOf: "lessons", availableNow: "{n} available now",
    // streak card
    streakTitle: "Day streak", inARow: "in a row",
    streakHint0: "Finish one lesson step to start your streak.", streakHintDone: "Today's done. See you tomorrow.", streakHintGo: "Study today to keep your streak going.",
    dayNames: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], dayStudied: ", studied", dayToday: ", today",
    // home
    hi: "Hi, {name}!", heroTitle: "English from\u00A0A1\u00A0to\u00A0B1.", heroTitle2: "Every\u00A0day, one\u00A0step\u00A0closer.",
    heroText: "Short lessons, exercises with instant feedback and word review. No teacher needed, no rush.",
    startFirst: "Start the first lesson", continueStudy: "Continue learning", courseProgram: "Course programme",
    planToday: "Today's plan", planMinutes: "{n} minutes of English", planLesson: "lesson, or one part of it",
    planDue: "{days} to review", planDueNone: "words to review, all done",
    nextLesson: "Next lesson", lessonsDone: "Lessons completed", wordsInList: "Words in your list", reviewN: "Review {n} {words}",
    levelA1: "Level A1 · Beginner", modulesLessons: "12 modules, 60 lessons", fullProgram: "Full programme",
    goalKicker: "A1 level goal", goalTitle: "By the end of A1, you'll handle simple everyday conversations",
    goalText: "Progress is measured by what you can do, not by pages covered. Every two modules end with a checkpoint covering all four skills.",
    stepsOf: "{a} of {b} steps",
    // course
    courseTitle: "From A1 to B1", levels: "Levels", modulesWord: "modules", lessonsWord2: "lessons", hoursStudy: "hours of study", lessonsCompleted: "lessons completed",
    modulesH: "Modules", modulesHint: "Choose a module to see its lessons", checkpointsH: "Checkpoints", checkpointsHint: "Grammar, vocabulary, listening, reading, writing and speaking",
    opensLater: "Coming later", mapSoon: "Detailed module map coming soon", afterPrev: "unlocks after the previous level",
    // module
    moduleOf: "A1 · Module {n} of 12", lessonsDoneWord: "completed", hoursApprox: "hours", levelWord: "level",
    checkpoint: "Checkpoint", cpOpens: "Unlocks once you complete modules {m}.",
    // words
    myWords: "My words", wordsEmptyTitle: "Words and phrases from lessons", emptyH: "Nothing here yet",
    emptyText: "Words appear here as you complete vocabulary steps. We'll tell you when to review them.",
    openLesson1: "Open lesson 1", forToday: "{n} {words} for today", allReviewed: "Everything reviewed today",
    startReview: "Start review", reviewAll: "Review all",
    srsText: "Spaced repetition: a word you remember comes back after 1, 2, 4, 7 and then 14 days. A forgotten word starts again.",
    boxNames: ["New", "Familiar", "Confident", "Strong", "Mastered"], allWords: "All words and phrases", inList: "{n} in your list",
    levelOf: "Level {n} of 5", listen: "Listen", listenTo: "Listen: {t}",
    reviewDone: "Review complete", remember: "remember", again: "again", backToWords: "Back to my words",
    finish: "Finish", direction: "Direction", dirEnUk: "English → Ukrainian", dirUkEn: "Ukrainian → English",
    howTranslate: "How do you translate it?", howSay: "How do you say it in English?", recallFirst: "Recall the answer, then check yourself",
    notYet: "Not yet", iRemember: "I remember", showAnswer: "Show answer",
    // progress
    myProgress: "My progress", whatWorked: "What you've achieved", lessonsOfTotal: "{n} of 60 lessons",
    progressNote: "Scores here are for self-checking, not a formal CEFR grade. Move on when you can do the task without hints.",
    lessonsPassed: ["lesson completed", "lessons completed"], minStudy: "minutes of study", hoursStudy2: "hours of study", wordsFixed: "words you know well",
    canDo: "What I can already do", canDoNote: "From the self-assessment in Lesson 1.",
    results: "Lesson results", quickQuiz: "quick quiz", finalChallenge: "final challenge", yes: "yes", no: "no",
    startToSee: "Start the first lesson and your results will appear here.", startLesson1: "Start lesson 1", ahead: "Ahead",
    settings: "Settings", language: "Language", theme: "Theme", light: "Light", dark: "Dark",
    editProfile: "Edit name and daily goal", resetProgress: "Reset progress",
    syncCloud: "Progress saved to your account", syncLocal: "Progress saved in this browser",
    // lesson player
    closeLesson: "Close lesson", leftAbout: "Module {m} · Lesson {l} · about {n} min left", stages: "Lesson stages",
    stepOf: "step {a} of {b}", StepOf: "Step {a} of {b}", stepsNav: "Lesson steps",
    back: "Back", next: "Next", toHome: "Home", finishLesson: "Finish lesson",
    passedTitle: "Barrier broken. Keep going.", finishedTitle: "Lesson finished",
    passedText: "Well done. Tomorrow, spend five minutes on the homework and your word review.",
    finishedText: "Nearly there. Review the suggested steps, then pass the quiz and the final challenge.",
    whatReview: "What to review", openWords: "Open my words", toModule: "Back to module", nextSoon: "More lessons in this module are coming soon.",
    // lesson chrome
    ifHard: "Need a hint?", correct: "Correct.", noAnswer: "No answer.", correctIs: "Correct answer:", answerIs: "Answer: {a}.",
    check: "Check", tryAgain: "Try again", doAgain: "Start again", slowly: "Slowly", playDialogue: "Play dialogue",
    hideText: "Hide text", showText: "Show text", allPairs: "All pairs found. Mistakes: {n}.", ready: "Done!",
    scoreOf: "{a} of {b}", gapN: "Gap {n}", shortFormFor: "Short form for {t}", yourAnswer: "Your answer", yourText: "Your text",
    compare: "Compare with the model answer", modelAnswer: "Model answer.", greatResult: "Barrier broken. Keep going.", reviewSome: "Almost. Every try counts.",
    goFinal: "You can move on to the final challenge.", reviewExpl: "Read the explanations under the wrong answers, then try again.",
    retakeQuiz: "Retake the quiz", checkQuiz: "Check answers", answeredOf: "Answered: {a} of 6",
    saidAloud: "I said it aloud", saidNoText: "I said it without the text", doneBadge: "Done", attempts: "Attempts: {a} of 3",
    textHidden: "Text hidden. Say your introduction from memory.", startRoleplay: "Start role-play", startTimer: "Start timer",
    speakNow: "Speak!", again2: "Again", timeUp: "Time's up. Listen to your recording.",
    rpDone: "Conversation finished", rpYourLine: "Your line.", rpSayIt: "Say it aloud.", rpNext: "Done, next", rpSpeaking: "Sam is speaking…",
    pickLeft: "Choose a phrase on the left first.", addedWords: "+{n} added to My words",
    moveOn: "You can move on", whatToReview: "What to review",
    quizLine: "Quick quiz: {r} (5 needed to pass)", notTaken: "not taken yet", ofSix: "{n} of 6",
    finalLine: "Final challenge without hints: {r}", finalDone: "done", finalNot: "not done yet",
    goalReached: "You've reached the lesson goal. This is a self-check, not a formal CEFR certificate.", reviewAndReturn: "Review these steps and come back:",
    pressFinish: "Press <b>Finish lesson</b> to save your result.",
    resRequired: "Required", resFree: "Free", resCheck: "Needs checking", resExtra: "Extra", resOptional: "Optional",
    ttsNo: "Your browser doesn't support audio playback.", ttsFail: "Couldn't play the audio.",
    // check yourself (checkpoints, in the student's words)
    checkYourself: "Check yourself", checkModules: "Modules {a}–{b}", checkAll: "Final · all modules",
    checkMeta: "About 20 min · speaking, listening, reading, writing", checkProgress: "{a} of {b} lessons done",
    checkLocked: "Opens when the lessons are done", checkStart: "Start the check", checkPassed: "Passed", checkSoon: "The check is coming soon.",
    checksHint: "A short test after every two modules", badgesH: "Badges", badgesNote: "Pass a check to earn a badge.",
    // dialogs
    welcome: "Welcome to EnglishLama", yourProfile: "Your profile",
    welcomeText: "A self-study English course from A1 to B1.",
    editText: "Change your name or daily goal.", nameLabel: "Your name", goalLabel: "How many minutes a day?",
    cancel: "Cancel", save: "Save", startLearning: "Start learning",
    resetQ: "Reset all progress?", resetText: "Your lesson results, word list and streak will be deleted. This can't be undone.", resetDone: "Progress has been reset"
  },
  uk: {
    tagline: "відчуй любов і комфорт з нами",
    voiceStart: "Видихни. У тебе вийде.",
    voiceMistake: "Майже. Кожна спроба важлива.",
    voiceDone: "Бар’єр подолано. Так тримати.",
    navHome: "Головна", navCourse: "Програма", navWords: "Словник", navProgress: "Прогрес",
    mainNav: "Основна навігація", logoHome: "EnglishLama, головна", profile: "Профіль",
    streakAria: "Серія: {n} {days} поспіль", switchLang: "English", switchLangShort: "EN",
    themeToLight: "Увімкнути світлу тему", themeToDark: "Увімкнути темну тему",
    module: "Модуль", lesson: "Урок", lessonsWord: ["урок", "уроки", "уроків"], steps: "кроків", minutes: "хвилин", phrases: "фраз",
    days: ["день", "дні", "днів"], words: ["слово", "слова", "слів"], minShort: "хв",
    stOpen: "Відкрити", stStart: "Почати урок", stContinue: "Продовжити", stReview: "Повторити урок",
    badgeSoon: "Готується", badgeNew: "Доступний", badgeProgress: "У процесі", badgeReview: "Варто повторити", badgeDone: "Пройдено",
    lessonsOf: "уроків", availableNow: "{n} доступно зараз",
    streakTitle: "Серія днів", inARow: "поспіль",
    streakHint0: "Пройдіть один крок уроку, щоб почати серію.", streakHintDone: "Сьогодні вже зараховано. Повертайтеся завтра.", streakHintGo: "Позаймайтеся сьогодні, щоб не перервати серію.",
    dayNames: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"], dayStudied: ", є навчання", dayToday: ", сьогодні",
    hi: "Привіт, {name}!", heroTitle: "Англійська від\u00A0A1\u00A0до\u00A0B1.", heroTitle2: "Щодня\u00A0– на\u00A0крок\u00A0ближче.",
    heroText: "Короткі уроки, вправи з миттєвою перевіркою та повторення слів. Без викладача і без поспіху.",
    startFirst: "Почати перший урок", continueStudy: "Продовжити навчання", courseProgram: "Програма курсу",
    planToday: "План на сьогодні", planMinutes: "{n} хвилин англійської", planLesson: "урок або один його етап",
    planDue: "{days} на повторення", planDueNone: "слів на повторення, усе повторено",
    nextLesson: "Наступний урок", lessonsDone: "Уроків пройдено", wordsInList: "Слів у словнику", reviewN: "Повторити {n} {words}",
    levelA1: "Рівень A1 · Beginner", modulesLessons: "12 модулів, 60 уроків", fullProgram: "Уся програма",
    goalKicker: "Мета рівня A1", goalTitle: "Наприкінці рівня ви зможете спілкуватися в простих щоденних ситуаціях",
    goalText: "Прогрес вимірюється тим, що ви вмієте, а не кількістю сторінок. Після кожних двох модулів є контрольна точка з усіх чотирьох навичок.",
    stepsOf: "{a} з {b} кроків",
    courseTitle: "Від A1 до B1", levels: "Рівні", modulesWord: "модулів", lessonsWord2: "уроків", hoursStudy: "годин навчання", lessonsCompleted: "уроків пройдено",
    modulesH: "Модулі", modulesHint: "Оберіть модуль, щоб побачити уроки", checkpointsH: "Контрольні точки", checkpointsHint: "Граматика, лексика, аудіювання, читання, письмо й говоріння",
    opensLater: "Відкриється пізніше", mapSoon: "Детальна карта модулів готується", afterPrev: "відкриється після попереднього рівня",
    moduleOf: "A1 · Модуль {n}/12", lessonsDoneWord: "пройдено", hoursApprox: "години", levelWord: "рівень",
    checkpoint: "Контрольна точка", cpOpens: "Відкриється після проходження модулів {m}.",
    myWords: "Мій словник", wordsEmptyTitle: "Слова й фрази з уроків", emptyH: "Поки що порожньо",
    emptyText: "Слова додаються автоматично, коли ви проходите кроки зі словником в уроці. Потім система сама підкаже, коли їх повторити.",
    openLesson1: "Відкрити урок 1", forToday: "{n} {words} на сьогодні", allReviewed: "Сьогодні все повторено",
    startReview: "Почати повторення", reviewAll: "Повторити все",
    srsText: "Інтервальне повторення: слово, яке ви пам'ятаєте, повертається через 1, 2, 4, 7, а потім 14 днів. Забуте слово починає спочатку.",
    boxNames: ["Нові", "Знайомі", "Впевнені", "Міцні", "Вивчені"], allWords: "Усі слова й фрази", inList: "{n} у словнику",
    levelOf: "Рівень {n} з 5", listen: "Послухати", listenTo: "Послухати: {t}",
    reviewDone: "Повторення завершено", remember: "пам'ятаю", again: "ще раз", backToWords: "Повернутися до словника",
    finish: "Завершити", direction: "Напрям", dirEnUk: "English → Українська", dirUkEn: "Українська → English",
    howTranslate: "Як перекласти?", howSay: "Як сказати англійською?", recallFirst: "Згадайте відповідь, потім перевірте себе",
    notYet: "Ще не пам'ятаю", iRemember: "Пам'ятаю", showAnswer: "Показати відповідь",
    myProgress: "Мій прогрес", whatWorked: "Що вже вийшло", lessonsOfTotal: "{n} з 60 уроків",
    progressNote: "Результати тестів тут орієнтир для самоперевірки, а не формальна оцінка CEFR. Рухайтеся далі, коли можете виконати завдання без підказок.",
    lessonsPassed: ["урок пройдено", "уроки пройдено", "уроків пройдено"], minStudy: "хвилин навчання", hoursStudy2: "годин навчання", wordsFixed: "слів закріплено",
    canDo: "Що я вже вмію", canDoNote: "Відмічається в кроці «Самооцінка» уроку 1.",
    results: "Результати уроків", quickQuiz: "швидкий тест", finalChallenge: "фінальний виклик", yes: "так", no: "ні",
    startToSee: "Почніть перший урок, і тут з'являться результати.", startLesson1: "Почати урок 1", ahead: "Попереду",
    settings: "Налаштування", language: "Мова", theme: "Тема", light: "Світла", dark: "Темна",
    editProfile: "Змінити ім'я та денну мету", resetProgress: "Скинути прогрес",
    syncCloud: "Прогрес збережено в акаунті", syncLocal: "Прогрес збережено в цьому браузері",
    closeLesson: "Закрити урок", leftAbout: "Модуль {m} · Урок {l} · залишилось близько {n} хв", stages: "Етапи уроку",
    stepOf: "крок {a}/{b}", StepOf: "Крок {a} з {b}", stepsNav: "Кроки уроку",
    back: "Назад", next: "Далі", toHome: "На головну", finishLesson: "Завершити урок",
    passedTitle: "Бар’єр подолано. Так тримати.", finishedTitle: "Урок завершено",
    passedText: "Чудова робота. Завтра приділіть 5 хвилин домашньому завданню та повторенню слів у словнику.",
    finishedText: "Майже готово. Повторіть рекомендовані кроки, складіть тест і фінальний виклик, щоб урок зарахувався повністю.",
    whatReview: "Що повторити", openWords: "Відкрити словник", toModule: "До модуля", nextSoon: "Наступні уроки модуля готуються й з'являться в програмі курсу.",
    ifHard: "Потрібна підказка?", correct: "Правильно.", noAnswer: "Без відповіді.", correctIs: "Правильно так:", answerIs: "Відповідь: {a}.",
    check: "Перевірити", tryAgain: "Спробувати ще раз", doAgain: "Пройти ще раз", slowly: "Повільно", playDialogue: "Прослухати діалог",
    hideText: "Сховати текст", showText: "Показати текст", allPairs: "Усі пари знайдено. Помилок: {n}.", ready: "Готово!",
    scoreOf: "{a} з {b}", gapN: "Пропуск {n}", shortFormFor: "Скорочена форма для {t}", yourAnswer: "Ваша відповідь", yourText: "Ваш текст",
    compare: "Порівняти зі зразком", modelAnswer: "Зразок відповіді.", greatResult: "Бар’єр подолано. Так тримати.", reviewSome: "Майже. Кожна спроба важлива.",
    goFinal: "Можна переходити до фінального виклику.", reviewExpl: "Перегляньте пояснення під неправильними відповідями, потім спробуйте ще раз.",
    retakeQuiz: "Пройти тест ще раз", checkQuiz: "Перевірити тест", answeredOf: "Відповідей: {a} з 6",
    saidAloud: "Я сказав(ла) вголос", saidNoText: "Сказав(ла) без тексту", doneBadge: "Виконано", attempts: "Спроб: {a} з 3",
    textHidden: "Текст сховано. Скажіть вступ по пам'яті.", startRoleplay: "Почати рольову гру", startTimer: "Запустити таймер",
    speakNow: "Говоріть!", again2: "Ще раз", timeUp: "Час вийшов. Прослухайте свій запис.",
    rpDone: "Розмову завершено", rpYourLine: "Ваша репліка.", rpSayIt: "Скажіть її вголос.", rpNext: "Сказав(ла), далі", rpSpeaking: "Sam говорить...",
    pickLeft: "Спершу оберіть фразу ліворуч.", addedWords: "+{n} у словник",
    moveOn: "Можна рухатися далі", whatToReview: "Що варто повторити",
    quizLine: "Швидкий тест: {r} (потрібно щонайменше 5)", notTaken: "ще не складено", ofSix: "{n} з 6",
    finalLine: "Фінальний виклик без підказок {r}", finalDone: "виконано", finalNot: "ще не виконано",
    goalReached: "Ви досягли мети уроку. Це орієнтир для самоперевірки, а не формальний сертифікат CEFR.", reviewAndReturn: "Повторіть ці кроки й поверніться:",
    pressFinish: "Натисніть <b>Завершити урок</b>, щоб зберегти результат.",
    resRequired: "Обов'язково", resFree: "Безкоштовно", resCheck: "Потребує перевірки", resExtra: "Додатково", resOptional: "Необов'язково",
    ttsNo: "Ваш браузер не підтримує озвучення.", ttsFail: "Не вдалося відтворити звук.",
    checkYourself: "Перевір себе", checkModules: "Модулі {a}–{b}", checkAll: "Фінальна · усі модулі",
    checkMeta: "≈20 хв · говоріння, аудіювання, читання, письмо", checkProgress: "{a} з {b} уроків пройдено",
    checkLocked: "Відкриється після уроків", checkStart: "Почати перевірку", checkPassed: "Пройдено", checkSoon: "Перевірка скоро з'явиться.",
    checksHint: "Короткий тест після кожних двох модулів", badgesH: "Нагороди", badgesNote: "Пройдіть перевірку, щоб отримати нагороду.",
    welcome: "Вітаємо в EnglishLama", yourProfile: "Ваш профіль",
    welcomeText: "Курс англійської від A1 до B1 для самостійного навчання.",
    editText: "Змініть ім'я або денну мету.", nameLabel: "Ваше ім'я", goalLabel: "Скільки хвилин на день?",
    cancel: "Скасувати", save: "Зберегти", startLearning: "Почати навчання",
    resetQ: "Скинути весь прогрес?", resetText: "Буде видалено результати уроків, словник і серію днів. Цю дію не можна скасувати.", resetDone: "Прогрес скинуто"
  }
};
const lang = () => (S.lang === "uk" ? "uk" : "en");
/* typography: keep short words and numbers with their neighbour, so a line never ends on
   "to", "в", "з" or starts with a lone "1". Works on plain text and on HTML text nodes. */
const GLUE = /(^|[\s>(«„])(a|an|the|to|at|in|on|of|by|for|and|or|is|I|my|your|в|у|і|й|з|із|зі|до|від|на|за|по|не|та|а|о|що|як|для|без|це|ти|ви|я)\s+(?=[^\s<])/giu;
function typo(s){
  if (typeof s !== "string") return s;
  return s.replace(GLUE, (m, pre, w) => pre + w + "\u00A0").replace(/\s+(\d{1,3}[.,:!?]?)(?=\s|$|<)/g, "\u00A0$1");
}
/* t("key", {vars}) — falls back to English, then to the key itself */
function t(key, vars){
  let s = I18N[lang()][key];
  if (s === undefined) s = I18N.en[key];
  if (s === undefined) return key;
  if (vars) s = String(s).replace(/\{(\w+)\}/g, (m, k) => vars[k] !== undefined ? vars[k] : m);
  return typo(s);
}
/* plural word for n: Ukrainian has three forms, English two */
function pl(n, key){
  const f = t(key);
  if (lang() === "uk"){ const a=Math.abs(n)%100, b=a%10; return a>10&&a<20 ? f[2] : b>1&&b<5 ? f[1] : b===1 ? f[0] : f[2]; }
  return Math.abs(n) === 1 ? f[0] : f[1];
}
/* course data shown in the interface language where a translation exists */
const loc = (obj, field) => lang() === "en" && obj[field + "En"] ? obj[field + "En"] : obj[field];

/* theme: dark by default; follows the saved choice */
function applyPrefs(){
  const root = document.documentElement;
  root.setAttribute("data-theme", S.theme === "light" ? "light" : "dark");
  root.setAttribute("lang", lang() === "uk" ? "uk" : "en");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", S.theme === "light" ? "#F4F2EF" : "#171614");
}
function setLang(l){ S.lang = l === "uk" ? "uk" : "en"; save(); applyPrefs(); render(); }
function setTheme(th){ S.theme = th === "light" ? "light" : "dark"; save(); applyPrefs(); render(); }
/* alias for places where a local variable is called `t` */
const tx = t;
