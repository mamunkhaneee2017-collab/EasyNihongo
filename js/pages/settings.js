/* ==========================================
        SETTINGS PAGE
   Theme, language and font size stay pure
   client-side localStorage preferences (already
   applied site-wide by js/utils.js). Target JLPT
   level and daily study goal are real per-user
   settings, persisted via PATCH /api/users/me.
========================================== */

/* ---------------- Mobile sidebar ---------------- */

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("show");
});

/* ---------------- Dark mode (button + toggle switch) ----------------
   #darkModeBtn itself is already wired by js/utils.js (loaded before this
   file) — this page's only extra piece is #themeToggle, a second control
   for the same state. Sync it off window.EasyNihongoTheme instead of
   re-implementing the toggle, so clicking either control always keeps
   both in sync. */

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.checked = window.EasyNihongoTheme.isDark();
    themeToggle.addEventListener("change", () => {
        window.EasyNihongoTheme.setTheme(themeToggle.checked);
    });
    document.addEventListener("easynihongo:theme", (e) => {
        themeToggle.checked = e.detail.isDark;
    });
}

/* ---------------- Language ---------------- */

const languageSelect = document.getElementById("languageSelect");

if (languageSelect) {
    languageSelect.value = localStorage.getItem("lang") || "en";
    languageSelect.addEventListener("change", () => {
        localStorage.setItem("lang", languageSelect.value);
        if (window.EasyNihongoI18n) {
            window.EasyNihongoI18n.setLanguage(languageSelect.value);
        }
    });
}

/* ---------------- Font size ---------------- */

const fontSizeButtons = document.querySelectorAll(".font-size-btn");
let selectedFontSize = localStorage.getItem("fontSize") || "normal";

function markActiveFontSizeButton() {
    fontSizeButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.size === selectedFontSize);
    });
}

markActiveFontSizeButton();

fontSizeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        selectedFontSize = btn.dataset.size;
        markActiveFontSizeButton();

        document.documentElement.classList.remove("font-small", "font-large");
        if (selectedFontSize !== "normal") {
            document.documentElement.classList.add(`font-${selectedFontSize}`);
        }
    });
});

/* ---------------- Notification preferences (this device) ----------------
   Read by the rest of the site:
     notifDailyReminder        -> dashboard "N more minutes to reach today's goal"
     notifAchievementAlerts    -> dashboard streak / quiz achievement notices
     notifCourseAnnouncements  -> scrolling announcement bar (components/header.js)
                                  and the dashboard "new resources" notice */

function tr(key, vars) {
    return window.EasyNihongoI18n ? window.EasyNihongoI18n.t(key, vars) : key;
}

const notificationCheckboxes = {
    notifDailyReminder: document.getElementById("notifDailyReminder"),
    notifCourseAnnouncements: document.getElementById("notifCourseAnnouncements"),
    notifAchievementAlerts: document.getElementById("notifAchievementAlerts")
};

Object.entries(notificationCheckboxes).forEach(([key, el]) => {
    if (!el) return;
    const stored = localStorage.getItem(`notif:${key}`);
    el.checked = stored === null ? true : stored === "true";
    el.addEventListener("change", () => {
        localStorage.setItem(`notif:${key}`, el.checked);
    });
});

/* ---------------- Learning preferences (real, server-backed) ---------------- */

const saveSettingsBtn = document.getElementById("saveSettingsBtn");
const settingsStatus = document.getElementById("settingsStatus");
const currentLevel = document.getElementById("currentLevel");
const targetLevel = document.getElementById("targetLevel");
const dailyGoal = document.getElementById("dailyGoal");

fetch("/api/users/me", { credentials: "same-origin" })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
        if (!data) return;
        // Settings has no /api/dashboard call of its own, so the sidebar
        // name/photo are filled from this request.
        const sidebarName = document.getElementById("sidebarUserName");
        if (sidebarName) sidebarName.textContent = data.user.fullName || "";
        renderUserAvatar(document.getElementById("sidebarAvatar"), data.user);
        if (currentLevel && data.user.currentLevel) currentLevel.value = data.user.currentLevel;
        if (targetLevel && data.user.targetLevel) targetLevel.value = data.user.targetLevel;
        if (dailyGoal && data.user.dailyGoalMinutes) dailyGoal.value = data.user.dailyGoalMinutes;
    })
    .catch(() => {});

saveSettingsBtn.addEventListener("click", () => {

    if (languageSelect) localStorage.setItem("lang", languageSelect.value);
    localStorage.setItem("fontSize", selectedFontSize);

    if (window.EasyNihongoI18n && languageSelect) {
        window.EasyNihongoI18n.setLanguage(languageSelect.value);
    }

    const formData = new FormData();
    if (currentLevel) formData.append("currentLevel", currentLevel.value);
    if (targetLevel) formData.append("targetLevel", targetLevel.value);
    if (dailyGoal) formData.append("dailyGoalMinutes", dailyGoal.value);

    saveSettingsBtn.disabled = true;

    fetch("/api/users/me", {
        method: "PATCH",
        credentials: "same-origin",
        body: formData
    })
        .then(async (res) => {
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || tr("settings.saveFailed"));
            settingsStatus.textContent = tr("settings.saved");
            settingsStatus.className = "form-status success";
        })
        .catch((err) => {
            settingsStatus.textContent = err.message;
            settingsStatus.className = "form-status error";
        })
        .finally(() => {
            saveSettingsBtn.disabled = false;
        });

});

