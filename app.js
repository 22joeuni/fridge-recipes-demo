/* =========================================================
   ثلاجتي — ديمو تجريبي
   تطبيق وصفات بسيط: تكتب اللي عندك، يطلعلك ٣ وصفات.
   البيانات محلية بالكامل — مفيش أي اتصال بأي API هنا.
   ========================================================= */

/* ---------- قائمة المكونات الشائعة (للاقتراحات) ---------- */
const MASTER = [
  "بيض", "طماطم", "بصل", "ثوم", "جبنة", "عيش", "بطاطس", "مكرونة",
  "أرز", "فلفل", "خيار", "ليمون", "لبن", "عدس", "جزر", "تونة",
  "أفوكادو", "زيت", "زبدة", "دقيق", "كوسة", "فول", "حمص", "طحينة",
  "شعرية", "سمن", "كمون", "ملح"
];

/* ---------- مرادفات: أي كلمة في العمود الشمال بتتحول للاسم الأساسي ---------- */
const ALIASES = {
  "خبز": "عيش", "توست": "عيش", "عيش بلدي": "عيش", "عيش فينو": "عيش",
  "بندورة": "طماطم", "طماطيس": "طماطم",
  "جبن": "جبنة", "جبنه": "جبنة", "جبنة بيضاء": "جبنة", "موتزاريلا": "جبنة", "شيدر": "جبنة",
  "حليب": "لبن", "لبن رايب": "لبن",
  "بصلة": "بصل", "بصل اخضر": "بصل",
  "بيضة": "بيض", "بيضات": "بيض",
  "مكرونه": "مكرونة", "معكرونة": "مكرونة", "باستا": "مكرونة", "اسباجيتي": "مكرونة",
  "رز": "أرز", "ارز": "أرز",
  "فليفلة": "فلفل", "فلفل الوان": "فلفل", "فلفل رومي": "فلفل",
  "خياره": "خيار",
  "ليمونه": "ليمون", "لمون": "ليمون",
  "جزر ": "جزر",
  "تونة معلبة": "تونة", "تونه": "تونة",
  "زيت زيتون": "زيت", "زيت عافية": "زيت",
  "زبده": "زبدة", "سمنة": "سمن",
  "طحينه": "طحينة",
  "حمص حب": "حمص", "حمص معلب": "حمص",
  "فول معلب": "فول", "فول مدمس": "فول",
  "كوسه": "كوسة",
  "شعريه": "شعرية",
  "ملح وفلفل": "ملح", "فلفل اسود": "ملح"
};

