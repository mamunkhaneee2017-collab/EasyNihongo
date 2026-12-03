/* ==========================================
   JLPT TEST FORMAT (per level)
   The official structure the mock tests follow:
   timed test sections (in order), the scoring
   sections with their max / sectional pass
   mark, the overall pass mark, and which areas
   get the A/B/C "reference information" on the
   score report.

   Source: jlpt.jp (Test Sections & Test Times;
   Scoring Sections and Pass Marks). Test times
   are the current ones — N4/N5 revised from the
   2nd test of 2020, N1 listening 60 -> 55 min
   from Dec 2022.

   Scores: the real JLPT uses equated (scaled)
   scores. A mock test can only approximate that
   — each scoring section here is
   round(correct / questions x max), and the
   result screen says so.
========================================== */

const jlptFormat = (function () {

    const N = (en, bn, ja, ne) => ({ en, bn, ja, ne });

    const SECTION_NAMES = {
        moji: N("Language Knowledge (Vocabulary)", "ভাষাজ্ঞান (অক্ষর ও শব্দ)", "言語知識（文字・語彙）", "भाषा ज्ञान (अक्षर·शब्दावली)"),
        bunpouDokkai: N("Language Knowledge (Grammar) · Reading", "ভাষাজ্ঞান (ব্যাকরণ) · রিডিং", "言語知識（文法）・読解", "भाषा ज्ञान (व्याकरण) · पठन"),
        gengoDokkai: N("Language Knowledge (Vocabulary/Grammar) · Reading", "ভাষাজ্ঞান (অক্ষর, শব্দ, ব্যাকরণ) · রিডিং", "言語知識（文字・語彙・文法）・読解", "भाषा ज्ञान (शब्दावली·व्याकरण) · पठन"),
        choukai: N("Listening", "লিসেনিং (শোনা)", "聴解", "सुनाइ")
    };

    const GROUP_NAMES = {
        langReading: N("Language Knowledge (Vocabulary/Grammar) · Reading", "ভাষাজ্ঞান (অক্ষর, শব্দ, ব্যাকরণ) · রিডিং", "言語知識（文字・語彙・文法）・読解", "भाषा ज्ञान (शब्दावली·व्याकरण) · पठन"),
        lang: N("Language Knowledge (Vocabulary/Grammar)", "ভাষাজ্ঞান (অক্ষর, শব্দ, ব্যাকরণ)", "言語知識（文字・語彙・文法）", "भाषा ज्ञान (शब्दावली·व्याकरण)"),
        reading: N("Reading", "রিডিং", "読解", "पठन"),
        listening: N("Listening", "লিসেনিং", "聴解", "सुनाइ")
    };

    const REF_NAMES = {
        vocab: N("Vocabulary", "অক্ষর ও শব্দ", "文字・語彙", "शब्दावली"),
        grammar: N("Grammar", "ব্যাকরণ", "文法", "व्याकरण"),
        reading: N("Reading", "রিডিং", "読解", "पठन")
    };

    // Question types (問題 kinds) used in mock-test data.
    const MONDAI_TYPES = {
        "kanji-reading": N("Kanji reading", "কাঞ্জির উচ্চারণ", "漢字読み", "खान्जी पठन"),
        "orthography": N("Orthography (writing)", "সঠিক বানান", "表記", "लेखन"),
        "word-formation": N("Word formation", "শব্দ গঠন (উপসর্গ/প্রত্যয়)", "語形成", "शब्द निर्माण"),
        "context": N("Contextually-defined expressions", "প্রসঙ্গ অনুযায়ী শব্দ", "文脈規定", "सन्दर्भ अनुसार शब्द"),
        "paraphrase": N("Paraphrases", "সমার্থক বাক্য", "言い換え類義", "समानार्थी वाक्य"),
        "usage": N("Usage", "শব্দের ব্যবহার", "用法", "प्रयोग"),
        "grammar-form": N("Selecting grammar form", "সঠিক ব্যাকরণ বাছাই", "文法形式の判断", "व्याकरण रूप छनोट"),
        "sentence-order": N("Sentence composition (★)", "বাক্য সাজানো (★)", "文の組み立て", "वाक्य निर्माण (★)"),
        "text-grammar": N("Text grammar", "অনুচ্ছেদের ব্যাকরণ", "文章の文法", "अनुच्छेदको व्याकरण"),
        "reading-short": N("Comprehension (short passages)", "ছোট লেখা বোঝা", "内容理解（短文）", "छोटो लेख बुझाइ"),
        "reading-mid": N("Comprehension (mid-size passages)", "মাঝারি লেখা বোঝা", "内容理解（中文）", "मध्यम लेख बुझाइ"),
        "reading-long": N("Comprehension (long passages)", "দীর্ঘ লেখা বোঝা", "内容理解（長文）", "लामो लेख बुझाइ"),
        "integrated-reading": N("Integrated comprehension", "দুটি লেখা মিলিয়ে বোঝা", "統合理解", "दुई लेख मिलाएर बुझाइ"),
        "thematic": N("Thematic comprehension (long passage)", "লেখকের মূল বক্তব্য বোঝা", "主張理解（長文）", "लेखकको मुख्य विचार बुझाइ"),
        "info-retrieval": N("Information retrieval", "তথ্য খুঁজে বের করা", "情報検索", "सूचना खोजी"),
        "task": N("Task-based comprehension", "কী করতে হবে বোঝা", "課題理解", "कार्य बुझाइ"),
        "point": N("Comprehension of key points", "মূল তথ্য বোঝা", "ポイント理解", "मुख्य बुँदा बुझाइ"),
        "summary": N("Summary comprehension", "মূল বক্তব্য বোঝা", "概要理解", "सारांश बुझाइ"),
        "utterance": N("Verbal expressions", "পরিস্থিতি অনুযায়ী কী বলবে", "発話表現", "परिस्थिति अनुसार अभिव्यक्ति"),
        "integrated": N("Integrated listening", "একাধিক তথ্য মিলিয়ে বোঝা", "統合理解", "धेरै जानकारी मिलाएर बुझाइ"),
        "response": N("Quick response", "তাৎক্ষণিক উত্তর", "即時応答", "तुरुन्त प्रतिक्रिया")
    };

    // N4/N5: vocabulary+grammar+reading share ONE scoring section (0-120).
    // N1-N3: three separate 0-60 sections. Sectional pass mark 19/60 (38/120).
    const LEVELS = {
        n5: {
            passTotal: 80, maxTotal: 180,
            sections: [
                { id: "moji", name: SECTION_NAMES.moji, minutes: 20 },
                { id: "bunpouDokkai", name: SECTION_NAMES.bunpouDokkai, minutes: 40 },
                { id: "choukai", name: SECTION_NAMES.choukai, minutes: 30 }
            ],
            groups: [
                { id: "langReading", name: GROUP_NAMES.langReading, max: 120, min: 38 },
                { id: "listening", name: GROUP_NAMES.listening, max: 60, min: 19 }
            ],
            refs: ["vocab", "grammar", "reading"]
        },
        n4: {
            passTotal: 90, maxTotal: 180,
            sections: [
                { id: "moji", name: SECTION_NAMES.moji, minutes: 25 },
                { id: "bunpouDokkai", name: SECTION_NAMES.bunpouDokkai, minutes: 55 },
                { id: "choukai", name: SECTION_NAMES.choukai, minutes: 35 }
            ],
            groups: [
                { id: "langReading", name: GROUP_NAMES.langReading, max: 120, min: 38 },
                { id: "listening", name: GROUP_NAMES.listening, max: 60, min: 19 }
            ],
            refs: ["vocab", "grammar", "reading"]
        },
        n3: {
            passTotal: 95, maxTotal: 180,
            sections: [
                { id: "moji", name: SECTION_NAMES.moji, minutes: 30 },
                { id: "bunpouDokkai", name: SECTION_NAMES.bunpouDokkai, minutes: 70 },
                { id: "choukai", name: SECTION_NAMES.choukai, minutes: 40 }
            ],
            groups: [
                { id: "lang", name: GROUP_NAMES.lang, max: 60, min: 19 },
                { id: "reading", name: GROUP_NAMES.reading, max: 60, min: 19 },
                { id: "listening", name: GROUP_NAMES.listening, max: 60, min: 19 }
            ],
            refs: ["vocab", "grammar"]
        },
        n2: {
            passTotal: 90, maxTotal: 180,
            sections: [
                { id: "gengoDokkai", name: SECTION_NAMES.gengoDokkai, minutes: 105 },
                { id: "choukai", name: SECTION_NAMES.choukai, minutes: 50 }
            ],
            groups: [
                { id: "lang", name: GROUP_NAMES.lang, max: 60, min: 19 },
                { id: "reading", name: GROUP_NAMES.reading, max: 60, min: 19 },
                { id: "listening", name: GROUP_NAMES.listening, max: 60, min: 19 }
            ],
            refs: ["vocab", "grammar"]
        },
        n1: {
            passTotal: 100, maxTotal: 180,
            sections: [
                { id: "gengoDokkai", name: SECTION_NAMES.gengoDokkai, minutes: 110 },
                { id: "choukai", name: SECTION_NAMES.choukai, minutes: 55 }
            ],
            groups: [
                { id: "lang", name: GROUP_NAMES.lang, max: 60, min: 19 },
                { id: "reading", name: GROUP_NAMES.reading, max: 60, min: 19 },
                { id: "listening", name: GROUP_NAMES.listening, max: 60, min: 19 }
            ],
            refs: ["vocab", "grammar"]
        }
    };

    // Reference-information grade from the share of correct answers.
    function refGrade(ratio) {
        if (ratio >= 0.67) return "A";
        if (ratio >= 0.34) return "B";
        return "C";
    }

    return { LEVELS, SECTION_NAMES, GROUP_NAMES, REF_NAMES, MONDAI_TYPES, refGrade };

})();

if (typeof module !== "undefined" && module.exports) {
    module.exports = jlptFormat;
}
