const PLAN = {
  durationDays: 45,
  minCalories: 1000,
  maxCalories: 1400,
  maintenanceCalories: 2000,
  minSteps: 5000,
  caloriesPerStep: 0.045,
  waterTarget: 3
};

const FOOD_DB = [
  { names: ["فراخ", "دجاج", "chicken", "صدر فراخ", "صدور فراخ", "فراخ مشوية", "grilled chicken"], calories100: 165, type: "protein" },
  { names: ["تونة", "tuna", "علبة تونة"], calories100: 120, type: "protein" },
  { names: ["بيض", "بيضة", "egg", "eggs"], calories100: 155, unitCalories: 80, type: "protein" },
  { names: ["جبنة قريش", "قريش", "cottage cheese"], calories100: 100, type: "protein" },
  { names: ["زبادي", "زبادي لايت", "yogurt"], calories100: 60, type: "protein" },
  { names: ["لبن", "milk"], calories100: 62, type: "protein" },
  { names: ["لحمة", "لحم", "beef", "meat", "ستيك"], calories100: 200, type: "protein" },
  { names: ["سمك", "fish"], calories100: 130, type: "protein" },
  { names: ["جمبري", "shrimp"], calories100: 99, type: "protein" },
  { names: ["رز", "أرز", "rice", "ارز"], calories100: 130, type: "carb" },
  { names: ["بطاطس", "potato"], calories100: 87, type: "carb" },
  { names: ["بطاطا", "sweet potato"], calories100: 86, type: "carb" },
  { names: ["شوفان", "oats"], calories100: 389, type: "carb" },
  { names: ["عيش", "خبز", "bread", "توست", "toast"], calories100: 265, type: "blocked" },
  { names: ["مكرونة", "pasta", "نودلز", "noodles"], calories100: 155, type: "blocked" },
  { names: ["سكر", "sugar", "حلويات", "chocolate", "شوكولاتة"], calories100: 387, type: "blocked" },
  { names: ["مشروب غازي", "كولا", "cola", "soda", "بيبسي", "pepsi"], calories100: 42, type: "blocked" },
  { names: ["مقليات", "fried", "fries", "بطاطس مقلية"], calories100: 312, type: "blocked" },
  { names: ["بيتزا", "pizza"], calories100: 266, type: "blocked" },
  { names: ["برجر", "burger", "burger sandwich"], calories100: 295, type: "blocked" },
  { names: ["شاورما", "shawarma"], calories100: 240, type: "blocked" },
  { names: ["كشري", "koshary"], calories100: 160, type: "blocked" },
  { names: ["فول", "beans", "fava"], calories100: 110, type: "carb" },
  { names: ["حمص", "hummus"], calories100: 166, type: "carb" },
  { names: ["خيار", "cucumber"], calories100: 15, type: "veg" },
  { names: ["طماطم", "tomato"], calories100: 20, type: "veg" },
  { names: ["خس", "lettuce"], calories100: 15, type: "veg" },
  { names: ["فلفل", "pepper"], calories100: 25, type: "veg" },
  { names: ["بروكلي", "broccoli"], calories100: 34, type: "veg" },
  { names: ["كوسة", "zucchini"], calories100: 17, type: "veg" },
  { names: ["جزر", "carrot"], calories100: 41, type: "veg" },
  { names: ["سلطة", "salad"], calories100: 25, type: "veg" },
  { names: ["تفاحة", "تفاح", "apple"], calories100: 52, type: "fruit" },
  { names: ["برتقال", "برتقالة", "orange"], calories100: 47, type: "fruit" },
  { names: ["موز", "موزة", "banana"], calories100: 89, type: "fruit" }
];

