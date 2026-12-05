/* ==========================
    REDIRECT-BACK TARGET
    (?redirect=... set by header.js when a
    login-gated nav item, e.g. N4, is clicked
    while logged out — carried through to the
    Register link too, so register -> login ->
    target still lands where the student meant
    to go, not on the dashboard.)
========================== */

// Only same-site pages are allowed: without this check a crafted link
// (?redirect=https://evil.example or javascript:...) would send the
// student off-site — or run script — right after they log in.
function safeRedirect(value) {
    if (!value) return null;
    try {
        const url = new URL(value, window.location.href);
        if (url.origin !== window.location.origin) return null;
        if (url.protocol !== "http:" && url.protocol !== "https:") return null;
        return value;
    } catch {
        return null;
    }
}

const params = new URLSearchParams(window.location.search);
const redirectParam = safeRedirect(params.get("redirect"));

if (redirectParam) {
    const registerLink = document.querySelector('a[href="register.html"]');
    if (registerLink) registerLink.href = `register.html?redirect=${encodeURIComponent(redirectParam)}`;
}

// Translated text for messages built here. js/i18n.js loads after this
// file, so look it up when the message is shown, not at load time.
function tr(key) {
    return window.EasyNihongoI18n ? window.EasyNihongoI18n.t(key) : key;
}

/* ==========================
    SHOW PASSWORD
========================== */

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    togglePassword.classList.toggle("fa-eye", !show);
    togglePassword.classList.toggle("fa-eye-slash", show);
});

/* ==========================
    STATUS MESSAGE (under the Login button)
    The key is remembered so the message
    follows a language switch.
========================== */

const formStatus = document.getElementById("formStatus");
let statusKey = null;

function showStatus(key, type) {
    statusKey = key;
    formStatus.textContent = tr(key);
    formStatus.className = "form-status " + (type || "error");
}

function showRawStatus(text) {
    statusKey = null;
    formStatus.textContent = text;
    formStatus.className = "form-status error";
}

function clearStatus() {
    statusKey = null;
    formStatus.textContent = "";
    formStatus.className = "form-status";
}

document.addEventListener("i18n:change", () => {
    if (statusKey) formStatus.textContent = tr(statusKey);
});

/* ==========================
        LOGIN FORM
========================== */

const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const rememberMe = document.getElementById("rememberMe");
const loginBtn = document.getElementById("loginBtn");
// Button markup is read when the form is sent (after translation), not at load.
let loginBtnHtml = loginBtn.innerHTML;

const ERROR_KEYS = {
    missing: "auth.err.fillAll",
    bad_credentials: "auth.err.badCredentials",
    suspended: "auth.err.suspended",
    rate_limited: "auth.err.tooMany"
};

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearStatus();

    const emailValue = email.value.trim();
    // Passwords are used exactly as typed (spaces included).
    const passwordValue = password.value;

    if (emailValue === "" || passwordValue === "") {
        showStatus("auth.err.fillAll");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        showStatus("auth.err.email");
        return;
    }

    if (rememberMe.checked) {
        localStorage.setItem("rememberEmail", emailValue);
    } else {
        localStorage.removeItem("rememberEmail");
    }

    loginBtnHtml = loginBtn.innerHTML;
    loginBtn.disabled = true;
    loginBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${tr("auth.loggingIn")}`;

    fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email: emailValue, password: passwordValue })
    })
        .then(async (res) => {
            const data = await res.json().catch(() => ({}));
            if (res.ok) {
                window.location.href = redirectParam || "dashboard.html";
                return;
            }
            const code = data.code || (res.status === 429 ? "rate_limited" : "");
            if (ERROR_KEYS[code]) showStatus(ERROR_KEYS[code]);
            else if (data.error) showRawStatus(data.error);
            else showStatus("auth.err.generic");
            loginBtn.disabled = false;
            loginBtn.innerHTML = loginBtnHtml;
        })
        .catch(() => {
            showStatus("auth.err.network");
            loginBtn.disabled = false;
            loginBtn.innerHTML = loginBtnHtml;
        });
});

/* ==========================
    AUTO FILL REMEMBERED EMAIL
========================== */

const savedEmail = localStorage.getItem("rememberEmail");

if (savedEmail) {
    email.value = savedEmail;
    rememberMe.checked = true;
}

/* ==========================
    SOCIAL LOGIN
========================== */

document.querySelector(".google-btn")?.addEventListener("click", () => {
    window.location.href = "/api/auth/google";
});

document.querySelector(".github-btn")?.addEventListener("click", () => {
    window.location.href = "/api/auth/github";
});

/* ==========================
    MESSAGES CARRIED IN THE URL
    (?registered=1 from the register page,
    ?error=... from the social-login callbacks)
========================== */

const URL_MESSAGES = {
    oauth_not_configured: "auth.err.oauthNotConfigured",
    oauth: "auth.err.oauth",
    oauth_unverified: "auth.err.oauthUnverified",
    suspended: "auth.err.suspended"
};

document.addEventListener("DOMContentLoaded", () => {
    if (params.get("registered") === "1") {
        showStatus("auth.registered", "success");
    } else if (URL_MESSAGES[params.get("error")]) {
        showStatus(URL_MESSAGES[params.get("error")]);
    }
});
