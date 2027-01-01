/* ------------------------------------------------------------------
   EDIT THIS FILE to change the phone number, rates, photos or names.
   en = English, ur = Urdu, gu = Gujarati
------------------------------------------------------------------- */

const SHOP = {
  whatsapp: "919974035327",            // country code + number, no + or spaces
  phone: "+91 99740 35327",
  email: "zahraembroidery786@gmail.com",
  video: "https://q.me-qr.com/4hf7irbn" // same link as the "Scan for Video" QR
};

/* Rates shown in the table */
const RATES = [
  { size: "3.75 × 2.5 ft", side: "single", rate: "₹350" },
  { size: "3.75 × 2.5 ft", side: "double", rate: "₹550" },
  { size: "5 × 3.75 ft",   side: "single", rate: "₹550" },
  { size: "5 × 3.75 ft",   side: "double", rate: "₹850" }
];

/* Numbered parchams. sizes:true shows the size picker. w,h = photo size.
   wave = a live waving parcham (see FLAGS in js/parcham.js) in place of a photo. */
const PARCHAMS = [
  { no: "01", wave: "1",  sizes: true, ar: "يا حسين",
    en: "Ya Hussain (a.s) Parcham", ur: "یا حسینؑ پرچم", gu: "યા હુસૈન (અ.સ) પરચમ" },
  { no: "02", wave: "3",  sizes: true, ar: "يا حسين",
    en: "Ya Hussain (a.s) Parcham, red", ur: "یا حسینؑ پرچم، سرخ", gu: "યા હુસૈન (અ.સ) પરચમ, લાલ" },
  { no: "03", wave: "4",  sizes: true, ar: "يا حسن",
    en: "Ya Hasan (a.s) Parcham, green", ur: "یا حسنؑ پرچم، سبز", gu: "યા હસન (અ.સ) પરચમ, લીલો" },
  { no: "04", img: "p04", w: 1100, h: 733,  sizes: true, ar: "لبيك يا حسين",
    en: "Labbaik Ya Hussain (a.s) Parcham", ur: "لبیک یا حسینؑ پرچم", gu: "લબ્બૈક યા હુસૈન (અ.સ) પરચમ" },
  { no: "05", wave: "6",  sizes: true, ar: "يا ساقي عطاشى كربلاء",
    en: "Ya Saqi-e-Atash-e-Karbala Parcham", ur: "یا ساقیِ عطاشیٰ کربلا پرچم", gu: "યા સાકી-એ-અતાશ-એ-કરબલા પરચમ" },
  { no: "06", img: "p06", w: 1100, h: 741,  sizes: true, ar: "لبيك يا حسين",
    en: "Labbaik Ya Hussain (a.s) Parcham, white and red", ur: "لبیک یا حسینؑ پرچم، سفید اور سرخ", gu: "લબ્બૈક યા હુસૈન (અ.સ) પરચમ, સફેદ અને લાલ" },
  { no: "07", wave: "7", sizes: true, ar: "قمر بني هاشم",
    en: "Qamar-e-Bani Hashim Parcham", ur: "قمرِ بنی ہاشم پرچم", gu: "કમર-એ-બની હાશિમ પરચમ" },
  { no: "08", wave: "9", ar: "",
    en: "Panjetan Pak (a.s) Parcham", ur: "پنجتن پاکؑ پرچم", gu: "પંજેતન પાક (અ.સ) પરચમ" },
  { no: "09", img: "p09", w: 1400, h: 732, ar: "",
    en: "Ya Shaheed, Ya Mazloom, Ya Ghareeb, Ya Qateel", ur: "یا شہید، یا مظلوم، یا غریب، یا قتیل", gu: "યા શહીદ, યા મઝલૂમ, યા ગરીબ, યા કતીલ" },
  { no: "10", img: "p10", w: 731,  h: 1300, ar: "لبيك يا حسين",
    en: "Labbaik Ya Hussain (a.s) hanging Parcham", ur: "لبیک یا حسینؑ لٹکنے والا پرچم", gu: "લબ્બૈક યા હુસૈન (અ.સ) લટકતો પરચમ" }
];