/* ---------- الوصفات ---------- */
const RECIPES = [
  {
    id: "omelet",
    name: "عجة البيض بالطماطم",
    emoji: "🍳",
    g: ["#FFF0D6", "#FFDFAF"],
    time: 15, servings: 2, heat: "متوسطة",
    heatNote: "متوسطة أول ما تحمّر البصل، وبعدين هادية لما تحط البيض عشان تطلع طريّة مش ناشفة.",
    ingredients: [
      { n: "بيض", q: "3 بيضات" },
      { n: "طماطم", q: "2 حبة متوسطة" },
      { n: "بصل", q: "1 بصلة صغيرة" },
      { n: "زيت", q: "2 ملعقة كبيرة" },
      { n: "ملح", q: "حسب الرغبة" }
    ],
    steps: [
      "قطّع الطماطم والبصل مكعبات صغيرة.",
      "سخّن الزيت في طاسة على نار متوسطة، وقلّب البصل دقيقتين لحد ما يبقى شفاف.",
      "ضيف الطماطم وقلّب 3 دقايق لحد ما الماء الزايد يقل.",
      "اخفق البيض بالملح والفلفل، واصبه فوق الخليط، وغطّي الطاسة 4–5 دقايق على نار هادية.",
      "لما وش العجة يتماسك، اقلبها بحرص أو سيبها زي ما هي، وقدّمها سخنة."
    ],
    tip: "لو الطاسة مش غير لاصقة، خلّي الزيت يغطي القاع كله عشان متلزقش."
  },
  {
    id: "shakshuka",
    name: "شكشوكة بالبيض",
    emoji: "🍅",
    g: ["#FFE3DC", "#FFC4B4"],
    time: 25, servings: 2, heat: "متوسطة",
    heatNote: "متوسطة للصلصة، وهادية جدًا بعد ما تضيف البيض عشان يتسلّق في الصلصة من غير ما ينشف.",
    ingredients: [
      { n: "بيض", q: "4 بيضات" },
      { n: "طماطم", q: "4 حبات" },
      { n: "فلفل", q: "1 حبة" },
      { n: "بصل", q: "1 بصلة" },
      { n: "ثوم", q: "2 فص" },
      { n: "زيت", q: "2 ملعقة كبيرة" }
    ],
    steps: [
      "قطّع البصل والفلفل مكعبات صغيرة، وابشر الطماطم أو قطّعها.",
      "حمّر البصل في الزيت على نار متوسطة 3 دقايق، ضيف الثوم دقيقة واحدة.",
      "ضيف الفلفل ثم الطماطم، وتبّل بالملح والكمون، وسيبها 10 دقايق لحد ما تتسبك.",
      "اعمل حفر صغيرة في الصلصة واكسر البيض فيها.",
      "غطّي الطاسة وخلّيها 5–7 دقايق على نار هادية لحد ما البياض يتماسك والصفر يفضل طري.",
      "رشّ شوية زيت زيتون وقدمها مع العيش."
    ],
    tip: "لو الصلصة نشفت زيادة، ضيف ربع كوب مياه سخنة قبل البيض."
  },
  {
    id: "cheese-toast",
    name: "ساندويتش جبنة مشوي",
    emoji: "🧀",
    g: ["#FFF4CC", "#FFE49B"],
    time: 7, servings: 1, heat: "هادية",
    heatNote: "هادية طول الوقت — الجبنة بتحترق بسرعة لو النار عالية.",
    ingredients: [
      { n: "عيش", q: "2 شريحة" },
      { n: "جبنة", q: "100 جم" },
      { n: "زبدة", q: "1 ملعقة صغيرة" }
    ],
    steps: [
      "ادهن وش الشريحة بالزبدة من برّه.",
      "حط الجبنة بين الشريحتين.",
      "سخّن الطاسة على نار هادية وحط الساندويتش، واتقلّه بحاجة تقيلة شوية.",
      "استنى 3 دقايق لحد ما الوش يبقى ذهبي، اقلبه وكرّر.",
      "قطّعه نصين وسيبه دقيقة قبل ما تاكله عشان الجبنة تهدى."
    ],
    tip: "لو عندك جبنة موتزاريلا أو شيدر مع بعض، الطعم يبقى أقوى."
  },
  {
    id: "pasta-sauce",
    name: "مكرونة بالصلصة",
    emoji: "🍝",
    g: ["#FFE0D2", "#FFBE9F"],
    time: 20, servings: 2, heat: "متوسطة",
    heatNote: "متوسطة للصلصة، ونار عالية لحظة سلق المكرونة.",
    ingredients: [
      { n: "مكرونة", q: "250 جم" },
      { n: "طماطم", q: "3 حبات" },
      { n: "ثوم", q: "3 فص" },
      { n: "زيت", q: "2 ملعقة كبيرة" },
      { n: "ملح", q: "حسب الرغبة" }
    ],
    steps: [
      "اسلق المكرونة في مياه مغلية بالملح حسب الوقت المكتوب على العلبة.",
      "في الوقت ده، سخّن الزيت وحمّر الثوم المفروم على نار هادية لحد ما ريحته تطلع (متسيبهش يصفر).",
      "ضيف الطماطم المبشورة، وملح وشوية سكر، وسيبها 10 دقايق على نار متوسطة.",
      "صفّي المكرونة واحتفظ بنص كوب من مياه السلق.",
      "ضيف المكرونة للصلصة مع شوية من مياه السلق وقلّب دقيقة على النار.",
      "قدمها بسرعة وهي سخنة."
    ],
    tip: "مياه السلق هي السر — النشا اللي فيها بيخلّي الصلصة تلزق في المكرونة."
  },
  {
    id: "salad",
    name: "سلطة بلدي",
    emoji: "🥗",
    g: ["#E9F6E2", "#CBEBBD"],
    time: 10, servings: 2, heat: "بدون نار",
    heatNote: "مفيش طبخ خالص — كل الحكاية تقطيع وتتبيل.",
    ingredients: [
      { n: "طماطم", q: "2 حبة" },
      { n: "خيار", q: "1 حبة" },
      { n: "بصل", q: "1 بصلة صغيرة" },
      { n: "ليمون", q: "1 حبة" }
    ],
    steps: [
      "قطّع الطماطم والخيار مكعبات، والبصل شرائح رفيعة.",
      "انقع البصل في مياه وملح 5 دقايق عشان يخف حدّته، وبعدين صفّيه.",
      "اخلط كله في طبق، وتبّل بعصير الليمون والملح وزيت لو متوفر.",
      "قدّمها على طول عشان متطرّيش."
    ],
    tip: "ضيف شوية نعناع مفروم لو موجود — بتغيّر الطعم كله."
  },
  {
    id: "oven-potato",
    name: "بطاطس بالفرن",
    emoji: "🥔",
    g: ["#FFF1DC", "#FFD9A8"],
    time: 35, servings: 2, heat: "فرن 200°م",
    heatNote: "سخّن الفرن على 200°م قبل ما تدخل، وبعد 20 دقيقة قلّب الصينية.",
    ingredients: [
      { n: "بطاطس", q: "4 حبات" },
      { n: "زيت", q: "3 ملاعق كبيرة" },
      { n: "ملح", q: "حسب الرغبة" },
      { n: "كمون", q: "نصف ملعقة صغيرة" }
    ],
    steps: [
      "سخّن الفرن على 200°م.",
      "قطّع البطاطس أصابع أو ويدجز، واغسلها بمياه باردة وصّفيها كويس.",
      "اخلطها في بولة مع الزيت والملح والكمون لحد ما تتغطى كلها.",
      "افردها في صينية في طبقة واحدة (مش فوق بعض).",
      "دخلها الفرن 30–35 دقيقة، وقلّبها بعد 20 دقيقة.",
      "طلّعها لما تبقى ذهبية من البرّه وطرية من جوّه."
    ],
    tip: "لو عايزها مقرمشة أكتر، سيبها 5 دقايق زيادة على شواية الفرن من فوق."
  },
  {
    id: "french-toast",
    name: "فرنش توست بالجبنة",
    emoji: "🍞",
    g: ["#FFF3E0", "#FFDDB5"],
    time: 12, servings: 2, heat: "متوسطة",
    heatNote: "متوسطة — لو النار عالية العيش يحمرّ من برّه ويفضل سايح من جوّه.",
    ingredients: [
      { n: "عيش", q: "4 شرائح" },
      { n: "بيض", q: "2 بيضة" },
      { n: "لبن", q: "نصف كوب" },
      { n: "جبنة", q: "50 جم" },
      { n: "زبدة", q: "1 ملعقة" }
    ],
    steps: [
      "اخفق البيض مع اللبن والملح في طبق واسع.",
      "حط شريحة جبنة بين كل شريحتين عيش.",
      "اغمس الساندويتش في خليط البيض من الناحيتين بسرعة.",
      "سخّن الزبدة في طاسة على نار متوسطة، وحمّر الساندويتش دقيقتين لكل ناحية.",
      "قدّمه سخن والجبنة سايحة."
    ],
    tip: "متغمسش العيش كتير — ثانية واحدة لكل ناحية كفاية."
  },
  {
    id: "lentil-soup",
    name: "شوربة عدس",
    emoji: "🍲",
    g: ["#FDEBC8", "#F4D28E"],
    time: 30, servings: 3, heat: "متوسطة",
    heatNote: "متوسطة لحد الغليان، وبعدين هادية عشان متغليش على النار.",
    ingredients: [
      { n: "عدس", q: "1 كوب" },
      { n: "بصل", q: "1 بصلة" },
      { n: "جزر", q: "1 حبة" },
      { n: "كمون", q: "نصف ملعقة صغيرة" },
      { n: "زيت", q: "1 ملعقة" }
    ],
    steps: [
      "اغسل العدس كويس (لو عدس أصفر مش محتاج نقع).",
      "حمّر البصل في الزيت على نار متوسطة لحد ما يبقى ذهبي.",
      "ضيف العدس والجزر المقطّع و4 أكواب مياه.",
      "سيبه يغلي، وبعدين هدّي النار وغطّي 20–25 دقيقة لحد ما العدس يستوي.",
      "اضرب الشوربة بالخلاط لو عايزها ناعمة، وتبّل بالكمون والملح.",
      "قدّمها مع عيش محمّص وليمون."
    ],
    tip: "الكمون بيتضاف في الآخر عشان ريحته متطيرش مع الغليان."
  },
  {
    id: "rice-noodles",
    name: "أرز بالشعرية",
    emoji: "🍚",
    g: ["#FFF6DF", "#FFE7AE"],
    time: 25, servings: 3, heat: "متوسطة",
    heatNote: "متوسطة لتحمير الشعرية، وهادية جدًا بعد ما تحط الأرز والمياه.",
    ingredients: [
      { n: "أرز", q: "1 كوب" },
      { n: "شعرية", q: "نصف كوب" },
      { n: "سمن", q: "2 ملعقة كبيرة" },
      { n: "ملح", q: "حسب الرغبة" }
    ],
    steps: [
      "اغسل الأرز وانقعه 15 دقيقة وصّفيه.",
      "سخّن السمن في حلة على نار متوسطة وحمّر الشعرية لحد ما تبقى بنية ذهبية.",
      "ضيف الأرز وقلّب دقيقة عشان ياخد طعم السمن.",
      "ضيف مياه بمقدار مرة ونص من الأرز والملح، وسيبها تغلي.",
      "هدّي النار لأقل درجة، وغطّي 15 دقيقة من غير ما تفتح الغطا.",
      "بعد ما تشيلها من النار، سيبها 5 دقايق وبعدين قلّبها بشوكة."
    ],
    tip: "لو الأرز لسه فيه مياه في الآخر، سيب الغطا مفتوح دقيقتين على نار هادية."
  },
  {
    id: "foul",
    name: "فول بزيت الزيتون",
    emoji: "🫘",
    g: ["#F1EDE3", "#DACFB8"],
    time: 12, servings: 2, heat: "هادية",
    heatNote: "هادية — إحنا بس بنسخّن، مش بنطبخ.",
    ingredients: [
      { n: "فول", q: "علبة (400 جم)" },
      { n: "طماطم", q: "1 حبة" },
      { n: "زيت", q: "2 ملعقة كبيرة" },
      { n: "كمون", q: "نصف ملعقة صغيرة" }
    ],
    steps: [
      "صفّي الفول من مياه العلبة وحطه في طاسة على نار هادية.",
      "هرّسه بالشوكة أو هراسة البطاطس (سيبه فيه شوية حبيبات).",
      "ضيف الطماطم المقطّعة صغير والكمون والملح.",
      "قلّب 5 دقايق لحد ما يسخن ويتجانس.",
      "شيله من النار، وضيف زيت الزيتون فوقه، وقدّمه مع العيش."
    ],
    tip: "لو ناشف، ضيف ملعقتين من مياه الفول أو شوية مياه سخنة."
  },
  {
    id: "tuna-lemon",
    name: "تونة بالليمون",
    emoji: "🐟",
    g: ["#E7F1F6", "#C4DFEC"],
    time: 8, servings: 2, heat: "بدون نار",
    heatNote: "مفيش نار — أسهل حاجة تعملها في البيت.",
    ingredients: [
      { n: "تونة", q: "علبة" },
      { n: "ليمون", q: "1 حبة" },
      { n: "بصل", q: "1 بصلة صغيرة" },
      { n: "زيت", q: "1 ملعقة" }
    ],
    steps: [
      "صفّي التونة من الزيت أو المياه.",
      "قطّع البصل صغير جدًا وانقعه في الليمون 5 دقايق.",
      "اخلط التونة مع البصل والليمون والملح والفلفل.",
      "ضيف ملعقة زيت زيتون لو حابب، وقدمها مع العيش أو في ساندويتش."
    ],
    tip: "شوية كزبرة أو بقدونس مفروم بيخليها حاجة تانية خالص."
  },
  {
    id: "avocado-toast",
    name: "ساندويتش أفوكادو",
    emoji: "🥑",
    g: ["#EAF6DA", "#CDE9B0"],
    time: 6, servings: 1, heat: "بدون نار",
    heatNote: "بدون نار. لو عايز العيش محمّص، دقيقة في التوستر بس.",
    ingredients: [
      { n: "عيش", q: "2 شريحة" },
      { n: "أفوكادو", q: "1 حبة" },
      { n: "ليمون", q: "نصف حبة" },
      { n: "ملح", q: "رشة" }
    ],
    steps: [
      "اهرس الأفوكادو بالشوكة مع عصير الليمون والملح.",
      "حمّص العيش لو حابب.",
      "افرد خليط الأفوكادو على الشريحة، وقدمها على طول."
    ],
    tip: "الليمون مش بس للطعم — بيمنع الأفوكادو إنه يسمرّ."
  },
  {
    id: "hummus",
    name: "حمص بالطحينة",
    emoji: "🥣",
    g: ["#F7EFDC", "#E5D7B6"],
    time: 10, servings: 3, heat: "بدون نار",
    heatNote: "بدون نار. لو عايز الحمص أطري، اسلقه 10 دقايق الأول.",
    ingredients: [
      { n: "حمص", q: "علبة (400 جم)" },
      { n: "طحينة", q: "3 ملاعق كبيرة" },
      { n: "ليمون", q: "1 حبة" },
      { n: "ثوم", q: "1 فص" }
    ],
    steps: [
      "صفّي الحمص واحتفظ بشوية من مياه العلبة.",
      "اخلط الحمص والطحينة والليمون والثوم والملح في الكبة.",
      "ضيف مياه الحمص ملعقة ملعقة لحد ما يوصل للقوام اللي تحبه.",
      "قدمه في طبق، واعمل حفرة صغيرة في النص وضيف زيت زيتون."
    ],
    tip: "قشرة الحمص لو شيلتها، الطحينة تطلع أنعم بكتير."
  },
  {
    id: "fried-zucchini",
    name: "كوسة مقلية",
    emoji: "🥒",
    g: ["#EBF5E4", "#D2E9C2"],
    time: 20, servings: 2, heat: "متوسطة",
    heatNote: "متوسطة للتحمير — النار العالية بتحرق الدقيق قبل ما الكوسة تستوي.",
    ingredients: [
      { n: "كوسة", q: "3 حبات" },
      { n: "دقيق", q: "نصف كوب" },
      { n: "زيت", q: "للتحمير" },
      { n: "ملح", q: "حسب الرغبة" }
    ],
    steps: [
      "قطّع الكوسة شرائح دايرية سمك نص سنتي.",
      "رشّ عليها ملح وسيبها 10 دقايق، وبعدين جفّفها بمنديل (ده أهم خطوة).",
      "غلّفها في الدقيق واتخلص من الزايد.",
      "حمّرها في زيت سخن على نار متوسطة دقيقتين لكل ناحية.",
      "طلّعها على منديل مطبخ عشان الزيت الزايد، وقدمها سخنة."
    ],
    tip: "لو مش عايز تقلي، ادهنها زيت وحطها في الفرن 200°م لـ20 دقيقة."
  },
  {
    id: "cheesy-pasta",
    name: "مكرونة بالجبنة",
    emoji: "🥘",
    g: ["#FFF2D9", "#FFE0AE"],
    time: 18, servings: 2, heat: "هادية",
    heatNote: "هادية للصوص عشان الجبنة متفصلش، ونار عالية لسلق المكرونة.",
    ingredients: [
      { n: "مكرونة", q: "250 جم" },
      { n: "جبنة", q: "150 جم" },
      { n: "لبن", q: "1 كوب" },
      { n: "زبدة", q: "2 ملعقة كبيرة" },
      { n: "دقيق", q: "1 ملعقة كبيرة" }
    ],
    steps: [
      "اسلق المكرونة في مياه مغلية بالملح وصّفيها.",
      "في حلة تانية، سيح الزبدة على نار هادية وضيف الدقيق وقلّب دقيقة.",
      "ضيف اللبن بالتدريج مع التقليب المستمر لحد ما الخليط يتقل.",
      "شيل الحلة من النار وضيف الجبنة المبشورة وقلّب لحد ما تسيح.",
      "ضيف المكرونة وقلّب، وتبّل بالملح والفلفل.",
      "لو عايز وش محمّر، حطها في الفرن على شواية 3 دقايق."
    ],
    tip: "متضيفش الجبنة على نار عالية — بتفصل وتعمل كتل."
  }
];

