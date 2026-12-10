/*==========================
    Mobile Menu
==========================*/

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("show");
});

/*==========================
    HEADER SEARCH
    Sends the query to the real site-wide search
    page (search.html) — this box used to have no
    JS wiring at all.
==========================*/

const dashboardSearchInput = document.getElementById("dashboardSearchInput");

if (dashboardSearchInput) {
    dashboardSearchInput.addEventListener("keydown", (e) => {
        if (e.key !== "Enter") return;
        const query = dashboardSearchInput.value.trim();
        window.location.href = query ? `search.html?q=${encodeURIComponent(query)}` : "search.html";
    });
}

/*==========================
    HIDE HEADER ON SCROLL DOWN,
    SHOW ON SCROLL UP
==========================*/

const dashboardHeader = document.querySelector(".dashboard-header");

if (dashboardHeader) {

    let lastScrollY = window.scrollY;

    window.addEventListener("scroll", () => {
        const currentScrollY = Math.max(0, window.scrollY);

        if (currentScrollY > lastScrollY && currentScrollY > 80) {
            dashboardHeader.classList.add("header-hidden");
        } else {
            dashboardHeader.classList.remove("header-hidden");
        }

        lastScrollY = currentScrollY;
    });

}

/*==========================
    Progress Ring Animation
==========================*/

function animateProgressRing(percent) {
    const progressCircle = document.querySelector(".progress-ring-circle");
    const radius = 75;
    const circumference = 2 * Math.PI * radius;

    progressCircle.style.strokeDasharray = circumference;
    progressCircle.style.strokeDashoffset = circumference;

    const offset = circumference - (percent / 100) * circumference;

    setTimeout(() => {
        progressCircle.style.transition = "2s";
        progressCircle.style.strokeDashoffset = offset;
    }, 300);
}

/*==========================
    Notification Bell + Profile Widget
    (both had cursor:pointer styling but no
    handler — bell scrolls to the always-visible
    notifications card below, profile navigates
    to the profile page, mirroring the sidebar link)
==========================*/

const notificationBell = document.getElementById("notificationBell");
const notificationsCard = document.getElementById("notificationsCard");

if (notificationBell && notificationsCard) {
    notificationBell.addEventListener("click", () => {
        notificationsCard.scrollIntoView({ behavior: "smooth", block: "center" });
    });
}

const profileWidget = document.getElementById("profileWidget");

if (profileWidget) {
    profileWidget.addEventListener("click", () => {
        window.location.href = "profile.html";
    });
}

/*==========================
    Weekly Chart (built from JSON)
==========================*/

function renderWeeklyChart(activityData, isMonthly) {
    const chart = document.getElementById("weeklyChart");
    chart.innerHTML = "";
    chart.classList.toggle("monthly-view", !!isMonthly);

    const hasAnyActivity = activityData.some((item) => item.percent > 0);
    if (!hasAnyActivity) {
        const empty = document.createElement("p");
        empty.className = "chart-empty-state";
        empty.textContent = tr("dashboard.chartEmpty");
        chart.appendChild(empty);
        return;
    }

    activityData.forEach(item => {
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.title = `${item.date || item.day}: ${item.percent}%`;
        bar.style.height = item.percent + "%";
        const label = document.createElement("span");
        label.textContent = item.date && !isMonthly ? weekdayShort(item.date) : item.day;
        bar.appendChild(label);
        chart.appendChild(bar);
    });
}

/*==========================
    Continue Learning
    (real next-not-completed chapter per type,
    from GET /api/dashboard's continueLearning)
==========================*/

