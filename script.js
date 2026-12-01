/* =========================================================
   Over a Cup of Tea: site script
   - Lessons and quizzes live in the LESSONS and QUIZZES arrays below.
     Add a new lesson or question by copying an existing one.
   - Arabic translations live in the AR object.
   ========================================================= */

/* ---------------- LESSONS ---------------- */
const LESSONS = [
  {
    title: "Greetings & Introductions",
    level: "Beginner", topic: "Speaking", minutes: 5,
    summary: "Say hello, introduce yourself, and ask simple questions politely.",
    points: [
      "Formal: “Good morning. Nice to meet you.”",
      "Informal: “Hi! How's it going?”",
      "Introduce yourself: “My name is… I'm from… I work as…”",
      "Ask back: “And you?” / “What about you?”"
    ],
    examples: [
      "A: Hi, I'm Layla. Nice to meet you.  B: Nice to meet you too! I'm Omar.",
      "A: Where are you from?  B: I'm from Riyadh. And you?"
    ],
    tip: "Smile and repeat the other person's name: “Nice to meet you, Omar.” It helps you remember it and sounds friendly.",
    ar: "تعلّم كيف تُلقي التحية وتعرّف بنفسك بطريقة رسمية وغير رسمية."
  },
  {
    title: "Present Simple for Daily Routines",
    level: "Beginner", topic: "Grammar", minutes: 7,
    summary: "Talk about habits and routines, and don't forget the -s!",
    points: [
      "Use the present simple for habits: “I drink tea every morning.”",
      "Add -s / -es with he, she, it: “She works.” “He watches TV.”",
      "Negatives: don't / doesn't + verb: “He doesn't like coffee.”",
      "Questions: Do / Does + subject + verb: “Does she live here?”"
    ],
    examples: [
      "I wake up at 7 and I have tea with breakfast.",
      "My brother goes to work by bus. He doesn't drive."
    ],
    tip: "The most common mistake: “He go” ✗ → “He goes” ✓. Say five sentences about a friend's day and listen for the -s.",
    ar: "يُستخدم المضارع البسيط للعادات اليومية. تذكّر إضافة ‎-s‎ مع he / she / it."
  },
  {
    title: "Ordering at a Café",
    level: "Beginner", topic: "Vocabulary", minutes: 5,
    summary: "Useful phrases to order drinks and food with confidence.",
    points: [
      "“Can I have a cup of tea, please?”",
      "“I'd like a latte with oat milk.”",
      "“For here or to take away?” — “For here, please.”",
      "“Could I get the bill, please?”"
    ],
    examples: [
      "Barista: What can I get you?  You: Could I have a green tea and a croissant, please?",
      "You: How much is that?  Barista: That's £6.50."
    ],
    tip: "“Could I…” and “I'd like…” sound more polite than “I want…”.",
    ar: "عبارات مهذّبة لطلب المشروبات والطعام في المقهى."
  },
  {
    title: "Present Perfect vs Past Simple",
    level: "Intermediate", topic: "Grammar", minutes: 8,
    summary: "“I have been” or “I went”? Finally understand the difference.",
    points: [
      "Past simple = finished time: “I visited London in 2022.”",
      "Present perfect = life experience / no specific time: “I've visited London.”",
      "Present perfect with for / since: “I've lived here for three years.”",
      "Words like yesterday, last week, ago → past simple."
    ],
    examples: [
      "Have you ever tried English breakfast tea? Yes, I tried it last summer.",
      "She's worked here since March."
    ],
    tip: "If you say WHEN it happened, use the past simple. If the time isn't important, use the present perfect.",
    ar: "الفرق بين المضارع التام والماضي البسيط: إذا ذكرت وقتًا محددًا فاستخدم الماضي البسيط."
  },
  {
    title: "Tea-time Idioms",
    level: "Intermediate", topic: "Vocabulary", minutes: 6,
    summary: "Sound more natural with these charming tea-related expressions.",
    points: [
      "“Not my cup of tea” = not something I like.",
      "“A storm in a teacup” = a big fuss about something small.",
      "“Spill the tea” = share the gossip (informal).",
      "“Not for all the tea in China” = not for anything!"
    ],
    examples: [
      "Horror films aren't really my cup of tea.",
      "Don't worry about the argument. It was just a storm in a teacup."
    ],
    tip: "Learn idioms in full sentences, not alone. Try using one in conversation this week!",
    ar: "تعابير إنجليزية مشهورة مرتبطة بالشاي لتبدو أكثر طلاقة."
  },
  {
    title: "Small Talk Like a Native",
    level: "Intermediate", topic: "Speaking", minutes: 6,
    summary: "Keep conversations going with easy openers and follow-up questions.",
    points: [
      "Safe topics: weather, weekend plans, food, travel, work.",
      "Use open questions: “What did you get up to at the weekend?”",
      "Show interest: “Oh really? How was it?”",
      "Exit politely: “Anyway, it was lovely chatting with you!”"
    ],
    examples: [
      "A: Lovely weather today, isn't it?  B: It is! Perfect for a walk.",
      "A: Any plans for the weekend?  B: Nothing big, just relaxing. You?"
    ],
    tip: "The secret of small talk: answer + add one detail + ask a question back.",
    ar: "كيف تبدأ حديثًا قصيرًا وتحافظ عليه بأسئلة متابعة."
  },
  {
    title: "Writing Professional Emails",
    level: "Business", topic: "Writing", minutes: 8,
    summary: "Clear, polite email structure for work, from greeting to sign-off.",
    points: [
      "Greeting: “Dear Ms Ahmed,” / “Hi Sara,”",
      "Purpose first: “I'm writing to follow up on…”",
      "Polite requests: “Could you please send…?” / “I'd appreciate it if…”",
      "Close: “Please let me know if you have any questions. Best regards,”"
    ],
    examples: [
      "I'm writing to confirm our meeting on Tuesday at 10 a.m.",
      "Please find the report attached. I look forward to hearing from you."
    ],
    tip: "Keep paragraphs to 2–3 lines. Busy readers scan, they don't read.",
    ar: "هيكل البريد الإلكتروني المهني: التحية، الهدف، الطلب، والختام."
  },
  {
    title: "Leading a Meeting",
    level: "Business", topic: "Speaking", minutes: 7,
    summary: "Phrases to open, manage and close a meeting in English.",
    points: [
      "Open: “Thanks for coming. Let's get started.”",
      "Agenda: “Today we're going to cover three points.”",
      "Manage: “Let's come back to that later.” / “Sara, what do you think?”",
      "Close: “To sum up… The next steps are…”"
    ],
    examples: [
      "Shall we move on to the next item?",
      "Just to clarify, are you saying the deadline has changed?"
    ],
    tip: "Signpost language (“firstly”, “moving on”, “to sum up”) makes you sound organised and confident.",
    ar: "عبارات لافتتاح الاجتماع وإدارته وإنهائه باللغة الإنجليزية."
  },
  {
    title: "IELTS Speaking Part 2: The Long Turn",
    level: "Exam", topic: "Speaking", minutes: 9,
    summary: "How to plan and speak for 2 minutes without running out of ideas.",
    points: [
      "You get 1 minute to plan: write keywords, not sentences.",
      "Use the cue card bullets as your structure.",
      "Add a story or personal example to fill time naturally.",
      "Finish with a feeling: “Looking back, it was one of the best days of my life.”"
    ],
    examples: [
      "I'd like to talk about a café I really enjoy visiting…",
      "What I love most about it is… Another reason is…"
    ],
    tip: "Practise with a timer on your phone. Two minutes is longer than you think!",
    ar: "استراتيجية للتحدث لمدة دقيقتين في الجزء الثاني من اختبار آيلتس."
  },
  {
    title: "IELTS Writing Task 2 Structure",
    level: "Exam", topic: "Writing", minutes: 10,
    summary: "A simple 4-paragraph plan for a band-7 opinion essay.",
    points: [
      "Introduction: paraphrase the question + give your opinion.",
      "Body 1: first main reason + explanation + example.",
      "Body 2: second main reason + explanation + example.",
      "Conclusion: restate your opinion in new words."
    ],
    examples: [
      "It is often argued that… In my view, …",
      "Firstly, … For instance, … As a result, …"
    ],
    tip: "Spend 5 minutes planning. A clear plan is the fastest way to a higher band score.",
    ar: "خطة من أربع فقرات لمقال الرأي في مهمة الكتابة الثانية."
  }
];

