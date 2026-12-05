/* ==========================================
   EASY JAPANESE — SHARED UTILITIES
   Single implementation of behavior that used
   to be copy-pasted (and sometimes missing)
   across page-specific files: dark mode,
   mobile menu, language switcher, back-to-top,
   counters, FAQ accordion, scroll-reveal and
   button ripple.

   Load this AFTER components/header.js and
   components/footer.js (so the elements it
   wires up already exist in the DOM), on
   every page.
========================================== */

(function () {

    /* ==========================================
       DARK MODE
    ========================================== */

    // #darkModeBtn lives in .nav-buttons, which is hidden below 992px (see
    // css/navbar.css) — #darkModeBtnMobile (components/header.js) is the
    // drawer's copy for mobile visitors. Both stay in sync: toggling either
    // one flips the shared "dark" class/localStorage value and updates both
    // icons (only the <i> is swapped, not the whole button, so the mobile
    // button's "Dark Mode" text label survives the toggle).
    const darkButtons = [document.getElementById("darkModeBtn"), document.getElementById("darkModeBtnMobile")].filter(Boolean);

    function setDarkIcon(isDark) {
        darkButtons.forEach((btn) => {
            const icon = btn.querySelector("i");
            if (icon) icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
        });
    }

    // Shared theme API so pages with their own extra theme control (e.g.
    // settings.html's #themeToggle switch, alongside the icon button every
    // page has) can stay in sync without re-implementing this logic — see
    // the "easynihongo:theme" event, dispatched on every change regardless
    // of which control triggered it.
    function setTheme(isDark) {
        document.body.classList.toggle("dark", isDark);
        localStorage.setItem("theme", isDark ? "dark" : "light");
        setDarkIcon(isDark);
        document.dispatchEvent(new CustomEvent("easynihongo:theme", { detail: { isDark } }));
    }

    window.EasyNihongoTheme = {
        setTheme,
        isDark: () => document.body.classList.contains("dark")
    };

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
    setDarkIcon(document.body.classList.contains("dark"));

    darkButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            setTheme(!document.body.classList.contains("dark"));
        });
    });

    /* ==========================================
       FONT SIZE PREFERENCE (set on the Settings page)
    ========================================== */

    const savedFontSize = localStorage.getItem("fontSize");
    if (savedFontSize && savedFontSize !== "normal") {
        document.documentElement.classList.add(`font-${savedFontSize}`);
    }

    /* ==========================================
       MOBILE MENU
    ========================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    // A touch-drag over a `position:fixed` element that itself has nothing
    // to scroll doesn't "capture" the gesture on mobile browsers — it
    // leaks through to scroll whatever's underneath (the page), which is
    // exactly the reported bug: scrolling "on" the open drawer moves the
    // homepage behind it instead. Plain `overflow:hidden` on <body> doesn't
    // reliably stop that on iOS Safari either — the well-established fix
    // is to pin <body> itself with position:fixed while the drawer is
    // open (restoring the exact scroll position on close), so there's no
    // scrollable page left underneath for a stray swipe to reach.
    let savedScrollY = 0;

    function lockBodyScroll() {
        savedScrollY = window.scrollY;
        document.body.style.position = "fixed";
        document.body.style.top = `-${savedScrollY}px`;
        document.body.style.width = "100%";
    }

    function unlockBodyScroll() {
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        window.scrollTo(0, savedScrollY);
    }

    function setMobileMenuOpen(isOpen) {
        if (!navMenu || !menuToggle) return;
        navMenu.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        if (isOpen) lockBodyScroll();
        else unlockBodyScroll();
    }

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            setMobileMenuOpen(!navMenu.classList.contains("active"));
        });

        // Tapping anywhere else on the page (not just the hamburger button
        // again) closes the drawer too — same outside-click convention as
        // registerDropdown below, just for the mobile nav-menu itself.
        document.addEventListener("click", (e) => {
            if (!navMenu.classList.contains("active") || navMenu.contains(e.target)) return;
            setMobileMenuOpen(false);
        });
    }

    /* ==========================================
       DROPDOWN / FLYOUT HELPER
       Shared open/close/outside-click behavior
       for every show-hide menu on the site (lang
       switcher, courses menu, and the nested
       vocabulary/grammar/kanji level flyouts
       added in components/header.js) — one
       implementation instead of a copy per menu.
       Pass every closer that should mutually
       close when another opens (the array is
       shared/mutable, so callers can register in
       one shot: create the array, push each
       result into it as it's created).
    ========================================== */

    function registerDropdown(btn, menu, mutuallyExclusiveClosers) {
        if (!btn || !menu) return () => {};

        function close() {
            menu.hidden = true;
            btn.setAttribute("aria-expanded", "false");
        }

        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = !menu.hidden;
            mutuallyExclusiveClosers.forEach((fn) => fn());
            menu.hidden = isOpen;
            btn.setAttribute("aria-expanded", String(!isOpen));
        });

        document.addEventListener("click", close);

        return close;
    }

    window.registerDropdown = registerDropdown;

    /* ==========================================
       USER AVATAR
       Shows the signed-in student's own uploaded
       photo, or — when they haven't set one —
       their initials (first letter of the first
       two name parts: "Abdul Karim" → "AK",
       "Abdul" → "A"). Never a stock/other
       person's photo. Used by the dashboard,
       profile, favorites and settings pages on
       their .user-avatar elements.
    ========================================== */

    function getNameInitials(name) {
        const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
        // Array.from keeps multi-byte characters (Bangla, Japanese,
        // emoji) whole instead of splitting a surrogate pair.
        const letters = parts.slice(0, 2).map((p) => Array.from(p)[0]);
        return letters.join("").toUpperCase() || "?";
    }

    function renderUserAvatar(el, user) {
        if (!el) return;
        const name = (user && (user.name || user.fullName)) || "";
        const avatar = user && user.avatar;
        const showInitials = () => {
            el.classList.remove("has-photo");
            el.textContent = getNameInitials(name);
        };

        el.setAttribute("title", name);
        if (!avatar) return showInitials();

        const img = document.createElement("img");
        img.alt = "";
        img.src = avatar;
        // A deleted upload (the free host's disk is wiped on
        // redeploy) falls back to initials instead of a broken image.
        img.addEventListener("error", showInitials, { once: true });
        el.textContent = "";
        el.classList.add("has-photo");
        el.appendChild(img);
    }

    window.getNameInitials = getNameInitials;
    window.renderUserAvatar = renderUserAvatar;

    /* ==========================================
       LANGUAGE SWITCHER
       Persists the choice and applies translations
       via js/i18n.js if it's loaded on the page.
    ========================================== */

    const langBtn = document.getElementById("langBtn");
    const langMenu = document.getElementById("langMenu");
    const langLabel = document.getElementById("langLabel");

    const LANG_LABELS = { en: "EN", bn: "বাং", ja: "日本語", ne: "नेपा" };

    function applyStoredLanguage() {
        const saved = localStorage.getItem("lang") || "en";
        if (langLabel) langLabel.textContent = LANG_LABELS[saved] || "EN";
        if (window.EasyNihongoI18n) {
            window.EasyNihongoI18n.setLanguage(saved);
        }
    }

    /* ==========================================
       NAV "COURSES" DROPDOWN
       (Courses / Vocabulary / Grammar / Kanji)
    ========================================== */

    const coursesDropdownBtn = document.getElementById("coursesDropdownBtn");
    const coursesDropdownMenu = document.getElementById("coursesDropdownMenu");

    const topNavClosers = [];
    topNavClosers.push(registerDropdown(langBtn, langMenu, topNavClosers));
    topNavClosers.push(registerDropdown(coursesDropdownBtn, coursesDropdownMenu, topNavClosers));

    if (langBtn && langMenu) {
        langMenu.querySelectorAll("button[data-lang]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const lang = btn.dataset.lang;
                localStorage.setItem("lang", lang);
                if (langLabel) langLabel.textContent = LANG_LABELS[lang] || lang.toUpperCase();
                if (window.EasyNihongoI18n) window.EasyNihongoI18n.setLanguage(lang);
                langMenu.hidden = true;
                langBtn.setAttribute("aria-expanded", "false");
            });
        });

        applyStoredLanguage();
    }

    // Mobile-drawer copy of the language switcher — the desktop
    // #langBtn/#langMenu pair lives in .nav-buttons, which is hidden
    // below 992px (see css/navbar.css), so this separate set of plain
    // buttons inside the #navMenu drawer (components/header.js) is what
    // mobile visitors actually use. Same effect, just also closes the
    // drawer afterward since picking a language is a "done" action here.
    document.querySelectorAll(".nav-lang-mobile-options button[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const lang = btn.dataset.lang;
            localStorage.setItem("lang", lang);
            if (langLabel) langLabel.textContent = LANG_LABELS[lang] || lang.toUpperCase();
            if (window.EasyNihongoI18n) window.EasyNihongoI18n.setLanguage(lang);
            setMobileMenuOpen(false);
        });
    });

    /* ==========================================
       COURSES DROPDOWN — NESTED LEVEL FLYOUTS
       (Vocabulary/Grammar/Kanji rows each reveal
       an N5-N1 level submenu — see components/
       header.js for the markup this wires up.)
    ========================================== */

    const flyoutClosers = [];
    document.querySelectorAll(".nav-flyout-item").forEach((item) => {
        const caret = item.querySelector(".nav-flyout-caret");
        const submenu = item.querySelector(".nav-flyout-submenu");
        flyoutClosers.push(registerDropdown(caret, submenu, flyoutClosers));
    });

    /* ==========================================
       BACK TO TOP
    ========================================== */

    const topBtn = document.getElementById("topBtn");

    if (topBtn) {
        window.addEventListener("scroll", () => {
            topBtn.style.display = window.scrollY > 300 ? "block" : "none";
        });

        topBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ==========================================
       ANIMATED COUNTERS
    ========================================== */

    document.querySelectorAll(".counter").forEach((counter) => {

        const updateCounter = () => {
            const target = +counter.getAttribute("data-target");
            const current = +counter.innerText.replace(/[^\d]/g, "") || 0;
            const increment = Math.ceil(target / 60) || 1;

            if (current < target) {
                counter.innerText = Math.min(current + increment, target).toLocaleString();
                requestAnimationFrame(() => setTimeout(updateCounter, 15));
            } else {
                counter.innerText = target.toLocaleString();
            }
        };

        updateCounter();

    });

    /* ==========================================
       FAQ ACCORDION
    ========================================== */

    document.querySelectorAll(".faq-item").forEach((item) => {

        const question = item.querySelector(".faq-question");
        if (!question) return;

        question.setAttribute("role", "button");
        question.setAttribute("tabindex", "0");
        question.setAttribute("aria-expanded", "false");

        const toggle = () => {
            const isOpen = item.classList.toggle("active");
            question.setAttribute("aria-expanded", String(isOpen));
        };

        question.addEventListener("click", toggle);
        question.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle();
            }
        });

    });

    /* ==========================================
       SCROLL REVEAL
       Elements with class="reveal" and an optional
       data-anim (fade-up | scale) and data-delay
       (ms) fade/slide into place the first time
       they enter the viewport.
    ========================================== */

    const revealTargets = document.querySelectorAll(".reveal");

    if (revealTargets.length) {

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReducedMotion || !("IntersectionObserver" in window)) {
            revealTargets.forEach((el) => el.classList.add("in-view"));
        } else {

            revealTargets.forEach((el) => {
                const delay = el.dataset.delay;
                if (delay) el.style.transitionDelay = `${delay}ms`;
            });

            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in-view");
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.15 });

            revealTargets.forEach((el) => revealObserver.observe(el));

        }

    }

    /* ==========================================
       SERVICE WORKER (offline cache)
       Only registers over http(s) — browsers
       block service workers for pages opened
       directly via file://, which is how this
       project is tested by default.
    ========================================== */

    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
        window.addEventListener("load", () => {
            navigator.serviceWorker.register("/sw.js").catch(() => {
                // Offline caching is a progressive enhancement — safe to ignore.
            });
        });
    }

    /* ==========================================
       BUTTON RIPPLE
    ========================================== */

    document.querySelectorAll(".btn-ripple").forEach((btn) => {

        btn.addEventListener("click", (e) => {

            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const circle = document.createElement("span");

            circle.classList.add("ripple-circle");
            circle.style.width = circle.style.height = `${size}px`;
            circle.style.left = `${e.clientX - rect.left - size / 2}px`;
            circle.style.top = `${e.clientY - rect.top - size / 2}px`;

            btn.appendChild(circle);
            circle.addEventListener("animationend", () => circle.remove());

        });

    });

})();