const EXTRA_FOOD_DB = [
  { names: ["عنب", "grapes"], calories100: 69, type: "fruit" },
  { names: ["فراولة", "strawberry", "strawberries"], calories100: 32, type: "fruit" },
  { names: ["توت", "berries", "blueberry", "blueberries"], calories100: 57, type: "fruit" },
  { names: ["توت احمر", "raspberry"], calories100: 52, type: "fruit" },
  { names: ["بطيخ", "watermelon"], calories100: 30, type: "fruit" },
  { names: ["شمام", "cantaloupe", "melon"], calories100: 34, type: "fruit" },
  { names: ["كنتالوب"], calories100: 34, type: "fruit" },
  { names: ["خوخ", "peach"], calories100: 39, type: "fruit" },
  { names: ["برقوق", "plum"], calories100: 46, type: "fruit" },
  { names: ["مشمش", "apricot"], calories100: 48, type: "fruit" },
  { names: ["مانجو", "mango"], calories100: 60, type: "fruit" },
  { names: ["اناناس", "أناناس", "pineapple"], calories100: 50, type: "fruit" },
  { names: ["كيوي", "kiwi"], calories100: 61, type: "fruit" },
  { names: ["كمثرى", "pear"], calories100: 57, type: "fruit" },
  { names: ["رمان", "pomegranate"], calories100: 83, type: "fruit" },
  { names: ["تين", "fig"], calories100: 74, type: "fruit" },
  { names: ["بلح", "تمر", "dates"], calories100: 282, type: "fruit" },
  { names: ["جوافة", "guava"], calories100: 68, type: "fruit" },
  { names: ["يوسفي", "tangerine", "mandarin"], calories100: 53, type: "fruit" },
  { names: ["جريب فروت", "grapefruit"], calories100: 42, type: "fruit" },
  { names: ["ليمون", "lemon"], calories100: 29, type: "fruit" },
  { names: ["افوكادو", "أفوكادو", "avocado"], calories100: 160, type: "fruit" },
  { names: ["بابايا", "papaya"], calories100: 43, type: "fruit" },
  { names: ["كرز", "cherry", "cherries"], calories100: 63, type: "fruit" },
  { names: ["كاكا", "persimmon"], calories100: 70, type: "fruit" },
  { names: ["قشطة", "custard apple"], calories100: 94, type: "fruit" },
  { names: ["دراجون فروت", "dragon fruit"], calories100: 57, type: "fruit" },
  { names: ["ليتشي", "lychee"], calories100: 66, type: "fruit" },
  { names: ["جوز هند", "coconut"], calories100: 354, type: "fruit" },
  { names: ["زبيب", "raisins"], calories100: 299, type: "fruit" },
  { names: ["قراصيا", "prunes"], calories100: 240, type: "fruit" },
  { names: ["تين مجفف", "dried fig"], calories100: 249, type: "fruit" },
  { names: ["تفاح مجفف", "dried apple"], calories100: 243, type: "fruit" },

  { names: ["سبانخ", "spinach"], calories100: 23, type: "veg" },
  { names: ["جرجير", "arugula", "rocket"], calories100: 25, type: "veg" },
  { names: ["كرنب", "cabbage"], calories100: 25, type: "veg" },
  { names: ["قرنبيط", "cauliflower"], calories100: 25, type: "veg" },
  { names: ["باذنجان", "eggplant"], calories100: 25, type: "veg" },
  { names: ["فاصوليا خضراء", "green beans"], calories100: 31, type: "veg" },
  { names: ["بسلة", "peas"], calories100: 81, type: "carb" },
  { names: ["ذرة", "corn"], calories100: 96, type: "carb" },
  { names: ["بصل", "onion"], calories100: 40, type: "veg" },
  { names: ["ثوم", "garlic"], calories100: 149, type: "veg" },
  { names: ["فطر", "مشروم", "mushroom"], calories100: 22, type: "veg" },
  { names: ["كرفس", "celery"], calories100: 16, type: "veg" },
  { names: ["بنجر", "beetroot"], calories100: 43, type: "veg" },
  { names: ["فجل", "radish"], calories100: 16, type: "veg" },
  { names: ["ملوخية", "molokhia"], calories100: 37, type: "veg" },
  { names: ["بامية", "okra"], calories100: 33, type: "veg" },
  { names: ["خرشوف", "artichoke"], calories100: 47, type: "veg" },
  { names: ["كرات", "leek"], calories100: 61, type: "veg" },
  { names: ["لفت", "turnip"], calories100: 28, type: "veg" },
  { names: ["خضار مشكل", "mixed vegetables"], calories100: 45, type: "veg" },

  { names: ["صدور دجاج", "chicken breast"], calories100: 165, type: "protein" },
  { names: ["ورك فراخ", "chicken thigh"], calories100: 209, type: "protein" },
  { names: ["دجاج كامل", "whole chicken"], calories100: 239, type: "protein" },
  { names: ["ديك رومي", "turkey"], calories100: 135, type: "protein" },
  { names: ["بط", "duck"], calories100: 337, type: "protein" },
  { names: ["كبدة", "liver"], calories100: 135, type: "protein" },
  { names: ["كبدة فراخ", "chicken liver"], calories100: 167, type: "protein" },
  { names: ["سجق", "sausage"], calories100: 301, type: "blocked" },
  { names: ["لانشون", "luncheon"], calories100: 310, type: "blocked" },
  { names: ["بسطرمة", "pastrami"], calories100: 147, type: "protein" },
  { names: ["سلمون", "salmon"], calories100: 208, type: "protein" },
  { names: ["سردين", "sardines"], calories100: 208, type: "protein" },
  { names: ["ماكريل", "mackerel"], calories100: 205, type: "protein" },
  { names: ["بلطي", "tilapia"], calories100: 128, type: "protein" },
  { names: ["جمبري مسلوق", "boiled shrimp"], calories100: 99, type: "protein" },
  { names: ["كابوريا", "crab"], calories100: 97, type: "protein" },
  { names: ["كاليماري", "calamari", "squid"], calories100: 92, type: "protein" },

  { names: ["عدس", "lentils"], calories100: 116, type: "carb" },
  { names: ["فاصوليا بيضاء", "white beans"], calories100: 139, type: "carb" },
  { names: ["فاصوليا حمراء", "kidney beans"], calories100: 127, type: "carb" },
  { names: ["لوبيا", "black eyed peas"], calories100: 116, type: "carb" },
  { names: ["ترمس", "lupin"], calories100: 119, type: "carb" },
  { names: ["كينوا", "quinoa"], calories100: 120, type: "carb" },
  { names: ["برغل", "bulgur"], calories100: 83, type: "carb" },
  { names: ["كسكس", "couscous"], calories100: 112, type: "carb" },
  { names: ["فريك", "freekeh"], calories100: 141, type: "carb" },
  { names: ["بطاطس مسلوقة", "boiled potato"], calories100: 87, type: "carb" },
  { names: ["بطاطس مهروسة", "mashed potato"], calories100: 88, type: "carb" },
  { names: ["رز بني", "brown rice"], calories100: 111, type: "carb" },
  { names: ["رز ابيض", "white rice"], calories100: 130, type: "carb" },
  { names: ["مكرونة مسلوقة", "cooked pasta"], calories100: 155, type: "blocked" },
  { names: ["توست بني", "brown toast"], calories100: 247, type: "carb" },
  { names: ["عيش بلدي", "baladi bread", "pita"], calories100: 275, type: "blocked" },
  { names: ["عيش سن", "whole wheat bread"], calories100: 247, type: "carb" },

  { names: ["زبادي يوناني", "greek yogurt"], calories100: 59, type: "protein" },
  { names: ["لبن خالي الدسم", "skim milk"], calories100: 34, type: "protein" },
  { names: ["لبن كامل الدسم", "whole milk"], calories100: 62, type: "protein" },
  { names: ["جبنة بيضاء", "white cheese"], calories100: 264, type: "protein" },
  { names: ["جبنة فيتا", "feta"], calories100: 264, type: "protein" },
  { names: ["جبنة رومي", "roumy cheese"], calories100: 387, type: "protein" },
  { names: ["جبنة شيدر", "cheddar"], calories100: 403, type: "protein" },
  { names: ["موتزاريلا", "mozzarella"], calories100: 280, type: "protein" },
  { names: ["قشطة", "cream"], calories100: 340, type: "blocked" },
  { names: ["زبدة", "butter"], calories100: 717, type: "blocked" },

  { names: ["لوز", "almonds"], calories100: 579, type: "fat" },
  { names: ["عين جمل", "walnuts"], calories100: 654, type: "fat" },
  { names: ["كاجو", "cashew"], calories100: 553, type: "fat" },
  { names: ["فستق", "pistachio"], calories100: 562, type: "fat" },
  { names: ["بندق", "hazelnut"], calories100: 628, type: "fat" },
  { names: ["فول سوداني", "peanuts"], calories100: 567, type: "fat" },
  { names: ["زبدة فول سوداني", "peanut butter"], calories100: 588, type: "fat" },
  { names: ["طحينة", "tahini"], calories100: 595, type: "fat" },
  { names: ["زيت زيتون", "olive oil"], calories100: 884, type: "fat" },
  { names: ["زيت", "oil"], calories100: 884, type: "fat" },
  { names: ["سمسم", "sesame"], calories100: 573, type: "fat" },
  { names: ["بذور شيا", "chia seeds"], calories100: 486, type: "fat" },
  { names: ["بذور كتان", "flax seeds"], calories100: 534, type: "fat" },

  { names: ["شاي بدون سكر", "tea"], calories100: 1, type: "drink" },
  { names: ["قهوة سادة", "black coffee"], calories100: 2, type: "drink" },
  { names: ["نسكافيه سادة", "instant coffee"], calories100: 2, type: "drink" },
  { names: ["عصير برتقال", "orange juice"], calories100: 45, type: "drink" },
  { names: ["عصير مانجو", "mango juice"], calories100: 60, type: "drink" },
  { names: ["عصير تفاح", "apple juice"], calories100: 46, type: "drink" },
  { names: ["لاتيه", "latte"], calories100: 55, type: "drink" },
  { names: ["كابتشينو", "cappuccino"], calories100: 45, type: "drink" },

  { names: ["شوفان مطبوخ", "cooked oats"], calories100: 71, type: "carb" },
  { names: ["جرانولا", "granola"], calories100: 471, type: "blocked" },
  { names: ["كورن فليكس", "corn flakes"], calories100: 357, type: "blocked" },
  { names: ["بان كيك", "pancake"], calories100: 227, type: "blocked" },
  { names: ["وافل", "waffle"], calories100: 291, type: "blocked" },
  { names: ["كريب", "crepe"], calories100: 227, type: "blocked" },
  { names: ["بسبوسة", "basbousa"], calories100: 330, type: "blocked" },
  { names: ["كنافة", "kunafa"], calories100: 390, type: "blocked" },
  { names: ["كيك", "cake"], calories100: 350, type: "blocked" },
  { names: ["بسكويت", "biscuits"], calories100: 480, type: "blocked" },
  { names: ["ايس كريم", "ice cream"], calories100: 207, type: "blocked" },
  { names: ["شيبسي", "chips"], calories100: 536, type: "blocked" },
  { names: ["فشار", "popcorn"], calories100: 387, type: "carb" },

  { names: ["طعمية", "فلافل", "falafel"], calories100: 333, type: "blocked" },
  { names: ["فول مدمس", "ful medames"], calories100: 110, type: "carb" },
  { names: ["محشي", "mahshi"], calories100: 170, type: "blocked" },
  { names: ["ملوخية مطبوخة", "cooked molokhia"], calories100: 55, type: "veg" },
  { names: ["مسقعة", "moussaka"], calories100: 120, type: "blocked" },
  { names: ["فتة", "fatta"], calories100: 210, type: "blocked" },
  { names: ["مكرونة بشاميل", "bechamel pasta"], calories100: 210, type: "blocked" },
  { names: ["حواوشي", "hawawshi"], calories100: 285, type: "blocked" },
  { names: ["كبدة اسكندراني", "alexandrian liver"], calories100: 190, type: "blocked" },
  { names: ["شاورما فراخ", "chicken shawarma"], calories100: 215, type: "blocked" },
  { names: ["شاورما لحمة", "beef shawarma"], calories100: 250, type: "blocked" },
  { names: ["ساندوتش", "sandwich"], calories100: 250, type: "blocked" }
];