/* Photo groups */
const GALLERY = {
  alam: [
    { img: "a-alam", w: 682, h: 1100, en: "Alam Mubarak for julus", ur: "جلوس کے لیے علم مبارک", gu: "જુલૂસ માટે અલમ મુબારક" },
    { img: "a-nishan", w: 660, h: 1300, en: "Nishan Mubarak for julus", ur: "جلوس کے لیے نشان مبارک", gu: "જુલૂસ માટે નિશાન મુબારક" },
    { img: "a-stand", w: 868, h: 1100, en: "Nishan with panja and stand", ur: "پنجہ اور اسٹینڈ کے ساتھ نشان", gu: "પંજા અને સ્ટેન્ડ સાથે નિશાન" },
    { img: "a-green", w: 431, h: 1100, en: "Nishan Mubarak, green", ur: "نشان مبارک، سبز", gu: "નિશાન મુબારક, લીલો" },
    { img: "a-red", w: 431, h: 1100, en: "Nishan Mubarak, red", ur: "نشان مبارک، سرخ", gu: "નિશાન મુબારક, લાલ" },
    { img: "a-pair", w: 463, h: 1200, en: "Pair of Nishan Mubarak", ur: "نشان مبارک کی جوڑی", gu: "નિશાન મુબારકની જોડી" },
    { img: "a-pair-stand", w: 908, h: 645, en: "Pair of Nishan with panja and stand", ur: "پنجہ اور اسٹینڈ کے ساتھ نشان کی جوڑی", gu: "પંજા અને સ્ટેન્ડ સાથે નિશાનની જોડી" }
  ],
  pillar: [
    { img: "c-jafar", w: 576, h: 1043, en: "Ya Jafar-e-Sadiq (a.s) pillar cover", ur: "یا جعفرِ صادقؑ ستون کا غلاف", gu: "યા જાફર-એ-સાદિક (અ.સ) પિલર કવર" },
    { img: "c-hussain", w: 576, h: 1043, en: "Ya Hussain Al-Shaheed (a.s) pillar cover", ur: "یا حسین الشہیدؑ ستون کا غلاف", gu: "યા હુસૈન અલ-શહીદ (અ.સ) પિલર કવર" },
    { img: "c-abbas", w: 508, h: 1100, en: "Ya Abal Fazl Abbas (a.s) pillar cover", ur: "یا ابا الفضل العباسؑ ستون کا غلاف", gu: "યા અબલ ફઝલ અબ્બાસ (અ.સ) પિલર કવર" },
    { img: "c-yahussain", w: 828, h: 1100, en: "Ya Hussain (a.s) pillar cover", ur: "یا حسینؑ ستون کا غلاف", gu: "યા હુસૈન (અ.સ) પિલર કવર" }
  ],
  banner: [
    { img: "b-saqi", w: 829, h: 1100, en: "Ya Saqi-e-Atash (a.s) banner", ur: "یا ساقیِ عطاشیٰؑ بینر", gu: "યા સાકી-એ-અતાશ (અ.સ) બેનર" },
    { img: "b-saqi-2", w: 829, h: 1100, en: "Ya Saqi-e-Atash (a.s) banner in an Imambargah", ur: "امام بارگاہ میں یا ساقیِ عطاشیٰؑ بینر", gu: "ઇમામબારગાહમાં યા સાકી-એ-અતાશ (અ.સ) બેનર" },
    { img: "b-velvet", w: 900, h: 1100, en: "Ya Abal Fazl al-Abbas (a.s) velvet banner", ur: "یا ابا الفضل العباسؑ مخمل کا بینر", gu: "યા અબલ ફઝલ અલ-અબ્બાસ (અ.સ) વેલ્વેટ બેનર" },
    { img: "b-assalam", w: 1100, h: 473, en: "Assalamu Alaika Ya Aba Abdillah al-Hussain (a.s) banner", ur: "السلام علیک یا ابا عبد اللہ الحسینؑ بینر", gu: "અસ્સલામુ અલયકા યા અબા અબ્દિલ્લાહ અલ-હુસૈન (અ.સ) બેનર" }
  ],
  ideas: [
    { img: "i-minbar", w: 1300, h: 558, en: "Minbar banner, Salawat and names of the 12 Imams (a.s)", ur: "منبر کا بینر، صلوات اور بارہ اماموںؑ کے نام", gu: "મિમ્બર બેનર, સલવાત અને 12 ઇમામો (અ.સ)ના નામ" },
    { img: "i-fatema", w: 1060, h: 833, en: "Ya Fatema Zahra (s.a) banner", ur: "یا فاطمہ زہراؑ بینر", gu: "યા ફાતેમા ઝહરા (સ.અ) બેનર" },
    { img: "i-abbas", w: 1060, h: 833, en: "Abbas (a.s) calligraphy banner", ur: "عباسؑ خطاطی بینر", gu: "અબ્બાસ (અ.સ) કેલિગ્રાફી બેનર" },
    { img: "i-ummulbaneen", w: 690, h: 1020, en: "Ya Umm-ul-Baneen (s.a)", ur: "یا ام البنینؑ", gu: "યા ઉમ્મુલ બનીન (સ.અ)" },
    { img: "i-assalam", w: 690, h: 1020, en: "Assalam Alal Hussain (a.s)", ur: "السلام علی الحسینؑ", gu: "અસ્સલામ અલલ હુસૈન (અ.સ)" },
    { img: "i-qateel", w: 690, h: 1020, en: "Qateel-ul-Abarat drop banner", ur: "قتیل العبرات ڈراپ بینر", gu: "કતીલુલ અબરાત ડ્રોપ બેનર" }
  ],
  minbar: [
    { img: "n-hussain", w: 552, h: 1100, en: "Ya Hussain (a.s) Nishan", ur: "یا حسینؑ نشان", gu: "યા હુસૈન (અ.સ) નિશાન" },
    { img: "n-abbas", w: 552, h: 1100, en: "Ya Abal Fazl Abbas (a.s) Nishan", ur: "یا ابا الفضل العباسؑ نشان", gu: "યા અબલ ફઝલ અબ્બાસ (અ.સ) નિશાન" },
    { img: "n-panjetan", w: 552, h: 1100, en: "Panjetan Pak (a.s) Nishan", ur: "پنجتن پاکؑ نشان", gu: "પંજેતન પાક (અ.સ) નિશાન" },
    { img: "n-wall", w: 540, h: 530, en: "Wall-mounted Nishan set", ur: "دیوار پر لگنے والا نشان سیٹ", gu: "દીવાલ પર લગાવવાનો નિશાન સેટ" },
    { img: "n-white", w: 765, h: 751, en: "Ya Hussain (a.s) white Parcham", ur: "یا حسینؑ سفید پرچم", gu: "યા હુસૈન (અ.સ) સફેદ પરચમ" }
  ]
};