/* ---------------- QUIZZES ---------------- */
const QUIZZES = [
  {
    id: "beginner", name: "Beginner Grammar", ar: "قواعد للمبتدئين",
    questions: [
      { q: "She ___ tea every morning.", options: ["drink", "drinks", "drinking", "is drink"], a: 1, why: "With he/she/it in the present simple, add -s: she drinks." },
      { q: "___ you like milk in your tea?", options: ["Does", "Are", "Do", "Is"], a: 2, why: "Use “Do” with I/you/we/they: Do you like…?" },
      { q: "There ___ two cups on the table.", options: ["is", "are", "be", "am"], a: 1, why: "Plural nouns (two cups) take “are”." },
      { q: "I'm ___ engineer.", options: ["a", "an", "the", "—"], a: 1, why: "Use “an” before a vowel sound: an engineer." },
      { q: "He ___ like coffee.", options: ["don't", "not", "doesn't", "isn't"], a: 2, why: "Negative with he/she/it: doesn't + verb." }
    ]
  },
  {
    id: "intermediate", name: "Intermediate", ar: "المستوى المتوسط",
    questions: [
      { q: "I ___ in this city since 2019.", options: ["live", "lived", "have lived", "am living"], a: 2, why: "“Since + point in time” → present perfect: have lived." },
      { q: "If I ___ more time, I would travel more.", options: ["have", "had", "will have", "would have"], a: 1, why: "Second conditional: If + past simple, would + verb." },
      { q: "“Not my cup of tea” means…", options: ["I'm thirsty", "I don't really like it", "It's too hot", "It belongs to me"], a: 1, why: "It's an idiom meaning something isn't to your taste." },
      { q: "She's interested ___ learning Spanish.", options: ["on", "at", "in", "for"], a: 2, why: "The adjective “interested” is followed by “in”." },
      { q: "We ___ dinner when the phone rang.", options: ["had", "were having", "have had", "are having"], a: 1, why: "Past continuous for an action in progress, interrupted by the past simple." }
    ]
  },
  {
    id: "business", name: "Business English", ar: "الإنجليزية للأعمال",
    questions: [
      { q: "Which is the most professional email opening?", options: ["Hey!", "Yo team", "Dear Mr Khan,", "Whats up"], a: 2, why: "“Dear + title + surname” is the safe, formal choice." },
      { q: "“Please find the report ___.”", options: ["attach", "attached", "attaching", "attachment"], a: 1, why: "The fixed phrase is “Please find … attached.”" },
      { q: "A deadline is…", options: ["a type of meeting", "the latest time something must be done", "a cancelled project", "a contract"], a: 1, why: "A deadline is the time by which work must be finished." },
      { q: "“Let's ___ this to next week's meeting.”", options: ["postpone", "push back", "carry over", "All of these"], a: 3, why: "All three are natural ways to delay a topic." },
      { q: "Choose the polite request:", options: ["Send me the file.", "I want the file now.", "Could you send me the file, please?", "File, please."], a: 2, why: "“Could you…, please?” is polite and professional." }
    ]
  },
  {
    id: "exam", name: "IELTS / TOEFL", ar: "آيلتس / توفل",
    questions: [
      { q: "Best paraphrase of “Many people think…”", options: ["Many people think…", "It is widely believed that…", "People thinks…", "Lots thinking…"], a: 1, why: "Examiners reward paraphrasing; “It is widely believed that” is formal and accurate." },
      { q: "Which linker shows contrast?", options: ["Furthermore", "Therefore", "However", "For example"], a: 2, why: "“However” introduces a contrasting idea." },
      { q: "In IELTS Speaking Part 2, you speak for up to…", options: ["30 seconds", "1 minute", "2 minutes", "5 minutes"], a: 2, why: "You have 1 minute to prepare and speak for 1–2 minutes." },
      { q: "IELTS Writing Task 2 should be at least…", options: ["150 words", "200 words", "250 words", "400 words"], a: 2, why: "Task 2 requires at least 250 words." },
      { q: "Choose the most academic word: “a ___ increase”", options: ["big", "huge", "significant", "really large"], a: 2, why: "“Significant” is precise, formal vocabulary for academic writing." }
    ]
  }
];