const FOOD_LIBRARY = [...FOOD_DB, ...EXTRA_FOOD_DB];

const MEAL_IDEAS = [
  {
    name: "يوم بروتين نظيف",
    note: "مناسب لو عايز تشبع بكارب قليل",
    meals: [
      { title: "فطار: 2 بيضة + خيار", calories: 160, items: ["بيض 100 جم", "خيار 100 جم"] },
      { title: "غدا: فراخ مشوية + بروكلي", calories: 350, items: ["فراخ 200 جم", "بروكلي 150 جم"] },
      { title: "عشا: زبادي لايت + خيار", calories: 130, items: ["زبادي لايت 200 جم", "خيار 100 جم"] }
    ]
  },
  {
    name: "يوم تونة خفيف",
    note: "سعراته قليلة ومناسب بعد يوم عالي",
    meals: [
      { title: "فطار: جبنة قريش + فلفل", calories: 160, items: ["جبنة قريش 150 جم", "فلفل 100 جم"] },
      { title: "غدا: تونة + سلطة", calories: 200, items: ["تونة 150 جم", "سلطة 200 جم"] },
      { title: "سناك: تفاحة", calories: 80, items: ["تفاحة 150 جم"] }
    ]
  },
  {
    name: "يوم عالي بروتين",
    note: "مفيد لو الخطوات عالية ولسه عندك سعرات",
    meals: [
      { title: "فطار: 3 بيض", calories: 240, items: ["بيض 150 جم"] },
      { title: "غدا: صدر فراخ + سلطة كبيرة", calories: 420, items: ["صدر فراخ 250 جم", "سلطة 250 جم"] },
      { title: "عشا: تونة + خس", calories: 150, items: ["تونة 120 جم", "خس 100 جم"] }
    ]
  },
  {
    name: "يوم بديل للفراخ",
    note: "تنويع بدون خروج عن الخطة",
    meals: [
      { title: "فطار: زبادي لايت + خيار", calories: 130, items: ["زبادي لايت 200 جم", "خيار 100 جم"] },
      { title: "غدا: لحمة مشوية + سلطة", calories: 320, items: ["لحمة مشوية 150 جم", "سلطة 200 جم"] },
      { title: "سناك: جزر + خيار", calories: 60, items: ["جزر 100 جم", "خيار 100 جم"] }
    ]
  }
];