/* ---------- أدوات مساعدة ---------- */
// صياغة المدة بالعربي: 1 دقيقة / دقيقتين / 7 دقايق / 12 دقيقة
function dur(n) {
  if (n === 1) return "دقيقة";
  if (n === 2) return "دقيقتين";
  if (n >= 3 && n <= 10) return "دقايق";
  return "دقيقة";
}

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

function normalize(raw) {
  let s = (raw || "").trim().toLowerCase();
  s = s.replace(/[\u064B-\u0652\u0640]/g, "");      // تشكيل وتطويل
  s = s.replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
  s = s.replace(/\s+/g, " ");
  if (ALIASES[s]) s = ALIASES[s];
  return s;
}

// الاسم الأساسي اللي هيظهر في الشيبس
function canonical(raw) {
  const n = normalize(raw);
  const hit = MASTER.find((m) => normalize(m) === n);
  if (hit) return hit;
  const aliasHit = Object.keys(ALIASES).find((a) => normalize(a) === n);
  if (aliasHit) return ALIASES[aliasHit];
  return (raw || "").trim();
}

const state = {
  have: [],        // أسماء أساسية
  results: [],     // ids
  fewer: false,
  view: "input"
};

function saveState() {
  try {
    sessionStorage.setItem("fridge.have", JSON.stringify(state.have));
  } catch (e) {}
}
function loadState() {
  try {
    const raw = sessionStorage.getItem("fridge.have");
    if (raw) state.have = JSON.parse(raw) || [];
  } catch (e) {}
}

