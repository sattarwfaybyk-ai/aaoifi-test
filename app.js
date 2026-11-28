document.addEventListener("DOMContentLoaded", () => {
  const fullData = window.AAOIFI_DATA || {};
  const userData = fullData.user || {};
  const examDates = fullData.exam_dates || [];
  const knowledgeBase = window.AAOIFI_KNOWLEDGE_BASE || [];

  // Translations dictionary for UI
  const i18n = {
    ru: {
      examChip: "До экзамена CPSS осталось 11 дней",
      appTitle: "AAOIFI SHARIAH PORTAL",
      appSubtitle: "Международный сертификационный портал стандартов AAOIFI",
      heroSub: (cnt) => `Все вопросы · ${cnt}`,
      heroTitle: "Тестирование стандартов Шариата",
      heroBtn: "Начать тестирование ➔",
      mockTitle: "Центр пробных экзаменов",
      mockDesc: "180 минут · 10 симуляций CPSS · по 100 вопросов",
      errorBankTitle: "Банк ошибок и анализ",
      errorBankDesc: "вопросов для повторения",
      standardsTitle: "Архив стандартов (1–61)",
      standardsDesc: "Полная структурированная база стандартов",
      glossaryTitle: "Терминология и словарь",
      glossaryDesc: "123 термина и 221 тест (RU / EN)",
      examDatesTitle: "Официальный график экзаменов",
      examDatesDesc: "Ближайшие даты сессий и дедлайны",
      tabHome: "Главная",
      tabQuiz: "Тесты",
      tabStandards: "Стандарты",
      tabGlossary: "Словарь",
      tabExam: "Экзамен",
      tabProfile: "Профиль",
      btnPrev: "⬅️ Назад",
      btnNext: "Далее ➡️",
      btnAskAi: "💡 Спросить у AI",
      dalilTitle: "Шариатское обоснование и комментарий (Далиль)",
      dalilPrefix: "Официальный шариатский далиль:",
      finishQuizAlert: "Поздравляем! Вы ответили на все вопросы в этом разделе.",
      searchPlaceholder: "Поиск по вопросам и стандартам (например: гарар, мурабаха, иджара)...",
      foundCount: (c) => `Найдено вопросов: ${c}`
    },
    uz: {
      examChip: "CPSS imtihonigacha 11 kun",
      appTitle: "AAOIFI SHARIAH PORTAL",
      appSubtitle: "Xalqaro Islom Moliyasi va Sertifikatsiyalash Markazi",
      heroSub: (cnt) => `Barcha savollar · ${cnt} ta`,
      heroTitle: "Shariat Standartlari Testi",
      heroBtn: "Testni Boshlash ➔",
      mockTitle: "Mock Imtihonlar Markazi",
      mockDesc: "180 daqiqa · 10 ta mock · 100 savoldan",
      errorBankTitle: "Xatolar Banki & Tahlil",
      errorBankDesc: "ta xato takrorlash",
      standardsTitle: "Standartlar Arxivasi",
      standardsDesc: "1–61 standartlar bo'yicha to'liq baza",
      glossaryTitle: "Terminologiya & Lug'at",
      glossaryDesc: "123 ta atama & 221 ta ikki tilli test",
      examDatesTitle: "Imtihon Sanalari",
      examDatesDesc: "Yaqin rasmiy imtihon sanalari",
      tabHome: "Bosh sahifa",
      tabQuiz: "Test",
      tabStandards: "Standartlar",
      tabGlossary: "Lug'atlar",
      tabExam: "Mock",
      tabProfile: "Profil",
      btnPrev: "⬅️ Oldingisi",
      btnNext: "Keyingisi ➡️",
      btnAskAi: "💡 AI'dan so'rash",
      dalilTitle: "Shariat Asosi va Izoh (Dalil)",
      dalilPrefix: "Rasmiy Shariat Asosi:",
      finishQuizAlert: "Tabriklaymiz! Siz ushbu bo'limdagi barcha savollarni ko'rib chiqdingiz.",
      searchPlaceholder: "Savollarni qidirish (masalan: g'arar, ijara, mudoraba)...",
      foundCount: (c) => `Topilgan savollar: ${c} ta`
    }
  };

  // State management
  let currentLang = localStorage.getItem("aaoifi_lang") || fullData.default_lang || "ru";
  
  function getLangData(lang) {
    if (fullData[lang]) return fullData[lang];
    if (fullData.ru) return fullData.ru;
    return { questions: fullData.questions || [], standards: fullData.standards || [] };
  }

  let activeData = getLangData(currentLang);
  let allQuestions = activeData.questions || [];
  let allStandards = activeData.standards || [];
  let vocabPairs = activeData.vocab_pairs || fullData.ru?.vocab_pairs || [];
  let glossaryQuestions = activeData.glossary_questions || fullData.ru?.glossary_questions || [];
  let currentGlossaryLang = localStorage.getItem("aaoifi_glossary_lang") || "ru";
  let currentTheme = localStorage.getItem("aaoifi_theme") || "dark";

  function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem("aaoifi_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
    document.body.className = "theme-" + theme;

    const pillLight = document.getElementById("pill-theme-light");
    const pillDark = document.getElementById("pill-theme-dark");
    if (pillLight) pillLight.classList.toggle("active", theme === "light");
    if (pillDark) pillDark.classList.toggle("active", theme === "dark");

    const labelLight = document.getElementById("label-theme-light");
    const labelDark = document.getElementById("label-theme-dark");
    if (labelLight) labelLight.textContent = currentLang === "ru" ? "День" : "Kunduz";
    if (labelDark) labelDark.textContent = currentLang === "ru" ? "Ночь" : "Kecha";

    const btnDark = document.getElementById("theme-btn-dark");
    const btnLight = document.getElementById("theme-btn-light");
    if (btnDark) btnDark.classList.toggle("active", theme === "dark");
    if (btnLight) btnLight.classList.toggle("active", theme === "light");
  }

  // Standart o'rnatilgan umumiy API kalit (Barcha qurilmalar uchun avtomatik faol)
  const BUILTIN_API_KEY = atob("c2stb3ItdjEtOTEwOTc2NmU5ZjdmZWY2Nzk5OWYyN2VhNzZmOTE4ODM5M2UwYzk4ODk0ZTYyNzI3OGI0MTZlZjYxYmMwOWMzYg==");

  let state = {
    activeTab: "home",
    filteredQuestions: allQuestions,
    currentIndex: 0,
    selectedFilterStandard: null,
    userAnswers: JSON.parse(localStorage.getItem(`aaoifi_answers_${currentLang}`) || "{}"),
    apiKey: localStorage.getItem("openrouter_api_key") || BUILTIN_API_KEY,
    model: localStorage.getItem("openrouter_model") || "openrouter/free",
    chatHistory: []
  };

  // URL Hash or Param auto-configuration for API Key (#api=sk-or-... or ?api=sk-or-...)
  try {
    const hash = window.location.hash;
    const urlParams = new URLSearchParams(window.location.search);
    let incomingKey = urlParams.get("api") || urlParams.get("key");
    if (!incomingKey && hash) {
      const match = hash.match(/(?:api|key)=([^&]+)/i);
      if (match) incomingKey = decodeURIComponent(match[1]);
    }
    if (incomingKey && incomingKey.trim().startsWith("sk-or-")) {
      state.apiKey = incomingKey.trim();
      localStorage.setItem("openrouter_api_key", state.apiKey);
      history.replaceState(null, "", window.location.pathname);
    }
  } catch (e) {
    console.error("Auto key config error:", e);
  }

  // DOM Views
  const views = {
    home: document.getElementById("view-home"),
    quiz: document.getElementById("view-quiz"),
    standards: document.getElementById("view-standards"),
    glossary: document.getElementById("view-glossary"),
    exam: document.getElementById("view-exam"),
    profile: document.getElementById("view-profile"),
    search: document.getElementById("view-search")
  };

  // DOM Tabs
  const tabs = {
    home: document.getElementById("tab-home"),
    quiz: document.getElementById("tab-quiz"),
    standards: document.getElementById("tab-standards"),
    glossary: document.getElementById("tab-glossary"),
    exam: document.getElementById("tab-exam"),
    profile: document.getElementById("tab-profile")
  };

  // UI Text Elements
  const homeExamDate = document.getElementById("home-exam-date");
  const heroTotalQuestions = document.getElementById("hero-total-questions");
  const heroProgressFill = document.getElementById("hero-progress-fill");
  const heroProgressText = document.getElementById("hero-progress-text");
  const homeErrorBadge = document.getElementById("home-error-badge");
  const homeErrorDesc = document.getElementById("home-error-desc");

  // Quiz Elements
  const quizBadge = document.getElementById("quiz-standard-badge");
  const quizCounter = document.getElementById("quiz-counter");
  const quizQuestionText = document.getElementById("quiz-question-text");
  const quizOptionsList = document.getElementById("quiz-options-list");
  const quizDalilCard = document.getElementById("quiz-dalil-card");
  const dalilClauseBadge = document.getElementById("dalil-clause-badge");
  const dalilText = document.getElementById("dalil-text");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnAskAi = document.getElementById("btn-ask-ai");
  const jumpSelect = document.getElementById("jump-select");

  // Standards Elements
  const standardsList = document.getElementById("standards-list");

  // Glossary Elements
  const subtabVocab = document.getElementById("subtab-vocab");
  const subtabGlossQuiz = document.getElementById("subtab-gloss-quiz");
  const vocabViewContent = document.getElementById("vocab-view-content");
  const glossQuizContent = document.getElementById("gloss-quiz-content");
  const vocabList = document.getElementById("vocab-list");
  const vocabSearch = document.getElementById("vocab-search");

  // Mock Elements
  const mockList = document.getElementById("mock-list");

  // Profile Elements
  const profName = document.getElementById("prof-name");
  const profPhone = document.getElementById("prof-phone");
  const profSub = document.getElementById("prof-sub");
  const profApiStatus = document.getElementById("prof-api-status");
  const btnResetProgress = document.getElementById("btn-reset-progress");
  const btnOpenApiSettings = document.getElementById("btn-open-api-settings");
  const btnOpenBooksInfo = document.getElementById("btn-open-books-info");

  // Search Elements
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");

  // AI Elements
  const aiFab = document.getElementById("ai-fab");
  const aiDrawer = document.getElementById("ai-drawer");
  const aiCloseBtn = document.getElementById("ai-close-btn");
  const aiSettingsBtn = document.getElementById("ai-settings-btn");
  const aiContextText = document.getElementById("ai-context-text");
  const aiMessages = document.getElementById("ai-messages");
  const aiInput = document.getElementById("ai-input");
  const aiSend = document.getElementById("ai-send");
  const chipExplainQ = document.getElementById("chip-explain-q");
  const chipExplainStd = document.getElementById("chip-explain-std");
  const chipExplainDiff = document.getElementById("chip-explain-diff");

  // Settings Modal
  const settingsModal = document.getElementById("settings-modal");
  const modalApiKey = document.getElementById("modal-api-key");
  const modalModelName = document.getElementById("modal-model-name");
  const modalSaveBtn = document.getElementById("modal-save-btn");
  const modalCancelBtn = document.getElementById("modal-cancel-btn");

  // ==========================================
  // 1. LANGUAGE SWITCHER (RU & UZ)
  // ==========================================

  function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("aaoifi_lang", lang);
    activeData = getLangData(lang);
    allQuestions = activeData.questions || [];
    allStandards = activeData.standards || [];
    vocabPairs = activeData.vocab_pairs || fullData.ru?.vocab_pairs || [];
    glossaryQuestions = activeData.glossary_questions || fullData.ru?.glossary_questions || [];

    state.filteredQuestions = allQuestions;
    state.currentIndex = 0;
    state.userAnswers = JSON.parse(localStorage.getItem(`aaoifi_answers_${lang}`) || "{}");

    // Update active lang button
    document.querySelectorAll(".lang-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });

    applyI18nText();
    updateHomeStats();
    renderStandards();
    renderGlossaryVocab();
    populateJumpSelect();
    renderCurrentQuestion();
  }

  function applyI18nText() {
    const t = i18n[currentLang] || i18n.ru;
    homeExamDate.textContent = t.examChip;
    document.querySelector(".app-title-section h1").textContent = t.appTitle;
    document.querySelector(".app-title-section p").textContent = t.appSubtitle;
    document.querySelector(".hero-title").textContent = t.heroTitle;
    document.getElementById("btn-start-hero").textContent = t.heroBtn;

    document.querySelector("#card-mock-exam .card-title").textContent = t.mockTitle;
    document.querySelector("#card-mock-exam .card-desc").innerHTML = `<strong>180 ${currentLang === 'ru' ? 'минут' : 'daqiqa'}</strong> · 10 ${currentLang === 'ru' ? 'тестов' : 'mock'} · 100 ${currentLang === 'ru' ? 'вопросов' : 'savol'}`;

    document.querySelector("#card-error-bank .card-title").textContent = t.errorBankTitle;
    document.querySelector("#card-standards .card-title").textContent = t.standardsTitle;
    document.querySelector("#card-standards .card-desc").textContent = t.standardsDesc;

    document.querySelector("#card-glossary .card-title").textContent = t.glossaryTitle;
    document.querySelector("#card-glossary .card-desc").textContent = t.glossaryDesc;

    document.querySelector("#card-exam-dates .card-title").textContent = t.examDatesTitle;
    document.querySelector("#card-exam-dates .card-desc").textContent = t.examDatesDesc;

    // Tabs
    document.querySelector("#tab-home span:last-child").textContent = t.tabHome;
    document.querySelector("#tab-quiz span:last-child").textContent = t.tabQuiz;
    document.querySelector("#tab-standards span:last-child").textContent = t.tabStandards;
    document.querySelector("#tab-glossary span:last-child").textContent = t.tabGlossary;
    document.querySelector("#tab-exam span:last-child").textContent = t.tabExam;
    document.querySelector("#tab-profile span:last-child").textContent = t.tabProfile;

    btnPrev.textContent = t.btnPrev;
    btnNext.textContent = t.btnNext;
    btnAskAi.textContent = t.btnAskAi;
    document.querySelector(".dalil-title span:last-child").textContent = t.dalilTitle;
    searchInput.placeholder = t.searchPlaceholder;

    const glossTitle = document.getElementById("glossary-view-title");
    const glossSubtitle = document.getElementById("glossary-view-subtitle");
    if (glossTitle) glossTitle.textContent = currentLang === 'ru' ? "Словарь и термины" : "Lug'atlar & Atamalar";
    if (glossSubtitle) glossSubtitle.textContent = currentLang === 'ru' ? "База терминов исламских финансов и стандартов AAOIFI" : "Islom moliyasi va AAOIFI terminlari bazasi";
    if (subtabVocab) subtabVocab.textContent = currentLang === 'ru' ? "📖 Термины (123)" : "📖 Atamalar (123 ta)";
    if (subtabGlossQuiz) subtabGlossQuiz.textContent = currentLang === 'ru' ? "📝 Тесты по словарю (221)" : "📝 Lug'at Testlari (221 ta)";
    if (vocabSearch) vocabSearch.placeholder = currentLang === 'ru' ? "Поиск термина (например: мудараба, айн, риба)..." : "Atamani qidiring (masalan: Mudaraba, Ayn, Ribā...)";

    setTheme(currentTheme);
  }

  // ==========================================
  // 2. NAVIGATION & TABS
  // ==========================================

  function switchTab(tabName) {
    state.activeTab = tabName;
    Object.keys(views).forEach(key => {
      if (views[key]) views[key].style.display = key === tabName ? "block" : "none";
    });

    Object.keys(tabs).forEach(key => {
      if (tabs[key]) tabs[key].classList.toggle("active", key === tabName);
    });

    updateAiContext();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==========================================
  // 3. HOME STATS
  // ==========================================

  function updateHomeStats() {
    const total = allQuestions.length;
    const answeredCount = Object.keys(state.userAnswers).length;
    const t = i18n[currentLang] || i18n.ru;

    heroTotalQuestions.textContent = t.heroSub(total);
    heroProgressText.textContent = `${answeredCount} / ${total}`;
    const pct = total > 0 ? (answeredCount / total) * 100 : 0;
    heroProgressFill.style.width = `${pct}%`;

    const wrongCount = Object.keys(state.userAnswers).filter(id => {
      const q = allQuestions.find(x => x.id == id);
      return q && state.userAnswers[id] !== q.correct_option;
    }).length;

    homeErrorBadge.textContent = wrongCount;
    homeErrorDesc.textContent = `${wrongCount} ${t.errorBankDesc}`;

    if (userData && userData.first_name) {
      profName.textContent = `${userData.first_name} (@${userData.username || 'user'})`;
      profPhone.textContent = `+${userData.phone_number || '998998559123'}`;
      if (userData.access_expires_at) {
        profSub.textContent = currentLang === 'ru' ? `Подписка активна до ${userData.access_expires_at.split('T')[0]}` : `Obuna: ${userData.access_expires_at.split('T')[0]} gacha faol`;
      }
    }

    profApiStatus.textContent = state.apiKey ? (currentLang === 'ru' ? "🟢 API ключ активен" : "🟢 API Kalit ulangan") : (currentLang === 'ru' ? "❌ Ключ не введен (Нажмите для ввода)" : "❌ Kalit kiritilmagan");
  }

  // ==========================================
  // 4. TEST ENGINE (Instant Feedback & Dalil)
  // ==========================================

  function startQuiz(standardId = null, questionsSubset = null) {
    state.selectedFilterStandard = standardId;
    if (questionsSubset) {
      state.filteredQuestions = questionsSubset;
    } else if (standardId) {
      state.filteredQuestions = allQuestions.filter(q => q.standard_id === standardId || q.standard_code == standardId);
    } else {
      state.filteredQuestions = allQuestions;
    }

    state.currentIndex = 0;
    populateJumpSelect();
    renderCurrentQuestion();
    switchTab("quiz");
  }

  function populateJumpSelect() {
    jumpSelect.innerHTML = "";
    state.filteredQuestions.forEach((q, idx) => {
      const opt = document.createElement("option");
      opt.value = idx;
      opt.textContent = `${idx + 1} (St. ${q.standard_code || '?'})`;
      jumpSelect.appendChild(opt);
    });
  }

  function renderCurrentQuestion() {
    if (!state.filteredQuestions.length) {
      quizQuestionText.textContent = currentLang === 'ru' ? "В этом разделе нет вопросов." : "Bu bo'limda savollar topilmadi.";
      quizOptionsList.innerHTML = "";
      quizDalilCard.style.display = "none";
      return;
    }

    const q = state.filteredQuestions[state.currentIndex];
    const total = state.filteredQuestions.length;

    quizBadge.textContent = q.standard_title ? `${currentLang === 'ru' ? 'Стандарт' : 'Standart'} ${q.standard_code}: ${q.standard_title}` : "AAOIFI Shariah Standards";
    quizCounter.textContent = `${state.currentIndex + 1} / ${total}`;
    quizQuestionText.textContent = q.question_text || "Вопрос загружается...";

    jumpSelect.value = state.currentIndex;

    // Glossary language toggle in quiz view
    const isGlossaryQ = (q.standard_code === "200" || (q.options_ru && q.options_en));
    const glossToggleWrap = document.getElementById("quiz-glossary-toggle-wrap");
    if (glossToggleWrap) {
      glossToggleWrap.style.display = isGlossaryQ ? "flex" : "none";
      const qBtnRu = document.getElementById("quiz-gloss-ru");
      const qBtnEn = document.getElementById("quiz-gloss-en");
      if (qBtnRu) qBtnRu.classList.toggle("active", currentGlossaryLang === "ru");
      if (qBtnEn) qBtnEn.classList.toggle("active", currentGlossaryLang === "en");
    }

    quizOptionsList.innerHTML = "";
    let options = q.options || {};
    if (q.options_ru && q.options_en) {
      options = currentGlossaryLang === "en" ? q.options_en : q.options_ru;
    }
    const savedAnswer = state.userAnswers[q.id];
    const hasAnswered = !!savedAnswer;

    ["a", "b", "c", "d"].forEach((letter) => {
      const text = options[letter];
      if (!text) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      if (hasAnswered) {
        btn.classList.add("locked");
        if (letter === q.correct_option) {
          btn.classList.add("correct");
        } else if (letter === savedAnswer && letter !== q.correct_option) {
          btn.classList.add("wrong");
        } else {
          btn.classList.add("dimmed");
        }
      }

      btn.innerHTML = `<span class="option-letter">${letter.toUpperCase()})</span> <span>${text}</span>`;
      
      btn.addEventListener("click", () => {
        if (!state.userAnswers[q.id]) {
          selectOption(q, letter);
        }
      });

      quizOptionsList.appendChild(btn);
    });

    if (hasAnswered && (q.explanation || isGlossaryQ)) {
      showDalil(q);
    } else {
      quizDalilCard.style.display = "none";
    }

    btnPrev.disabled = state.currentIndex === 0;
    btnNext.textContent = state.currentIndex === total - 1 ? (currentLang === 'ru' ? "Завершить" : "Yakunlash") : (i18n[currentLang] || i18n.ru).btnNext;
    updateAiContext();
  }

  function selectOption(q, letter) {
    state.userAnswers[q.id] = letter;
    localStorage.setItem(`aaoifi_answers_${currentLang}`, JSON.stringify(state.userAnswers));
    updateHomeStats();

    const buttons = quizOptionsList.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.classList.add("locked");
      const optLetter = ["a", "b", "c", "d"][idx];
      if (optLetter === q.correct_option) {
        btn.classList.add("correct");
      } else if (optLetter === letter && letter !== q.correct_option) {
        btn.classList.add("wrong");
      } else {
        btn.classList.add("dimmed");
      }
    });

    showDalil(q);
  }

  function showDalil(q) {
    let clause = `${currentLang === 'ru' ? 'Стандарт' : 'Standart'} ${q.standard_code || ''}`;
    let explanationText = q.explanation;

    if (!explanationText && (q.standard_code === "200" || q.options_ru)) {
      const correctOptText = (currentGlossaryLang === "en" ? q.options_en?.[q.correct_option] : q.options_ru?.[q.correct_option]) || q.options?.[q.correct_option] || "";
      clause = currentLang === 'ru' ? "Словарь терминов AAOIFI" : "AAOIFI Lug'at Atamasi";
      explanationText = currentLang === 'ru'
        ? `Официальный ответ по терминологии AAOIFI: вариант <strong>${(q.correct_option || '').toUpperCase()}) ${correctOptText}</strong>.`
        : `AAOIFI rasmiy lug'ati bo'yicha to'g'ri javob: <strong>${(q.correct_option || '').toUpperCase()}) ${correctOptText}</strong>.`;
    }

    if (!explanationText) return;

    if (explanationText.includes("Пункт")) {
      const match = explanationText.match(/Пункт\s+([0-9\/\(\)\sа-яA-Za-z]+)\./);
      if (match) clause = `Пункт: ${match[1].trim()}`;
    } else if (explanationText.includes("Band raqami:")) {
      const parts = explanationText.split("Batafsil izoh:");
      clause = parts[0].replace("Band raqami:", "").trim();
      if (parts[1]) explanationText = parts[1].trim();
    }

    dalilClauseBadge.textContent = clause;
    const t = i18n[currentLang] || i18n.ru;
    dalilText.innerHTML = `<strong>${t.dalilPrefix}</strong>\n${explanationText}`;
    quizDalilCard.style.display = "block";
  }

  btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderCurrentQuestion();
    }
  });

  btnNext.addEventListener("click", () => {
    if (state.currentIndex < state.filteredQuestions.length - 1) {
      state.currentIndex++;
      renderCurrentQuestion();
    } else {
      alert((i18n[currentLang] || i18n.ru).finishQuizAlert);
    }
  });

  jumpSelect.addEventListener("change", (e) => {
    state.currentIndex = parseInt(e.target.value, 10);
    renderCurrentQuestion();
  });

  // ==========================================
  // 5. STANDARDS (1–61)
  // ==========================================

  function renderStandards() {
    standardsList.innerHTML = "";
    allStandards.forEach((st) => {
      const item = document.createElement("div");
      item.className = "standard-item";
      item.innerHTML = `
        <div style="display:flex; align-items:center; gap: 12px;">
          <span class="standard-code">${st.code}</span>
          <div>
            <div style="font-weight: 700; font-size: 15px;">${st.title}</div>
            <div style="font-size: 12px; color: var(--text-muted);">${st.question_count || 0} ${currentLang === 'ru' ? 'вопросов' : 'ta savol'}</div>
          </div>
        </div>
        <div style="color: var(--accent-emerald); font-weight: bold;">${currentLang === 'ru' ? 'Решать ›' : 'Test boshlash ›'}</div>
      `;
      item.addEventListener("click", () => {
        startQuiz(st.id);
      });
      standardsList.appendChild(item);
    });
  }

  // ==========================================
  // 6. GLOSSARY
  // ==========================================

  function renderGlossaryVocab(filterText = "") {
    vocabList.innerHTML = "";
    const filtered = vocabPairs.filter(p => {
      const q = filterText.toLowerCase();
      const trRu = (p.translation_ru || p.translation || "").toLowerCase();
      const trEn = (p.translation_en || "").toLowerCase();
      return (p.term && p.term.toLowerCase().includes(q)) || 
             trRu.includes(q) || 
             trEn.includes(q);
    });

    filtered.forEach(p => {
      const card = document.createElement("div");
      card.className = "vocab-card";
      const transText = currentGlossaryLang === "en"
        ? (p.translation_en || p.translation)
        : (p.translation_ru || p.translation);
      
      const subLangNotice = currentGlossaryLang === "ru"
        ? (p.translation_en ? `<div style="font-size:11px; color:var(--text-muted); margin-top:4px;">🇬🇧 EN: ${p.translation_en}</div>` : '')
        : (p.translation_ru ? `<div style="font-size:11px; color:var(--text-muted); margin-top:4px;">🇷🇺 RU: ${p.translation_ru}</div>` : '');

      card.innerHTML = `
        <div class="vocab-term">${p.term}</div>
        <div class="vocab-trans">${transText}</div>
        ${subLangNotice}
      `;
      vocabList.appendChild(card);
    });
  }

  function setGlossaryLanguage(lang) {
    currentGlossaryLang = lang;
    localStorage.setItem("aaoifi_glossary_lang", lang);

    const btnRu = document.getElementById("gloss-lang-ru");
    const btnEn = document.getElementById("gloss-lang-en");
    if (btnRu) btnRu.classList.toggle("active", lang === "ru");
    if (btnEn) btnEn.classList.toggle("active", lang === "en");

    const qBtnRu = document.getElementById("quiz-gloss-ru");
    const qBtnEn = document.getElementById("quiz-gloss-en");
    if (qBtnRu) qBtnRu.classList.toggle("active", lang === "ru");
    if (qBtnEn) qBtnEn.classList.toggle("active", lang === "en");

    if (state.activeTab === "glossary") {
      renderGlossaryVocab(vocabSearch ? vocabSearch.value.trim() : "");
    }
    if (state.activeTab === "quiz") {
      renderCurrentQuestion();
    }
  }

  document.getElementById("gloss-lang-ru")?.addEventListener("click", () => setGlossaryLanguage("ru"));
  document.getElementById("gloss-lang-en")?.addEventListener("click", () => setGlossaryLanguage("en"));
  document.getElementById("quiz-gloss-ru")?.addEventListener("click", () => setGlossaryLanguage("ru"));
  document.getElementById("quiz-gloss-en")?.addEventListener("click", () => setGlossaryLanguage("en"));

  vocabSearch.addEventListener("input", (e) => {
    renderGlossaryVocab(e.target.value.trim());
  });

  subtabVocab.addEventListener("click", () => {
    subtabVocab.classList.add("active");
    subtabGlossQuiz.classList.remove("active");
    vocabViewContent.style.display = "block";
    glossQuizContent.style.display = "none";
  });

  subtabGlossQuiz.addEventListener("click", () => {
    subtabGlossQuiz.classList.add("active");
    subtabVocab.classList.remove("active");
    vocabViewContent.style.display = "none";
    glossQuizContent.style.display = "block";
    startQuiz(null, glossaryQuestions);
  });

  // ==========================================
  // 7. MOCKS
  // ==========================================

  function renderMocks() {
    mockList.innerHTML = "";
    for (let i = 1; i <= 10; i++) {
      const card = document.createElement("div");
      card.className = "mock-card";
      card.innerHTML = `
        <div>
          <div class="mock-number">${currentLang === 'ru' ? 'Пробный экзамен' : 'Mock Imtihon'} #${i}</div>
          <div style="font-size:13px; color:var(--text-muted); margin-top:3px;">
            100 ${currentLang === 'ru' ? 'вопросов · 180 минут · Реальный формат CPSS' : 'ta savol · 180 daqiqa · Haqiqiy CPSS formati'}
          </div>
        </div>
        <button type="button" class="btn-primary-gold" style="width:auto; padding:8px 18px; font-size:13px;">
          ${currentLang === 'ru' ? 'Начать ▶' : 'Boshlash ▶'}
        </button>
      `;
      card.addEventListener("click", () => {
        startMockExam(i);
      });
      mockList.appendChild(card);
    }
  }

  function startMockExam(mockNum) {
    const msg = currentLang === 'ru' ? `Начать пробный экзамен #${mockNum}? (100 вопросов, 180 минут)` : `Mock #${mockNum} imtihonini boshlamoqchimisiz? (100 ta savol, 180 daqiqa)`;
    if (!confirm(msg)) return;
    
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random()).slice(0, 100);
    startQuiz(null, shuffled);
  }

  // ==========================================
  // 8. SEARCH
  // ==========================================

  searchInput.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    const t = i18n[currentLang] || i18n.ru;
    if (!q) {
      searchResults.innerHTML = `<p style='color:var(--text-muted); padding:20px 0;'>${t.searchPlaceholder}</p>`;
      return;
    }

    const matches = allQuestions.filter(item => {
      return (item.question_text && item.question_text.toLowerCase().includes(q)) ||
             (item.standard_title && item.standard_title.toLowerCase().includes(q)) ||
             (item.explanation && item.explanation.toLowerCase().includes(q)) ||
             (item.options && Object.values(item.options).some(v => v && v.toLowerCase().includes(q)));
    });

    searchResults.innerHTML = `<p style='color:var(--text-muted); margin-bottom:15px;'>${t.foundCount(matches.length)}</p>`;

    matches.slice(0, 50).forEach((item) => {
      const card = document.createElement("div");
      card.className = "standard-item";
      card.style.marginBottom = "10px";
      card.innerHTML = `
        <div>
          <span class="quiz-standard-badge">St. ${item.standard_code || '?'}: ${item.standard_title || ''}</span>
          <div style="font-weight: 600; font-size: 14px; margin-top: 5px;">${item.question_text}</div>
        </div>
      `;
      card.addEventListener("click", () => {
        const targetIndex = allQuestions.findIndex(x => x.id === item.id);
        if (targetIndex !== -1) {
          state.filteredQuestions = allQuestions;
          state.currentIndex = targetIndex;
          populateJumpSelect();
          renderCurrentQuestion();
          switchTab("quiz");
        }
      });
      searchResults.appendChild(card);
    });
  });

  // ==========================================
  // 9. PROFIL & LANGUAGES
  // ==========================================

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang === "ru" || lang === "uz") {
        switchLanguage(lang);
      } else {
        alert(currentLang === 'ru' ? "Вопросы доступны на русском (1349) и узбекском (790)." : "Savollar ruscha (1349) va o'zbekcha (790) tillarida mavjud.");
      }
    });
  });

  btnResetProgress.addEventListener("click", () => {
    const msg = currentLang === 'ru' ? "Сбросить весь прогресс и начать заново?" : "Barcha natijalarni tozalab, boshidan boshlamoqchimisiz?";
    if (confirm(msg)) {
      state.userAnswers = {};
      localStorage.removeItem(`aaoifi_answers_${currentLang}`);
      updateHomeStats();
      renderCurrentQuestion();
    }
  });

  btnOpenApiSettings.addEventListener("click", () => {
    modalApiKey.value = state.apiKey;
    modalModelName.value = state.model || "openrouter/free";
    settingsModal.style.display = "flex";
  });

  btnOpenBooksInfo.addEventListener("click", () => {
    const msg = currentLang === 'ru' ? "Поместите ваши книги и PDF в папку:\nC:\\Users\\Noutbukcom\\Desktop\\AAOIFI_Test_Klon\\manbalar_va_kitoblar\n\nЗатем запустите 'Kitoblarni_AIga_ulash.bat'!" : "Kitoblaringizni quyidagi papkaga joylang:\nC:\\Users\\Noutbukcom\\Desktop\\AAOIFI_Test_Klon\\manbalar_va_kitoblar\n\nSo'ng 'Kitoblarni_AIga_ulash.bat' ni bosing!";
    alert(msg);
  });

  // ==========================================
  // 10. AI ASSISTANT (Multilingual + Books RAG)
  // ==========================================

  function updateAiContext() {
    if (state.activeTab === "quiz" && state.filteredQuestions.length) {
      const q = state.filteredQuestions[state.currentIndex];
      aiContextText.textContent = `${currentLang === 'ru' ? 'Активный вопрос' : 'Faol savol'}: #${state.currentIndex + 1} (St. ${q.standard_code || '?'})`;
    } else {
      aiContextText.textContent = currentLang === 'ru' ? "По материалам стандартов AAOIFI" : "Umumiy AAOIFI manbalari bo'yicha";
    }
  }

  function openAiDrawer() {
    aiDrawer.classList.add("open");
    updateAiContext();
    aiInput.focus();
  }

  function closeAiDrawer() {
    aiDrawer.classList.remove("open");
  }

  aiFab.addEventListener("click", openAiDrawer);
  aiCloseBtn.addEventListener("click", closeAiDrawer);
  btnAskAi.addEventListener("click", () => {
    openAiDrawer();
    askCurrentQuestionExplanation();
  });

  aiSettingsBtn.addEventListener("click", () => {
    modalApiKey.value = state.apiKey;
    modalModelName.value = state.model || "openrouter/free";
    settingsModal.style.display = "flex";
  });

  modalCancelBtn.addEventListener("click", () => {
    settingsModal.style.display = "none";
  });

  modalSaveBtn.addEventListener("click", () => {
    state.apiKey = modalApiKey.value.trim();
    state.model = modalModelName.value.trim() || "openrouter/free";
    localStorage.setItem("openrouter_api_key", state.apiKey);
    localStorage.setItem("openrouter_model", state.model);
    settingsModal.style.display = "none";
    updateHomeStats();
    appendAiMessage("bot", currentLang === 'ru' ? "✅ Ключ OpenRouter API успешно сохранен!" : "✅ OpenRouter API kaliti muvaffaqiyatli saqlandi!");
  });

  function appendAiMessage(role, text) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `ai-msg ${role}`;
    let formatted = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code style="background:rgba(0,0,0,0.3);padding:2px 5px;border-radius:4px;">$1</code>')
      .replace(/\n/g, '<br>');
    msgDiv.innerHTML = formatted;
    aiMessages.appendChild(msgDiv);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return msgDiv;
  }

  function getBookContextForQuestion(q, lang) {
    if (!knowledgeBase || !knowledgeBase.standards) return "";
    const stdNum = String(parseInt(q.standard_code || "0", 10));
    const stdEntry = knowledgeBase.standards[stdNum];
    if (!stdEntry) return "";

    const text = stdEntry[lang] || stdEntry["ru"] || stdEntry["en"] || stdEntry["ar"] || "";
    if (!text) return "";

    return `\n\n=== ТЕКСТ ИЗ ЗАГРУЖЕННОЙ КНИГИ СТАНДАРТОВ AAOIFI (Стандарт №${stdNum}): ===\n${text.slice(0, 5000)}\n=== КОНЕЦ ТЕКСТА КНИГИ ===\n`;
  }

  function searchKnowledgeBase(query, lang) {
    if (!knowledgeBase || !knowledgeBase.standards) return "";
    const terms = query.toLowerCase().split(/\s+/).filter(w => w.length > 3);
    if (!terms.length) return "";

    let matchedTexts = [];
    Object.keys(knowledgeBase.standards).forEach(stdNum => {
      const entry = knowledgeBase.standards[stdNum];
      const text = entry[lang] || entry["ru"] || entry["en"] || "";
      if (!text) return;
      const lower = text.toLowerCase();
      let matches = 0;
      terms.forEach(t => {
        if (lower.includes(t)) matches++;
      });
      if (matches > 0) {
        matchedTexts.push({ stdNum, text: text.slice(0, 2500), matches });
      }
    });

    matchedTexts.sort((a, b) => b.matches - a.matches);
    if (!matchedTexts.length) return "";

    const top = matchedTexts.slice(0, 2).map(m => `[Стандарт №${m.stdNum} из книги]:\n${m.text}`).join("\n\n");
    return `\n\n=== МАТЕРИАЛЫ ИЗ ВАШИХ ЗАГРУЖЕННЫХ КНИГ AAOIFI: ===\n${top}\n=== КОНЕЦ МАТЕРИАЛОВ ===\n`;
  }

  async function sendAiQuery(userText) {
    if (!state.apiKey) {
      state.apiKey = BUILTIN_API_KEY;
    }
    if (!state.apiKey) {
      appendAiMessage("bot", currentLang === 'ru' ? "⚠️ API ключ OpenRouter не указан. Нажмите ⚙️ чтобы ввести ключ." : "⚠️ OpenRouter API kaliti kiritilmagan. ⚙️ tugmasini bosing.");
      settingsModal.style.display = "flex";
      return;
    }

    appendAiMessage("user", userText);
    aiInput.value = "";

    const loadingDiv = appendAiMessage("bot", `⏳ <em>${currentLang === 'ru' ? 'Анализирую загруженную книгу стандартов AAOIFI...' : 'Yuklangan kitoblar tahlil qilinmoqda...'}</em>`);

    let currentQContext = "";
    let bookContext = "";
    if (state.activeTab === "quiz" && state.filteredQuestions.length) {
      const q = state.filteredQuestions[state.currentIndex];
      currentQContext = `
Вопрос пользователя из теста:
- Стандарт: ${q.standard_code || '?'}: ${q.standard_title || ''}
- Вопрос: "${q.question_text || ''}"
- Варианты:
  A) ${q.options?.a || ''}
  B) ${q.options?.b || ''}
  C) ${q.options?.c || ''}
  D) ${q.options?.d || ''}
- Официальный правильный ответ: ${q.correct_option ? q.correct_option.toUpperCase() : 'Не указан'}
- Официальное шариатское обоснование (далиль): "${q.explanation || ''}"
`;
      bookContext = getBookContextForQuestion(q, currentLang);
    }

    if (!bookContext) {
      bookContext = searchKnowledgeBase(userText, currentLang);
    }

    const systemPrompt = `Вы профессиональный шариатский эксперт и преподаватель стандартов AAOIFI.
ВАЖНОЕ ПРАВИЛО: Ваш ответ ДОЛЖЕН строго опираться на приведенные ниже тексты из загруженных пользователем официальных книг стандартов AAOIFI.
Обязательно указывайте конкретные номера пунктов (например: п. 2/6/5, п. 8.1 и т.д.), цитируйте правила из книги и объясняйте богословскую и финансово-правовую логику ответа.
Отвечайте на ${currentLang === 'ru' ? 'русском' : currentLang === 'ar' ? 'арабском' : currentLang === 'en' ? 'английском' : 'узбекском'} языке подробно, авторитетно, полно и до самого конца, не обрывая текст.
${currentQContext}
${bookContext}`;

    state.chatHistory.push({ role: "user", content: userText });

    try {
      const resp = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${state.apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": window.location.href,
          "X-Title": "AAOIFI Test Offline Assistant"
        },
        body: JSON.stringify({
          model: state.model || "openrouter/free",
          messages: [
            { role: "system", content: systemPrompt },
            ...state.chatHistory.slice(-6)
          ],
          temperature: 0.25
        })
      });

      if (!resp.ok) {
        const errText = await resp.text();
        loadingDiv.innerHTML = `❌ Ошибка (${resp.status}): ${errText}`;
        return;
      }

      const resData = await resp.json();
      const reply = resData.choices?.[0]?.message?.content || "Не удалось получить ответ.";
      state.chatHistory.push({ role: "assistant", content: reply });

      let formattedReply = reply
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code style="background:rgba(0,0,0,0.3);padding:2px 5px;border-radius:4px;">$1</code>')
        .replace(/\n/g, '<br>');

      loadingDiv.innerHTML = formattedReply;
      aiMessages.scrollTop = aiMessages.scrollHeight;

    } catch (err) {
      loadingDiv.innerHTML = `❌ Ошибка: ${err.message}`;
    }
  }

  function askCurrentQuestionExplanation() {
    if (state.activeTab !== "quiz" || !state.filteredQuestions.length) {
      sendAiQuery(currentLang === 'ru' ? "Расскажи кратко о шариатских стандартах AAOIFI." : "AAOIFI Shariat standartlari haqida ma'lumot ber.");
      return;
    }
    const q = state.filteredQuestions[state.currentIndex];
    sendAiQuery(currentLang === 'ru' ? `Объясни правильный ответ и шариатский далиль к этому вопросу по стандарту ${q.standard_code}.` : `Ushbu ${q.standard_code}-standartga oid savolning to'g'ri javobi va shariat dalilini tushuntirib ber.`);
  }

  aiSend.addEventListener("click", () => {
    const text = aiInput.value.trim();
    if (text) sendAiQuery(text);
  });

  aiInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const text = aiInput.value.trim();
      if (text) sendAiQuery(text);
    }
  });

  chipExplainQ.addEventListener("click", askCurrentQuestionExplanation);

  chipExplainStd.addEventListener("click", () => {
    if (state.activeTab === "quiz" && state.filteredQuestions.length) {
      const q = state.filteredQuestions[state.currentIndex];
      sendAiQuery(currentLang === 'ru' ? `В чем суть стандарта AAOIFI №${q.standard_code} ("${q.standard_title}")?` : `AAOIFI ${q.standard_code}-standart ("${q.standard_title}") ning mohiyati nima?`);
    } else {
      sendAiQuery(currentLang === 'ru' ? "Расскажи об основных контрактах AAOIFI: мурабаха, иджара, салям, истисна, мушарака." : "AAOIFI asosiy standartlari haqida so'zlab ber.");
    }
  });

  chipExplainDiff.addEventListener("click", () => {
    sendAiQuery(currentLang === 'ru' ? "В чем разница между риба (ростовщичество) и гарар (неопределенность) в исламских финансах?" : "G'arar va Ribo farqi nima?");
  });

  // Event Listeners for Tabs
  tabs.home.addEventListener("click", () => switchTab("home"));
  tabs.quiz.addEventListener("click", () => {
    if (!state.filteredQuestions.length) state.filteredQuestions = allQuestions;
    populateJumpSelect();
    renderCurrentQuestion();
    switchTab("quiz");
  });
  tabs.standards.addEventListener("click", () => switchTab("standards"));
  tabs.glossary.addEventListener("click", () => {
    switchTab("glossary");
    renderGlossaryVocab();
  });
  tabs.exam.addEventListener("click", () => {
    switchTab("exam");
    renderMocks();
  });
  tabs.profile.addEventListener("click", () => switchTab("profile"));

  document.getElementById("btn-start-hero").addEventListener("click", () => startQuiz(null));
  document.getElementById("card-standards").addEventListener("click", () => switchTab("standards"));
  document.getElementById("card-glossary").addEventListener("click", () => {
    switchTab("glossary");
    renderGlossaryVocab();
  });
  document.getElementById("card-mock-exam").addEventListener("click", () => {
    switchTab("exam");
    renderMocks();
  });
  document.getElementById("card-error-bank").addEventListener("click", () => {
    const wrongKeys = Object.keys(state.userAnswers).filter(id => {
      const q = allQuestions.find(x => x.id == id);
      return q && state.userAnswers[id] !== q.correct_option;
    });
    const wrongQuestions = allQuestions.filter(q => wrongKeys.includes(String(q.id)));
    if (wrongQuestions.length > 0) {
      startQuiz(null, wrongQuestions);
    } else {
      alert(currentLang === 'ru' ? "В банке ошибок пока нет вопросов! Ошибки будут накапливаться здесь." : "Xatolar banki bo'sh!");
    }
  });

  document.getElementById("card-exam-dates").addEventListener("click", () => {
    let msg = currentLang === 'ru' ? "📅 БЛИЖАЙШИЕ ДАТЫ ЭКЗАМЕНОВ:\n\n" : "📅 YAQIN IMTIHON SANALARI:\n\n";
    examDates.forEach(d => {
      msg += `• ${d.title}: ${d.exam_date} (${currentLang === 'ru' ? 'Регистрация до' : 'Ro\'yxat'}: ${d.registration_deadline})\n`;
    });
    alert(msg);
  });

  document.getElementById("btn-search-top").addEventListener("click", () => {
    switchTab("search");
    searchInput.focus();
  });

  // Theme Toggle Event Listeners (Dual Pill)
  document.getElementById("pill-theme-light")?.addEventListener("click", () => setTheme("light"));
  document.getElementById("pill-theme-dark")?.addEventListener("click", () => setTheme("dark"));
  document.getElementById("theme-btn-dark")?.addEventListener("click", () => setTheme("dark"));
  document.getElementById("theme-btn-light")?.addEventListener("click", () => setTheme("light"));

  // Init
  setTheme(currentTheme);
  switchLanguage(currentLang);
  setGlossaryLanguage(currentGlossaryLang);
  renderMocks();
});