/* ---------------- ARABIC TRANSLATIONS ---------------- */
const AR = {
  "brand": "على فنجان شاي",
  "nav.courses": "الدورات",
  "nav.lessons": "دروس مجانية",
  "nav.quiz": "اختبارات",
  "nav.pricing": "الأسعار",
  "nav.about": "من أنا",
  "nav.cta": "حصة تجريبية",
  "hero.eyebrow": "دروس إنجليزية أونلاين · جميع المستويات",
  "hero.title": "تعلّم الإنجليزية، محادثة دافئة تلو الأخرى.",
  "hero.lead": "دروس مريحة وودودة تشبه الحديث مع صديق على فنجان شاي. اكتسب الثقة في حياتك اليومية أو عملك أو اختبارات آيلتس وتوفل.",
  "hero.cta1": "احجز حصتك التجريبية المجانية",
  "hero.cta2": "جرّب درسًا مجانيًا",
  "hero.p1": "دروس فردية ومجموعات صغيرة",
  "hero.p2": "من المبتدئ إلى المتقدم",
  "hero.p3": "مواعيد مرنة أونلاين",
  "courses.eyebrow": "اختر ما يناسبك",
  "courses.title": "دورة لكل متعلّم",
  "courses.sub": "مهما كان مستواك أو هدفك، تُصمَّم الدروس من أجلك.",
  "c1.title": "الإنجليزية للمبتدئين",
  "c1.text": "ابدأ من الصفر بإنجليزية يومية بسيطة: التحيات، الأرقام، التسوق، والتحدث عن نفسك.",
  "c2.title": "الطلاقة والمحادثة",
  "c2.text": "تحدّث بثقة وبشكل طبيعي. محادثات حقيقية، تعابير، نطق، وتصحيح الأخطاء الشائعة.",
  "c3.title": "الإنجليزية للأعمال",
  "c3.text": "رسائل البريد، الاجتماعات، العروض التقديمية، ومقابلات العمل: الإنجليزية التي تحتاجها لتطوير مسيرتك.",
  "c4.title": "التحضير لآيلتس وتوفل",
  "c4.text": "استراتيجيات واضحة للمهارات الأربع، واختبارات محادثة تجريبية، وملاحظات مفصّلة على كتابتك.",
  "s1.title": "احجز حصة تجريبية مجانية",
  "s1.text": "دردشة مريحة لمدة ٢٥ دقيقة لنتعارف ونحدد مستواك.",
  "s2.title": "احصل على خطتك الشخصية",
  "s2.text": "نضع أهدافًا واضحة ونختار الدروس الفردية أو الجماعية المناسبة لك.",
  "s3.title": "تعلّم وتقدّم",
  "s3.text": "دروس أسبوعية أونلاين وواجبات وتقدّم تشعر به.",
  "lessons.eyebrow": "مكتبة الدروس المجانية",
  "lessons.title": "اسكب فنجانك وابدأ التعلّم",
  "lessons.sub": "دروس قصيرة يمكنك قراءتها في أي وقت. صنّفها حسب المستوى والمهارة.",
  "lessons.empty": "لا توجد دروس مطابقة بعد. جرّب تصنيفًا آخر.",
  "f.all": "كل المستويات",
  "f.beginner": "مبتدئ",
  "f.intermediate": "متوسط",
  "f.business": "أعمال",
  "f.exam": "آيلتس/توفل",
  "f.allTopics": "كل المهارات",
  "f.grammar": "القواعد",
  "f.vocab": "المفردات",
  "f.speaking": "المحادثة",
  "f.writing": "الكتابة",
  "quiz.eyebrow": "اختبر نفسك",
  "quiz.title": "اختبارات سريعة ونتيجة فورية",
  "quiz.sub": "اختر اختبارًا، أجب عن ٥ أسئلة، واعرف ما الذي تحتاج إلى التدرّب عليه.",
  "pricing.eyebrow": "أسعار بسيطة",
  "pricing.title": "اختر خطة دروسك",
  "pricing.sub": "جميع الدروس أونلاين. درسك الأول مجاني دائمًا.",
  "pr1.title": "حصة تجريبية",
  "pr1.note": "٢٥ دقيقة · مرة واحدة",
  "pr1.l1": "تعرّف على معلمك",
  "pr1.l2": "تحديد المستوى",
  "pr1.l3": "خطة تعلّم شخصية",
  "pr.cta1": "احجز الحصة المجانية",
  "pr.popular": "الأكثر طلبًا",
  "pr2.title": "دروس فردية",
  "pr2.per": "/ للدرس",
  "pr2.note": "٥٠ دقيقة · أو ٨ دروس بـ ١٨٠$",
  "pr2.l1": "دروس مبنية على أهدافك",
  "pr2.l2": "مواعيد مرنة",
  "pr2.l3": "واجبات وملاحظات مكتوبة",
  "pr2.l4": "تشمل الأعمال والتحضير للاختبارات",
  "pr.cta2": "ابدأ الدروس الفردية",
  "pr3.title": "مجموعة صغيرة",
  "pr3.per": "/ شهريًا",
  "pr3.note": "٨ حصص · ٣–٦ متعلمين",
  "pr3.l1": "تدريب كثير على المحادثة",
  "pr3.l2": "مجموعات حسب المستوى",
  "pr3.l3": "زملاء ودودون ومشجّعون",
  "pr.cta3": "انضم إلى مجموعة",
  "about.eyebrow": "تعرّف على معلّمك",
  "about.title": "مرحبًا، أنا [اسمك] ☕",
  "about.p1": "[اكتب هنا تعريفًا قصيرًا ودافئًا: من أين أنت، ومنذ متى تدرّس الإنجليزية، ولماذا تحب التدريس.]",
  "about.p2": "دروسي هادئة وصبورة. الأخطاء مرحّب بها هنا، فهي طريقنا للتعلّم. سنبني لغتك الإنجليزية خطوة بخطوة وبالسرعة التي تناسبك.",
  "about.c1": "[شهادتك في التدريس، مثل CELTA / TEFL]",
  "about.c2": "[عدد سنوات الخبرة] في تدريس الكبار أونلاين",
  "about.c3": "أتحدث الإنجليزية والعربية",
  "faq.title": "أسئلة على فنجان شاي",
  "q1.q": "أنا مبتدئ تمامًا. هل يمكنني الانضمام؟",
  "q1.a": "بالتأكيد! دروس المبتدئين تبدأ من الأساسيات، والنسخة العربية من الموقع موجودة لمساعدتك.",
  "q2.q": "كيف تتم الدروس أونلاين؟",
  "q2.a": "تتم الدروس عبر مكالمة فيديو (Zoom أو Google Meet). كل ما تحتاجه هاتف أو حاسوب بكاميرا واتصال إنترنت مستقر.",
  "q3.q": "ماذا يحدث في الحصة التجريبية؟",
  "q3.a": "نتحدث لمدة ٢٥ دقيقة تقريبًا، نحدد مستواك، نناقش أهدافك، ونقترح أفضل خطة لك. بدون دفع وبدون أي التزام.",
  "q4.q": "هل يمكنني إلغاء درس أو تغيير موعده؟",
  "q4.a": "نعم. فقط أخبرني قبل الدرس بـ ٢٤ ساعة على الأقل وسنجد موعدًا جديدًا.",
  "book.eyebrow": "فنجانك الأول علينا",
  "book.title": "احجز حصتك التجريبية المجانية",
  "book.sub": "أخبرني قليلًا عن نفسك وسأرد خلال ٢٤ ساعة لنتفق على موعد يناسبك.",
  "book.k1": "✓ مجانية، ٢٥ دقيقة",
  "book.k2": "✓ لا حاجة لبيانات دفع",
  "book.k3": "✓ أونلاين، من أي مكان",
  "form.name": "الاسم الكامل",
  "form.email": "البريد الإلكتروني",
  "form.level": "مستواك في الإنجليزية",
  "form.choose": "اختر…",
  "form.lv1": "مبتدئ",
  "form.lv2": "متوسط",
  "form.lv3": "متقدم",
  "form.lv4": "لست متأكدًا",
  "form.goal": "هدفك الرئيسي",
  "form.g1": "الإنجليزية اليومية",
  "form.g2": "طلاقة المحادثة",
  "form.g3": "الإنجليزية للأعمال",
  "form.g4": "آيلتس / توفل",
  "form.format": "نوع الدرس",
  "form.f1": "فردي",
  "form.f2": "مجموعة صغيرة",
  "form.time": "الأيام والأوقات المفضلة (مع منطقتك الزمنية)",
  "form.timePh": "مثال: مساء أيام الأسبوع، GMT+3",
  "form.msg": "هل هناك شيء آخر؟ (اختياري)",
  "form.error": "يرجى إدخال اسمك وبريد إلكتروني صحيح ومستواك وهدفك.",
  "form.submit": "اطلب حصتي التجريبية المجانية",
  "form.okTitle": "شكرًا لك! تم استلام طلبك.",
  "form.okText": "سأتواصل معك خلال ٢٤ ساعة لترتيب درسك المجاني. إلى اللقاء قريبًا!",
  "footer.tag": "دروس إنجليزية ودودة أونلاين لجميع المستويات.",
  /* dynamic UI strings */
  "ui.read": "اقرأ الدرس ←",
  "ui.min": "دقائق",
  "ui.check": "التالي",
  "ui.finish": "عرض النتيجة",
  "ui.question": "سؤال",
  "ui.of": "من",
  "ui.retry": "أعد المحاولة",
  "ui.book": "احجز حصة مجانية",
  "ui.great": "ممتاز! أنت جاهز للمستوى التالي.",
  "ui.good": "عمل جيد! بعض المراجعة وستتقن هذا.",
  "ui.keep": "بداية جيدة. الحصة التجريبية المجانية ستساعدك على التقدّم بسرعة.",
  "ui.lessonCta": "تريد التدرّب على هذا مع معلّم؟",
  "Beginner": "مبتدئ", "Intermediate": "متوسط", "Business": "أعمال", "Exam": "آيلتس/توفل",
  "Grammar": "القواعد", "Vocabulary": "المفردات", "Speaking": "المحادثة", "Writing": "الكتابة"
};