const FOOD_SECTIONS = {
  breakfast: [
    { title: "2 بيضة 100 جم + خيار 100 جم", calories: 160 },
    { title: "3 بيض 150 جم", calories: 240 },
    { title: "زبادي لايت 200 جم", calories: 120 },
    { title: "جبنة قريش 150 جم", calories: 150 },
    { title: "تونة 120 جم + خيار", calories: 160 },
    { title: "2 بيضة + جبنة قريش 50 جم", calories: 200 },
    { title: "زبادي 200 جم + تفاحة 100 جم", calories: 180 },
    { title: "تونة 100 جم + طماطم 100 جم", calories: 150 },
    { title: "جبنة قريش 150 جم + فلفل 100 جم", calories: 160 },
    { title: "بيضة 50 جم + زبادي لايت 150 جم", calories: 170 },
    { title: "2 بيضة 100 جم + خس 100 جم", calories: 160 },
    { title: "جبنة قريش 100 جم + خيار 200 جم", calories: 130 }
  ],
  lunch: [
    { title: "صدر فراخ مشوي 200 جم", calories: 330 },
    { title: "تونة 150 جم + سلطة", calories: 200 },
    { title: "فراخ 200 جم + بروكلي 150 جم", calories: 350 },
    { title: "لحمة مشوية 150 جم + سلطة", calories: 300 },
    { title: "فراخ 150 جم + سلطة", calories: 280 },
    { title: "صدر فراخ 250 جم", calories: 400 },
    { title: "تونة 200 جم + سلطة 200 جم", calories: 260 },
    { title: "فراخ 180 جم + سلطة كبيرة 250 جم", calories: 320 },
    { title: "سمك مشوي 200 جم + خضار 200 جم", calories: 300 },
    { title: "لحمة 150 جم + بروكلي 150 جم", calories: 310 },
    { title: "فراخ 150 جم + كوسة 150 جم", calories: 280 },
    { title: "جمبري 200 جم + سلطة 200 جم", calories: 250 }
  ],
  snacks: [
    { title: "خيار 200 جم", calories: 30 },
    { title: "طماطم 200 جم", calories: 40 },
    { title: "خس 100 جم", calories: 20 },
    { title: "جزر 100 جم", calories: 40 },
    { title: "تفاحة 150 جم", calories: 80 },
    { title: "بيضة واحدة 50 جم", calories: 80 },
    { title: "خيار 300 جم", calories: 45 },
    { title: "برتقالة 150 جم", calories: 70 },
    { title: "زبادي لايت 150 جم", calories: 90 },
    { title: "خيار 100 جم + طماطم 100 جم", calories: 50 },
    { title: "جزر 150 جم", calories: 60 },
    { title: "تفاحة 100 جم + خيار 100 جم", calories: 100 }
  ]
};

const $ = (selector) => document.querySelector(selector);
const todayKey = () => new Date().toISOString().slice(0, 10);

const defaultState = {
  startedAt: todayKey(),
  days: {}
};

let state = loadState();
let activeSection = "breakfast";
let suggestionOffset = 0;
const quickOffsets = { breakfast: 0, lunch: 0, snacks: 0 };

function loadState() {
  const saved = localStorage.getItem("dietCoachState");
  if (!saved) return structuredClone(defaultState);
  try {
    return { ...structuredClone(defaultState), ...JSON.parse(saved) };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem("dietCoachState", JSON.stringify(state));
}

function currentDay() {
  const key = todayKey();
  state.days[key] ||= {
    foods: [],
    steps: 0,
    water: 0,
    sleep: 0,
    weight: "",
    commitment: "yes",
    note: ""
  };
  return state.days[key];
}

function planDayNumber() {
  const started = new Date(state.startedAt);
  const now = new Date(todayKey());
  const diff = Math.floor((now - started) / 86400000) + 1;
  return Math.min(Math.max(diff, 1), PLAN.durationDays);
}

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[،]/g, ",");
}

function findFood(segment) {
  const normalized = normalize(segment);
  return FOOD_LIBRARY.find((food) => food.names.some((name) => normalized.includes(normalize(name))));
}