function renderContinueLearning(continueLearning) {
    const list = document.getElementById("continueLearningList");
    if (!list) return;

    if (!continueLearning || !continueLearning.length) {
        list.innerHTML = "";
        const empty = document.createElement("p");
        empty.className = "continue-empty-state";
        empty.textContent = tr("dashboard.continueEmpty");
        list.appendChild(empty);
        return;
    }

    const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    const typeLabel = { grammar: "nav.grammar", kanji: "nav.kanji", vocabulary: "nav.vocabulary" };

    list.innerHTML = continueLearning
        .map(
            (item) => `
            <div class="lesson-item">
                <div>
                    <h3>${esc(typeLabel[item.type] ? tr(typeLabel[item.type]) : item.label)}: ${esc(item.title)}</h3>
                    <p>${esc(tr("dashboard.chapterN", { n: item.shownNumber || item.chapterNumber }))} &middot; ${esc(String(item.level).toUpperCase())}</p>
                </div>
                <a href="chapter.html?level=${encodeURIComponent(item.level)}&type=${encodeURIComponent(item.type)}&chapter=${encodeURIComponent(item.chapterNumber)}">
                    <button type="button">${esc(tr("dashboard.continueBtn"))}</button>
                </a>
            </div>`
        )
        .join("");
}

/*==========================
    Daily Mission
    (today's real activity — read-only status,
    not manually-clickable fake checkboxes)
==========================*/

function renderDailyMission(dailyMission) {
    if (!dailyMission) return;
    const map = { missionVocab: "vocabulary", missionGrammar: "grammar", missionKana: "kanaPractice", missionQuiz: "quiz" };
    Object.keys(map).forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.checked = !!dailyMission[map[id]];
    });
}

/*==========================
    Study Calendar
    (real current-month grid, real activity
    dates highlighted — was a static hardcoded
    table before). Each active day carries its
    real studied-minutes total and shows it on click.
==========================*/

function renderStudyCalendar(activeDates) {
    const body = document.getElementById("calendarBody");
    const monthLabel = document.getElementById("calendarMonthLabel");
    const dayInfo = document.getElementById("calendarDayInfo");
    if (!body) return;

    const minutesByDate = new Map((activeDates || []).map((d) => [d.date, d.minutes]));
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const todayStr = now.toISOString().slice(0, 10);

    if (monthLabel) {
        monthLabel.textContent = now.toLocaleDateString(uiLocale(), { month: "long", year: "numeric" });
    }

    // Weekday header (Sunday first), in the UI language.
    const headRow = body.closest("table") && body.closest("table").querySelector("thead tr");
    if (headRow) {
        const sunday = new Date(Date.UTC(2023, 0, 1)); // a Sunday
        headRow.querySelectorAll("th").forEach((th, i) => {
            const d = new Date(sunday.getTime() + i * 86400000);
            th.textContent = d.toLocaleDateString(uiLocale(), { weekday: "narrow", timeZone: "UTC" });
        });
    }

    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let html = "";
    let dayNum = 1 - firstWeekday;

    for (let week = 0; week < 6 && dayNum <= daysInMonth; week++) {
        html += "<tr>";
        for (let weekday = 0; weekday < 7; weekday++, dayNum++) {
            if (dayNum < 1 || dayNum > daysInMonth) {
                html += "<td></td>";
                continue;
            }
            const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
            const classes = [];
            if (dateStr === todayStr) classes.push("active-day");
            if (minutesByDate.has(dateStr)) classes.push("has-activity");
            html += `<td class="${classes.join(" ")}" data-date="${dateStr}">${dayNum}</td>`;
        }
        html += "</tr>";
    }

    body.innerHTML = html;

    if (dayInfo) {
        body.querySelectorAll("td[data-date]").forEach((cell) => {
            cell.addEventListener("click", () => {
                const date = cell.dataset.date;
                const minutes = minutesByDate.get(date);
                if (!minutesByDate.has(date)) dayInfo.textContent = tr("dashboard.cal.none", { date });
                else if (minutes > 0) dayInfo.textContent = tr("dashboard.cal.minutes", { date, n: minutes });
                else dayInfo.textContent = tr("dashboard.cal.active", { date });
            });
        });
    }
}

/*==========================
    Notifications (built from JSON)
==========================*/

// Translated text for strings built here (js/i18n.js is loaded first).
function tr(key, vars) {
    return window.EasyNihongoI18n ? window.EasyNihongoI18n.t(key, vars) : key;
}

// Settings → Notifications switches (stored on this device).
// A switch never touched counts as on.
function notificationEnabled(group) {
    const setting = {
        reminder: "notif:notifDailyReminder",
        achievement: "notif:notifAchievementAlerts",
        announcement: "notif:notifCourseAnnouncements"
    }[group];
    return !setting || localStorage.getItem(setting) !== "false";
}

