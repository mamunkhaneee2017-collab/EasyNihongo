/* ==========================================
   AI CHATBOT WIDGET
   Inline chat card, embedded in the homepage's
   normal section flow (between the hero and
   features sections) rather than floating fixed
   over the page. Answers visitor questions about
   the site's courses and about Japanese, grounded
   in the real course data server-side (see
   backend/lib/chatbotContext.js) — talks to
   POST /api/chatbot/message, which streams back
   plain text chunks from Gemini.

   Replies use light markdown (paragraphs, lists,
   bold, code, links to the site's own pages),
   and finished replies with Japanese in them get
   a "listen" button (js/speech.js, if loaded).
   The conversation survives a reload within the
   same tab (sessionStorage).

   Usage:
     <div id="chatbot-widget"></div>
     <script src="components/chatbot.js"></script>       (from the site root)
     <script src="../components/chatbot.js"></script>     (from pages/*.html)
========================================== */

(function () {

    const inPagesFolder = window.location.pathname.includes("/pages/");
    const toRoot = inPagesFolder ? "../" : "";

    const mount = document.getElementById("chatbot-widget");
    if (!mount) return;

    // Widget's own fixed texts, per site language (navbar switcher).
    const UI_TEXT = {
        en: {
            greeting: "こんにちは! I'm the Easy Japanese assistant. Ask me anything about Japanese — words, grammar, kanji, translations — or about our JLPT courses.",
            placeholder: "Ask a question about Japanese...",
            error: "Sorry, I'm having trouble replying right now — please try again in a moment.",
            listen: "Listen to the Japanese",
            stop: "Stop",
            reset: "New chat",
            chips: ["What does 食べる mean?", "Explain は vs が", "Where should a beginner start?"]
        },
        bn: {
            greeting: "こんにちは! আমি Easy Japanese সহকারী। জাপানি ভাষা — শব্দ, ব্যাকরণ, কানজি, অনুবাদ — বা আমাদের JLPT কোর্স নিয়ে যেকোনো প্রশ্ন করুন।",
            placeholder: "জাপানি ভাষা নিয়ে প্রশ্ন করুন...",
            error: "দুঃখিত, এই মুহূর্তে উত্তর দিতে সমস্যা হচ্ছে — একটু পরে আবার চেষ্টা করুন।",
            listen: "জাপানি অংশ শুনুন",
            stop: "থামান",
            reset: "নতুন চ্যাট",
            chips: ["食べる মানে কী?", "は আর が এর পার্থক্য বুঝিয়ে দিন", "নতুনরা কোথা থেকে শুরু করবে?"]
        },
        ja: {
            greeting: "こんにちは！Easy Japanese アシスタントです。日本語（単語・文法・漢字・翻訳）やJLPTコースについて、何でも聞いてください。",
            placeholder: "日本語について質問する...",
            error: "申し訳ありません、ただいま応答できません。少し時間をおいて再度お試しください。",
            listen: "日本語を聞く",
            stop: "停止",
            reset: "新しいチャット",
            chips: ["「は」と「が」の違いは？", "N5の勉強はどこから始める？", "敬語の基本を教えて"]
        },
        ne: {
            greeting: "こんにちは! म Easy Japanese सहायक हुँ। जापानी भाषा — शब्द, व्याकरण, कान्जी, अनुवाद — वा हाम्रा JLPT कोर्सबारे जे पनि सोध्नुहोस्।",
            placeholder: "जापानी भाषाबारे प्रश्न सोध्नुहोस्...",
            error: "माफ गर्नुहोस्, अहिले जवाफ दिन समस्या भइरहेको छ — केही बेरपछि फेरि प्रयास गर्नुहोस्।",
            listen: "जापानी भाग सुन्नुहोस्",
            stop: "रोक्नुहोस्",
            reset: "नयाँ च्याट",
            chips: ["食べる को अर्थ के हो?", "は र が को फरक बुझाउनुहोस्", "सुरुवातकर्ताले कहाँबाट सुरु गर्ने?"]
        }
    };
    const t = () => UI_TEXT[localStorage.getItem("lang")] || UI_TEXT.en;

    // The server already switches models after 12s of silence; this is the
    // last-resort cap so a dead connection never leaves the dots spinning.
    const REPLY_START_TIMEOUT_MS = 35000;
    const STORE_KEY = "chatbotHistory";
    const MAX_STORED = 20;

    mount.innerHTML = `
<div class="chatbot-panel" role="region" aria-label="Easy Japanese chat assistant" data-i18n-aria="chatbot.title">
    <div class="chatbot-header">
        <div class="chatbot-header-title">
            <i class="fa-solid fa-robot"></i>
            <span data-i18n="chatbot.title">Easy Japanese Assistant</span>
        </div>
        <button type="button" class="chatbot-reset" id="chatbotReset" hidden>
            <i class="fa-solid fa-rotate-left"></i>
        </button>
    </div>

    <div class="chatbot-messages" id="chatbotMessages" aria-live="polite"></div>

    <form class="chatbot-input-row" id="chatbotForm">
        <input type="text" id="chatbotInput" placeholder="${t().placeholder}" data-i18n-placeholder="chatbot.placeholder" autocomplete="off" maxlength="1000" aria-label="${t().placeholder}">
        <button type="submit" aria-label="Send message" data-i18n-aria="chatbot.send">
            <i class="fa-solid fa-paper-plane"></i>
        </button>
    </form>
</div>`;

    const messagesEl = document.getElementById("chatbotMessages");
    const form = document.getElementById("chatbotForm");
    const input = document.getElementById("chatbotInput");
    const resetBtn = document.getElementById("chatbotReset");

    // role names ("user" / "model") match Gemini's own chat-history
    // convention so the array can be sent straight through.
    let history = [];
    let awaitingReply = false;
    try {
        const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || "[]");
        if (Array.isArray(saved)) history = saved.filter((m) => m && typeof m.text === "string" && (m.role === "user" || m.role === "model"));
    } catch (e) { /* ignore */ }

    function saveHistory() {
        try { sessionStorage.setItem(STORE_KEY, JSON.stringify(history.slice(-MAX_STORED))); } catch (e) { /* ignore */ }
    }

    /* ---------------- markdown ---------------- */

    // Escaping runs first so the reply can never inject markup of its own;
    // only the few patterns below are turned back into tags.
    function escapeHtml(str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    // Links may only point at this site's own pages (relative paths), so a
    // reply can't send a visitor anywhere unexpected.
    const SAFE_LINK = /^(?:\.\.\/|\/)?((?:pages\/)?[a-z0-9-]+\.html(?:\?[a-z0-9=&%._-]*)?(?:#[a-z0-9_-]*)?)$/i;

    function inline(text) {
        let html = escapeHtml(text);
        html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
        html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, href) => {
            const safe = SAFE_LINK.exec(href.replace(/&amp;/g, "&"));
            if (!safe) return label;
            return `<a href="${toRoot}${escapeHtml(safe[1])}">${label}</a>`;
        });
        html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
        html = html.replace(/(^|[^*\w])\*([^*\s][^*]*)\*(?!\w)/g, "$1<em>$2</em>");
        return html;
    }

    function renderMarkdown(text) {
        const out = [];
        let list = null;           // "ul" | "ol"
        let para = [];
        const flushPara = () => {
            if (para.length) out.push(`<p>${para.map(inline).join("<br>")}</p>`);
            para = [];
        };
        const closeList = () => { if (list) { out.push(`</${list}>`); list = null; } };

        String(text).replace(/\r/g, "").split("\n").forEach((raw) => {
            const line = raw.trimEnd();
            const bullet = /^\s*[-*•]\s+(.*)$/.exec(line);
            const numbered = /^\s*(\d+)[.)]\s+(.*)$/.exec(line);
            const heading = /^\s*#{1,6}\s+(.*)$/.exec(line);
            if (!line.trim()) { flushPara(); closeList(); return; }
            if (bullet || numbered) {
                flushPara();
                const kind = bullet ? "ul" : "ol";
                if (list !== kind) {
                    closeList();
                    // Keep the model's own numbering when a numbered list
                    // is interrupted by sub-bullets ("1." … "- …" … "2.").
                    const start = numbered && numbered[1] !== "1" ? ` start="${parseInt(numbered[1], 10)}"` : "";
                    out.push(`<${kind}${start}>`);
                    list = kind;
                }
                out.push(`<li>${inline(bullet ? bullet[1] : numbered[2])}</li>`);
                return;
            }
            closeList();
            if (heading) { flushPara(); out.push(`<p><strong>${inline(heading[1])}</strong></p>`); return; }
            para.push(line.trim());
        });
        flushPara();
        closeList();
        return out.join("");
    }

    /* ---------------- listening ---------------- */

    const speech = () => window.EasyNihongoSpeech;
    const JA = /[぀-ヿ㐀-鿿]/;

    // The Japanese parts of a reply, without readings in brackets
    // ("食べる (たべる, taberu)" → "食べる"), so nothing is read twice.
    function japaneseOf(text) {
        const plain = String(text)
            .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
            .replace(/[*`#]/g, "")
            .replace(/\([^)]*\)|（[^）]*）/g, " ");
        const parts = plain.match(/[぀-ヿ㐀-鿿０-９　-〿！？々〜～ー0-9]+/g) || [];
        const usable = parts
            .map((p) => p.replace(/^[、。・\s]+/, "").trim())
            .filter((p) => JA.test(p));
        const joined = usable.map((p) => (/[。！？!?]$/.test(p) ? p : p + "。")).join("");
        return joined.slice(0, 600);
    }

    let speakingBtn = null;
    function setSpeaking(btn, on) {
        btn.classList.toggle("is-speaking", on);
        btn.innerHTML = on ? '<i class="fa-solid fa-stop"></i>' : '<i class="fa-solid fa-volume-high"></i>';
        btn.title = on ? t().stop : t().listen;
        btn.setAttribute("aria-label", btn.title);
    }

    function addListenButton(bubble, text) {
        const s = speech();
        const ja = japaneseOf(text);
        if (!s || !s.isSupported() || !ja) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chatbot-listen";
        setSpeaking(btn, false);
        btn.addEventListener("click", () => {
            if (speakingBtn === btn) {
                s.stop();
                setSpeaking(btn, false);
                speakingBtn = null;
                return;
            }
            if (speakingBtn) setSpeaking(speakingBtn, false);
            speakingBtn = btn;
            setSpeaking(btn, true);
            s.speak(ja, {
                onEnd: () => {
                    if (speakingBtn === btn) { setSpeaking(btn, false); speakingBtn = null; }
                }
            });
        });
        bubble.appendChild(btn);
    }

    /* ---------------- bubbles ---------------- */

    function scrollDown() {
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function addBubble(role, text, finished) {
        const bubble = document.createElement("div");
        bubble.className = `chatbot-bubble chatbot-bubble-${role}`;
        if (role === "user") {
            bubble.textContent = text;
        } else {
            bubble.innerHTML = `<div class="chatbot-text">${renderMarkdown(text)}</div>`;
            if (finished) addListenButton(bubble, text);
        }
        messagesEl.appendChild(bubble);
        scrollDown();
        return bubble;
    }

    function addTypingIndicator() {
        const el = document.createElement("div");
        el.className = "chatbot-bubble chatbot-bubble-model chatbot-typing";
        el.innerHTML = "<span></span><span></span><span></span>";
        messagesEl.appendChild(el);
        scrollDown();
        return el;
    }

    function renderChips() {
        const old = messagesEl.querySelector(".chatbot-chips");
        if (old) old.remove();
        if (history.length) return;
        const row = document.createElement("div");
        row.className = "chatbot-chips";
        t().chips.forEach((q) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "chatbot-chip";
            chip.textContent = q;
            chip.addEventListener("click", () => send(q));
            row.appendChild(chip);
        });
        messagesEl.appendChild(row);
    }

    function renderAll() {
        if (speakingBtn && speech()) speech().stop();
        speakingBtn = null;
        messagesEl.innerHTML = "";
        addBubble("model", t().greeting, false);
        history.forEach((m) => addBubble(m.role, m.text, true));
        renderChips();
        resetBtn.hidden = !history.length;
        resetBtn.title = t().reset;
        resetBtn.setAttribute("aria-label", t().reset);
    }

    renderAll();

    // Site language changed: redo the greeting/chips (only before a chat
    // starts, so a conversation in progress isn't disturbed).
    document.addEventListener("i18n:change", () => {
        if (!awaitingReply) renderAll();
    });

    resetBtn.addEventListener("click", () => {
        if (awaitingReply) return;
        history = [];
        saveHistory();
        renderAll();
        input.focus();
    });

    /* ---------------- sending ---------------- */

    async function send(text) {
        if (awaitingReply) return;
        text = String(text || "").trim();
        if (!text) return;

        const chips = messagesEl.querySelector(".chatbot-chips");
        if (chips) chips.remove();
        addBubble("user", text);
        input.value = "";
        awaitingReply = true;

        const typingEl = addTypingIndicator();

        try {
            const lang = localStorage.getItem("lang") || "en";

            const abort = new AbortController();
            const startTimer = setTimeout(() => abort.abort(), REPLY_START_TIMEOUT_MS);
            let res;
            try {
                res = await fetch(`${toRoot}api/chatbot/message`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ message: text, history: history.slice(-12), lang }),
                    signal: abort.signal
                });
            } finally {
                clearTimeout(startTimer);
            }

            if (!res.ok || !res.body) {
                const data = await res.json().catch(() => null);
                throw new Error(data?.error || "Request failed");
            }

            typingEl.remove();
            const replyEl = addBubble("model", "", false);
            const textEl = replyEl.querySelector(".chatbot-text");

            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let fullText = "";
            let frame = 0;

            for (;;) {
                const { done, value } = await reader.read();
                if (done) break;
                fullText += decoder.decode(value, { stream: true });
                if (!frame) {
                    frame = requestAnimationFrame(() => {
                        frame = 0;
                        textEl.innerHTML = renderMarkdown(fullText);
                        scrollDown();
                    });
                }
            }
            if (frame) cancelAnimationFrame(frame);
            fullText += decoder.decode();

            if (!fullText.trim()) {
                replyEl.remove();
                throw new Error("Empty response");
            }
            textEl.innerHTML = renderMarkdown(fullText);
            addListenButton(replyEl, fullText);
            scrollDown();

            history.push({ role: "user", text });
            history.push({ role: "model", text: fullText });
            saveHistory();
            resetBtn.hidden = false;

        } catch (err) {
            typingEl.remove();
            addBubble("model", t().error, false);
        } finally {
            awaitingReply = false;
        }
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        send(input.value);
        if (keyboardMode) input.focus();
    });

    /* ---------------- phones: typing with the on-screen keyboard ----------------
       The keyboard covers most of the screen, and mobile browsers scroll
       the page so only the input stays visible — the messages end up
       above the screen. While typing on a touch device the panel instead
       fills exactly the visible area above the keyboard (like a messaging
       app), and goes back into the page once the keyboard closes. */

    const panel = mount.querySelector(".chatbot-panel");
    const sendBtn = form.querySelector("button[type=submit]");
    const vv = window.visualViewport;
    const touchDevice = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    let keyboardMode = false;
    let fitFrame = 0;

    function fitToViewport() {
        fitFrame = 0;
        if (!keyboardMode) return;
        const top = vv ? vv.offsetTop : 0;
        const height = vv ? vv.height : window.innerHeight;
        panel.style.top = `${top}px`;
        panel.style.height = `${height}px`;
        scrollDown();
    }

    function scheduleFit() {
        if (!fitFrame) fitFrame = requestAnimationFrame(fitToViewport);
    }

    function enterKeyboardMode() {
        if (keyboardMode || !touchDevice) return;
        keyboardMode = true;
        // Keeps the page from jumping while the panel is lifted out of it.
        mount.style.minHeight = `${panel.offsetHeight}px`;
        panel.classList.add("chatbot-panel-keyboard");
        document.documentElement.classList.add("chatbot-keyboard-open");
        fitToViewport();
        // iOS finishes its own scroll/zoom a moment later.
        setTimeout(fitToViewport, 300);
    }

    function exitKeyboardMode() {
        if (!keyboardMode) return;
        keyboardMode = false;
        panel.classList.remove("chatbot-panel-keyboard");
        document.documentElement.classList.remove("chatbot-keyboard-open");
        panel.style.top = "";
        panel.style.height = "";
        mount.style.minHeight = "";
        mount.scrollIntoView({ block: "center" });
        scrollDown();
    }

    input.addEventListener("focus", enterKeyboardMode);

    // Tapping send must not close the keyboard (that would move the button
    // away under the finger and lose the tap).
    sendBtn.addEventListener("pointerdown", (e) => { if (keyboardMode) e.preventDefault(); });
    sendBtn.addEventListener("mousedown", (e) => { if (keyboardMode) e.preventDefault(); });

    // Leave once the input loses focus for good (keyboard "done", tapping
    // outside the chat). Taps on chips/listen inside the panel don't count.
    input.addEventListener("blur", () => {
        setTimeout(() => {
            if (keyboardMode && document.activeElement !== input) exitKeyboardMode();
        }, 250);
    });

    if (vv) {
        vv.addEventListener("resize", scheduleFit);
        vv.addEventListener("scroll", scheduleFit);
    }
    window.addEventListener("orientationchange", () => setTimeout(fitToViewport, 400));

})();