const EN_UI = {
  "ui.read": "Read lesson →",
  "ui.min": "min",
  "ui.check": "Next",
  "ui.finish": "See my score",
  "ui.question": "Question",
  "ui.of": "of",
  "ui.retry": "Try again",
  "ui.book": "Book a free lesson",
  "ui.great": "Excellent! You're ready for the next level.",
  "ui.good": "Good work! A little more practice and you'll master this.",
  "ui.keep": "A good start. A free trial lesson will help you improve quickly.",
  "ui.lessonCta": "Want to practise this with a teacher?",
  "Exam": "IELTS/TOEFL"
};

/* ---------------- i18n ---------------- */
let lang = localStorage.getItem("lang") || "en";
const EN = {}; // filled from the page's original English text

function t(key) {
  if (lang === "ar" && AR[key]) return AR[key];
  return EN_UI[key] || EN[key] || key;
}

function captureEnglish() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    if (!(k in EN)) EN[k] = el.innerHTML;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    EN[el.dataset.i18nPh] = el.getAttribute("placeholder");
  });
}

function applyLanguage() {
  const ar = lang === "ar";
  document.documentElement.lang = ar ? "ar" : "en";
  document.documentElement.dir = ar ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    el.innerHTML = ar && AR[k] ? AR[k] : EN[k];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const k = el.dataset.i18nPh;
    el.setAttribute("placeholder", ar && AR[k] ? AR[k] : EN[k]);
  });
  document.getElementById("langToggle").textContent = ar ? "English" : "العربية";
  renderLessons();
  renderQuizTabs();
  renderQuestion();
}