/* ---------- مطابقة الوصفات ---------- */
function matchInfo(recipe) {
  const have = new Set(state.have.map(normalize));
  const matched = recipe.ingredients.filter((i) => have.has(normalize(i.n)));
  const missing = recipe.ingredients.filter((i) => !have.has(normalize(i.n)));
  return {
    matched: matched.length,
    missing,
    total: recipe.ingredients.length,
    full: missing.length === 0,
    ratio: matched.length / recipe.ingredients.length
  };
}

function pool() {
  let list = RECIPES.slice();
  if (state.fewer) {
    const small = list.filter((r) => r.ingredients.length <= 4);
    if (small.length >= 3) list = small;
    else list = list.slice().sort((a, b) => a.ingredients.length - b.ingredients.length).slice(0, 3);
  }
  return list;
}

function pickResults(excludeIds) {
  const scored = pool().map((r) => {
    const m = matchInfo(r);
    // الأفضل: مكونات أكتر متوفرة، وناقص أقل، ووقت أقل شوية
    const score = m.matched * 10 - m.missing.length * 4 - r.time * 0.05;
    return { r, m, score };
  });

  let best = scored.filter((x) => x.m.matched > 0).sort((a, b) => b.score - a.score);
  if (best.length < 3) {
    const rest = scored
      .filter((x) => x.m.matched === 0)
      .sort((a, b) => a.m.total - b.m.total);
    best = best.concat(rest);
  }
  let ids = best.slice(0, 3).map((x) => x.r.id);

  // زرار النرد: منجيبش نفس التلاتة تاني
  if (excludeIds && excludeIds.length && pool().length > 3) {
    const alt = best.filter((x) => !excludeIds.includes(x.r.id));
    if (alt.length >= 3) ids = alt.slice(0, 3).map((x) => x.r.id);
  }
  return ids;
}

