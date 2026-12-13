/* ==========================================
   CHAPTER TITLES — Bangla and Nepali
   The chapter data (vocabulary, grammar, kanji)
   keeps its English `title`; this map gives the
   bn/ne version of each title, keyed by that
   English text. chapterTitle(title) returns the
   title in the current site language, falling
   back to English when a title has no entry yet
   (N4–N1 still to come).
   Loaded by pages/chapter.html, chapters.html
   and quiz.html.
========================================== */

window.chapterTitlesI18n = {

    /* ---------- N5 vocabulary ---------- */
    "Introductions, People & Numbers": { bn: "পরিচয়, মানুষ ও সংখ্যা", ne: "परिचय, मानिस र सङ्ख्या" },
    "Things Around Us": { bn: "আমাদের চারপাশের জিনিস", ne: "हाम्रो वरिपरिका चीजहरू" },
    "Places, Floors & Prices": { bn: "জায়গা, তলা ও দাম", ne: "ठाउँ, तल्ला र मूल्य" },
    "Time, Days & Daily Verbs": { bn: "সময়, দিন ও প্রতিদিনের ক্রিয়া", ne: "समय, दिन र दैनिक क्रियापद" },
    "Going & Coming: Transport and Dates": { bn: "যাওয়া-আসা: যানবাহন ও তারিখ", ne: "जाने-आउने: यातायात र मिति" },
    "Food, Drink & Everyday Actions": { bn: "খাবার, পানীয় ও দৈনন্দিন কাজ", ne: "खाना, पेय र दैनिक काम" },
    "Family, Tools, Giving & Receiving": { bn: "পরিবার, জিনিসপত্র, দেওয়া ও পাওয়া", ne: "परिवार, सामान, दिने र पाउने" },
    "Describing Things: Adjectives & Colours": { bn: "বর্ণনা: বিশেষণ ও রং", ne: "वर्णन: विशेषण र रङ" },
    "Likes, Skills & Hobbies": { bn: "পছন্দ, দক্ষতা ও শখ", ne: "मनपर्ने कुरा, सीप र सोख" },
    "Home, Places & Position": { bn: "বাড়ি, জায়গা ও অবস্থান", ne: "घर, ठाउँ र स्थिति" },
    "Counting, Quantities & Fruit": { bn: "গণনা, পরিমাণ ও ফল", ne: "गन्ती, परिमाण र फलफूल" },
    "Seasons, Weather & Travel": { bn: "ঋতু, আবহাওয়া ও ভ্রমণ", ne: "ऋतु, मौसम र यात्रा" },
    "Town, Shops & Eating Out": { bn: "শহর, দোকান ও বাইরে খাওয়া", ne: "सहर, पसल र बाहिर खाना" },
    "Requests & Actions (て-Form)": { bn: "অনুরোধ ও কাজ (て-রূপ)", ne: "अनुरोध र काम (て-रूप)" },
    "Living, Working & Rules": { bn: "বসবাস, কাজ ও নিয়ম", ne: "बसोबास, काम र नियम" },
    "Body Description & Daily Steps": { bn: "শরীরের বর্ণনা ও দৈনন্দিন ধাপ", ne: "शरीरको वर्णन र दैनिक चरण" },
    "Health & Things You Must Do": { bn: "স্বাস্থ্য ও যা অবশ্যই করতে হয়", ne: "स्वास्थ्य र गर्नैपर्ने कुरा" },
    "Abilities, Hobbies & Workplace": { bn: "সামর্থ্য, শখ ও কর্মস্থল", ne: "क्षमता, सोख र कार्यस्थल" },
    "Experiences & Changes": { bn: "অভিজ্ঞতা ও পরিবর্তন", ne: "अनुभव र परिवर्तन" },
    "Casual Speech": { bn: "সাধারণ (ঘরোয়া) কথাবার্তা", ne: "सामान्य (अनौपचारिक) बोली" },
    "Opinions, News & Society": { bn: "মতামত, খবর ও সমাজ", ne: "विचार, समाचार र समाज" },
    "Clothes & Describing People": { bn: "পোশাক ও মানুষের বর্ণনা", ne: "लुगा र मानिसको वर्णन" },
    "Roads, Directions & Traffic": { bn: "রাস্তা, দিক ও যানজট", ne: "सडक, दिशा र ट्राफिक" },
    "Helping Each Other": { bn: "একে অপরকে সাহায্য", ne: "एकअर्कालाई सहयोग" },
    "Life Events & Plans": { bn: "জীবনের ঘটনা ও পরিকল্পনা", ne: "जीवनका घटना र योजना" },

    /* ---------- N5 grammar ---------- */
    "Introductions: は・です": { bn: "পরিচয়: は・です", ne: "परिचय: は・です" },
    "This and That: これ・それ・あれ": { bn: "এটা আর ওটা: これ・それ・あれ", ne: "यो र त्यो: これ・それ・あれ" },
    "Here and There: ここ・そこ・あそこ": { bn: "এখানে আর ওখানে: ここ・そこ・あそこ", ne: "यहाँ र त्यहाँ: ここ・そこ・あそこ" },
    "Time and the ます-Form": { bn: "সময় ও ます-রূপ", ne: "समय र ます-रूप" },
    "Going, Coming and Returning": { bn: "যাওয়া, আসা ও ফেরা", ne: "जाने, आउने र फर्कने" },
    "Doing Things: を・で・ませんか": { bn: "কাজ করা: を・で・ませんか", ne: "काम गर्ने: を・で・ませんか" },
    "Tools, Giving and Receiving": { bn: "জিনিসপত্র, দেওয়া ও পাওয়া", ne: "सामान, दिने र पाउने" },
    "Adjectives": { bn: "বিশেষণ", ne: "विशेषण" },
    "Likes, Skills and Reasons": { bn: "পছন্দ, দক্ষতা ও কারণ", ne: "मनपर्ने कुरा, सीप र कारण" },
    "There Is, There Are: あります・います": { bn: "আছে: あります・います", ne: "छ: あります・います" },
    "Numbers and Counters": { bn: "সংখ্যা ও গণনা-শব্দ", ne: "सङ्ख्या र गन्ती-शब्द" },
    "Past Adjectives and Comparison": { bn: "বিশেষণের অতীত রূপ ও তুলনা", ne: "विशेषणको भूत रूप र तुलना" },
    "Wants and Purpose: 欲しい・〜たい": { bn: "চাওয়া ও উদ্দেশ্য: 欲しい・〜たい", ne: "चाहना र उद्देश्य: 欲しい・〜たい" },
    "The て-Form": { bn: "て-রূপ", ne: "て-रूप" },
    "Permission, Rules and States": { bn: "অনুমতি, নিয়ম ও অবস্থা", ne: "अनुमति, नियम र अवस्था" },
    "Joining Sentences": { bn: "বাক্য জোড়া লাগানো", ne: "वाक्य जोड्ने" },
    "The ない-Form": { bn: "ない-রূপ", ne: "ない-रूप" },
    "The Dictionary Form": { bn: "অভিধান রূপ (辞書形)", ne: "शब्दकोश रूप (辞書形)" },
    "The た-Form and Experiences": { bn: "た-রূপ ও অভিজ্ঞতা", ne: "た-रूप र अनुभव" },
    "Polite and Plain Style": { bn: "ভদ্র ও সাধারণ রূপ", ne: "विनम्र र सामान्य शैली" },
    "Opinions and Reported Speech": { bn: "মতামত ও অন্যের কথা বলা", ne: "विचार र अरूको भनाइ" },
    "Describing Nouns with Sentences": { bn: "বাক্য দিয়ে বিশেষ্যের বর্ণনা", ne: "वाक्यले नामको वर्णन" },
    "When and If: とき・と": { bn: "যখন ও যদি: とき・と", ne: "जब र यदि: とき・と" },
    "Doing Things for Others: くれます": { bn: "অন্যের জন্য কিছু করা: くれます", ne: "अरूका लागि गर्ने: くれます" },
    "Conditionals: たら・ても": { bn: "শর্ত: たら・ても", ne: "सर्त: たら・ても" },

    /* ---------- N5 kanji ---------- */
    "Numbers": { bn: "সংখ্যা", ne: "सङ्ख्या" },
    "Days & Time": { bn: "দিন ও সময়", ne: "दिन र समय" },
    "People & Life": { bn: "মানুষ ও জীবন", ne: "मानिस र जीवन" },
    "Time": { bn: "সময়", ne: "समय" },
    "Nature": { bn: "প্রকৃতি", ne: "प्रकृति" },
    "Body & Actions": { bn: "শরীর ও কাজ", ne: "शरीर र काम" },
    "Position & Direction": { bn: "অবস্থান ও দিক", ne: "स्थिति र दिशा" },
    "Calendar Words": { bn: "ক্যালেন্ডারের শব্দ", ne: "पात्रोका शब्द" },
    "Family & School": { bn: "পরিবার ও স্কুল", ne: "परिवार र विद्यालय" },
    "Self & Senses": { bn: "নিজে ও ইন্দ্রিয়", ne: "आफू र इन्द्रिय" },
    "Countries & Directions": { bn: "দেশ ও দিক", ne: "देश र दिशा" },
    "Weather & Nature II": { bn: "আবহাওয়া ও প্রকৃতি ২", ne: "मौसम र प्रकृति २" },
    "Speaking & Reading": { bn: "বলা ও পড়া", ne: "बोल्ने र पढ्ने" },
    "Eating & Movement": { bn: "খাওয়া ও চলাফেরা", ne: "खाने र हिँडडुल" },
    "Coming, Going & Meeting": { bn: "আসা, যাওয়া ও দেখা করা", ne: "आउने, जाने र भेट्ने" },
    "Size & Quality": { bn: "আকার ও গুণ", ne: "आकार र गुण" },
    "More Adjectives": { bn: "আরও বিশেষণ", ne: "थप विशेषण" },
    "Rest & Shopping": { bn: "বিশ্রাম ও কেনাকাটা", ne: "आराम र किनमेल" },
    "Town & Transport": { bn: "শহর ও যানবাহন", ne: "सहर र यातायात" },
    "Station & Questions": { bn: "স্টেশন ও প্রশ্ন", ne: "स्टेसन र प्रश्न" }
};

window.chapterTitle = function (title, lang) {
    if (!lang) {
        try { lang = localStorage.getItem("lang") || "en"; } catch (e) { lang = "en"; }
    }
    const entry = window.chapterTitlesI18n[title];
    return (entry && entry[lang]) || title;
};
