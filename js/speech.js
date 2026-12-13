/* ==========================================
   SHARED SPEECH HELPER
   Every "listen" button on the site (kana,
   vocabulary, kanji, grammar examples, quizzes,
   the AI chat, mock-test fallback) speaks
   Japanese through this file.

   Quality, best first:
   1. The best Japanese voice the device has.
      Browsers list several, and the first one is
      often an old robotic voice even when a
      natural one exists (Edge: "Nanami Online
      (Natural)", Chrome: "Google 日本語", Apple:
      "Kyoko"/"O-ren (Enhanced)"), so voices are
      ranked instead of taking the first.
      Students can pick a voice and speed in
      Settings → Pronunciation voice.
   2. No Japanese voice at all (some Android /
      Linux / Firefox setups): natural audio made
      by the server (GET /api/tts), cached.
   3. Server unavailable: the browser's default
      voice with lang ja-JP (last resort).

   Long text is read sentence by sentence:
   Chrome's network voices stop after ~15 s of
   one utterance, and short pieces sound more
   natural anyway.

   Load this before any page script that calls
   window.EasyNihongoSpeech.
========================================== */

(function () {

    const synth = window.speechSynthesis || null;
    const STORE_VOICE = "speechVoice";
    const STORE_RATE = "speechRate";
    const DEFAULT_RATE = 0.95;     // a touch slower than native speed for learners
    const SLOW_FACTOR = 0.65;      // "slow" button = this × the chosen speed
    const MIN_RATE = 0.5;

    let voices = [];
    let token = 0;                 // bumps on every speak/stop so old queues end
    let keepAlive = null;
    let currentAudio = null;
    const readyCallbacks = [];

    /* ---------------- phone unlock ----------------
       Phones (iOS above all) only let sound start
       directly inside a tap. Anything started later
       (after a timer, after a download, the next
       mock-test question) is silently blocked. So on
       the first touch/click we play a silent sound
       on ONE shared <audio> element and speak an
       empty utterance: both stay unlocked for the
       rest of the visit and every later play reuses
       them. */

    const SILENT_WAV = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";
    const UNLOCK_EVENTS = ["touchend", "pointerdown", "click", "keydown"];
    const player = typeof Audio === "function" ? new Audio() : null;
    if (player) { player.preload = "auto"; player.setAttribute("playsinline", ""); }
    let unlocked = false;

    function unlock() {
        if (unlocked) return;
        unlocked = true;
        UNLOCK_EVENTS.forEach((ev) => document.removeEventListener(ev, unlock, true));
        if (player && !player.src) {
            try {
                player.src = SILENT_WAV;
                const p = player.play();
                if (p && p.catch) p.catch(() => { /* ignore */ });
            } catch (e) { /* ignore */ }
        }
        if (synth && !synth.speaking && !synth.pending) {
            try {
                const u = new SpeechSynthesisUtterance(" ");
                u.volume = 0;
                synth.speak(u);
            } catch (e) { /* ignore */ }
        }
    }
    UNLOCK_EVENTS.forEach((ev) => document.addEventListener(ev, unlock, true));

    // Plays url on the shared, unlocked element. Handlers are set per call
    // (not added), so an old clip's events can never fire for a new one.
    function playUrl(url, handlers) {
        handlers = handlers || {};
        const a = player || new Audio();
        try { a.pause(); } catch (e) { /* ignore */ }
        a.onended = handlers.ended || null;
        a.onerror = handlers.error || null;
        a.oncanplaythrough = handlers.canplaythrough || null;
        a.src = url;
        const p = a.play();
        if (p && p.catch) p.catch((err) => handlers.reject && handlers.reject(err));
        return a;
    }

    /* ---------------- voice ranking ---------------- */

    const MALE_NAMES = /keita|ichiro|naoki|daichi|otoya|hattori|takumi|kenji|male/i;

    function isJapanese(v) {
        return !!v && !!v.lang && /^ja([-_]|$)/i.test(v.lang);
    }

    // Higher = sounds more natural.
    function score(v) {
        const name = v.name || "";
        let s = 10;
        if (/natural|neural|premium|enhanced|siri/i.test(name)) s += 60;
        if (/online/i.test(name)) s += 25;
        if (/google/i.test(name)) s += 45;
        if (/nanami|keita|mayu|naoki|shiori|aoi|daichi/i.test(name)) s += 10;
        if (/kyoko|o-ren|otoya|hattori/i.test(name)) s += 25;
        if (/haruka|ichiro|ayumi|sayaka/i.test(name) && !/natural|online/i.test(name)) s -= 5;
        if (v.localService === false) s += 3;
        if (/^ja-JP$/i.test(v.lang)) s += 2;
        // Equal quality → the woman's voice (e.g. Edge's Nanami over Keita),
        // so laptop and phone sound the same; phones mostly only have a
        // female Japanese voice. A voice picked in Settings still wins.
        if (MALE_NAMES.test(name)) s -= 1;
        return s;
    }

    function quality(v) {
        if (!v) return "none";
        return score(v) >= 50 ? "high" : "basic";
    }

    function loadVoices() {
        if (!synth) return;
        voices = synth.getVoices().filter(isJapanese).sort((a, b) => score(b) - score(a));
        if (voices.length) {
            while (readyCallbacks.length) {
                try { readyCallbacks.shift()(); } catch (e) { /* ignore */ }
            }
        }
    }

    if (synth) {
        loadVoices();
        // Most browsers fill the voice list a moment after page load.
        if (typeof synth.addEventListener === "function") {
            synth.addEventListener("voiceschanged", loadVoices);
        } else {
            synth.onvoiceschanged = loadVoices;
        }
    }

    function savedVoiceName() {
        try { return localStorage.getItem(STORE_VOICE) || ""; } catch (e) { return ""; }
    }

    function bestVoice(gender) {
        if (!voices.length) loadVoices();
        if (!voices.length) return null;
        const chosen = savedVoiceName();
        if (!gender && chosen) {
            const v = voices.find((x) => x.name === chosen);
            if (v) return v;
        }
        if (gender === "male") return voices.find((v) => MALE_NAMES.test(v.name)) || null;
        if (gender === "female") return voices.find((v) => !MALE_NAMES.test(v.name)) || null;
        return voices[0];
    }

    function userRate() {
        let r = DEFAULT_RATE;
        try {
            const saved = parseFloat(localStorage.getItem(STORE_RATE));
            if (saved >= 0.5 && saved <= 1.5) r = saved;
        } catch (e) { /* ignore */ }
        return r;
    }

    /* ---------------- text chunks ---------------- */

    // Beginner text is written in kana with spaces between phrases
    // (分かち書き): "えきは ちかいですが". Without kanji a voice cannot tell
    // where words end. Read without spaces it hears "えき・はち(8)・かい"
    // and says "ha". In such text a は or へ that ends a phrase (before a
    // space or 、) is always the particle, so it is written as it sounds
    // (わ / え) and the spaces are kept as word boundaries.
    const SPACED_JP = /[^。！？!?\n]*[\u3040-\u30ff\u3400-\u9fff々ー] [\u3040-\u30ff\u3400-\u9fff々ー][^。！？!?\n]*[。！？!?]?/g;
    function spacedParticles(sentence) {
        return sentence
            .replace(/([\u3040-\u30ff\u3400-\u9fff々ー])は(?=[ 、])/g, "$1わ")
            .replace(/([\u3040-\u30ff\u3400-\u9fff々ー])へ(?=[ 、])/g, "$1え");
    }

    // Split at sentence ends; very long sentences also at commas.
    function chunks(text) {
        const out = [];
        String(text).replace(/\s+/g, " ").trim()
            .replace(SPACED_JP, (t) => spacedParticles(t))
            .split(/(?<=[。！？!?\n])/)
            .forEach((sentence) => {
                let s = sentence.trim();
                while (s.length > 120) {
                    const cut = Math.max(s.lastIndexOf("、", 120), s.lastIndexOf(" ", 120));
                    const at = cut > 20 ? cut + 1 : 120;
                    out.push(s.slice(0, at));
                    s = s.slice(at).trim();
                }
                if (s) out.push(s);
            });
        return out;
    }

    /* ---------------- playback ---------------- */

    function stopKeepAlive() {
        if (keepAlive) { clearInterval(keepAlive); keepAlive = null; }
    }

    function stop() {
        token++;
        stopKeepAlive();
        if (currentAudio) { try { currentAudio.pause(); } catch (e) { /* ignore */ } currentAudio = null; }
        if (synth) synth.cancel();
    }

    // Speaks [{ text, voice, rate, pitch }] one after another.
    function playQueue(items, onEnd, onError) {
        const my = ++token;
        stopKeepAlive();
        if (currentAudio) { try { currentAudio.pause(); } catch (e) { /* ignore */ } currentAudio = null; }
        const wasBusy = synth.speaking || synth.pending;
        if (wasBusy) synth.cancel();

        // Chrome's network voices go silent after ~15 s unless nudged.
        if (items.some((it) => it.voice && it.voice.localService === false)) {
            keepAlive = setInterval(() => {
                if (my !== token) return stopKeepAlive();
                if (synth.speaking && !synth.paused) { synth.pause(); synth.resume(); }
            }, 10000);
        }

        let i = 0;
        let started = false;
        const next = () => {
            if (my !== token) return;
            if (i >= items.length) { stopKeepAlive(); onEnd && onEnd(); return; }
            const it = items[i++];
            const u = new SpeechSynthesisUtterance(it.text);
            u.lang = (it.voice && it.voice.lang) || "ja-JP";
            if (it.voice) u.voice = it.voice;
            u.rate = it.rate;
            u.pitch = it.pitch || 1;
            u.onstart = () => { started = true; };
            u.onend = next;
            u.onerror = (e) => {
                if (my !== token) return;
                // "interrupted"/"canceled" come from our own stop().
                if (e && (e.error === "interrupted" || e.error === "canceled")) return;
                if (!started && onError) { stopKeepAlive(); onError(e); return; }
                next();
            };
            synth.speak(u);
        };
        // Speaking in the same tick as cancel() is sometimes dropped (Chrome),
        // but iOS only allows speech started inside the tap itself. So wait
        // only when something was actually playing.
        if (wasBusy) setTimeout(next, 30); else next();
        return my;
    }

    /* ---------------- server voice (no Japanese voice on the device) ---------------- */

    const audioCache = new Map();
    const canUseServer = /^https?:$/.test(location.protocol);

    function playServer(text, slow, onEnd, onFail) {
        if (!canUseServer) { onFail(); return; }
        const my = ++token;
        if (synth) synth.cancel();
        const key = (slow ? "s:" : "n:") + text;
        const url = audioCache.get(key) ||
            `${/\/(pages|admin)\//.test(location.pathname) ? "../" : ""}api/tts?${new URLSearchParams({ text, slow: slow ? "1" : "0" })}`;
        let done = false;
        const fail = () => {
            if (done || my !== token) return;
            done = true;
            currentAudio = null;
            audioCache.delete(key);
            onFail();
        };
        const audio = playUrl(url, {
            ended: () => { done = true; if (my === token) { currentAudio = null; onEnd && onEnd(); } },
            error: fail,
            reject: fail,
            canplaythrough: () => audioCache.set(key, url)
        });
        currentAudio = audio;
        // A slow first generation shouldn't leave the button dead forever.
        setTimeout(() => { if (!done && my === token && audio.readyState < 2) fail(); }, 12000);
    }

    /* ---------------- public API ---------------- */

    // onFail: the device voice can't speak at all. Many Android phones list
    // a Japanese voice whose voice data was never downloaded: speaking then
    // errors, or simply never starts, and nothing is heard.
    function speakWithBrowser(text, rate, onEnd, onFail) {
        if (!synth) { onFail ? onFail() : (onEnd && onEnd()); return false; }
        const voice = bestVoice();
        let started = false;
        let failed = false;
        const failOnce = () => {
            if (started || failed) return;
            failed = true;
            if (onFail) onFail(); else if (onEnd) onEnd();
        };
        const items = chunks(text).map((t) => ({ text: t, voice, rate }));
        const my = playQueue(items, onEnd, failOnce);
        const check = setInterval(() => {
            if (my !== token) return clearInterval(check);
            if (synth.speaking) started = true;
        }, 200);
        setTimeout(() => {
            clearInterval(check);
            if (my !== token || started || synth.speaking) return;
            stop();
            failOnce();
        }, 3000);
        return true;
    }

    // options: { rate, slow, onEnd }
    function speak(text, options) {
        options = options || {};
        text = String(text || "").trim();
        if (!text) return false;
        const base = userRate();
        const rate = Math.max(MIN_RATE, options.rate || (options.slow ? base * SLOW_FACTOR : base));

        // Device voice failed → server voice; if that fails too, just finish.
        const server = () => playServer(text, options.slow, options.onEnd, () => options.onEnd && options.onEnd());
        if (synth && bestVoice()) return speakWithBrowser(text, rate, options.onEnd, server);

        // No Japanese voice (yet). Voices may still be loading: if they
        // arrive within a moment, use them; otherwise ask the server.
        if (synth && !voices.length && !speak.waited) {
            speak.waited = true;
            const timer = setTimeout(() => {
                playServer(text, options.slow, options.onEnd, () => speakWithBrowser(text, rate, options.onEnd));
            }, 400);
            readyCallbacks.push(() => { clearTimeout(timer); speakWithBrowser(text, rate, options.onEnd, server); });
            return true;
        }
        playServer(text, options.slow, options.onEnd, () => speakWithBrowser(text, rate, options.onEnd));
        return true;
    }

    function speakSlow(text, options) {
        return speak(text, Object.assign({}, options, { slow: true }));
    }

    // Mock-test listening scripts: lines = [[speaker, text], ...] where
    // speaker is "N" narrator, "M" man, "F" woman, "S" other.
    // Real male/female voices when the device has both; otherwise one
    // voice with a lower/higher pitch so the two people still differ.
    function speakLines(lines, onEnd, onError) {
        if (!synth || !bestVoice()) { onError ? onError() : (onEnd && onEnd()); return false; }
        const female = bestVoice("female") || bestVoice();
        const male = bestVoice("male");
        const narrator = bestVoice() || female;
        const rate = 0.95;
        const items = [];
        lines.forEach(([spk, text]) => {
            const voice = spk === "M" ? (male || female) : spk === "F" ? female : narrator;
            const pitch = spk === "M" && !male ? 0.75 : spk === "F" && !male ? 1.15 : 1;
            chunks(text).forEach((t) => items.push({ text: t, voice, rate, pitch }));
        });
        playQueue(items, onEnd, onError);
        return true;
    }

    // True when the device can voice a man and a woman with natural voices.
    function hasNaturalDialogueVoices() {
        const m = bestVoice("male");
        const f = bestVoice("female");
        return quality(m) === "high" && quality(f) === "high";
    }

    // A grammar pattern ("〜は〜です", "N1はN2にあります") read aloud.
    // Placeholders (〜, N1, V, place…) are dropped. A は or へ that follows
    // a placeholder is a particle, and with nothing before it a voice reads
    // it as "ha"/"he", so it is written as it sounds: わ / え. Words that
    // start with は (はず, はじめて) are left alone.
    function patternSpeech(pattern) {
        const GAP = "\u0001";
        let s = String(pattern || "")
            .replace(/\{([^}／]*)[^}]*\}/g, "$1")              // {A／B} → A
            .replace(/（[^）]*）|\([^)]*[A-Za-z][^)]*\)/g, "")  // notes: （驚き）, (place)
            .replace(/[()]/g, "")                               // optional kana: 限り(は)
            .replace(/[〜～]|[A-Za-z0-9][A-Za-z0-9 \-]*/g, GAP);
        s = s.replace(/(^|[\u0001」])は(?![ずじ])/g, "$1わ")
            .replace(/(^|[\u0001」])へ/g, "$1え");
        return s.replace(/[\u0001\s「」\-\[\]＋]/g, "")
            .replace(/[／→・]/g, "、")
            .replace(/、+/g, "、")
            .replace(/^、|、$/g, "");
    }

    function onReady(cb) {
        if (voices.length) cb(); else readyCallbacks.push(cb);
    }

    window.EasyNihongoSpeech = {
        speak,
        speakSlow,
        speakLines,
        patternSpeech,
        stop,
        playUrl,
        isSupported: () => !!synth || canUseServer,
        hasJapaneseVoice: () => !!bestVoice(),
        voices: () => { if (!voices.length) loadVoices(); return voices.slice(); },
        currentVoice: () => bestVoice(),
        quality,
        hasNaturalDialogueVoices,
        getRate: userRate,
        setRate: (r) => { try { localStorage.setItem(STORE_RATE, String(r)); } catch (e) { /* ignore */ } },
        setVoice: (name) => { try { name ? localStorage.setItem(STORE_VOICE, name) : localStorage.removeItem(STORE_VOICE); } catch (e) { /* ignore */ } },
        savedVoiceName,
        onReady
    };

})();
