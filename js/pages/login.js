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

const redirectParam = safeRedirect(new URLSearchParams(window.location.search).get("redirect"));

if (redirectParam) {
    const registerLink = document.querySelector('a[href="register.html"]');
    if (registerLink) registerLink.href = `register.html?redirect=${encodeURIComponent(redirectParam)}`;
}

/* ==========================
    SHOW PASSWORD
========================== */

const password = document.getElementById("password");

const togglePassword =
document.getElementById("togglePassword");

togglePassword.addEventListener("click",()=>{

    if(password.type==="password"){

        password.type="text";

        togglePassword.classList.remove("fa-eye");

        togglePassword.classList.add("fa-eye-slash");

    }else{

        password.type="password";

        togglePassword.classList.remove("fa-eye-slash");

        togglePassword.classList.add("fa-eye");

    }

});
/* ==========================
        LOGIN FORM
========================== */

const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const rememberMe = document.getElementById("rememberMe");
const loginBtn = document.getElementById("loginBtn");

loginForm.addEventListener("submit",function(e){

    e.preventDefault();

    const emailValue = email.value.trim();

    const passwordValue = password.value.trim();

    if(emailValue==="" || passwordValue===""){

        alert("Please fill in all fields.");

        return;

    }

    const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(emailValue)){

        alert("Please enter a valid email.");

        return;

    }



    /* ==========================
        REMEMBER ME
========================== */

if(rememberMe.checked){

    localStorage.setItem("rememberEmail", emailValue);

}else{

    localStorage.removeItem("rememberEmail");

}

/* ==========================
        LOADING BUTTON
========================== */

loginBtn.disabled = true;

loginBtn.innerHTML = `
<i class="fa-solid fa-spinner fa-spin"></i>
Logging in...
`;

/* ==========================
        REAL LOGIN
========================== */

fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify({ email: emailValue, password: passwordValue })
})
    .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Login failed.");
        window.location.href = redirectParam || "dashboard.html";
    })
    .catch((err) => {
        alert(err.message);
        loginBtn.disabled = false;
        loginBtn.innerHTML = "Login";
    });

});

/* ==========================
    AUTO FILL REMEMBERED EMAIL
========================== */

const savedEmail = localStorage.getItem("rememberEmail");

if(savedEmail){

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

const oauthError = new URLSearchParams(window.location.search).get("error");
if (oauthError === "oauth_not_configured") {
    alert("Social login isn't set up on this server yet — please log in with email and password.");
} else if (oauthError === "oauth") {
    alert("Social login failed. Please try again or use email and password.");
}