const NOTIFICATION_TEXT = {
    streak: (n) => tr("dashboard.notif.streak", { n }),
    goal: (n) => tr("dashboard.notif.goal", { n }),
    quizzes: (n) => tr("dashboard.notif.quizzes", { n }),
    resources: (n) => tr("dashboard.notif.resources", { n })
};

function renderNotifications(notifications) {
    const list = document.getElementById("notificationList");
    list.innerHTML = "";

    const shown = (notifications || []).filter((item) =>
        typeof item === "string" || notificationEnabled(item.group)
    );

    const texts = shown.map((item) =>
        typeof item === "string" ? item : (NOTIFICATION_TEXT[item.type] || (() => ""))(item.n)
    ).filter(Boolean);
    if (!texts.length) texts.push(tr("dashboard.notif.welcome"));

    texts.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        list.appendChild(li);
    });

    // The bell counts real alerts only, not the welcome line.
    document.getElementById("notificationCount").textContent = shown.length;
}

// Locale for dates/weekdays in the current UI language.
function uiLocale() {
    const lang = localStorage.getItem("lang") || "en";
    return { en: "en-US", bn: "bn-BD", ja: "ja-JP", ne: "ne-NP" }[lang] || "en-US";
}

function weekdayShort(dateStr) {
    try {
        return new Date(dateStr + "T00:00:00Z").toLocaleDateString(uiLocale(), { weekday: "short", timeZone: "UTC" });
    } catch {
        return dateStr;
    }
}

function formatStudyTime(totalMinutes) {
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    if (h === 0) return tr("dashboard.time.minutes", { m });
    return tr("dashboard.time.hoursMinutes", { h, m });
}

/*==========================
    Skill Progress Bars
    (derived from statistics.completed / statistics.total)
==========================*/

function renderSkillBar(elementId, stat) {
    const el = document.getElementById(elementId);
    if (!stat || !stat.total) {
        el.style.width = "0%";
        return;
    }
    const percent = Math.min(100, Math.round((stat.completed / stat.total) * 100));
    el.style.width = percent + "%";
}

/*==========================
    Achievement Badges
    (real earned/locked state from the backend,
    not 4 static always-unlocked emoji)
==========================*/

function renderAchievements(achievements) {
    if (!achievements) return;
    document.querySelectorAll(".badges [data-achievement]").forEach((el) => {
        const earned = !!achievements[el.dataset.achievement];
        el.classList.toggle("locked", !earned);
    });
}

/*==========================
    Populate Dashboard from JSON
==========================*/

