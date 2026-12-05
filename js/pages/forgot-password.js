/* ==========================================
        FORGOT PASSWORD FORM
   Asks the server (POST /api/auth/forgot) to
   email a reset link. The answer never says
   whether the email has an account. When the
   server can't send email yet (no verified
   sending domain), it says so and the page
   points the student to the contact form —
   an admin can then reset the password from
   the admin panel's Students list.
========================================== */

const forgotPasswordForm = document.getElementById("forgotPasswordForm");
const email = document.getElementById("email");
const formStatus = document.getElementById("formStatus");
const resetBtn = document.getElementById("resetBtn");
let resetBtnHtml = resetBtn.innerHTML;

function tr(key, vars) {
    return window.EasyNihongoI18n ? window.EasyNihongoI18n.t(key, vars) : key;
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[m]);
}

// Last message shown, re-rendered when the language changes.
let lastStatus = null;

function showStatus(key, type, vars) {
    lastStatus = { key, type, vars };
    // Some messages contain a link (contact page), so they are HTML;
    // the only user value in them (the email) is escaped first.
    formStatus.innerHTML = tr(key, vars);
    formStatus.className = "form-status " + type;
}

document.addEventListener("i18n:change", () => {
    if (lastStatus) showStatus(lastStatus.key, lastStatus.type, lastStatus.vars);
});

forgotPasswordForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const value = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        showStatus("auth.err.email", "error");
        return;
    }

    resetBtnHtml = resetBtn.innerHTML;
    resetBtn.disabled = true;
    resetBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${tr("auth.forgot.sending")}`;

    fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email: value })
    })
        .then(async (res) => {
            const data = await res.json().catch(() => ({}));
            if (res.status === 429) return showStatus("auth.err.tooMany", "error");
            if (!res.ok) return showStatus("auth.err.generic", "error");
            if (data.emailEnabled === false) return showStatus("auth.forgot.noEmail", "error");
            showStatus("auth.forgot.sent", "success", { email: escapeHtml(value) });
            forgotPasswordForm.reset();
        })
        .catch(() => showStatus("auth.err.network", "error"))
        .finally(() => {
            resetBtn.disabled = false;
            resetBtn.innerHTML = resetBtnHtml;
        });
});