/* ---------- الرسم ---------- */
function renderSuggestions() {
  const input = $("#ing-input");
  const q = normalize(input.value);
  const chosen = new Set(state.have.map(normalize));
  let list = MASTER.filter((m) => !chosen.has(normalize(m)));
  if (q) list = list.filter((m) => normalize(m).includes(q));
  list = list.slice(0, 9);

  const box = $("#suggestions");
  box.innerHTML = "";
  list.forEach((name) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip-s";
    b.textContent = name;
    b.addEventListener("click", () => addIngredient(name));
    box.appendChild(b);
  });
}

function renderSelected() {
  const wrap = $("#selected-wrap");
  const box = $("#selected");
  box.innerHTML = "";
  if (!state.have.length) {
    wrap.hidden = true;
  } else {
    wrap.hidden = false;
    state.have.forEach((name) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = name;
      const x = document.createElement("button");
      x.type = "button";
      x.setAttribute("aria-label", "حذف " + name);
      x.textContent = "×";
      x.addEventListener("click", () => removeIngredient(name));
      chip.appendChild(x);
      box.appendChild(chip);
    });
  }
  $("#go").disabled = state.have.length === 0;
}

function renderResultsChips() {
  const box = $("#results-chips");
  box.innerHTML = "";
  state.have.forEach((name) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = name;
    box.appendChild(chip);
  });
}

