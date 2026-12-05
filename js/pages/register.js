// ==========================================
// Easy Japanese
// Register Page JavaScript
// ==========================================

// ---------- Redirect-back target ----------
// (?redirect=... set by header.js when a login-gated nav item, e.g.
// N4, is clicked while logged out — carried through to the Login link
// too, and passed along to login.html after registration succeeds, so
// the student lands where they meant to go instead of the dashboard.)

// Same-site pages only (see the matching check in js/pages/login.js).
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

const redirectParam = safeRedirect(new URLSearchParams(window.location.search).get("redirect"));

if (redirectParam) {
    const loginLink = document.querySelector('a[href="login.html"]');
    if (loginLink) loginLink.href = `login.html?redirect=${encodeURIComponent(redirectParam)}`;
}

// ---------- Elements ----------

const registerForm = document.getElementById("registerForm");

const fullName = document.getElementById("fullName");

const email = document.getElementById("email");

const password = document.getElementById("password");

const confirmPassword = document.getElementById("confirmPassword");

const country = document.getElementById("country");

const currentLevel = document.getElementById("currentLevel");

const goalLevel = document.getElementById("goalLevel");

const terms = document.getElementById("terms");

const registerBtn = registerForm.querySelector('button[type="submit"]');


// ==========================================
// PASSWORD SHOW / HIDE
// ==========================================

const togglePassword = document.getElementById("togglePassword");

const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

if(togglePassword){

togglePassword.addEventListener("click",()=>{

password.type=password.type==="password"
?"text"
:"password";

togglePassword.classList.toggle("fa-eye");

togglePassword.classList.toggle("fa-eye-slash");

});

}

if(toggleConfirmPassword){

toggleConfirmPassword.addEventListener("click",()=>{

confirmPassword.type=confirmPassword.type==="password"
?"text"
:"password";

toggleConfirmPassword.classList.toggle("fa-eye");

toggleConfirmPassword.classList.toggle("fa-eye-slash");

});

}


// ==========================================
// REMOVE OLD ERROR
// ==========================================

// Translated message for text built here (js/i18n.js loads after this file).
function tr(key){
    return window.EasyNihongoI18n ? window.EasyNihongoI18n.t(key) : key;
}

// A message for the whole form (server/network problems), under the button.
function showFormStatus(message){
    let box = document.getElementById("registerStatus");
    if (!box) {
        box = document.createElement("p");
        box.id = "registerStatus";
        box.className = "form-status error";
        box.setAttribute("role", "alert");
        registerBtn.insertAdjacentElement("afterend", box);
    }
    box.textContent = message;
}

function clearErrors(){

const status = document.getElementById("registerStatus");
if (status) status.textContent = "";

document.querySelectorAll(".error-message").forEach(error=>{

error.remove();

});

}


// ==========================================
// SHOW ERROR
// ==========================================

function showError(input,message){

// The message goes below the whole field (.input-group), not inside
// .password-box — the eye icon is centred on .password-box, so text
// added inside it pushed the icon down beside the error.
const container=input.closest(".input-group")||input.parentElement;

const oldError=container.querySelector(".error-message");

if(oldError){

oldError.remove();

}

const error=document.createElement("small");

error.className="error-message js-error-message";

error.innerText=message;

container.appendChild(error);

}
// ==========================================
// EMAIL VALIDATION
// ==========================================

function isValidEmail(email){

    const emailPattern =

    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}

// ==========================================
// PASSWORD STRENGTH
// ==========================================

function isStrongPassword(password){

    const passwordPattern =

    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,200}$/;

    return passwordPattern.test(password);

}
// ==========================================
// REGISTER FORM VALIDATION
// ==========================================

registerForm.addEventListener("submit", function(e){

    e.preventDefault();

    // Remove Previous Errors

    clearErrors();

    let isValid = true;

    // ==========================
    // Full Name
    // ==========================

    if(fullName.value.trim()===""){

        showError(

            fullName,

            tr("auth.err.nameRequired")

        );

        isValid = false;

    }

// ==========================
// Email
// ==========================

if(email.value.trim()===""){

    showError(

        email,

        tr("auth.err.emailRequired")

    );

    isValid=false;

}

else if(!isValidEmail(email.value.trim())){

    showError(

        email,

        tr("auth.err.email")

    );

    isValid=false;

}

    // ==========================
    // Password
    // ==========================

    if(password.value===""){

        showError(

            password,

            tr("auth.err.passwordRequired")

        );

        isValid = false;

    }

else if(!isStrongPassword(password.value)){

    showError(

        password,

        tr("auth.err.passwordWeak")

    );

    isValid=false;

}

    // ==========================
    // Confirm Password
    // ==========================

    if(confirmPassword.value===""){

        showError(

            confirmPassword,

            tr("auth.err.confirmRequired")

        );

        isValid = false;

    }

    else if(password.value!==confirmPassword.value){

        showError(

            confirmPassword,

            tr("auth.err.mismatch")

        );

        isValid = false;

    }

    // ==========================
    // Country
    // ==========================

    if(country.value===""){

        showError(

            country,

            tr("auth.err.country")

        );

        isValid = false;

    }

    // ==========================
    // Terms
    // ==========================

    if(!terms.checked){

        showError(terms, tr("auth.err.terms"));

        isValid = false;

    }

    // ==========================
    // Submit to server
    // ==========================

    if(isValid){

        registerBtn.disabled = true;
        const originalBtnHtml = registerBtn.innerHTML;
        registerBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ' + tr("auth.creating");

        fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({
                fullName: fullName.value.trim(),
                email: email.value.trim(),
                password: password.value,
                country: country.value,
                currentLevel: currentLevel ? currentLevel.value : "",
                goalLevel: goalLevel ? goalLevel.value : ""
            })
        })
            .then(async (res) => {
                const data = await res.json().catch(() => ({}));
                if(!res.ok){
                    const err = new Error(data.error || tr("auth.err.generic"));
                    err.code = data.code || (res.status === 429 ? "rate_limited" : "");
                    throw err;
                }
                const params = new URLSearchParams({ registered: "1" });
                if (redirectParam) params.set("redirect", redirectParam);
                window.location.href = "login.html?" + params.toString();
            })
            .catch((err) => {
                if (err.code === "email_taken") showError(email, tr("auth.err.emailTaken"));
                else if (err.code === "weak_password") showError(password, tr("auth.err.passwordWeak"));
                else if (err.code === "rate_limited") showFormStatus(tr("auth.err.tooMany"));
                else if (err instanceof TypeError) showFormStatus(tr("auth.err.network"));
                else showFormStatus(err.message);
                registerBtn.disabled = false;
                registerBtn.innerHTML = originalBtnHtml;
            });

    }

});

// ==========================================
// SOCIAL LOGIN (also creates an account on first use)
// ==========================================

document.querySelector(".google-btn")?.addEventListener("click", () => {
    window.location.href = "/api/auth/google";
});

document.querySelector(".github-btn")?.addEventListener("click", () => {
    window.location.href = "/api/auth/github";
});