/* ---------------- LESSON LIBRARY ---------------- */
let levelFilter = "all", topicFilter = "all";

function renderLessons() {
  const grid = document.getElementById("lessonGrid");
  const list = LESSONS.filter(l =>
    (levelFilter === "all" || l.level === levelFilter) &&
    (topicFilter === "all" || l.topic === topicFilter));
  grid.innerHTML = list.map(l => `
    <button class="lesson-card" data-idx="${LESSONS.indexOf(l)}">
      <span class="lesson-meta">
        <span class="tag level">${t(l.level)}</span>
        <span class="tag">${t(l.topic)}</span>
        <span class="tag">${l.minutes} ${t("ui.min")}</span>
      </span>
      <h3>${l.title}</h3>
      <p>${lang === "ar" ? l.ar : l.summary}</p>
      <span class="read">${t("ui.read")}</span>
    </button>`).join("");
  document.getElementById("emptyNote").hidden = list.length > 0;
}

function setupFilters() {
  document.getElementById("levelFilters").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    levelFilter = b.dataset.level;
    e.currentTarget.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === b));
    renderLessons();
  });
  document.getElementById("topicFilters").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    topicFilter = b.dataset.topic;
    e.currentTarget.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === b));
    renderLessons();
  });
  document.getElementById("lessonGrid").addEventListener("click", e => {
    const card = e.target.closest(".lesson-card");
    if (card) openLesson(LESSONS[card.dataset.idx]);
  });
}