function metaPill(text, green) {
  const s = document.createElement("span");
  s.className = "meta" + (green ? " green" : "");
  s.textContent = text;
  return s;
}

function renderCards() {
  const box = $("#cards");
  box.innerHTML = "";
  state.results.forEach((id, idx) => {
    const r = RECIPES.find((x) => x.id === id);
    const m = matchInfo(r);

    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.addEventListener("click", () => openRecipe(id));

    const hero = document.createElement("div");
    hero.className = "card-hero";
    hero.style.background = "linear-gradient(135deg," + r.g[0] + "," + r.g[1] + ")";
    hero.innerHTML = '<span aria-hidden="true">' + r.emoji + '</span>';
    const num = document.createElement("span");
    num.className = "num";
    num.textContent = "وصفة " + (idx + 1);
    hero.appendChild(num);

    const body = document.createElement("div");
    body.className = "card-body";
    const h3 = document.createElement("h3");
    h3.textContent = r.name;
    const meta = document.createElement("div");
    meta.className = "card-meta";
    meta.appendChild(metaPill("⏱ " + r.time + " " + dur(r.time)));
    meta.appendChild(metaPill(r.ingredients.length + " مكونات"));
    meta.appendChild(metaPill(r.heat, m.full));
    const note = document.createElement("p");
    note.className = "card-note";
    if (m.full) note.textContent = "كل المكونات اللي محتاجها موجودة عندك ✓";
    else if (m.matched > 0)
      note.textContent =
        "عندك " + m.matched + " من " + m.total + " · ناقص: " +
        m.missing.map((i) => i.n).join("، ");
    else note.textContent = "محتاج: " + r.ingredients.map((i) => i.n).slice(0, 3).join("، ");

    body.appendChild(h3);
    body.appendChild(meta);
    body.appendChild(note);
    card.appendChild(hero);
    card.appendChild(body);
    box.appendChild(card);
  });

  const fullCount = state.results.filter((id) => matchInfo(RECIPES.find((r) => r.id === id)).full).length;
  $("#results-title").textContent = state.results.length + " وصفات تعملها دلوقتي";
  $("#results-sub").textContent = fullCount
    ? fullCount + " منهم كل مكوناتهم موجودة عندك"
    : "أقرب حاجات للمكونات اللي كتبتها";
}