function directCalories(segment) {
  const normalized = normalize(segment);
  const match = normalized.match(/(\d+(?:\.\d+)?)\s*(?:cal|kcal|كالوري|سعر|سعره|سعرة)/);
  if (match) return Math.round(Number(match[1]));
  if (!/(?:g|gm|gram|grams|جرام|جم|غرام)/.test(normalized)) {
    const looseNumber = normalized.match(/(\d+(?:\.\d+)?)/);
    if (looseNumber && Number(looseNumber[1]) >= 30) return Math.round(Number(looseNumber[1]));
  }
  return 0;
}

function extractQuantity(segment, food) {
  const normalized = normalize(segment);
  const gramsMatch = normalized.match(/(\d+(?:\.\d+)?)\s*(?:g|gm|gram|grams|جرام|جم|غرام)/);
  if (gramsMatch) return { grams: Number(gramsMatch[1]), mode: "grams" };

  const countMatch = normalized.match(/(\d+(?:\.\d+)?)/);
  if (food?.unitCalories && countMatch && !normalized.includes("جم") && !normalized.includes("g")) {
    return { count: Number(countMatch[1]), mode: "unit" };
  }

  return { grams: food?.unitCalories ? 1 : 100, mode: food?.unitCalories ? "unit" : "default" };
}

function parseFoodText(text) {
  const parts = text
    .split(/\+|,| و | and /i)
    .map((part) => part.trim())
    .filter(Boolean);

  const parsed = parts.map((part) => {
    const food = findFood(part);
    if (!food) {
      const calories = directCalories(part);
      return {
        label: part,
        amount: calories ? "مدخل يدوي" : "",
        calories,
        found: Boolean(calories),
        warning: calories ? "تم حسابها كسعرات مكتوبة يدويًا" : "غير موجود في قاعدة الأكلات، اكتب السعرات معها أو أضفها للقاموس"
      };
    }
    const qty = extractQuantity(part, food);
    const calories = qty.mode === "unit"
      ? Math.round((qty.count || qty.grams) * food.unitCalories)
      : Math.round((food.calories100 * qty.grams) / 100);
    const amount = qty.mode === "unit" ? `${qty.count || qty.grams} حبة` : `${qty.grams} جم`;
    return {
      label: food.names[0],
      amount,
      calories,
      found: true,
      type: food.type,
      warning: food.type === "blocked" ? "خارج الخطة" : food.type === "carb" && planDayNumber() <= 14 ? "كارب مبكر في أول أسبوعين" : ""
    };
  });

  return {
    items: parsed,
    total: parsed.reduce((sum, item) => sum + item.calories, 0),
    warnings: parsed.map((item) => item.warning).filter(Boolean)
  };
}

function totals() {
  const day = currentDay();
  const consumed = day.foods.reduce((sum, item) => sum + item.calories, 0);
  const burned = Math.round((Number(day.steps) || 0) * PLAN.caloriesPerStep);
  const remaining = PLAN.maxCalories - consumed + burned;
  return { consumed, burned, remaining };
}

function render() {
  const day = currentDay();
  const total = totals();
  $("#planDay").textContent = planDayNumber();
  $("#consumedCalories").textContent = total.consumed;
  $("#burnedCalories").textContent = total.burned;
  $("#remainingCalories").textContent = total.remaining;
  $("#stepStatus").textContent = stepMessage(day.steps, total.burned);

  $("#stepsInput").value = day.steps || "";
  $("#waterInput").value = day.water || "";
  $("#sleepInput").value = day.sleep || "";
  $("#weightInput").value = day.weight || "";
  $("#commitment").value = day.commitment || "yes";
  $("#dayNoteInput").value = day.note || "";

  renderFoodLog();
  renderQuickMeals();
  renderCoach();
  renderSuggestions();
  renderFoodSearch();
  renderTodayProgress();
  renderWeeklyProgress();
  renderBoost();
  saveState();
}

function stepMessage(steps, burned) {
  const count = Number(steps) || 0;
  if (!count) return "أدخل خطواتك";
  if (count < PLAN.minSteps) return "أقل من الحد المطلوب";
  const extra = Math.round((count - PLAN.minSteps) * PLAN.caloriesPerStep);
  return `حرقت ${burned} كالوري، زيادة ${extra}`;
}

function renderFoodLog() {
  const day = currentDay();
  $("#foodLog").innerHTML = day.foods.length
    ? day.foods.map((entry, index) => `
      <div class="log-item">
        <div>
          <strong>${escapeHtml(entry.text)}</strong>
          <div class="food-details">${entry.items.map((item) => `${escapeHtml(item.label)}: ${item.calories} كالوري`).join(" • ")}</div>
        </div>
        <button type="button" data-remove="${index}" title="حذف">×</button>
      </div>
    `).join("")
    : `<div class="notice muted">لا توجد وجبات مسجلة اليوم.</div>`;
}

function renderQuickMeals() {
  const labels = { breakfast: "فطار", lunch: "غدا", snacks: "سناك" };
  const meals = FOOD_SECTIONS[activeSection];
  const start = quickOffsets[activeSection] % meals.length;
  const visibleMeals = Array.from({ length: Math.min(6, meals.length) }, (_, index) => meals[(start + index) % meals.length]);

  $("#quickMealHint").textContent = `اختيارات ${labels[activeSection]} جاهزة`;
  $("#quickMeals").innerHTML = visibleMeals
    .map((meal) => `
      <button class="quick-meal" type="button" data-quick="${escapeHtml(meal.title)}" data-calories="${meal.calories}">
        <strong>${escapeHtml(meal.title)}</strong>
        <small>${meal.calories} كالوري</small>
      </button>
    `).join("");
}