const modal = document.getElementById("lessonModal");
let lastFocus = null;

function openLesson(l) {
  lastFocus = document.activeElement;
  document.getElementById("modalContent").innerHTML = `
    <div class="lesson-meta">
      <span class="tag level">${l.level === "Exam" ? "IELTS/TOEFL" : l.level}</span>
      <span class="tag">${l.topic}</span>
      <span class="tag">${l.minutes} min</span>
    </div>
    <h2 id="modalTitle">${l.title}</h2>
    <p>${l.summary}</p>
    <p class="ar-note">${l.ar}</p>
    <h4>Key points</h4>
    <ul>${l.points.map(p => `<li>${p}</li>`).join("")}</ul>
    <h4>Examples</h4>
    ${l.examples.map(x => `<p class="example">${x}</p>`).join("")}
    <div class="tip"><strong>☕ Teacher's tip:</strong> ${l.tip}</div>
    <div class="modal-cta">
      <p><strong>${t("ui.lessonCta")}</strong></p>
      <a href="#book" class="btn btn-primary" data-close style="margin-top:.6rem">${t("ui.book")}</a>
    </div>`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

modal.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

/* ---------------- QUIZ ---------------- */
let quizIdx = 0, qIdx = 0, score = 0, answered = false;

function renderQuizTabs() {
  document.getElementById("quizTabs").innerHTML = QUIZZES.map((qz, i) =>
    `<button class="quiz-tab ${i === quizIdx ? "active" : ""}" data-i="${i}">${lang === "ar" ? qz.ar : qz.name}</button>`
  ).join("");
}

function startQuiz(i) {
  quizIdx = i; qIdx = 0; score = 0; answered = false;
  renderQuizTabs(); renderQuestion();
}

function renderQuestion() {
  const body = document.getElementById("quizBody");
  const quiz = QUIZZES[quizIdx];
  const total = quiz.questions.length;

  if (qIdx >= total) {
    const pct = score / total;
    const msg = pct >= 0.8 ? t("ui.great") : pct >= 0.5 ? t("ui.good") : t("ui.keep");
    body.innerHTML = `
      <div class="quiz-result">
        <div class="score">${score} / ${total}</div>
        <p>${msg}</p>
        <button class="btn btn-ghost" id="retryQuiz">${t("ui.retry")}</button>
        <a href="#book" class="btn btn-primary">${t("ui.book")}</a>
      </div>`;
    document.getElementById("retryQuiz").onclick = () => startQuiz(quizIdx);
    return;
  }

  const item = quiz.questions[qIdx];
  body.innerHTML = `
    <div class="quiz-progress"><span style="width:${(qIdx / total) * 100}%"></span></div>
    <p class="quiz-count">${t("ui.question")} ${qIdx + 1} ${t("ui.of")} ${total}</p>
    <p class="quiz-q">${item.q}</p>
    <div class="options">
      ${item.options.map((o, i) => `<button class="option" data-i="${i}">${o}</button>`).join("")}
    </div>
    <div id="explainArea"></div>`;
  answered = false;
}

function setupQuiz() {
  document.getElementById("quizTabs").addEventListener("click", e => {
    const b = e.target.closest(".quiz-tab");
    if (b) startQuiz(+b.dataset.i);
  });
  document.getElementById("quizBody").addEventListener("click", e => {
    const opt = e.target.closest(".option");
    if (opt && !answered) {
      answered = true;
      const item = QUIZZES[quizIdx].questions[qIdx];
      const chosen = +opt.dataset.i;
      const buttons = document.querySelectorAll(".option");
      buttons.forEach(b => b.disabled = true);
      buttons[item.a].classList.add("correct");
      if (chosen === item.a) score++;
      else opt.classList.add("wrong");
      const last = qIdx === QUIZZES[quizIdx].questions.length - 1;
      document.getElementById("explainArea").innerHTML = `
        <p class="explain">${chosen === item.a ? "✅ Correct! " : "❌ Not quite. "}${item.why}</p>
        <div class="quiz-actions"><button class="btn btn-primary" id="nextQ">${last ? t("ui.finish") : t("ui.check")}</button></div>`;
      document.getElementById("nextQ").focus();
    }
    if (e.target.id === "nextQ") { qIdx++; renderQuestion(); }
  });
}

/* ---------------- BOOKING FORM ---------------- */
function setupForm() {
  const form = document.getElementById("bookForm");
  const err = document.getElementById("formError");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const required = ["name", "email", "level", "goal"].map(id => document.getElementById(id));
    let ok = true;
    required.forEach(f => {
      const valid = f.id === "email" ? /^\S+@\S+\.\S+$/.test(f.value.trim()) : f.value.trim() !== "";
      f.classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    err.hidden = ok;
    if (!ok) return;

    const endpoint = form.dataset.endpoint;
    if (endpoint) {
      try {
        await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      } catch (_) { /* still show the thank-you message */ }
    }
    [...form.children].forEach(c => { if (c.id !== "formSuccess") c.hidden = true; });
    document.getElementById("formSuccess").hidden = false;
  });
}

/* ---------------- NAV ---------------- */
function setupNav() {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", e => {
    if (e.target.closest("a")) links.classList.remove("open");
  });
  document.getElementById("langToggle").addEventListener("click", () => {
    lang = lang === "en" ? "ar" : "en";
    localStorage.setItem("lang", lang);
    applyLanguage();
  });
}

/* ---------------- INIT ---------------- */
document.getElementById("year").textContent = new Date().getFullYear();
captureEnglish();
setupFilters();
setupQuiz();
setupForm();
setupNav();
applyLanguage();