function renderRecipe(id) {
  const r = RECIPES.find((x) => x.id === id);
  if (!r) return;
  const m = matchInfo(r);
  const body = $("#recipe-body");
  body.innerHTML = "";

  const hero = document.createElement("div");
  hero.className = "recipe-hero";
  hero.style.background = "linear-gradient(135deg," + r.g[0] + "," + r.g[1] + ")";
  hero.textContent = r.emoji;

  const title = document.createElement("h2");
  title.className = "recipe-title";
  title.textContent = r.name;

  const meta = document.createElement("div");
  meta.className = "recipe-meta";
  meta.appendChild(metaPill("⏱ " + r.time + " " + dur(r.time)));
  meta.appendChild(metaPill("👥 " + r.servings + " أفراد"));
  meta.appendChild(metaPill("🔥 " + r.heat, m.full));

  // المكونات
  const ingBlock = document.createElement("div");
  ingBlock.className = "block";
  ingBlock.innerHTML = "<h3>المكونات</h3>";
  const list = document.createElement("div");
  list.className = "ing-list";
  r.ingredients.forEach((i) => {
    const row = document.createElement("div");
    row.className = "ing-row";
    const nameWrap = document.createElement("span");
    nameWrap.textContent = i.n;
    if (m.matched && state.have.map(normalize).includes(normalize(i.n))) {
      const have = document.createElement("span");
      have.className = "have";
      have.textContent = "عندك";
      nameWrap.appendChild(have);
    }
    const q = document.createElement("span");
    q.className = "qty";
    q.textContent = i.q;
    row.appendChild(nameWrap);
    row.appendChild(q);
    list.appendChild(row);
  });
  ingBlock.appendChild(list);

  // الخطوات
  const stepsBlock = document.createElement("div");
  stepsBlock.className = "block";
  stepsBlock.innerHTML = "<h3>طريقة التحضير</h3>";
  const ol = document.createElement("ol");
  ol.className = "steps";
  r.steps.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s;
    ol.appendChild(li);
  });
  stepsBlock.appendChild(ol);

  // الحرارة
  const heat = document.createElement("div");
  heat.className = "heat-box";
  heat.innerHTML =
    '<span class="ico" aria-hidden="true">🔥</span><div><h4>الحرارة: ' +
    r.heat + " · " + r.time + " " + dur(r.time) + "</h4><p>" + r.heatNote + "</p></div>";

  const tip = document.createElement("p");
  tip.className = "tip";
  tip.textContent = "💡 " + r.tip;

  const actions = document.createElement("div");
  actions.className = "recipe-actions";
  const back = document.createElement("button");
  back.type = "button";
  back.className = "primary";
  back.textContent = "رجوع للاقتراحات";
  back.addEventListener("click", () => showResults(false));
  actions.appendChild(back);

  [hero, title, meta, ingBlock, stepsBlock, heat, tip, actions].forEach((el) =>
    body.appendChild(el)
  );
}