/* ---------------- Change Password (real, server-backed) ---------------- */

const changePasswordBtn = document.getElementById("changePasswordBtn");
const passwordChangeStatus = document.getElementById("passwordChangeStatus");
const currentPasswordInput = document.getElementById("currentPassword");
const newPasswordInput = document.getElementById("newPassword");
const confirmNewPasswordInput = document.getElementById("confirmNewPassword");

if (changePasswordBtn) {

    changePasswordBtn.addEventListener("click", () => {

        const currentPassword = currentPasswordInput.value;
        const newPassword = newPasswordInput.value;
        const confirmNewPassword = confirmNewPasswordInput.value;

        passwordChangeStatus.textContent = "";
        passwordChangeStatus.className = "form-status";

        if (!currentPassword || !newPassword || !confirmNewPassword) {
            passwordChangeStatus.textContent = tr("settings.pw.fillAll");
            passwordChangeStatus.className = "form-status error";
            return;
        }

        if (
            newPassword.length < 8 || newPassword.length > 200 ||
            !/[a-z]/.test(newPassword) || !/[A-Z]/.test(newPassword) ||
            !/[0-9]/.test(newPassword) || !/[^A-Za-z0-9]/.test(newPassword)
        ) {
            passwordChangeStatus.textContent = tr("auth.err.passwordWeak");
            passwordChangeStatus.className = "form-status error";
            return;
        }

        if (newPassword !== confirmNewPassword) {
            passwordChangeStatus.textContent = tr("auth.err.mismatch");
            passwordChangeStatus.className = "form-status error";
            return;
        }

        const formData = new FormData();
        formData.append("currentPassword", currentPassword);
        formData.append("newPassword", newPassword);

        changePasswordBtn.disabled = true;

        fetch("/api/users/me", {
            method: "PATCH",
            credentials: "same-origin",
            body: formData
        })
            .then(async (res) => {
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || tr("settings.pw.failed"));

                passwordChangeStatus.textContent = tr("settings.pw.changed");
                passwordChangeStatus.className = "form-status success";
                currentPasswordInput.value = "";
                newPasswordInput.value = "";
                confirmNewPasswordInput.value = "";
            })
            .catch((err) => {
                passwordChangeStatus.textContent = err.message;
                passwordChangeStatus.className = "form-status error";
            })
            .finally(() => {
                changePasswordBtn.disabled = false;
            });

    });

}


/* ==========================================
   PRONUNCIATION VOICE (js/speech.js)
   Lists the device's Japanese voices, best
   first, and saves the chosen voice/speed in
   localStorage for every listen button.
========================================== */

(function initVoiceSettings() {
    const speech = window.EasyNihongoSpeech;
    const select = document.getElementById("voiceSelect");
    const rate = document.getElementById("voiceRate");
    const rateValue = document.getElementById("voiceRateValue");
    const status = document.getElementById("voiceStatus");
    const testBtn = document.getElementById("voiceTestBtn");
    if (!speech || !select) return;

    function fillVoices() {
        const voices = speech.voices();
        const saved = speech.savedVoiceName();
        while (select.options.length > 1) select.remove(1);
        voices.forEach((v) => {
            const opt = document.createElement("option");
            opt.value = v.name;
            const natural = speech.quality(v) === "high" ? ` ★ ${tr("settings.voiceNatural")}` : "";
            opt.textContent = `${v.name.replace(/^Microsoft\s+/, "").replace(/\s*-\s*Japanese \(Japan\)/i, "")}${natural}`;
            select.appendChild(opt);
        });
        select.value = voices.some((v) => v.name === saved) ? saved : "";

        const current = speech.voices()[0];
        if (!current) {
            status.textContent = tr("settings.voiceNone");
        } else if (speech.quality(current) === "high") {
            status.textContent = tr("settings.voiceGood");
        } else {
            status.textContent = tr("settings.voiceBasic");
        }
    }

    function showRate() {
        rateValue.textContent = `${Number(rate.value).toFixed(2)}×`;
    }

    rate.value = speech.getRate();
    showRate();
    fillVoices();
    speech.onReady(fillVoices);
    if (window.speechSynthesis) window.speechSynthesis.addEventListener?.("voiceschanged", fillVoices);
    document.addEventListener("i18n:change", fillVoices);

    select.addEventListener("change", () => {
        speech.setVoice(select.value);
        fillVoices();
        speech.speak("こんにちは。");
    });

    rate.addEventListener("input", showRate);
    rate.addEventListener("change", () => speech.setRate(rate.value));

    testBtn.addEventListener("click", () => {
        speech.setRate(rate.value);
        speech.speak("はじめまして。わたしは にほんごの せんせいです。どうぞ よろしく おねがいします。");
    });
})();