function renderCoach() {
  const day = currentDay();
  const { consumed, remaining } = totals();
  const messages = [];

  if (consumed < PLAN.minCalories) messages.push("لسه أقل من 1000 كالوري. خلي وجبتك القادمة بروتين وخضار.");
  if (consumed > PLAN.maxCalories) messages.push("عديت سقف 1400 كالوري. الأفضل تمشي زيادة وتخلي الوجبة القادمة خفيفة جدًا.");
  if ((Number(day.steps) || 0) < PLAN.minSteps) messages.push("الخطوات أقل من 5000. حاول تكملها قبل نهاية اليوم.");
  if ((Number(day.water) || 0) < PLAN.waterTarget) messages.push("المياه أقل من 3 لتر. قسمها على باقي اليوم.");
  if ((Number(day.sleep) || 0) && Number(day.sleep) < 6) messages.push("النوم قليل، وده ممكن يفتح الشهية. استهدف 7 ساعات لو تقدر.");
  if (day.note) messages.push(`ملاحظة اليوم محفوظة: ${escapeHtml(day.note)}`);
  if (remaining >= 200 && consumed >= PLAN.minCalories && (Number(day.steps) || 0) >= PLAN.minSteps) messages.push("يومك ماشي مضبوط. حافظ على آخر وجبة خفيفة وبدون سكر.");
  if (!messages.length) messages.push("ابدأ بتسجيل أول وجبة وخطواتك، والمدرب سيضبط لك التوجيه.");

  $("#dailyCoach").innerHTML = messages.map((message) => `<div>${message}</div>`).join("");
}

function boostMessage() {
  const day = currentDay();
  const { consumed } = totals();
  const steps = Number(day.steps) || 0;
  const planDay = planDayNumber();

  if (consumed > PLAN.maxCalories) {
    return {
      title: "اليوم ما ضاعش، بس محتاج قرار واحد",
      text: `أنت عديت السعرات، وده مش معناه إن الخطة باظت. امشي 20-30 دقيقة، اشرب مياه، وخلي باقي اليوم بروتين وخضار. المكسب الحقيقي إنك ما تكملش العك.`
    };
  }

  if (consumed > 0 && consumed < PLAN.minCalories) {
    return {
      title: "ناقصك وجبة ذكية تكمل اليوم",
      text: "أنت لسه تحت الحد. اختار بروتين نظيف مع خضار، وخليك بعيد عن السكر والكارب العشوائي. يوم منظم أحسن من يوم قاسي ومش مستمر."
    };
  }

  if (steps && steps < PLAN.minSteps) {
    return {
      title: "آخر اليوم لسه ممكن يتلحق",
      text: `فاضلك ${PLAN.minSteps - steps} خطوة على الحد الأدنى. حتى مشي خفيف بعد العشا هيغير تقييم اليوم وهيحسن العجز.`
    };
  }

  if (consumed >= PLAN.minCalories && consumed <= PLAN.maxCalories && steps >= PLAN.minSteps) {
    return {
      title: "ده يوم يتعلم منه جسمك",
      text: `أنت ماشي على الخطة في اليوم ${planDay} من 45. كرر نفس الهدوء بكرة: بروتين، مياه، خطوات، ونوم كويس.`
    };
  }

  return {
    title: "ابدأ صغير، بس ابدأ بجد",
    text: "سجل أول وجبة وأول خطوات. التطبيق مش معمول عشان يحاسبك، معمول عشان يرجعك بسرعة كل مرة."
  };
}

function renderBoost() {
  const boost = boostMessage();
  $("#boostTitle").textContent = boost.title;
  $("#boostMessage").textContent = boost.text;
}

