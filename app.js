document.addEventListener("DOMContentLoaded", () => {
  const fullData = window.AAOIFI_DATA || {};
  const userData = fullData.user || {};
  const examDates = fullData.exam_dates || [];
  const knowledgeBase = window.AAOIFI_KNOWLEDGE_BASE || {};

  // Translations dictionary for UI (UZ, RU, AR, EN)
  const i18n = {
    ru: {
      examChip: "До экзамена CPSS осталось 11 дней",
      appTitle: "AAOIFI SHARIAH PORTAL",
      appSubtitle: "Международный сертификационный портал стандартов AAOIFI",
      heroBadge: "Официальный симулятор",
      heroSub: (cnt) => `Все вопросы · ${cnt}`,
      heroTitle: "Тестирование стандартов Шариата",
      heroDesc: "Полная подготовка по стандартам 1–61 с официальным шариатским обоснованием.",
      heroProgressLabel: "Общий прогресс",
      heroBtnText: "Начать тестирование",
      mockTitle: "Центр пробных экзаменов",
      mockDescHtml: "<strong>180 минут</strong> · 10 симуляций CPSS · по 100 вопросов",
      errorBankTitle: "Банк ошибок и анализ",
      errorBankDesc: (cnt) => `${cnt} вопросов для повторения`,
      standardsTitle: "Архив стандартов (1–61)",
      standardsDesc: "Полная структурированная база стандартов",
      glossaryTitle: "Терминология и словарь",
      glossaryDesc: (tCnt, qCnt) => `${tCnt} терминов и ${qCnt} тестов`,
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
      btnFinish: "Завершить",
      btnAskAi: "💡 Спросить у AI",
      dalilTitle: "Шариатское обоснование и комментарий (Далиль)",
      dalilPrefix: "Официальный шариатский далиль:",
      noOfficialKey: "Официальный ключ ответа для этого вопроса не загружен. Вы можете нажать «💡 Спросить у AI» для разбора по книгам стандартов.",
      noQuestionsFound: "В этом разделе нет вопросов.",
      finishQuizAlert: "Поздравляем! Вы ответили на все вопросы в этом разделе.",
      standardsViewTitle: "Стандарты (1–61)",
      standardsViewSubtitle: "Выберите стандарт для отработки вопросов по теме",
      questionsCount: (c) => `${c} вопросов`,
      startStandard: "Решать ›",
      glossaryViewTitle: "Словарь и термины",
      glossaryViewSubtitle: "База терминов исламских финансов и стандартов AAOIFI",
      subtabVocab: (c) => `📖 Термины (${c})`,
      subtabGlossQuiz: (c) => `📝 Тесты по словарю (${c})`,
      vocabSearchPlaceholder: "Поиск термина (например: мудараба, айн, риба)...",
      examViewTitle: "Пробные экзамены",
      examViewSubtitle: "Симуляция реального экзамена CPSS: 100 вопросов · 180 минут",
      mockCardTitle: (i) => `Пробный экзамен #${i}`,
      mockCardDesc: "100 вопросов · 180 минут · Реальный формат CPSS",
      mockStartBtn: "Начать ▶",
      mockConfirm: (i) => `Начать пробный экзамен #${i}? (100 вопросов, 180 минут)`,
      profileViewTitle: "Профиль и настройки",
      profileViewSubtitle: "Данные пользователя и настройки приложения",
      subActiveUntil: (d) => `Подписка активна до ${d}`,
      themeCardTitle: "🌗 Тема интерфейса",
      themeCardDesc: "Выберите светлую или темную тему оформления:",
      themeDarkBtn: "🌙 Ночной режим",
      themeLightBtn: "☀️ Дневной режим",
      themePillLight: "День",
      themePillDark: "Ночь",
      langCardTitle: "🌐 Язык приложения (Language)",
      langCardDesc: "Выберите язык интерфейса и базы вопросов:",
      booksCardTitle: "Книги и источники Шариата для AI",
      booksCardAction: "Инструкция ›",
      booksCardDesc: "Поместите книги (PDF, TXT, MD) в папку <strong>manbalar_va_kitoblar/</strong>.",
      apiCardTitle: "OpenRouter API Ключ",
      apiCardAction: "Настроить ›",
      apiActive: "🟢 API ключ активен",
      apiMissing: "❌ Ключ не введен (Нажмите для ввода)",
      resetCardTitle: "🔄 Сбросить результаты тестов",
      resetCardDesc: "Очистить локальную историю ответов и начать заново",
      resetConfirm: "Сбросить весь прогресс и начать заново?",
      searchViewTitle: "Поиск по вопросам",
      searchViewSubtitle: (c) => `Поиск по ${c} вопросам и шариатским далилям`,
      searchPlaceholder: "Поиск по вопросам и стандартам (например: гарар, мурабаха, иджара)...",
      foundCount: (c) => `Найдено вопросов: ${c}`,
      stdWord: "Стандарт",
      glossaryClause: "Словарь терминов AAOIFI",
      glossaryOfficialAns: (letter, text) => `Официальный ответ по терминологии AAOIFI: вариант <strong>${letter}) ${text}</strong>.`,
      errorBankEmpty: "В банке ошибок пока нет вопросов! Ошибки будут накапливаться здесь.",
      examDatesHeader: "📅 БЛИЖАЙШИЕ ДАТЫ ЭКЗАМЕНОВ:\n\n",
      regDeadlineLabel: "Регистрация до",
      activeQuestionCtx: (idx, code) => `Активный вопрос: #${idx} (Ст. ${code})`,
      generalCtx: "По материалам стандартов AAOIFI",
      aiWelcomeNotice: "Выберите язык и задавайте любые вопросы по тестам и книгам AAOIFI.",
      aiThinking: "Анализирую загруженную книгу стандартов AAOIFI...",
      aiApiSaved: "✅ Ключ OpenRouter API успешно сохранен!",
      aiApiMissingWarn: "⚠️ API ключ OpenRouter не указан. Нажмите ⚙️ чтобы ввести ключ.",
      chipExplainQ: "💡 Объяснить далиль вопроса",
      chipExplainStd: "📖 Правило стандарта",
      chipExplainDiff: "⚖️ Гарар и Риба",
      aiPlaceholder: "Задайте вопрос или введите термин...",
      searchBtnAria: "Поиск",
      aiFabLabel: "🤖 AAOIFI AI Наставник",
      aiDrawerTitle: "AAOIFI Шариатский Наставник",
      aiSettingsTitle: "Настройки API",
      aiCloseTitle: "Закрыть",
      themeLightTitle: "Светлая тема",
      themeDarkTitle: "Темная тема",
      modalTitle: "🔑 Настройки OpenRouter API",
      modalDesc: "Введите ваш ключ OpenRouter API для работы AI-помощника. Ключ хранится только локально в вашем браузере.",
      modalKeyLabel: "Ключ OpenRouter API:",
      modalModelLabel: "Модель AI:",
      modalCancelBtn: "Отмена",
      modalSaveBtn: "Сохранить",
      aiWelcomeHtml: (cnt) => `Ассаляму алейкум! Я ваш личный AI-консультант по шариатским стандартам AAOIFI и исламским финансам.<br><br>Я отвечаю на основе <strong>официальных далилей к ${cnt} вопросам</strong>, <strong>стандартов 1–61</strong> и <strong>вашей библиотеки книг</strong>.`
    },
    uz: {
      examChip: "CPSS imtihonigacha 11 kun",
      appTitle: "AAOIFI SHARIAH PORTAL",
      appSubtitle: "Xalqaro Islom Moliyasi va Sertifikatsiyalash Markazi",
      heroBadge: "Rasmiy Simulyator",
      heroSub: (cnt) => `Barcha savollar · ${cnt} ta`,
      heroTitle: "Shariat Standartlari Testi",
      heroDesc: "1–61 standartlar bo'yicha to'liq tayyorgarlik va rasmiy shariat dalillari tahlili.",
      heroProgressLabel: "Umumiy o'zlashtirish",
      heroBtnText: "Testni Boshlash",
      mockTitle: "Mock Imtihonlar Markazi",
      mockDescHtml: "<strong>180 daqiqa</strong> · 10 ta to'liq CPSS simulyatsiya · 100 savoldan",
      errorBankTitle: "Xatolar Banki & Tahlil",
      errorBankDesc: (cnt) => `${cnt} ta xato ustida ishlash`,
      standardsTitle: "Standartlar Arxivasi",
      standardsDesc: "1–61 standartlar bo'yicha to'liq tizimlashtirilgan baza",
      glossaryTitle: "Terminologiya & Lug'at",
      glossaryDesc: (tCnt, qCnt) => `${tCnt} ta atama & ${qCnt} ta lug'at testi`,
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
      btnFinish: "Yakunlash",
      btnAskAi: "💡 AI'dan so'rash",
      dalilTitle: "Shariat Asosi va Izoh (Dalil)",
      dalilPrefix: "Rasmiy Shariat Asosi:",
      noOfficialKey: "Ushbu savol uchun rasmiy javob kaliti bazada mavjud emas. Tahlil olish uchun «💡 AI'dan so'rash» tugmasini bosing.",
      noQuestionsFound: "Bu bo'limda savollar topilmadi.",
      finishQuizAlert: "Tabriklaymiz! Siz ushbu bo'limdagi barcha savollarni ko'rib chiqdingiz.",
      standardsViewTitle: "Standartlar (1–61)",
      standardsViewSubtitle: "Muayyan standartni tanlab, aynan o'sha mavzuda test mashq qiling",
      questionsCount: (c) => `${c} ta savol`,
      startStandard: "Test boshlash ›",
      glossaryViewTitle: "Lug'atlar & Atamalar",
      glossaryViewSubtitle: "Islom moliyasi va AAOIFI terminlari bazasi",
      subtabVocab: (c) => `📖 Atamalar (${c} ta)`,
      subtabGlossQuiz: (c) => `📝 Lug'at Testlari (${c} ta)`,
      vocabSearchPlaceholder: "Atamani qidiring (masalan: Mudaraba, Ayn, Ribā)...",
      examViewTitle: "Mock Imtihonlar",
      examViewSubtitle: "Haqiqiy CPSS imtihon simulyatsiyasi: 100 ta savol · 180 daqiqa",
      mockCardTitle: (i) => `Mock Imtihon #${i}`,
      mockCardDesc: "100 ta savol · 180 daqiqa · Haqiqiy CPSS formati",
      mockStartBtn: "Boshlash ▶",
      mockConfirm: (i) => `Mock #${i} imtihonini boshlamoqchimisiz? (100 ta savol, 180 daqiqa)`,
      profileViewTitle: "Profil & Sozlamalar",
      profileViewSubtitle: "Foydalanuvchi ma'lumotlari va ilova sozlamalari",
      subActiveUntil: (d) => `Obuna: ${d} gacha faol`,
      themeCardTitle: "🌗 Interfeys ko'rinishi (Mavzu)",
      themeCardDesc: "Kunduzgi (yorqin) yoki tungi (qorong'i) dizaynni tanlang:",
      themeDarkBtn: "🌙 Tungi rejim (Kecha)",
      themeLightBtn: "☀️ Kunduzgi rejim (Yorqin)",
      themePillLight: "Kunduz",
      themePillDark: "Kecha",
      langCardTitle: "🌐 Ilova tili (Language)",
      langCardDesc: "Interfeys va testlar uchun tilni tanlang:",
      booksCardTitle: "AI Shariat Kitoblari & Manbalar",
      booksCardAction: "Papka ochish ›",
      booksCardDesc: "AI javob berishi uchun kitoblaringizni (PDF, TXT) <strong>manbalar_va_kitoblar/</strong> papkasiga joylashingiz mumkin.",
      apiCardTitle: "OpenRouter API Kalit",
      apiCardAction: "Sozlash ›",
      apiActive: "🟢 API Kalit ulangan",
      apiMissing: "❌ Kalit kiritilmagan (Kiritish uchun bosing)",
      resetCardTitle: "🔄 Test natijalarini tozalash",
      resetCardDesc: "Lokal xotiradagi barcha javoblarni tozalab, testlarni boshidan boshlash",
      resetConfirm: "Barcha natijalarni tozalab, boshidan boshlamoqchimisiz?",
      searchViewTitle: "Savollar Qidiruvi",
      searchViewSubtitle: (c) => `${c} ta savol va dalillar ichidan istalgan mavzuni toping`,
      searchPlaceholder: "Savollarni qidirish (masalan: g'arar, ijara, mudoraba)...",
      foundCount: (c) => `Topilgan savollar: ${c} ta`,
      stdWord: "Standart",
      glossaryClause: "AAOIFI Lug'at Atamasi",
      glossaryOfficialAns: (letter, text) => `AAOIFI rasmiy lug'ati bo'yicha to'g'ri javob: <strong>${letter}) ${text}</strong>.`,
      errorBankEmpty: "Xatolar banki bo'sh!",
      examDatesHeader: "📅 YAQIN IMTIHON SANALARI:\n\n",
      regDeadlineLabel: "Ro'yxat",
      activeQuestionCtx: (idx, code) => `Faol savol: #${idx} (St. ${code})`,
      generalCtx: "Umumiy AAOIFI manbalari bo'yicha",
      aiWelcomeNotice: "Savollar va kitoblar bo'yicha istalgan savolni bering.",
      aiThinking: "Yuklangan kitoblar tahlil qilinmoqda...",
      aiApiSaved: "✅ OpenRouter API kaliti muvaffaqiyatli saqlandi!",
      aiApiMissingWarn: "⚠️ OpenRouter API kaliti kiritilmagan. ⚙️ tugmasini bosing.",
      chipExplainQ: "💡 Ushbu savol dalilini tushuntir",
      chipExplainStd: "📖 Standart qoidasi",
      chipExplainDiff: "⚖️ G'arar va Ribo farqi",
      aiPlaceholder: "Savol yoki atamani yozing...",
      searchBtnAria: "Qidiruv",
      aiFabLabel: "🤖 AAOIFI AI Ustoz",
      aiDrawerTitle: "AAOIFI Shariat Ustozi",
      aiSettingsTitle: "API Sozlamalari",
      aiCloseTitle: "Yopish",
      themeLightTitle: "Kunduzgi yorqin rejim",
      themeDarkTitle: "Tungi qorong'i rejim",
      modalTitle: "🔑 OpenRouter API Sozlamasi",
      modalDesc: "AI yordamchi to'liq ishlashi uchun OpenRouter API kalitingizni kiriting. Kalit faqat sizning kompyuteringizda lokal saqlanadi.",
      modalKeyLabel: "OpenRouter API Kalit:",
      modalModelLabel: "AI Model:",
      modalCancelBtn: "Bekor qilish",
      modalSaveBtn: "Saqlash",
      aiWelcomeHtml: (cnt) => `Assalomu alaykum! Men AAOIFI Shariat standartlari va Islom moliyasi bo‘yicha shaxsiy AI maslahatchisiman.<br><br>Ushbu ilovadagi <strong>${cnt} ta savolning rasmiy manbalari</strong>, <strong>1–61 standartlar</strong> va <strong>kutubxonangizdagi kitoblar</strong> asosida har qanday savolingizga javob beraman!`
    },
    ar: {
      examChip: "متبقي 11 يومًا على اختبار CPSS",
      appTitle: "AAOIFI SHARIAH PORTAL",
      appSubtitle: "المنصة الدولية للشهادات والمعايير الشرعية (أيوفي)",
      heroBadge: "المحاكي الرسمي",
      heroSub: (cnt) => `جميع الأسئلة · ${cnt} سؤالًا`,
      heroTitle: "اختبار المعايير الشرعية",
      heroDesc: "إعداد شامل للمعايير 1–61 مع التأصيل الشرعي والتعليل الرسمي من الأيوفي.",
      heroProgressLabel: "نسبة الإنجاز الكلية",
      heroBtnText: "ابدأ الاختبار",
      mockTitle: "مركز الاختبارات التجريبية",
      mockDescHtml: "<strong>180 دقيقة</strong> · 10 نماذج CPSS · 100 سؤال لكل نموذج",
      errorBankTitle: "بنك الأخطاء والمراجعة",
      errorBankDesc: (cnt) => `${cnt} سؤالًا للمراجعة والتحليل`,
      standardsTitle: "أرشيف المعايير (1–61)",
      standardsDesc: "قاعدة أسئلة منظمة ومصنفة حسب كل معيار شرعي",
      glossaryTitle: "المصطلحات والقاموس",
      glossaryDesc: (tCnt, qCnt) => `${tCnt} مصطلحًا و${qCnt} سؤالًا لغويًا`,
      examDatesTitle: "مواعيد الاختبارات الرسمية",
      examDatesDesc: "جدول الجلسات القادمة وآخر مواعيد التسجيل",
      tabHome: "الرئيسية",
      tabQuiz: "الاختبار",
      tabStandards: "المعايير",
      tabGlossary: "القاموس",
      tabExam: "التجريبي",
      tabProfile: "الإعدادات",
      btnPrev: "⬅️ السابق",
      btnNext: "التالي ➡️",
      btnFinish: "إنهاء",
      btnAskAi: "💡 اسأل الذكاء الاصطناعي",
      dalilTitle: "التأصيل الشرعي والشرح (الدليل)",
      dalilPrefix: "الدليل الشرعي الرسمي:",
      noOfficialKey: "لم يتم تحميل مفتاح الإجابة الرسمي لهذا السؤال. يمكنك الضغط على «💡 اسأل الذكاء الاصطناعي» للشرح من كتب المعايير.",
      noQuestionsFound: "لا توجد أسئلة في هذا القسم.",
      finishQuizAlert: "مبارك! لقد أتممت مراجعة جميع الأسئلة في هذا القسم.",
      standardsViewTitle: "المعايير الشرعية (1–61)",
      standardsViewSubtitle: "اختر المعيار للتدرب على أسئلته بشكل مخصص",
      questionsCount: (c) => `${c} سؤالًا`,
      startStandard: "ابدأ ‹",
      glossaryViewTitle: "القاموس والمصطلحات",
      glossaryViewSubtitle: "قاعدة مصطلحات المالية الإسلامية ومعايير الأيوفي",
      subtabVocab: (c) => `📖 المصطلحات (${c})`,
      subtabGlossQuiz: (c) => `📝 اختبارات القاموس (${c})`,
      vocabSearchPlaceholder: "ابحث عن مصطلح (مثال: مضاربة، عين، ربا)...",
      examViewTitle: "الاختبارات التجريبية",
      examViewSubtitle: "محاكاة اختبار CPSS الحقيقي: 100 سؤال · 180 دقيقة",
      mockCardTitle: (i) => `الاختبار التجريبي #${i}`,
      mockCardDesc: "100 سؤال · 180 دقيقة · نمط اختبار CPSS الرسمي",
      mockStartBtn: "ابدأ ▶",
      mockConfirm: (i) => `هل تريد بدء الاختبار التجريبي #${i}؟ (100 سؤال، 180 دقيقة)`,
      profileViewTitle: "الملف الشخصي والإعدادات",
      profileViewSubtitle: "بيانات المستخدم وتفضيلات التطبيق",
      subActiveUntil: (d) => `الاشتراك سارٍ حتى ${d}`,
      themeCardTitle: "🌗 مظهر الواجهة",
      themeCardDesc: "اختر الوضع النهاري (المضيء) أو الوضع الليلي (الداكن):",
      themeDarkBtn: "🌙 الوضع الليلي",
      themeLightBtn: "☀️ الوضع النهاري",
      themePillLight: "نهاري",
      themePillDark: "ليلي",
      langCardTitle: "🌐 لغة التطبيق (Language)",
      langCardDesc: "اختر لغة الواجهة وبنك الأسئلة:",
      booksCardTitle: "كتب ومصادر الشريعة للذكاء الاصطناعي",
      booksCardAction: "دليل الكتب ‹",
      booksCardDesc: "يمكنك وضع كتبك (PDF, TXT, MD) في مجلد <strong>manbalar_va_kitoblar/</strong>.",
      apiCardTitle: "مفتاح OpenRouter API",
      apiCardAction: "إعداد ‹",
      apiActive: "🟢 مفتاح API مفعّل",
      apiMissing: "❌ المفتاح غير مُدخل (اضغط للإدخال)",
      resetCardTitle: "🔄 مسح نتائج الاختبارات",
      resetCardDesc: "حذف جميع الإجابات المحفوظة محليًا والبدء من جديد",
      resetConfirm: "هل تريد مسح جميع النتائج والبدء من جديد؟",
      searchViewTitle: "البحث في الأسئلة",
      searchViewSubtitle: (c) => `ابحث في ${c} سؤالًا وأدلتها الشرعية`,
      searchPlaceholder: "ابحث في الأسئلة والمعايير (مثال: غرر، إجارة، مرابحة)...",
      foundCount: (c) => `عدد الأسئلة المطابقة: ${c}`,
      stdWord: "المعيار",
      glossaryClause: "قاموس مصطلحات أيوفي",
      glossaryOfficialAns: (letter, text) => `الإجابة الصحيحة وفق قاموس أيوفي: الخيار <strong>${letter}) ${text}</strong>.`,
      errorBankEmpty: "بنك الأخطاء فارغ حاليًا! ستُجمع أخطاؤك هنا تلقائيًا.",
      examDatesHeader: "📅 مواعيد الاختبارات القادمة:\n\n",
      regDeadlineLabel: "آخر موعد للتسجيل",
      activeQuestionCtx: (idx, code) => `السؤال الحالي: #${idx} (معيار ${code})`,
      generalCtx: "بحسب مصادر معايير أيوفي",
      aiWelcomeNotice: "اسأل عن أي سؤال أو معيار شرعي.",
      aiThinking: "جارٍ تحليل كتب معايير أيوفي المحمّلة...",
      aiApiSaved: "✅ تم حفظ مفتاح OpenRouter API بنجاح!",
      aiApiMissingWarn: "⚠️ لم يتم إدخال مفتاح OpenRouter API. اضغط ⚙️ لإدخاله.",
      chipExplainQ: "💡 اشرح دليل هذا السؤال",
      chipExplainStd: "📖 قاعدة المعيار",
      chipExplainDiff: "⚖️ الفرق بين الغرر والربا",
      aiPlaceholder: "اكتب سؤالك أو المصطلح...",
      searchBtnAria: "بحث",
      aiFabLabel: "🤖 المعلم الذكي لأيوفي",
      aiDrawerTitle: "المستشار الشرعي الذكي (أيوفي)",
      aiSettingsTitle: "إعدادات API",
      aiCloseTitle: "إغلاق",
      themeLightTitle: "الوضع النهاري",
      themeDarkTitle: "الوضع الليلي",
      modalTitle: "🔑 إعدادات OpenRouter API",
      modalDesc: "أدخل مفتاح OpenRouter API لتفعيل المساعد الذكي. يُحفظ المفتاح محليًا في متصفحك فقط.",
      modalKeyLabel: "مفتاح OpenRouter API:",
      modalModelLabel: "نموذج الذكاء الاصطناعي:",
      modalCancelBtn: "إلغاء",
      modalSaveBtn: "حفظ",
      aiWelcomeHtml: (cnt) => `السلام عليكم! أنا مستشارك الذكي المتخصص في المعايير الشرعية لهيئة أيوفي (AAOIFI) والمالية الإسلامية.<br><br>أجيبك اعتمادًا على <strong>الأدلة الشرعية الرسمية لـ ${cnt} سؤالًا</strong>، و<strong>المعايير 1–61</strong>، و<strong>مكتبة الكتب المحمّلة</strong>.`
    },
    en: {
      examChip: "11 days until CPSS Exam",
      appTitle: "AAOIFI SHARIAH PORTAL",
      appSubtitle: "International Islamic Finance & Shariah Certification Hub",
      heroBadge: "Official Simulator",
      heroSub: (cnt) => `All Questions · ${cnt}`,
      heroTitle: "Shariah Standards Practice",
      heroDesc: "Complete preparation across Standards 1–61 with official Shariah rulings and explanations.",
      heroProgressLabel: "Overall Mastery",
      heroBtnText: "Start Practice",
      mockTitle: "Mock Exams Center",
      mockDescHtml: "<strong>180 minutes</strong> · 10 full CPSS simulations · 100 questions each",
      errorBankTitle: "Mistakes Bank & Review",
      errorBankDesc: (cnt) => `${cnt} mistakes to review`,
      standardsTitle: "Standards Archive (1–61)",
      standardsDesc: "Complete structured question bank by standard",
      glossaryTitle: "Terminology & Glossary",
      glossaryDesc: (tCnt, qCnt) => `${tCnt} terms & ${qCnt} glossary quizzes`,
      examDatesTitle: "Exam Schedule",
      examDatesDesc: "Upcoming official exam sessions & deadlines",
      tabHome: "Home",
      tabQuiz: "Quiz",
      tabStandards: "Standards",
      tabGlossary: "Glossary",
      tabExam: "Mock",
      tabProfile: "Profile",
      btnPrev: "⬅️ Previous",
      btnNext: "Next ➡️",
      btnFinish: "Finish",
      btnAskAi: "💡 Ask AI",
      dalilTitle: "Shariah Basis & Explanation (Dalil)",
      dalilPrefix: "Official Shariah Basis:",
      noOfficialKey: "The official answer key is unavailable for this item. Click «💡 Ask AI» to analyze it using the Standards books.",
      noQuestionsFound: "No questions found in this section.",
      finishQuizAlert: "Congratulations! You have reviewed all questions in this section.",
      standardsViewTitle: "Standards (1–61)",
      standardsViewSubtitle: "Select a specific standard to practice targeted questions",
      questionsCount: (c) => `${c} questions`,
      startStandard: "Practice ›",
      glossaryViewTitle: "Glossary & Terms",
      glossaryViewSubtitle: "Islamic Finance & AAOIFI terminology bank",
      subtabVocab: (c) => `📖 Terms (${c})`,
      subtabGlossQuiz: (c) => `📝 Glossary Quizzes (${c})`,
      vocabSearchPlaceholder: "Search term (e.g. Mudarabah, Ayn, Riba)...",
      examViewTitle: "Mock Exams",
      examViewSubtitle: "Real CPSS exam simulation: 100 questions · 180 minutes",
      mockCardTitle: (i) => `Mock Exam #${i}`,
      mockCardDesc: "100 questions · 180 minutes · Real CPSS format",
      mockStartBtn: "Start ▶",
      mockConfirm: (i) => `Start Mock Exam #${i}? (100 questions, 180 minutes)`,
      profileViewTitle: "Profile & Settings",
      profileViewSubtitle: "User account details and application settings",
      subActiveUntil: (d) => `Subscription active until ${d}`,
      themeCardTitle: "🌗 Interface Theme",
      themeCardDesc: "Choose light (day) or dark (night) appearance:",
      themeDarkBtn: "🌙 Night Mode",
      themeLightBtn: "☀️ Day Mode",
      themePillLight: "Day",
      themePillDark: "Night",
      langCardTitle: "🌐 App Language",
      langCardDesc: "Select language for interface and test bank:",
      booksCardTitle: "AI Shariah Books & Sources",
      booksCardAction: "Folder info ›",
      booksCardDesc: "Place your books (PDF, TXT, MD) inside <strong>manbalar_va_kitoblar/</strong>.",
      apiCardTitle: "OpenRouter API Key",
      apiCardAction: "Configure ›",
      apiActive: "🟢 API key active",
      apiMissing: "❌ Key not configured (Click to enter)",
      resetCardTitle: "🔄 Reset Test Progress",
      resetCardDesc: "Clear locally saved answers and restart from scratch",
      resetConfirm: "Reset all saved progress and start over?",
      searchViewTitle: "Question Search",
      searchViewSubtitle: (c) => `Search across ${c} questions and explanations`,
      searchPlaceholder: "Search questions and standards (e.g. gharar, ijarah, murabahah)...",
      foundCount: (c) => `Questions found: ${c}`,
      stdWord: "Standard",
      glossaryClause: "AAOIFI Glossary Term",
      glossaryOfficialAns: (letter, text) => `Official AAOIFI glossary answer: option <strong>${letter}) ${text}</strong>.`,
      errorBankEmpty: "Mistakes bank is currently empty! Wrong answers will be collected here.",
      examDatesHeader: "📅 UPCOMING EXAM DATES:\n\n",
      regDeadlineLabel: "Registration deadline",
      activeQuestionCtx: (idx, code) => `Active question: #${idx} (Std. ${code})`,
      generalCtx: "Grounded in AAOIFI Standards",
      aiWelcomeNotice: "Ask any question about AAOIFI standards or quizzes.",
      aiThinking: "Analyzing loaded AAOIFI Standards books...",
      aiApiSaved: "✅ OpenRouter API key saved successfully!",
      aiApiMissingWarn: "⚠️ OpenRouter API key is missing. Click ⚙️ to enter your key.",
      chipExplainQ: "💡 Explain this question",
      chipExplainStd: "📖 Standard rule",
      chipExplainDiff: "⚖️ Gharar vs Riba",
      aiPlaceholder: "Type a question or term...",
      searchBtnAria: "Search",
      aiFabLabel: "🤖 AAOIFI AI Tutor",
      aiDrawerTitle: "AAOIFI Shariah AI Tutor",
      aiSettingsTitle: "API Settings",
      aiCloseTitle: "Close",
      themeLightTitle: "Light mode",
      themeDarkTitle: "Dark mode",
      modalTitle: "🔑 OpenRouter API Settings",
      modalDesc: "Enter your OpenRouter API key for the AI assistant. Your key is stored locally in your browser only.",
      modalKeyLabel: "OpenRouter API Key:",
      modalModelLabel: "AI Model:",
      modalCancelBtn: "Cancel",
      modalSaveBtn: "Save",
      aiWelcomeHtml: (cnt) => `Assalamu alaikum! I am your personal AI advisor on AAOIFI Shariah Standards and Islamic Finance.<br><br>I answer your questions based on <strong>official rulings for ${cnt} questions</strong>, <strong>Standards 1–61</strong>, and <strong>your loaded books library</strong>.`
    }
  };

  function T() {
    return i18n[currentLang] || i18n.ru;
  }

  // State management
  let currentLang = localStorage.getItem("aaoifi_lang") || fullData.default_lang || "ru";
  if (!["uz", "ru", "ar", "en"].includes(currentLang)) currentLang = "ru";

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
  let currentGlossaryLang = localStorage.getItem("aaoifi_glossary_lang") || (currentLang === "en" ? "en" : "ru");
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

    const t = T();
    const labelLight = document.getElementById("label-theme-light");
    const labelDark = document.getElementById("label-theme-dark");
    if (labelLight) labelLight.textContent = t.themePillLight;
    if (labelDark) labelDark.textContent = t.themePillDark;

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
  // 1. LANGUAGE SWITCHER (UZ, RU, AR, EN)
  // ==========================================

  function switchLanguage(lang) {
    if (!["uz", "ru", "ar", "en"].includes(lang)) return;
    currentLang = lang;
    localStorage.setItem("aaoifi_lang", lang);

    // Document lang & RTL direction for Arabic
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    activeData = getLangData(lang);
    allQuestions = activeData.questions || [];
    allStandards = activeData.standards || [];
    vocabPairs = activeData.vocab_pairs || fullData.ru?.vocab_pairs || [];
    glossaryQuestions = activeData.glossary_questions || fullData.ru?.glossary_questions || [];

    if (lang === "en") {
      currentGlossaryLang = "en";
    } else if (lang === "ru") {
      currentGlossaryLang = "ru";
    }
    localStorage.setItem("aaoifi_glossary_lang", currentGlossaryLang);

    state.filteredQuestions = allQuestions;
    state.currentIndex = 0;
    state.selectedFilterStandard = null;
    state.userAnswers = JSON.parse(localStorage.getItem(`aaoifi_answers_${lang}`) || "{}");

    // Update active lang button (both top bar and profile)
    document.querySelectorAll(".lang-btn[data-lang], .top-lang-btn[data-lang]").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });

    const btnGlossRu = document.getElementById("gloss-lang-ru");
    const btnGlossEn = document.getElementById("gloss-lang-en");
    if (btnGlossRu) btnGlossRu.classList.toggle("active", currentGlossaryLang === "ru");
    if (btnGlossEn) btnGlossEn.classList.toggle("active", currentGlossaryLang === "en");

    const qBtnRu = document.getElementById("quiz-gloss-ru");
    const qBtnEn = document.getElementById("quiz-gloss-en");
    if (qBtnRu) qBtnRu.classList.toggle("active", currentGlossaryLang === "ru");
    if (qBtnEn) qBtnEn.classList.toggle("active", currentGlossaryLang === "en");

    applyI18nText();
    updateHomeStats();
    renderStandards();
    renderGlossaryVocab(vocabSearch ? vocabSearch.value.trim() : "");
    renderMocks();
    populateJumpSelect();
    renderCurrentQuestion();
  }

  function applyI18nText() {
    const t = T();
    homeExamDate.textContent = t.examChip;
    document.querySelector(".app-title-section h1").textContent = t.appTitle;
    document.querySelector(".app-title-section p").textContent = t.appSubtitle;

    const heroBadge = document.getElementById("hero-badge");
    if (heroBadge) heroBadge.textContent = t.heroBadge;
    document.querySelector(".hero-title").textContent = t.heroTitle;
    const heroDesc = document.getElementById("hero-desc");
    if (heroDesc) heroDesc.textContent = t.heroDesc;
    const heroProgLabel = document.getElementById("hero-progress-label");
    if (heroProgLabel) heroProgLabel.textContent = t.heroProgressLabel;

    const startBtn = document.getElementById("btn-start-hero");
    if (startBtn) {
      startBtn.innerHTML = `<span>${t.heroBtnText}</span><span>${currentLang === "ar" ? "⬅" : "➔"}</span>`;
    }

    document.querySelector("#card-mock-exam .card-title").textContent = t.mockTitle;
    document.querySelector("#card-mock-exam .card-desc").innerHTML = t.mockDescHtml;

    document.querySelector("#card-error-bank .card-title").textContent = t.errorBankTitle;
    document.querySelector("#card-standards .card-title").textContent = t.standardsTitle;
    document.querySelector("#card-standards .card-desc").textContent = t.standardsDesc;

    document.querySelector("#card-glossary .card-title").textContent = t.glossaryTitle;
    document.querySelector("#card-glossary .card-desc").textContent = t.glossaryDesc(vocabPairs.length, glossaryQuestions.length);

    document.querySelector("#card-exam-dates .card-title").textContent = t.examDatesTitle;
    document.querySelector("#card-exam-dates .card-desc").textContent = t.examDatesDesc;

    // Tabs
    document.querySelector("#tab-home span:last-child").textContent = t.tabHome;
    document.querySelector("#tab-quiz span:last-child").textContent = t.tabQuiz;
    document.querySelector("#tab-standards span:last-child").textContent = t.tabStandards;
    document.querySelector("#tab-glossary span:last-child").textContent = t.tabGlossary;
    document.querySelector("#tab-exam span:last-child").textContent = t.tabExam;
    document.querySelector("#tab-profile span:last-child").textContent = t.tabProfile;

    // Quiz controls
    btnPrev.textContent = t.btnPrev;
    btnNext.textContent = t.btnNext;
    btnAskAi.textContent = t.btnAskAi;
    document.querySelector(".dalil-title span:last-child").textContent = t.dalilTitle;

    // Standards view
    const stdTitle = document.getElementById("standards-view-title");
    const stdSub = document.getElementById("standards-view-subtitle");
    if (stdTitle) stdTitle.textContent = t.standardsViewTitle;
    if (stdSub) stdSub.textContent = t.standardsViewSubtitle;

    // Glossary view
    const glossTitle = document.getElementById("glossary-view-title");
    const glossSubtitle = document.getElementById("glossary-view-subtitle");
    const glossLangWrap = document.getElementById("glossary-lang-selector-wrap");
    if (glossTitle) glossTitle.textContent = t.glossaryViewTitle;
    if (glossSubtitle) glossSubtitle.textContent = t.glossaryViewSubtitle;
    if (glossLangWrap) glossLangWrap.style.display = currentLang === "ar" ? "none" : "flex";
    if (subtabVocab) subtabVocab.textContent = t.subtabVocab(vocabPairs.length);
    if (subtabGlossQuiz) subtabGlossQuiz.textContent = t.subtabGlossQuiz(glossaryQuestions.length);
    if (vocabSearch) vocabSearch.placeholder = t.vocabSearchPlaceholder;

    // Exam view
    const examTitle = document.getElementById("exam-view-title");
    const examSub = document.getElementById("exam-view-subtitle");
    if (examTitle) examTitle.textContent = t.examViewTitle;
    if (examSub) examSub.textContent = t.examViewSubtitle;

    // Profile view
    const profTitle = document.getElementById("profile-view-title");
    const profSubEl = document.getElementById("profile-view-subtitle");
    if (profTitle) profTitle.textContent = t.profileViewTitle;
    if (profSubEl) profSubEl.textContent = t.profileViewSubtitle;

    const setElText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const setElHtml = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };
    setElText("theme-card-title", t.themeCardTitle);
    setElText("theme-card-desc", t.themeCardDesc);
    setElText("theme-btn-dark", t.themeDarkBtn);
    setElText("theme-btn-light", t.themeLightBtn);
    setElText("lang-card-title", t.langCardTitle);
    setElText("lang-card-desc", t.langCardDesc);
    setElText("books-card-title", t.booksCardTitle);
    setElText("books-card-action", t.booksCardAction);
    setElHtml("books-card-desc", t.booksCardDesc);
    setElText("api-card-title", t.apiCardTitle);
    setElText("api-card-action", t.apiCardAction);
    setElText("reset-card-title", t.resetCardTitle);
    setElText("reset-card-desc", t.resetCardDesc);

    // Search view
    const searchBtnTop = document.getElementById("btn-search-top");
    if (searchBtnTop) searchBtnTop.setAttribute("aria-label", t.searchBtnAria);
    const searchTitle = document.getElementById("search-view-title");
    const searchSub = document.getElementById("search-view-subtitle");
    if (searchTitle) searchTitle.textContent = t.searchViewTitle;
    if (searchSub) searchSub.textContent = t.searchViewSubtitle(allQuestions.length);
    searchInput.placeholder = t.searchPlaceholder;
    if (!searchInput.value.trim()) {
      searchResults.innerHTML = `<p class="search-count-banner" style="padding:12px 0;">${t.searchPlaceholder}</p>`;
    }

    // Theme button tooltips
    const pillLight = document.getElementById("pill-theme-light");
    const pillDark = document.getElementById("pill-theme-dark");
    if (pillLight) pillLight.title = t.themeLightTitle;
    if (pillDark) pillDark.title = t.themeDarkTitle;

    // AI FAB, drawer, chips, modal & input
    setElText("ai-fab-label", t.aiFabLabel);
    setElText("ai-drawer-title", t.aiDrawerTitle);
    if (aiSettingsBtn) aiSettingsBtn.title = t.aiSettingsTitle;
    if (aiCloseBtn) aiCloseBtn.title = t.aiCloseTitle;
    setElText("modal-title", t.modalTitle);
    setElText("modal-desc", t.modalDesc);
    setElText("modal-key-label", t.modalKeyLabel);
    setElText("modal-model-label", t.modalModelLabel);
    setElText("modal-cancel-btn", t.modalCancelBtn);
    setElText("modal-save-btn", t.modalSaveBtn);

    if (chipExplainQ) chipExplainQ.textContent = t.chipExplainQ;
    if (chipExplainStd) chipExplainStd.textContent = t.chipExplainStd;
    if (chipExplainDiff) chipExplainDiff.textContent = t.chipExplainDiff;
    if (aiInput) aiInput.placeholder = t.aiPlaceholder;
    const aiWelcomeMsg = document.getElementById("ai-welcome-msg");
    if (aiWelcomeMsg && t.aiWelcomeHtml) aiWelcomeMsg.innerHTML = t.aiWelcomeHtml(allQuestions.length);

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
    const t = T();

    heroTotalQuestions.textContent = t.heroSub(total);
    heroProgressText.textContent = `${answeredCount} / ${total}`;
    const pct = total > 0 ? (answeredCount / total) * 100 : 0;
    heroProgressFill.style.width = `${pct}%`;

    const wrongCount = Object.keys(state.userAnswers).filter(id => {
      const q = allQuestions.find(x => x.id == id);
      return q && q.correct_option && state.userAnswers[id] !== q.correct_option;
    }).length;

    homeErrorBadge.textContent = wrongCount;
    homeErrorDesc.textContent = t.errorBankDesc(wrongCount);

    if (userData && userData.first_name) {
      profName.textContent = `${userData.first_name} (@${userData.username || 'user'})`;
      profPhone.textContent = `+${userData.phone_number || '998998559123'}`;
      if (userData.access_expires_at) {
        profSub.textContent = t.subActiveUntil(userData.access_expires_at.split('T')[0]);
      }
    }

    profApiStatus.textContent = state.apiKey ? t.apiActive : t.apiMissing;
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
      opt.textContent = `${idx + 1} (${T().stdWord} ${q.standard_code || '?'})`;
      jumpSelect.appendChild(opt);
    });
  }

  function renderCurrentQuestion() {
    const t = T();
    if (!state.filteredQuestions.length) {
      quizQuestionText.textContent = t.noQuestionsFound;
      quizOptionsList.innerHTML = "";
      quizDalilCard.style.display = "none";
      quizCounter.textContent = "0 / 0";
      return;
    }

    const q = state.filteredQuestions[state.currentIndex];
    const total = state.filteredQuestions.length;

    quizBadge.textContent = q.standard_title ? `${t.stdWord} ${q.standard_code}: ${q.standard_title}` : "AAOIFI Shariah Standards";
    quizCounter.textContent = `${state.currentIndex + 1} / ${total}`;
    quizQuestionText.textContent = q.question_text || "...";

    jumpSelect.value = state.currentIndex;

    // Glossary language toggle in quiz view (only for bilingual RU/EN glossary questions)
    const hasBilingualGlossary = Boolean(q.options_ru && q.options_en);
    const isGlossaryQ = (q.standard_code === "200" || hasBilingualGlossary);
    const glossToggleWrap = document.getElementById("quiz-glossary-toggle-wrap");
    if (glossToggleWrap) {
      glossToggleWrap.style.display = hasBilingualGlossary ? "flex" : "none";
      const qBtnRu = document.getElementById("quiz-gloss-ru");
      const qBtnEn = document.getElementById("quiz-gloss-en");
      if (qBtnRu) qBtnRu.classList.toggle("active", currentGlossaryLang === "ru");
      if (qBtnEn) qBtnEn.classList.toggle("active", currentGlossaryLang === "en");
    }

    quizOptionsList.innerHTML = "";
    let options = q.options || {};
    if (hasBilingualGlossary) {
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

      let statusSymbol = "";
      if (hasAnswered) {
        btn.classList.add("locked");
        if (!q.correct_option) {
          if (letter === savedAnswer) {
            btn.classList.add("selected-neutral");
            statusSymbol = "•";
          } else {
            btn.classList.add("dimmed");
          }
        } else if (letter === q.correct_option) {
          btn.classList.add("correct");
          statusSymbol = "✓";
        } else if (letter === savedAnswer && letter !== q.correct_option) {
          btn.classList.add("wrong");
          statusSymbol = "✕";
        } else {
          btn.classList.add("dimmed");
        }
      }

      btn.innerHTML = `
        <span class="option-letter">${letter.toUpperCase()})</span>
        <span class="option-text-body">${text}</span>
        <span class="option-status-icon" aria-hidden="true">${statusSymbol}</span>
      `;

      btn.addEventListener("click", () => {
        if (!state.userAnswers[q.id]) {
          selectOption(q, letter);
        }
      });

      quizOptionsList.appendChild(btn);
    });

    if (hasAnswered && (q.explanation || isGlossaryQ || !q.correct_option)) {
      showDalil(q);
    } else {
      quizDalilCard.style.display = "none";
    }

    btnPrev.disabled = state.currentIndex === 0;
    btnNext.textContent = state.currentIndex === total - 1 ? t.btnFinish : t.btnNext;
    updateAiContext();
  }

  function selectOption(q, letter) {
    state.userAnswers[q.id] = letter;
    localStorage.setItem(`aaoifi_answers_${currentLang}`, JSON.stringify(state.userAnswers));
    updateHomeStats();

    const buttons = quizOptionsList.querySelectorAll(".option-btn");
    const availableLetters = ["a", "b", "c", "d"].filter(l => {
      const opts = (q.options_ru && q.options_en)
        ? (currentGlossaryLang === "en" ? q.options_en : q.options_ru)
        : (q.options || {});
      return Boolean(opts[l]);
    });

    buttons.forEach((btn, idx) => {
      btn.classList.add("locked");
      const optLetter = availableLetters[idx] || ["a", "b", "c", "d"][idx];
      const iconEl = btn.querySelector(".option-status-icon");
      if (!q.correct_option) {
        if (optLetter === letter) {
          btn.classList.add("selected-neutral");
          if (iconEl) iconEl.textContent = "•";
        } else {
          btn.classList.add("dimmed");
        }
      } else if (optLetter === q.correct_option) {
        btn.classList.add("correct");
        if (iconEl) iconEl.textContent = "✓";
      } else if (optLetter === letter && letter !== q.correct_option) {
        btn.classList.add("wrong");
        if (iconEl) iconEl.textContent = "✕";
      } else {
        btn.classList.add("dimmed");
      }
    });

    showDalil(q);
  }

  function showDalil(q) {
    const t = T();
    let clause = `${t.stdWord} ${q.standard_code || ''}`;
    let explanationText = q.explanation;

    if (!explanationText && (q.standard_code === "200" || (q.options_ru && q.options_en))) {
      const opts = (q.options_ru && q.options_en)
        ? (currentGlossaryLang === "en" ? q.options_en : q.options_ru)
        : (q.options || {});
      const correctOptText = opts[q.correct_option] || "";
      clause = t.glossaryClause;
      if (q.correct_option && correctOptText) {
        explanationText = t.glossaryOfficialAns(q.correct_option.toUpperCase(), correctOptText);
      }
    }

    if (!explanationText) {
      dalilClauseBadge.textContent = clause;
      dalilText.innerHTML = `<em>${t.noOfficialKey}</em>`;
      quizDalilCard.style.display = "block";
      return;
    }

    if (explanationText.includes("Пункт")) {
      const match = explanationText.match(/Пункт\s+([0-9\/\(\)\sа-яA-Za-z]+)\./);
      if (match) clause = `Пункт: ${match[1].trim()}`;
    } else if (explanationText.includes("Band raqami:")) {
      const parts = explanationText.split("Batafsil izoh:");
      clause = parts[0].replace("Band raqami:", "").trim();
      if (parts[1]) explanationText = parts[1].trim();
    }

    dalilClauseBadge.textContent = clause;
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
      alert(T().finishQuizAlert);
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
    const t = T();
    standardsList.innerHTML = "";
    allStandards.forEach((st) => {
      const item = document.createElement("div");
      item.className = "standard-item";
      item.innerHTML = `
        <div class="standard-tile-top">
          <span class="standard-code">${st.code}</span>
          <span class="standard-count-pill">${t.questionsCount(st.question_count || 0)}</span>
        </div>
        <div class="standard-tile-title">${st.title}</div>
        <div class="standard-tile-footer">
          <span class="standard-tile-cta">${t.startStandard}</span>
        </div>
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

      let transText = p.translation || "";
      let subLangNotice = "";

      if (currentLang !== "ar") {
        transText = currentGlossaryLang === "en"
          ? (p.translation_en || p.translation || "")
          : (p.translation_ru || p.translation || "");

        subLangNotice = currentGlossaryLang === "ru"
          ? (p.translation_en ? `<div style="font-size:11px; color:var(--text-muted); margin-top:4px;">🇬🇧 EN: ${p.translation_en}</div>` : '')
          : (p.translation_ru ? `<div style="font-size:11px; color:var(--text-muted); margin-top:4px;">🇷🇺 RU: ${p.translation_ru}</div>` : '');
      }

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
    const t = T();
    mockList.innerHTML = "";
    for (let i = 1; i <= 10; i++) {
      const card = document.createElement("div");
      card.className = "mock-card";
      card.innerHTML = `
        <div class="mock-tile-top">
          <span class="standard-code">#${i}</span>
          <span class="standard-count-pill">⏱️ CPSS</span>
        </div>
        <div class="mock-number">${t.mockCardTitle(i)}</div>
        <div class="mock-tile-desc">${t.mockCardDesc}</div>
        <button type="button" class="btn-primary-gold mock-tile-btn">
          ${t.mockStartBtn}
        </button>
      `;
      card.addEventListener("click", () => {
        startMockExam(i);
      });
      mockList.appendChild(card);
    }
  }

  function startMockExam(mockNum) {
    if (!confirm(T().mockConfirm(mockNum))) return;

    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random()).slice(0, 100);
    startQuiz(null, shuffled);
  }

  // ==========================================
  // 8. SEARCH
  // ==========================================

  searchInput.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    const t = T();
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

    searchResults.innerHTML = `<p class="search-count-banner">${t.foundCount(matches.length)}</p>`;

    matches.slice(0, 50).forEach((item) => {
      const card = document.createElement("div");
      card.className = "standard-item search-result-card";
      card.innerHTML = `
        <div class="standard-tile-top">
          <span class="quiz-standard-badge" style="margin-bottom:0;">${t.stdWord} ${item.standard_code || '?'}: ${item.standard_title || ''}</span>
        </div>
        <div class="search-result-text">${item.question_text}</div>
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

  document.querySelectorAll(".lang-btn[data-lang], .top-lang-btn[data-lang]").forEach(btn => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (["uz", "ru", "ar", "en"].includes(lang)) {
        switchLanguage(lang);
      }
    });
  });

  btnResetProgress.addEventListener("click", () => {
    if (confirm(T().resetConfirm)) {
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
    const msg = currentLang === 'ru'
      ? "Поместите ваши книги и PDF в папку:\nC:\\Users\\Noutbukcom\\Desktop\\AAOIFI_Test_Klon\\manbalar_va_kitoblar\n\nЗатем запустите 'Kitoblarni_AIga_ulash.bat'!"
      : currentLang === 'ar'
      ? "ضع كتبك وملفات PDF في المجلد:\nC:\\Users\\Noutbukcom\\Desktop\\AAOIFI_Test_Klon\\manbalar_va_kitoblar\n\nثم شغّل 'Kitoblarni_AIga_ulash.bat'!"
      : currentLang === 'en'
      ? "Place your books and PDFs inside:\nC:\\Users\\Noutbukcom\\Desktop\\AAOIFI_Test_Klon\\manbalar_va_kitoblar\n\nThen run 'Kitoblarni_AIga_ulash.bat'!"
      : "Kitoblaringizni quyidagi papkaga joylang:\nC:\\Users\\Noutbukcom\\Desktop\\AAOIFI_Test_Klon\\manbalar_va_kitoblar\n\nSo'ng 'Kitoblarni_AIga_ulash.bat' ni bosing!";
    alert(msg);
  });

  // ==========================================
  // 10. AI ASSISTANT (Multilingual + Books RAG)
  // ==========================================

  function updateAiContext() {
    const t = T();
    if (state.activeTab === "quiz" && state.filteredQuestions.length) {
      const q = state.filteredQuestions[state.currentIndex];
      aiContextText.textContent = t.activeQuestionCtx(state.currentIndex + 1, q.standard_code || '?');
    } else {
      aiContextText.textContent = t.generalCtx;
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
    appendAiMessage("bot", T().aiApiSaved);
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

    const text = stdEntry[lang] || stdEntry["en"] || stdEntry["ru"] || stdEntry["ar"] || "";
    if (!text) return "";

    return `\n\n=== TEXT FROM LOADED AAOIFI STANDARDS BOOK (Standard #${stdNum}): ===\n${text.slice(0, 5000)}\n=== END OF BOOK TEXT ===\n`;
  }

  function searchKnowledgeBase(query, lang) {
    if (!knowledgeBase || !knowledgeBase.standards) return "";
    const terms = query.toLowerCase().split(/\s+/).filter(w => w.length > 3);
    if (!terms.length) return "";

    let matchedTexts = [];
    Object.keys(knowledgeBase.standards).forEach(stdNum => {
      const entry = knowledgeBase.standards[stdNum];
      const text = entry[lang] || entry["en"] || entry["ru"] || entry["ar"] || "";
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

    const top = matchedTexts.slice(0, 2).map(m => `[Standard #${m.stdNum}]:\n${m.text}`).join("\n\n");
    return `\n\n=== MATERIALS FROM LOADED AAOIFI BOOKS: ===\n${top}\n=== END ===\n`;
  }

  async function sendAiQuery(userText) {
    const t = T();
    if (!state.apiKey) {
      state.apiKey = BUILTIN_API_KEY;
    }
    if (!state.apiKey) {
      appendAiMessage("bot", t.aiApiMissingWarn);
      settingsModal.style.display = "flex";
      return;
    }

    appendAiMessage("user", userText);
    aiInput.value = "";

    const loadingDiv = appendAiMessage("bot", `⏳ <em>${t.aiThinking}</em>`);

    let currentQContext = "";
    let bookContext = "";
    if (state.activeTab === "quiz" && state.filteredQuestions.length) {
      const q = state.filteredQuestions[state.currentIndex];
      currentQContext = `
Active Quiz Question:
- Standard: ${q.standard_code || '?'}: ${q.standard_title || ''}
- Question: "${q.question_text || ''}"
- Options:
  A) ${q.options?.a || ''}
  B) ${q.options?.b || ''}
  C) ${q.options?.c || ''}
  D) ${q.options?.d || ''}
- Official correct answer: ${q.correct_option ? q.correct_option.toUpperCase() : 'Not specified'}
- Official Shariah explanation (Dalil): "${q.explanation || ''}"
`;
      bookContext = getBookContextForQuestion(q, currentLang);
    }

    if (!bookContext) {
      bookContext = searchKnowledgeBase(userText, currentLang);
    }

    const answerLangName = currentLang === 'ru'
      ? 'Russian'
      : currentLang === 'ar'
      ? 'Arabic'
      : currentLang === 'en'
      ? 'English'
      : 'Uzbek';

    const systemPrompt = `You are an expert Shariah scholar and AAOIFI Shariah Standards instructor.
IMPORTANT RULE: Ground your explanation strictly in the official AAOIFI Standards text provided below whenever available.
Cite specific clause numbers (e.g., Clause 2/6/5), explain the juristic and financial reasoning clearly, and answer completely without truncating.
Respond in ${answerLangName}.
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
        loadingDiv.innerHTML = `❌ Error (${resp.status}): ${errText}`;
        return;
      }

      const resData = await resp.json();
      const reply = resData.choices?.[0]?.message?.content || "No response received.";
      state.chatHistory.push({ role: "assistant", content: reply });

      let formattedReply = reply
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code style="background:rgba(0,0,0,0.3);padding:2px 5px;border-radius:4px;">$1</code>')
        .replace(/\n/g, '<br>');

      loadingDiv.innerHTML = formattedReply;
      aiMessages.scrollTop = aiMessages.scrollHeight;

    } catch (err) {
      loadingDiv.innerHTML = `❌ Error: ${err.message}`;
    }
  }

  function askCurrentQuestionExplanation() {
    if (state.activeTab !== "quiz" || !state.filteredQuestions.length) {
      const prompt = currentLang === 'ru'
        ? "Расскажи кратко о шариатских стандартах AAOIFI."
        : currentLang === 'ar'
        ? "قدّم نبذة موجزة عن المعايير الشرعية لهيئة أيوفي."
        : currentLang === 'en'
        ? "Give a concise overview of AAOIFI Shariah Standards."
        : "AAOIFI Shariat standartlari haqida ma'lumot ber.";
      sendAiQuery(prompt);
      return;
    }
    const q = state.filteredQuestions[state.currentIndex];
    const prompt = currentLang === 'ru'
      ? `Объясни правильный ответ и шариатский далиль к этому вопросу по стандарту ${q.standard_code}.`
      : currentLang === 'ar'
      ? `اشرح الإجابة الصحيحة والدليل الشرعي لهذا السؤال في المعيار رقم ${q.standard_code}.`
      : currentLang === 'en'
      ? `Explain the correct answer and Shariah basis for this question under Standard ${q.standard_code}.`
      : `Ushbu ${q.standard_code}-standartga oid savolning to'g'ri javobi va shariat dalilini tushuntirib ber.`;
    sendAiQuery(prompt);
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
      const p = currentLang === 'ru'
        ? `В чем суть стандарта AAOIFI №${q.standard_code} ("${q.standard_title}")?`
        : currentLang === 'ar'
        ? `ما جوهر المعيار الشرعي رقم ${q.standard_code} ("${q.standard_title}")؟`
        : currentLang === 'en'
        ? `What is the core ruling of AAOIFI Standard No. ${q.standard_code} ("${q.standard_title}")?`
        : `AAOIFI ${q.standard_code}-standart ("${q.standard_title}") ning mohiyati nima?`;
      sendAiQuery(p);
    } else {
      const p = currentLang === 'ru'
        ? "Расскажи об основных контрактах AAOIFI: мурабаха, иджара, салям, истисна, мушарака."
        : currentLang === 'ar'
        ? "اشرح أهم العقود في معايير أيوفي: المرابحة، الإجارة، السلم، الاستصناع، المشاركة."
        : currentLang === 'en'
        ? "Summarize the main AAOIFI contracts: Murabahah, Ijarah, Salam, Istisna'a, Musharakah."
        : "AAOIFI asosiy standartlari haqida so'zlab ber.";
      sendAiQuery(p);
    }
  });

  chipExplainDiff.addEventListener("click", () => {
    const p = currentLang === 'ru'
      ? "В чем разница между риба (ростовщичество) и гарар (неопределенность) в исламских финансах?"
      : currentLang === 'ar'
      ? "ما الفرق بين الربا والغرر في المعاملات المالية الإسلامية؟"
      : currentLang === 'en'
      ? "What is the difference between Riba and Gharar in Islamic finance?"
      : "G'arar va Ribo farqi nima?";
    sendAiQuery(p);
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
    renderGlossaryVocab(vocabSearch ? vocabSearch.value.trim() : "");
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
    renderGlossaryVocab(vocabSearch ? vocabSearch.value.trim() : "");
  });
  document.getElementById("card-mock-exam").addEventListener("click", () => {
    switchTab("exam");
    renderMocks();
  });
  document.getElementById("card-error-bank").addEventListener("click", () => {
    const wrongKeys = Object.keys(state.userAnswers).filter(id => {
      const q = allQuestions.find(x => x.id == id);
      return q && q.correct_option && state.userAnswers[id] !== q.correct_option;
    });
    const wrongQuestions = allQuestions.filter(q => wrongKeys.includes(String(q.id)));
    if (wrongQuestions.length > 0) {
      startQuiz(null, wrongQuestions);
    } else {
      alert(T().errorBankEmpty);
    }
  });

  document.getElementById("card-exam-dates").addEventListener("click", () => {
    const t = T();
    let msg = t.examDatesHeader;
    examDates.forEach(d => {
      msg += `• ${d.title}: ${d.exam_date} (${t.regDeadlineLabel}: ${d.registration_deadline})\n`;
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