/* All other words on the page */
const TEXT = {
  en: {
    custom_h: "We also take custom orders", custom_p: "Did not find what you need here? Tell us, and it will be made for you.",
    custom_list: ["Any size", "Any colour", "Any name or inscription", "Any cloth: satin, velvet and more"], custom_btn: "Place a custom order",
    title: "Zahra Embroidery", nav_parcham: "Parcham", nav_alam: "Alam", nav_pillar: "Pillars", nav_banner: "Banners", nav_minbar: "Minbar", nav_order: "Order",
    hero_line: "Husseini Parcham, Alam and Nishan Mubarak, banners and pillar covers. Made from cloth, in any size, any colour and with any name.",
    see: "See the Parchams", wa: "Order on WhatsApp", order: "Order", order_no: "Order No.",
    parcham_h: "Husseini Parcham", parcham_p: "All orders, small or big, are accepted. Patch work, royal dora (thread) or machine work, in any size and with any inscription.",
    size: "Size", side: "Side", rate: "Rate", single: "Single", double: "Double", custom: "Custom size", pick: "Choose size and side",
    rate_for: "Rates for Parcham 01, 02 and 03", rate_note: "Any custom size can be made. Price will be charged according to the size.", roof: "Ya Hussain (a.s) Parcham on a rooftop",
    f1: "Strong stitching", f2: "Strong satin fabric", f3: "Custom size",
    mashk_h: "Mashk-e-Sakina (a.s)", mashk_p: "Made by hand from cloth and dallap, in any size.",
    alam_h: "Alam and Nishan Mubarak for julus", alam_p: "Double size. Made on cloth of any colour, with any name, in machine embroidery. Heavy or simple lace is applied as you ask, along with fringes and tassels (resa) of silk thread.", alam_note: "Orders for julus and Imambada are open now. Please order in advance.",
    pillar_h: "Pillar covers", pillar_p: "Made on cloth of any colour, with any name, in machine embroidery. The cloth for pillars and banners is also provided.",
    banner_h: "Banners for behind the Taziya Khana, Alam and Minbar", banner_p: "Machine embroidery on velvet, in any colour and any size. The design is made on computer and shown to you before stitching.", banner_note: "The full width of the cloth is used. If the size is larger, seams will be stitched.",
    ideas_h: "Banner design ideas", ideas_p: "Choose any design. It is made to order on velvet with machine embroidery, in any colour and any size.",
    minbar_h: "Nishan and flags for Minbar and Majlis", minbar_p: "Made on cloth of any colour, with any name, in machine embroidery. Fringes and tassels (resa) of silk thread, as you ask.",
    also_h: "Also made to order", also: ["Frame of the names of Panjetan Pak (a.s)", "Tassels and fringes (resa / fumta) for Alam or Nishan Mubarak", "Banner from cloth, any size", "Any size, any colour, any name"],
    also_cap: "Panjetan Pak (a.s) names in embroidery",
    end_h: "Send your order on WhatsApp", end_p: "Tell us the Parcham number or send a photo, with the size, colour and name you need.",
    owner: "Kasamali Bhagaliya", insta: "Scan to follow @zahra_embroidery", video: "Watch the video",
    open: "View larger", close: "Close", prev: "Previous", next: "Next", menu: "Sections", language: "Language", salam: "Assalamu Alaikum"
  },
  ur: {
    custom_h: "ہم آپ کی پسند کے آرڈر بھی لیتے ہیں", custom_p: "جو چاہیے وہ یہاں نہیں ملا؟ ہمیں بتائیں، آپ کے لیے بنا دیا جائے گا۔",
    custom_list: ["ہر سائز", "ہر رنگ", "ہر نام یا تحریر", "ہر کپڑا: ساٹن، مخمل وغیرہ"], custom_btn: "اپنی پسند کا آرڈر دیں",
    title: "زہرا ایمبرائڈری", nav_parcham: "پرچم", nav_alam: "علم", nav_pillar: "ستون", nav_banner: "بینر", nav_minbar: "منبر", nav_order: "آرڈر",
    hero_line: "حسینی پرچم، علم اور نشان مبارک، بینر اور ستون کے غلاف۔ کپڑے سے تیار، ہر سائز، ہر رنگ اور ہر نام کے ساتھ۔",
    see: "پرچم دیکھیں", wa: "واٹس ایپ پر آرڈر کریں", order: "آرڈر کریں", order_no: "آرڈر نمبر",
    parcham_h: "حسینی پرچم", parcham_p: "چھوٹا ہو یا بڑا، ہر آرڈر لیا جاتا ہے۔ پیچ ورک، رائل ڈورا (دھاگا) یا مشین کا کام، ہر سائز اور ہر تحریر کے ساتھ۔",
    size: "سائز", side: "طرف", rate: "قیمت", single: "ایک طرف", double: "دونوں طرف", custom: "اپنا سائز", pick: "سائز اور طرف چنیں",
    rate_for: "پرچم 01، 02 اور 03 کی قیمت", rate_note: "ہر سائز بنایا جا سکتا ہے۔ قیمت سائز کے مطابق ہوگی۔", roof: "چھت پر یا حسینؑ پرچم",
    f1: "مضبوط سلائی", f2: "مضبوط ساٹن کپڑا", f3: "اپنی پسند کا سائز",
    mashk_h: "مشکِ سکینہؑ", mashk_p: "کپڑے اور ڈلّپ سے ہاتھ کا کام، ہر سائز میں۔",
    alam_h: "جلوس کے لیے علم اور نشان مبارک", alam_p: "ڈبل سائز۔ ہر رنگ کے کپڑے پر، ہر نام کے ساتھ، مشین کی کڑھائی۔ آپ کی خواہش کے مطابق بھاری یا سادہ لیس، اور ریشمی دھاگے کی جھالر (ریسا)۔", alam_note: "جلوس اور امام باڑے کے لیے آرڈر جاری ہیں۔ براہِ کرم پہلے سے آرڈر دیں۔",
    pillar_h: "ستون کے غلاف", pillar_p: "ہر رنگ کے کپڑے پر، ہر نام کے ساتھ، مشین کی کڑھائی۔ ستون اور بینر کا کپڑا بھی فراہم کیا جاتا ہے۔",
    banner_h: "تعزیہ خانہ، علم اور منبر کے پیچھے کے بینر", banner_p: "مخمل پر مشین کی کڑھائی، ہر رنگ اور ہر سائز میں۔ سلائی سے پہلے کمپیوٹر پر ڈیزائن بنا کر دکھایا جاتا ہے۔", banner_note: "کپڑے کی پوری چوڑائی استعمال ہوتی ہے۔ سائز بڑا ہو تو جوڑ کی سلائی ہوگی۔",
    ideas_h: "بینر کے ڈیزائن", ideas_p: "کوئی بھی ڈیزائن چنیں۔ مخمل پر مشین کی کڑھائی سے، ہر رنگ اور ہر سائز میں آرڈر پر تیار ہوتا ہے۔",
    minbar_h: "منبر اور مجلس کے لیے نشان اور پرچم", minbar_p: "ہر رنگ کے کپڑے پر، ہر نام کے ساتھ، مشین کی کڑھائی۔ آپ کی خواہش کے مطابق ریشمی دھاگے کی جھالر (ریسا)۔",
    also_h: "یہ بھی آرڈر پر بنتا ہے", also: ["پنجتن پاکؑ کے ناموں کا فریم", "علم یا نشان مبارک کے لیے جھالر (ریسا / پھمتا)", "کپڑے کا بینر، ہر سائز", "ہر سائز، ہر رنگ، ہر نام"],
    also_cap: "پنجتن پاکؑ کے نام، کڑھائی میں",
    end_h: "اپنا آرڈر واٹس ایپ پر بھیجیں", end_p: "پرچم کا نمبر بتائیں یا تصویر بھیجیں، ساتھ میں سائز، رنگ اور نام لکھیں۔",
    owner: "قاسم علی بھاگلیہ", insta: "‎@zahra_embroidery کو فالو کرنے کے لیے اسکین کریں", video: "ویڈیو دیکھیں",
    open: "بڑا دیکھیں", close: "بند کریں", prev: "پچھلا", next: "اگلا", menu: "حصے", language: "زبان", salam: "السلام علیکم"
  },
  gu: {
    custom_h: "તમારી પસંદ પ્રમાણે પણ ઓર્ડર લઈએ છીએ", custom_p: "તમારે જે જોઈએ તે અહીં ન મળ્યું? અમને જણાવો, તમારા માટે બનાવી આપીશું.",
    custom_list: ["કોઈ પણ સાઇઝ", "કોઈ પણ રંગ", "કોઈ પણ નામ કે લખાણ", "કોઈ પણ કાપડ: સાટિન, વેલ્વેટ વગેરે"], custom_btn: "તમારી પસંદનો ઓર્ડર આપો",
    title: "ઝહરા એમ્બ્રોઇડરી", nav_parcham: "પરચમ", nav_alam: "અલમ", nav_pillar: "પિલર", nav_banner: "બેનર", nav_minbar: "મિમ્બર", nav_order: "ઓર્ડર",
    hero_line: "હુસૈની પરચમ, અલમ અને નિશાન મુબારક, બેનર અને પિલર કવર. કાપડમાંથી બનાવેલ, કોઈ પણ સાઇઝ, કોઈ પણ રંગ અને કોઈ પણ નામ સાથે.",
    see: "પરચમ જુઓ", wa: "WhatsApp પર ઓર્ડર કરો", order: "ઓર્ડર કરો", order_no: "ઓર્ડર નં.",
    parcham_h: "હુસૈની પરચમ", parcham_p: "નાના કે મોટા, દરેક ઓર્ડર લેવામાં આવશે. પેચ વર્ક, રોયલ દોરા અથવા મશીન વર્ક, કોઈ પણ સાઇઝ અને કોઈ પણ લખાણ સાથે.",
    size: "સાઇઝ", side: "બાજુ", rate: "ભાવ", single: "સિંગલ", double: "ડબલ", custom: "તમારી સાઇઝ", pick: "સાઇઝ અને બાજુ પસંદ કરો",
    rate_for: "પરચમ 01, 02 અને 03 ના ભાવ", rate_note: "કોઈ પણ સાઇઝ બનાવી શકાય છે. ભાવ સાઇઝ પ્રમાણે લેવામાં આવશે.", roof: "ધાબા પર યા હુસૈન (અ.સ) પરચમ",
    f1: "મજબૂત સિલાઈ", f2: "મજબૂત સાટિન કાપડ", f3: "તમારી પસંદની સાઇઝ",
    mashk_h: "મશ્ક-એ-સકીના (અ.સ)", mashk_p: "કાપડ અને ડલ્લપમાંથી હાથે બનાવેલ, કોઈ પણ સાઇઝમાં.",
    alam_h: "જુલૂસ માટે અલમ અને નિશાન મુબારક", alam_p: "ડબલ સાઇઝ. કોઈ પણ રંગના કાપડ પર, કોઈ પણ નામ સાથે, મશીન એમ્બ્રોઇડરી. તમારી માંગ પ્રમાણે ભારે અથવા સાદી લેસ, અને રેશમી દોરાના રેસા.", alam_note: "જુલૂસ અને ઇમામવાડા માટે ઓર્ડર ચાલુ છે. મહેરબાની કરીને અગાઉથી ઓર્ડર આપો.",
    pillar_h: "પિલર કવર", pillar_p: "કોઈ પણ રંગના કાપડ પર, કોઈ પણ નામ સાથે, મશીન એમ્બ્રોઇડરી. પિલર અને બેનર માટેનું કાપડ પણ આપવામાં આવશે.",
    banner_h: "તાઝિયા ખાના, અલમ અને મિમ્બર પાછળના બેનર", banner_p: "વેલ્વેટ પર મશીન એમ્બ્રોઇડરી, કોઈ પણ રંગ અને કોઈ પણ સાઇઝમાં. સિલાઈ પહેલાં કમ્પ્યુટર ડિઝાઇન બનાવીને બતાવવામાં આવશે.", banner_note: "કાપડનો જેટલો પનો હોય તેટલો વપરાશે. સાઇઝ મોટી હોય તો સાંધાની સિલાઈ આવશે.",
    ideas_h: "બેનર ડિઝાઇન", ideas_p: "કોઈ પણ ડિઝાઇન પસંદ કરો. વેલ્વેટ પર મશીન એમ્બ્રોઇડરીથી, કોઈ પણ રંગ અને કોઈ પણ સાઇઝમાં ઓર્ડર પર બનાવવામાં આવશે.",
    minbar_h: "મિમ્બર અને મજલિસ માટે નિશાન અને પરચમ", minbar_p: "કોઈ પણ રંગના કાપડ પર, કોઈ પણ નામ સાથે, મશીન એમ્બ્રોઇડરી. તમારી માંગ પ્રમાણે રેશમી દોરાના રેસા.",
    also_h: "આ પણ ઓર્ડર પર બને છે", also: ["પંજેતન પાક (અ.સ)ના નામની ફ્રેમ", "અલમ અથવા નિશાન મુબારક માટે રેસા / ફુમતા", "કાપડનું બેનર, કોઈ પણ સાઇઝ", "કોઈ પણ સાઇઝ, કોઈ પણ રંગ, કોઈ પણ નામ"],
    also_cap: "પંજેતન પાક (અ.સ)ના નામ, એમ્બ્રોઇડરીમાં",
    end_h: "તમારો ઓર્ડર WhatsApp પર મોકલો", end_p: "પરચમનો નંબર જણાવો અથવા ફોટો મોકલો, સાથે સાઇઝ, રંગ અને નામ લખો.",
    owner: "કાસમઅલી ભાગલિયા", insta: "@zahra_embroidery ને ફોલો કરવા સ્કેન કરો", video: "વિડિયો જુઓ",
    open: "મોટું જુઓ", close: "બંધ કરો", prev: "પાછળ", next: "આગળ", menu: "વિભાગો", language: "ભાષા", salam: "અસ્સલામુ અલયકુમ"
  }
};