function renderSuggestions() {
  const { remaining } = totals();
  const plans = MEAL_IDEAS
    .map((plan) => ({ ...plan, total: plan.meals.reduce((sum, meal) => sum + meal.calories, 0) }))
    .filter((plan) => plan.total <= Math.max(remaining, 520))
    .sort((a, b) => b.total - a.total);
  const pool = plans.length ? plans : MEAL_IDEAS.map((plan) => ({ ...plan, total: plan.meals.reduce((sum, meal) => sum + meal.calories, 0) }));
  const selected = pool[suggestionOffset % pool.length];

  $("#mealSuggestions").innerHTML = `
    <div class="daily-plan">
      <div class="daily-plan-head">
        <div>
          <strong>${escapeHtml(selected.name)}</strong>
          <small>${escapeHtml(selected.note)}</small>
        </div>
        <strong>${selected.total} كالوري</strong>
      </div>
      ${selected.meals.map((meal) => `
        <button class="meal-card" type="button" data-suggest="${escapeHtml(meal.title)}" data-calories="${meal.calories}">
          <strong>${escapeHtml(meal.title)}</strong>
          <small>${meal.calories} كالوري</small>
          <span class="meal-grams">${meal.items.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</span>
        </button>
      `).join("")}
    </div>
  `;
}

function renderFoodSearch() {
  const input = $("#foodSearchInput");
  if (!input) return;
  $("#foodSearchHint").textContent = `${FOOD_LIBRARY.length} عنصر في القاموس • كل القيم لكل 100 جم`;
  const query = normalize(input.value.trim());
  if (!query) {
    $("#foodSearchResults").innerHTML = "";
    return;
  }
  const typeLabel = { protein: "بروتين", carb: "كارب", blocked: "خارج الخطة", veg: "خضار", fruit: "فاكهة", fat: "دهون ومكسرات", drink: "مشروبات" };
  const results = FOOD_LIBRARY
    .filter((food) => {
      const haystack = normalize(food.names.join(" "));
      return haystack.includes(query) || query.includes(normalize(food.names[0]));
    })
    .slice(0, 18);
  $("#foodSearchResults").innerHTML = results.length ? results.map((food) => `
    <div class="food-chip">
      <strong>${escapeHtml(food.names[0])}</strong>
      <small>${food.calories100} كالوري / 100 جم • ${typeLabel[food.type] || "عام"} • ${escapeHtml(food.names.slice(1, 4).join("، "))}</small>
    </div>
  `).join("") : `<div class="notice muted">مش موجود. اكتب الأكلة ومعها السعرات، مثال: ساندوتش 350 كالوري.</div>`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function dateKeyFromOffset(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
}

function dayCalories(day) {
  return (day?.foods || []).reduce((sum, item) => sum + item.calories, 0);
}

function dayScore(day) {
  if (!day) return 0;
  const calories = dayCalories(day);
  const steps = Number(day.steps) || 0;
  const water = Number(day.water) || 0;
  const commitmentScore = day.commitment === "yes" ? 25 : day.commitment === "partial" ? 12 : 0;
  const caloriesScore = calories >= PLAN.minCalories && calories <= PLAN.maxCalories ? 30 : calories > 0 && calories <= PLAN.maxCalories + 250 ? 16 : 0;
  const stepsScore = steps >= PLAN.minSteps ? 25 : Math.round((steps / PLAN.minSteps) * 18);
  const waterScore = water >= PLAN.waterTarget ? 20 : Math.round((water / PLAN.waterTarget) * 14);
  return Math.min(100, commitmentScore + caloriesScore + stepsScore + waterScore);
}

function weeklyData() {
  return Array.from({ length: 7 }, (_, index) => {
    const key = dateKeyFromOffset(index - 6);
    const day = state.days[key];
    return {
      key,
      label: new Date(key).toLocaleDateString("ar-EG", { weekday: "short" }),
      day,
      calories: dayCalories(day),
      steps: Number(day?.steps) || 0,
      water: Number(day?.water) || 0,
      weight: Number(day?.weight) || null,
      score: dayScore(day)
    };
  });
}

function average(values) {
  const filled = values.filter((value) => Number.isFinite(value) && value > 0);
  if (!filled.length) return 0;
  return Math.round(filled.reduce((sum, value) => sum + value, 0) / filled.length);
}

function renderTodayProgress() {
  const day = currentDay();
  const calories = dayCalories(day);
  const steps = Number(day.steps) || 0;
  const water = Number(day.water) || 0;
  const score = dayScore(day);
  const burned = Math.round(steps * PLAN.caloriesPerStep);
  const deficit = calories > 0 ? Math.max(0, PLAN.maintenanceCalories + burned - calories) : 0;
  const expectedLoss = Math.round((deficit / 7700) * 1000) / 1000;
  const remaining = PLAN.maxCalories - calories + burned;

  $("#todayProgressDate").textContent = new Date().toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "short" });
  $("#todayScore").textContent = `${score}%`;
  $("#todayMeterFill").style.width = `${score}%`;
  $("#todayStats").innerHTML = `
    <div class="weekly-stat main-stat"><span>عجز اليوم</span><strong>${deficit}</strong><small>كالوري</small></div>
    <div class="weekly-stat main-stat"><span>نزول متوقع</span><strong>${expectedLoss} كجم</strong><small>تقديري جدًا</small></div>
    <div class="weekly-stat"><span>السعرات</span><strong>${calories}</strong><small>المتبقي ${remaining}</small></div>
    <div class="weekly-stat"><span>الخطوات</span><strong>${steps}</strong><small>حرق ${burned} كالوري</small></div>
    <div class="weekly-stat"><span>المياه</span><strong>${water} لتر</strong><small>هدفك 3 لتر</small></div>
    <div class="weekly-stat"><span>النوم</span><strong>${Number(day.sleep) || 0} س</strong><small>استهدف 7 ساعات</small></div>
  `;
}

function renderWeeklyProgress() {
  const week = weeklyData();
  const deficitDays = week.filter((day) => day.calories > 0);
  const avgCalories = average(week.map((day) => day.calories));
  const avgSteps = average(week.map((day) => day.steps));
  const avgWater = Math.round((average(week.map((day) => day.water)) || 0) * 10) / 10;
  const avgScore = average(week.map((day) => day.score));
  const weeklyDeficit = Math.round(deficitDays.reduce((sum, day) => {
    const stepBurn = Math.round(day.steps * PLAN.caloriesPerStep);
    return sum + Math.max(0, PLAN.maintenanceCalories + stepBurn - day.calories);
  }, 0));
  const expectedLoss = Math.round((weeklyDeficit / 7700) * 100) / 100;
  const weights = week.map((day) => day.weight).filter(Boolean);
  const weightChange = weights.length >= 2 ? Math.round((weights[weights.length - 1] - weights[0]) * 10) / 10 : null;
  const start = week[0].key.slice(5).replace("-", "/");
  const end = week[6].key.slice(5).replace("-", "/");

  $("#weekRange").textContent = `${start} - ${end}`;
  $("#weeklyScore").textContent = `${avgScore}%`;
  $("#weeklyStats").innerHTML = `
    <div class="weekly-stat main-stat"><span>العجز التقريبي</span><strong>${weeklyDeficit || 0}</strong><small>كالوري</small></div>
    <div class="weekly-stat main-stat"><span>نزول متوقع</span><strong>${expectedLoss || 0} كجم</strong><small>تقديري</small></div>
    <div class="weekly-stat"><span>متوسط السعرات</span><strong>${avgCalories || 0}</strong><small>1000 - 1400</small></div>
    <div class="weekly-stat"><span>متوسط الخطوات</span><strong>${avgSteps || 0}</strong><small>هدفك 5000</small></div>
  `;
  $("#weekMeterFill").style.width = `${avgScore}%`;
  $("#weekList").innerHTML = week.map((day) => {
    const dot = day.score >= 70 ? "" : day.score >= 40 ? "warn" : "bad";
    const status = day.score >= 70 ? "ممتاز" : day.score >= 40 ? "متوسط" : "ناقص";
    return `
      <div class="week-day-card">
        <span class="week-dot ${dot}" title="${day.score}%"></span>
        <strong>${day.label}</strong>
        <div>
          <small>${day.calories} كالوري</small>
          <small>${day.steps} خطوة</small>
        </div>
        <b>${status}</b>
      </div>
    `;
  }).join("");
}