function populateDashboard(data) {
    const { user, statistics, kana, notifications, weeklyActivity, monthlyActivity, continueLearning, dailyMission, activeDatesThisMonth, achievements } = data;

    // Header / sidebar
    document.getElementById("userName").textContent = tr("dashboard.welcomeName", { name: user.name });
    document.getElementById("sidebarUserName").textContent = user.name;
    document.getElementById("profileName").textContent = user.name;
    document.getElementById("userLevel").textContent = user.jlpt
        ? tr("dashboard.levelStudent", { level: user.jlpt })
        : user.jlptLevel;

    renderUserAvatar(document.getElementById("sidebarAvatar"), user);
    renderUserAvatar(document.getElementById("profileAvatar"), user);

    // Study time / XP
    document.getElementById("studyTime").textContent = typeof user.studyMinutesTotal === "number"
        ? formatStudyTime(user.studyMinutesTotal)
        : user.studyTime;
    document.getElementById("totalXP").textContent = `${user.xp.toLocaleString()} XP`;
    document.getElementById("xpText").textContent = `${user.xp} / ${user.targetXP} XP`;
    document.getElementById("xpFill").style.width = `${Math.min(100, (user.xp / user.targetXP) * 100)}%`;

    // XP-based game level (distinct from JLPT level)
    const gameLevel = Math.floor(user.xp / 100);
    document.getElementById("xpLevel").textContent = tr("dashboard.gameLevel", { n: gameLevel });

    // Today's goal — real studied/goal minutes from the backend, not
    // back-derived from a percentage (which silently assumed a fixed
    // 60-minute goal regardless of the user's actual daily_goal_minutes).
    document.getElementById("goalFill").style.width = `${user.todayGoal}%`;
    document.getElementById("goalLabel").textContent = tr("dashboard.goalLabel", { n: user.dailyGoalMinutes });
    document.getElementById("goalText").textContent = tr("dashboard.goalText", { done: user.studiedMinutesToday, goal: user.dailyGoalMinutes });

    // Overall progress ring
    document.getElementById("overallProgress").textContent = `${user.overallProgress}%`;
    animateProgressRing(user.overallProgress);

    // Top stat cards
    document.getElementById("cardTodayGoal").textContent = `${user.todayGoal}%`;
    const currentJlpt = user.jlpt || user.jlptLevel.split(" ")[0];
    document.getElementById("cardJlptLevel").textContent = currentJlpt;
    const jlptGoalEl = document.getElementById("cardJlptGoal");
    if (jlptGoalEl) {
        jlptGoalEl.textContent = user.targetLevel && user.targetLevel !== currentJlpt ? tr("dashboard.goalLevel", { level: user.targetLevel }) : "";
    }
    document.getElementById("cardStreak").textContent = "🔥" + tr("dashboard.days", { n: user.streak });
    document.getElementById("cardLessons").textContent = statistics.lessons.completed;

    // Skill progress bars
    renderSkillBar("grammarBar", statistics.grammar);
    renderSkillBar("kanjiBar", statistics.kanji);
    renderSkillBar("vocabBar", statistics.vocabulary);
    if (kana) renderSkillBar("kanaBar", { completed: kana.completed, total: kana.total });

    // Hiragana/Katakana progress card
    if (kana) {
        document.getElementById("kanaCompletedStat").textContent = kana.completed;
        document.getElementById("kanaRemainingStat").textContent = Math.max(0, kana.total - kana.completed);
        document.getElementById("kanaAccuracyStat").textContent = `${kana.accuracyPercent}%`;
        document.getElementById("kanaCompletionFill").style.width = `${kana.completionPercent}%`;
        document.getElementById("kanaCompletionText").textContent = tr("dashboard.percentComplete", { n: kana.completionPercent });
    }

    // Weekly/Monthly chart toggle + notifications
    renderWeeklyChart(weeklyActivity, false);
    const rangeToggle = document.getElementById("chartRangeToggle");
    if (rangeToggle && !rangeToggle.dataset.bound) {
        rangeToggle.dataset.bound = "1";
        rangeToggle.querySelectorAll(".chart-range-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                rangeToggle.querySelector(".chart-range-btn.active")?.classList.remove("active");
                btn.classList.add("active");
                const isMonthly = btn.dataset.range === "monthly";
                renderWeeklyChart(isMonthly ? monthlyActivity : weeklyActivity, isMonthly);
            });
        });
    }
    renderNotifications(notifications);
    renderContinueLearning(continueLearning);
    renderDailyMission(dailyMission);
    renderStudyCalendar(activeDatesThisMonth);
    renderAchievements(achievements);
}

/*==========================
    Fallback UI on load failure
==========================*/

function showLoadError() {
    const header = document.getElementById("userName");
    if (header) {
        header.textContent = tr("dashboard.loadError");
    }
    const sub = header ? header.nextElementSibling : null;
    if (sub) {
        sub.textContent = tr("dashboard.loadErrorHint");
    }
}

/*==========================
        LOAD DATA
    js/auth-guard.js (loaded before this file) already
    confirmed the user is logged in and redirects to
    login.html otherwise. Real per-user stats come from
    GET /api/dashboard, backed by the SQLite database.
==========================*/

fetch("/api/dashboard", { credentials: "same-origin" })
    .then((res) => {
        if (!res.ok) throw new Error("Failed to load dashboard data.");
        return res.json();
    })
    .then((data) => {
        populateDashboard(data);
        // Text built in JS follows a language switch.
        document.addEventListener("i18n:change", () => populateDashboard(data));
    })
    .catch((error) => {
        console.error("Dashboard load error:", error);
        showLoadError();
    });
/*==========================
    LATEST RESOURCES
    Newest files the admin published (same
    GET /api/materials the Resources page uses),
    each with its upload date and time, a View
    button for types the browser can open, and
    Download.
==========================*/

