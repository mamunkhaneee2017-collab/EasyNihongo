/* ==========================================
        RESET PASSWORD (from the emailed link)
   pages/reset-password.html?token=... — the
   token comes from POST /api/auth/forgot's
   email. POST /api/auth/reset checks it and
   saves the new password; every old session
   of that account is signed out.
========================================== */

const resetForm = document.getElementById("resetPasswordForm");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const togglePassword = document.getElementById("togglePassword");
const formStatus = document.getElementById("formStatus");
const saveBtn = document.getElementById("saveBtn");
let saveBtnHtml = saveBtn.innerHTML;

const token = new URLSearchParams(window.location.search).get("token") || "";

function tr(key) {
    return window.EasyNihongoI18n ? window.EasyNihongoI18n.t(key) : key;
}

// Some messages contain a link (translations are our own text).
let lastStatus = null;
function showStatus(key, type) {
    lastStatus = { key, type };
    formStatus.innerHTML = tr(key);
    formStatus.className = "form-status " + type;
}
document.addEventListener("i18n:change", () => {
    if (lastStatus) showStatus(lastStatus.key, lastStatus.type);
});

function toggleVisibility() {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    confirmPassword.type = password.type;
    togglePassword.classList.toggle("fa-eye", !show);
    togglePassword.classList.toggle("fa-eye-slash", show);
}
togglePassword.addEventListener("click", toggleVisibility);
togglePassword.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleVisibility(); }
});

function isStrong(p) {
    return p.length >= 8 && p.length <= 200 &&
        /[a-z]/.test(p) && /[A-Z]/.test(p) && /\d/.test(p) && /[^A-Za-z0-9]/.test(p);
}

document.addEventListener("DOMContentLoaded", () => {
    if (!/^[a-f0-9]{64}$/.test(token)) {
        showStatus("reset.invalid", "error");
        saveBtn.disabled = true;
    }
});

resetForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!password.value) return showStatus("auth.err.passwordRequired", "error");
    if (!isStrong(password.value)) return showStatus("auth.err.passwordWeak", "error");
    if (password.value !== confirmPassword.value) return showStatus("auth.err.mismatch", "error");

    saveBtnHtml = saveBtn.innerHTML;
    saveBtn.disabled = true;
    saveBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${tr("reset.saving")}`;

    fetch("/api/auth/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ token, password: password.value })
    })
        .then(async (res) => {
            const data = await res.json().catch(() => ({}));
            if (res.ok) {
                showStatus("reset.done", "success");
                resetForm.querySelectorAll("input").forEach((i) => { i.disabled = true; });
                setTimeout(() => { window.location.href = "login.html"; }, 2500);
                return;
            }
            if (data.code === "invalid_token") showStatus("reset.invalid", "error");
            else if (data.code === "weak_password") showStatus("auth.err.passwordWeak", "error");
            else if (res.status === 429) showStatus("auth.err.tooMany", "error");
            else showStatus("auth.err.generic", "error");
            saveBtn.disabled = data.code === "invalid_token";
            saveBtn.innerHTML = saveBtnHtml;
        })
        .catch(() => {
            showStatus("auth.err.network", "error");
            saveBtn.disabled = false;
            saveBtn.innerHTML = saveBtnHtml;
        });
});