/* ---------- التنقل ---------- */
function setView(name) {
  state.view = name;
  ["input", "results", "recipe"].forEach((v) => {
    $("#view-" + v).classList.toggle("hidden", v !== name);
  });
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

function showResults(reshuffle) {
  const prev = reshuffle ? state.results.slice() : [];
  state.results = pickResults(prev);
  renderResultsChips();
  renderCards();
  setView("results");
  location.hash = "#/recipes";
}

function openRecipe(id) {
  renderRecipe(id);
  setView("recipe");
  location.hash = "#/r/" + id;
}

/* ---------- أحداث ---------- */
function addIngredient(raw) {
  const name = canonical(raw);
  if (!name) return;
  if (state.have.map(normalize).includes(normalize(name))) {
    $("#ing-input").value = "";
    renderSuggestions();
    return;
  }
  state.have.push(name);
  saveState();
  $("#ing-input").value = "";
  renderSelected();
  renderSuggestions();
  $("#ing-input").focus();
}

function removeIngredient(name) {
  state.have = state.have.filter((n) => normalize(n) !== normalize(name));
  saveState();
  renderSelected();
  renderSuggestions();
}

$("#ing-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = $("#ing-input").value;
  if (v.trim()) addIngredient(v);
});

$("#ing-input").addEventListener("input", renderSuggestions);

$("#ing-input").addEventListener("keydown", (e) => {
  if (e.key === "Backspace" && !$("#ing-input").value && state.have.length) {
    removeIngredient(state.have[state.have.length - 1]);
  }
});

$("#clear-all").addEventListener("click", () => {
  state.have = [];
  saveState();
  renderSelected();
  renderSuggestions();
});

$("#go").addEventListener("click", () => showResults(false));
$("#back-to-input").addEventListener("click", () => {
  setView("input");
  location.hash = "";
});
$("#back-to-results").addEventListener("click", () => showResults(false));

$("#btn-fewer").addEventListener("click", () => {
  state.fewer = !state.fewer;
  const b = $("#btn-fewer");
  b.classList.toggle("on", state.fewer);
  b.querySelector(".action-label").textContent = state.fewer ? "كل الوصفات" : "مكونات أقل";
  state.results = pickResults([]);
  renderCards();
});

$("#btn-dice").addEventListener("click", () => {
  const icon = $("#btn-dice .dice");
  icon.classList.remove("spin");
  void icon.offsetWidth;
  icon.classList.add("spin");
  state.results = pickResults(state.results);
  renderCards();
});

/* ---------- تشغيل ---------- */
loadState();
renderSelected();
renderSuggestions();

// لو الصفحة اتفتحت على لينك وصفة
(function bootRoute() {
  const h = location.hash || "";
  if (h.startsWith("#/r/")) {
    const id = h.slice(4);
    if (RECIPES.find((r) => r.id === id)) {
      if (!state.have.length) state.have = ["بيض", "طماطم", "جبنة", "عيش"];
      state.results = pickResults([]);
      renderResultsChips();
      renderCards();
      renderRecipe(id);
      setView("recipe");
      return;
    }
  }
  if (h === "#/recipes" && state.have.length) {
    state.results = pickResults([]);
    renderResultsChips();
    renderCards();
    setView("results");
  }
})();