/* ==========================================
   STUDY TIMER
   Counts real study time: once a minute, while a
   signed-in student has this tab visible and has
   used the page in the last 5 minutes, it tells
   the server (POST /api/progress/ping, which adds
   one minute and ignores pings under 50 s apart).
   components/header.js and js/auth-guard.js fire
   "auth:signed-in" once they know who is logged in.
========================================== */
(function () {
    let started = false;
    let lastInput = Date.now();

    function start() {
        if (started) return;
        started = true;

        ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"].forEach((type) => {
            window.addEventListener(type, () => { lastInput = Date.now(); }, { passive: true });
        });

        const timer = setInterval(() => {
            if (document.visibilityState !== "visible") return;
            if (Date.now() - lastInput > 5 * 60 * 1000) return;
            fetch("/api/progress/ping", { method: "POST", credentials: "same-origin" })
                .then((res) => { if (res.status === 401) clearInterval(timer); })
                .catch(() => {});
        }, 60 * 1000);
    }

    if (window.EasyNihongoSignedIn) start();
    else document.addEventListener("auth:signed-in", start, { once: true });
})();

/* ==========================================
   SAVE FAILED MESSAGE
   Lesson pages call this when saving a favorite,
   a learned word, etc. fails. Only a real
   "not logged in" (401) asks the student to log
   in; any other failure says so plainly.
========================================== */
window.EasyNihongoSaveFailed = function (err, loginKey) {
    const t = (key) => (window.EasyNihongoI18n ? window.EasyNihongoI18n.t(key) : key);
    alert(err && err.status === 401 ? t(loginKey || "learn.loginFavorites") : t("auth.err.generic"));
};