(function () {

    const list = document.getElementById("latestResourcesList");
    if (!list) return;

    const lang = () => localStorage.getItem("lang") || "en";

    function t(key, vars) {
        const dict = window[lang().toUpperCase() + "_STRINGS"] || {};
        let s = dict[key] !== undefined ? dict[key] : (window.EN_STRINGS || {})[key];
        if (s === undefined) return key;
        if (vars) Object.keys(vars).forEach((k) => { s = s.replace(`{${k}}`, vars[k]); });
        return s;
    }

    const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

    function typeOf(mime) {
        mime = mime || "";
        if (mime === "application/pdf") return { icon: "fa-file-pdf", cls: "pdf", view: true };
        if (mime === "application/epub+zip") return { icon: "fa-book", cls: "doc" };
        if (mime === "application/msword" || mime.includes("wordprocessingml")) return { icon: "fa-file-word", cls: "doc" };
        if (mime === "application/vnd.ms-powerpoint" || mime.includes("presentationml")) return { icon: "fa-file-powerpoint", cls: "ppt" };
        if (mime === "text/plain") return { icon: "fa-file-lines", cls: "txt", view: true };
        if (mime.startsWith("audio/")) return { icon: "fa-file-audio", cls: "audio", view: true };
        if (mime.startsWith("video/")) return { icon: "fa-file-video", cls: "video", view: true };
        if (mime.startsWith("image/")) return { icon: "fa-file-image", cls: "image", view: true };
        if (mime.includes("zip")) return { icon: "fa-file-zipper", cls: "zip" };
        return { icon: "fa-file-lines", cls: "txt" };
    }

    function formatSize(bytes) {
        if (bytes < 1024) return bytes + " B";
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
        return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    }

    function formatDateTime(sqlDate) {
        // SQLite datetime('now') is UTC without a zone marker.
        const d = new Date(String(sqlDate).replace(" ", "T") + "Z");
        if (isNaN(d)) return "";
        const locale = { en: "en-US", bn: "bn-BD", ja: "ja-JP", ne: "ne-NP" }[lang()] || "en-US";
        return d.toLocaleString(locale, { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
    }

    let items = null;
    let loaded = false;

    function render() {
        if (!loaded) return;
        if (items === null) {
            list.innerHTML = `<li class="dash-resources-empty">${esc(t("resources.loadError"))}</li>`;
            return;
        }
        if (!items.length) {
            list.innerHTML = `<li class="dash-resources-empty">${esc(t("dashboard.noResources"))}</li>`;
            return;
        }
        list.innerHTML = items.slice(0, 5).map((m) => {
            const type = typeOf(m.mime_type);
            const title = m.title || m.original_name;
            return `
                <li class="dash-resource-row">
                    <div class="resource-icon ${type.cls}"><i class="fa-solid ${type.icon}"></i></div>
                    <div class="dash-resource-info">
                        <strong title="${esc(title)}">${esc(title)}</strong>
                        <div class="dash-resource-sub">
                            <span class="resource-tag level">${esc(m.level)}</span>
                            <span><i class="fa-regular fa-clock"></i> ${esc(t("resources.uploadedAt", { date: formatDateTime(m.created_at) }))}</span>
                            <span class="dash-resource-size">${formatSize(m.size_bytes)}</span>
                        </div>
                    </div>
                    <div class="dash-resource-actions">
                        ${type.view ? `<a href="/api/materials/${m.id}/view" target="_blank" rel="noopener" title="${esc(t("resources.view"))}" aria-label="${esc(t("resources.view"))}"><i class="fa-solid fa-eye"></i></a>` : ""}
                        <a class="primary" href="/api/materials/${m.id}/download" download title="${esc(t("resources.download"))}" aria-label="${esc(t("resources.download"))}"><i class="fa-solid fa-download"></i></a>
                    </div>
                </li>`;
        }).join("");
    }

    fetch("/api/materials", { credentials: "same-origin", cache: "no-store" })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
        .then((data) => { items = (data && data.materials) || []; })
        .catch(() => { items = null; })
        .then(() => { loaded = true; render(); });

    document.addEventListener("i18n:change", render);

})();