/* Small line under the Urdu verse, per language (Urdu needs none) */
const VERSE = {
  en: ["Abbas se kehna hai keh ghar aao na Maula", "Tum apni ziyarat hamen karwao na Maula", "Ek tohfa tumhara hai woh lay jao na Maula", "Pani sy bhari Mashk-e-Sakina tumhen dena hai"],
  gu: ["અબ્બાસ સે કહના હૈ કે ઘર આઓ ના મૌલા", "તુમ અપની ઝિયારત હમેં કરવાઓ ના મૌલા", "એક તોહફા તુમ્હારા હૈ વો લે જાઓ ના મૌલા", "પાની સે ભરી મશ્ક-એ-સકીના તુમ્હેં દેના હૈ"]
};

/* WhatsApp order messages, sent in the language the customer has chosen */
const MSG = {
  en: { general: "I would like to place an order with Zahra Embroidery.", want: "I would like to order:", custom: "I would like to place a CUSTOM order:",
    which: "Item / Parcham No.", item: "Item", no: "Parcham No.", design: "Design", size: "Size", qty: "Quantity",
    kind: "Item (parcham / alam / banner / pillar cover)", name: "Name or inscription", colour: "Colour", cloth: "Cloth" },
  ur: { general: "مجھے زہرا ایمبرائڈری سے آرڈر دینا ہے۔", want: "مجھے یہ آرڈر کرنا ہے:", custom: "مجھے اپنی پسند کا آرڈر دینا ہے:",
    which: "چیز / پرچم نمبر", item: "چیز", no: "پرچم نمبر", design: "ڈیزائن", size: "سائز", qty: "تعداد",
    kind: "چیز (پرچم / علم / بینر / ستون کا غلاف)", name: "نام یا تحریر", colour: "رنگ", cloth: "کپڑا" },
  gu: { general: "મારે ઝહરા એમ્બ્રોઇડરીમાં ઓર્ડર આપવો છે.", want: "મારે આ ઓર્ડર કરવો છે:", custom: "મારે મારી પસંદ પ્રમાણેનો ઓર્ડર આપવો છે:",
    which: "વસ્તુ / પરચમ નંબર", item: "વસ્તુ", no: "પરચમ નંબર", design: "ડિઝાઇન", size: "સાઇઝ", qty: "નંગ",
    kind: "વસ્તુ (પરચમ / અલમ / બેનર / પિલર કવર)", name: "નામ કે લખાણ", colour: "રંગ", cloth: "કાપડ" }
};
