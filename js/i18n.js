/* ==========================================
   EASY JAPANESE — TRANSLATION ENGINE
   Applies strings from locales/*.js to any
   element carrying data-i18n="key". Every
   locale file must be loaded as a <script> tag
   before this file (see index.html) — they set
   window.XX_STRINGS globals, read here.

   Adding a language later is a two-step, no-
   code-change process: drop in locales/xx.js
   (window.XX_STRINGS = {...}), add "xx" to the
   LANGUAGES list below, and add its option to
   components/header.js's #langMenu.
========================================== */

window.EasyNihongoI18n = (function () {

    const LANGUAGES = ["en", "bn", "ja", "ne"];

    const STRINGS = {};
    LANGUAGES.forEach((code) => {
        STRINGS[code] = window[code.toUpperCase() + "_STRINGS"] || {};
    });

    function apply(lang) {

        const dict = STRINGS[lang] || STRINGS.en;

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.dataset.i18n;
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        // Placeholders/titles can't take translated HTML via [data-i18n]
        // (that sets innerHTML) — a separate attribute pair covers them.
        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            const key = el.dataset.i18nPlaceholder;
            if (dict[key] !== undefined) {
                el.setAttribute("placeholder", dict[key]);
            }
        });

        // Tooltips (title) and screen-reader labels (aria-label).
        document.querySelectorAll("[data-i18n-title]").forEach((el) => {
            const text = dict[el.dataset.i18nTitle] ?? STRINGS.en[el.dataset.i18nTitle];
            if (text !== undefined) el.setAttribute("title", text);
        });
        document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
            const text = dict[el.dataset.i18nAria] ?? STRINGS.en[el.dataset.i18nAria];
            if (text !== undefined) el.setAttribute("aria-label", text);
        });

        document.documentElement.lang = STRINGS[lang] ? lang : "en";

        // Lets page scripts re-render text they build in JS (validation
        // messages, summaries) — see js/pages/contact.js.
        document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang } }));

    }

    function setLanguage(lang) {
        apply(STRINGS[lang] ? lang : "en");
    }

    // Apply the saved (or default) language as soon as the DOM the
    // header/footer inject is ready. Called again by js/utils.js
    // whenever the user picks a different language.
    document.addEventListener("DOMContentLoaded", () => {
        setLanguage(localStorage.getItem("lang") || "en");
    });

    // Bangla and Nepali text uses its own digits (১২৩ / १२३). Numbers that
    // fill a {placeholder} are converted so a sentence never mixes scripts
    // ("মোট 5 মিনিট" → "মোট ৫ মিনিট"). Only plain numbers / percentages are
    // touched — emails, dates and words pass through unchanged.
    function localDigits(value, lang) {
        lang = lang || currentLang();
        const set = lang === "bn" ? "০১২৩৪৫৬৭৮৯" : lang === "ne" ? "०१२३४५६७८९" : null;
        if (!set || value === null || value === undefined) return value;
        const str = String(value);
        if (typeof value !== "number" && !/^[\d.,/%\s–-]+$/.test(str)) return value;
        return str.replace(/\d/g, (d) => set[d]);
    }
    window.localDigits = localDigits;

    function currentLang() {
        const lang = localStorage.getItem("lang") || "en";
        return STRINGS[lang] ? lang : "en";
    }

    // Translate one key for text built in JS: t("key", { n: 3 }) fills {n}.
    // Falls back to English, then to the key itself.
    function t(key, vars) {
        let s = (STRINGS[currentLang()] || {})[key];
        if (s === undefined) s = STRINGS.en[key];
        if (s === undefined) s = key;
        if (vars) s = String(s).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? localDigits(vars[k]) : m));
        return s;
    }

    // Re-apply the current language, for content a page added later.
    function refresh() {
        apply(currentLang());
    }

    return { setLanguage, LANGUAGES, t, currentLang, refresh, localDigits };

})();