function addFood(text, source = "normal") {
  const parsed = parseFoodText(text);
  if (!parsed.total) {
    $("#parseResult").className = "notice danger";
    $("#parseResult").textContent = "الأكلة غير معروفة ولم تتم إضافة سعرات. اكتبها مثل: ساندوتش 350 كالوري، أو استخدم أكلات القاموس.";
    return parsed;
  }
  const day = currentDay();
  day.foods.push({
    text,
    source,
    calories: parsed.total,
    items: parsed.items,
    createdAt: new Date().toISOString()
  });

  const resultClass = parsed.warnings.length ? "notice warning" : "notice";
  $("#parseResult").className = resultClass;
  $("#parseResult").textContent = `${parsed.total} كالوري تم إضافتها. ${parsed.warnings.join("، ")}`;
  render();
  return parsed;
}

function rescueAdvice(parsed) {
  const extraSteps = Math.ceil(parsed.total / PLAN.caloriesPerStep);
  const { remaining } = totals();
  if (remaining < 0) {
    return `اتحسبت ${parsed.total} كالوري. اسمعني: اليوم ما انتهيش. اقفل الأكل العشوائي هنا، خلي باقي اليوم بروتين وخضار ومياه، وامشِ حوالي ${extraSteps} خطوة إضافية على مدار اليوم أو بكرة. المهم ما تحولش غلطة لليوم كله.`;
  }
  return `اتحسبت ${parsed.total} كالوري. لسه عندك ${remaining} كالوري بعد الحركة. ممتاز إنك حسبتها بدل ما تهرب منها. خلي باقي اليوم نظيف وبدون كارب، وكمل كأنك مدرب محترف لنفسك.`;
}

function addFixedFood(text, calories, source = "quick") {
  const day = currentDay();
  day.foods.push({
    text,
    source,
    calories,
    items: [{ label: text, amount: "وجبة جاهزة", calories, found: true }],
    createdAt: new Date().toISOString()
  });
  $("#parseResult").className = "notice";
  $("#parseResult").textContent = `${calories} كالوري تم إضافتها من قائمة الوجبات.`;
  render();
}

$("#foodForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#foodInput");
  addFood(input.value.trim());
  input.value = "";
});

$("#rescueForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#rescueInput");
  const parsed = addFood(input.value.trim(), "rescue");
  $("#rescueAdvice").className = parsed.warnings.length ? "notice danger" : "notice warning";
  $("#rescueAdvice").textContent = rescueAdvice(parsed);
  input.value = "";
});

$("#foodLog").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  currentDay().foods.splice(Number(button.dataset.remove), 1);
  render();
});

$("#quickMeals").addEventListener("click", (event) => {
  const button = event.target.closest("[data-quick]");
  if (!button) return;
  addFixedFood(button.dataset.quick, Number(button.dataset.calories) || 0, "quick");
});

$("#refreshQuickMeals").addEventListener("click", () => {
  const mealsCount = FOOD_SECTIONS[activeSection].length;
  quickOffsets[activeSection] = (quickOffsets[activeSection] + 6) % mealsCount;
  renderQuickMeals();
});

$("#mealSuggestions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-suggest]");
  if (!button) return;
  addFixedFood(button.dataset.suggest, Number(button.dataset.calories) || 0, "suggestion");
});

$("#foodSearchInput").addEventListener("input", renderFoodSearch);

document.querySelectorAll("[data-section]").forEach((button) => {
  button.addEventListener("click", () => {
    activeSection = button.dataset.section;
    document.querySelectorAll("[data-section]").forEach((item) => item.classList.toggle("active", item === button));
    renderQuickMeals();
  });
});

$("#clearFood").addEventListener("click", () => {
  currentDay().foods = [];
  $("#parseResult").className = "notice muted";
  $("#parseResult").textContent = "تم مسح وجبات اليوم.";
  render();
});

$("#saveDaily").addEventListener("click", () => {
  const day = currentDay();
  day.steps = Number($("#stepsInput").value) || 0;
  day.water = Number($("#waterInput").value) || 0;
  day.sleep = Number($("#sleepInput").value) || 0;
  day.weight = $("#weightInput").value;
  day.commitment = $("#commitment").value;
  day.note = $("#dayNoteInput").value;
  render();
});

["stepsInput", "waterInput", "sleepInput", "weightInput", "commitment", "dayNoteInput"].forEach((id) => {
  $(`#${id}`).addEventListener("input", () => {
    const day = currentDay();
    day.steps = Number($("#stepsInput").value) || 0;
    day.water = Number($("#waterInput").value) || 0;
    day.sleep = Number($("#sleepInput").value) || 0;
    day.weight = $("#weightInput").value;
    day.commitment = $("#commitment").value;
    day.note = $("#dayNoteInput").value;
    render();
  });
});

$("#refreshMeals").addEventListener("click", () => {
  suggestionOffset += 1;
  renderSuggestions();
});

$("#boostButton").addEventListener("click", renderBoost);

render();
