/* ==========================================
   RESULT CERTIFICATE (full JLPT mock tests)

   openForAttempt() — from the mock test result:
     • logged in: name comes from the profile,
       country / date of birth can be filled in
       (saved to the profile), the server re-scores
       the attempt and issues a numbered certificate
       with a QR code to pages/verify.html.
     • guest: the student types name / country /
       date of birth; the certificate is printed
       in the browser only and marked "not
       verified" (no number, no QR).
   printCertificate() — renders one A4 landscape
   page into #qzPrintRoot and opens the print
   dialog ("Save as PDF" = download). Also used
   by pages/verify.html to reprint a verified one.

   Pass → Certificate of Achievement (合格証明書);
   fail → Score Report (成績証明書). Always says it
   is a practice test, not an official JLPT result.
========================================== */

window.EasyNihongoCertificate = (function () {

    const GUEST_KEY = "ej.certGuest";

    function lang() {
        return localStorage.getItem("lang") || "en";
    }

    function t(key, vars) {
        const dict = window[lang().toUpperCase() + "_STRINGS"] || {};
        let s = dict[key] !== undefined ? dict[key] : (window.EN_STRINGS || {})[key];
        if (s === undefined) return key;
        if (vars) Object.keys(vars).forEach((k) => { s = s.split(`{${k}}`).join(vars[k]); });
        return s;
    }

    function esc(s) {
        return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    }

    // Root of the site from any page (pages/*.html or the root).
    function siteRoot() {
        const p = location.pathname;
        const i = p.indexOf("/pages/");
        return location.origin + (i >= 0 ? p.slice(0, i) : p.replace(/\/[^/]*$/, "")) + "/";
    }

    function assetRoot() {
        return /\/pages\//.test(location.pathname) ? "../" : "";
    }

    function verifyUrl(certNo) {
        return `${siteRoot()}pages/verify.html?no=${encodeURIComponent(certNo)}`;
    }

    function fmtLongDate(d) {
        if (!d) return "";
        const date = typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(d + "T00:00:00Z") : new Date(d);
        if (isNaN(date)) return "";
        return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: /^\d{4}-\d{2}-\d{2}$/.test(d) ? "UTC" : undefined });
    }

    function qrSvg(text) {
        if (typeof window.qrcode !== "function") return "";
        const qr = window.qrcode(0, "M");
        qr.addData(text);
        qr.make();
        return qr.createSvgTag({ cellSize: 3, margin: 0, scalable: true });
    }

    /* ---------------- certificate page ---------------- */

    // cert = { verified, certNo?, fullName, country, dateOfBirth, testTitle, testTitleJa,
    //          level, score, maxScore, passMark, passed, sections:[{name,nameJa,score,max,min}],
    //          testDate, issuedAt }
    function certificateHtml(cert) {
        const pass = cert.passed;
        const root = assetRoot();
        const idBits = [
            cert.dateOfBirth ? `<span><small>Date of birth</small> ${esc(fmtLongDate(cert.dateOfBirth))}</span>` : "",
            cert.country ? `<span><small>Country</small> ${esc(cert.country)}</span>` : ""
        ].filter(Boolean).join("");
        const body = pass
            ? `has passed the <strong>${esc(cert.testTitle)}</strong>, a JLPT-style practice examination by Easy Japanese, with a total score of <strong>${cert.score} / ${cert.maxScore}</strong>.`
            : `took the <strong>${esc(cert.testTitle)}</strong>, a JLPT-style practice examination by Easy Japanese, and scored <strong>${cert.score} / ${cert.maxScore}</strong> (pass mark ${cert.passMark}).`;
        const sections = (cert.sections || []).map((s) => `
            <div class="cert-sec">
                <span class="cert-sec-name">${esc(s.name)}${s.nameJa ? `<i lang="ja">${esc(s.nameJa)}</i>` : ""}</span>
                <strong>${s.score}<small> / ${s.max}</small></strong>
                <span class="cert-sec-min ${s.score >= s.min ? "ok" : "bad"}">${s.score >= s.min ? "✓" : "✗"} min ${s.min}</span>
            </div>`).join("");
        const verifyBlock = cert.verified
            ? `<div class="cert-qr">${qrSvg(verifyUrl(cert.certNo))}</div>
               <div class="cert-verify-text"><small>Verify this certificate</small><b>${esc(cert.certNo)}</b><span>${esc(verifyUrl(cert.certNo).replace(/^https?:\/\//, "").replace(/\?.*$/, ""))}</span></div>`
            : `<div class="cert-unverified"><b>Not verified</b><span>Details were entered by the test taker. Log in to Easy Japanese to receive a numbered, verifiable certificate.</span></div>`;

        return `
        <div class="cert-page ${pass ? "is-pass" : "is-report"} ${cert.verified ? "is-verified" : "is-unverified"}">
            <div class="cert-frame">
                <img class="cert-watermark" src="${root}assets/icons/logo1.jpg" alt="">
                <header class="cert-top">
                    <div class="cert-brand">
                        <img src="${root}assets/icons/logo1.jpg" alt="">
                        <div><b><span class="cert-easy">Easy</span><span class="cert-jp">Japanese</span></b><small>Japanese Learning Platform · 日本語学習</small></div>
                    </div>
                    <div class="cert-no">${cert.verified ? `<small>Certificate No.</small><b>${esc(cert.certNo)}</b>` : `<b class="cert-no-unverified">UNVERIFIED COPY</b>`}</div>
                </header>

                <div class="cert-heading">
                    <h1>${pass ? "Certificate of Achievement" : "Score Report"}</h1>
                    <p lang="ja">${pass ? "合格証明書" : "成績証明書"}</p>
                </div>

                <p class="cert-lead">${pass ? "This is to certify that" : "This is to report that"}</p>
                <p class="cert-name">${esc(cert.fullName)}</p>
                ${idBits ? `<p class="cert-ids">${idBits}</p>` : ""}
                <p class="cert-body">${body}</p>

                <div class="cert-scores">
                    ${sections}
                    <div class="cert-sec cert-total">
                        <span class="cert-sec-name">Total<i lang="ja">総合得点</i></span>
                        <strong>${cert.score}<small> / ${cert.maxScore}</small></strong>
                        <span class="cert-sec-min">pass mark ${cert.passMark}</span>
                    </div>
                    <div class="cert-result ${pass ? "ok" : "bad"}" lang="ja">${pass ? "合格" : "不合格"}<small>${pass ? "PASSED" : "NOT PASSED"}</small></div>
                </div>

                <footer class="cert-bottom">
                    <div class="cert-dates">
                        <span><small>Test date</small>${esc(fmtLongDate(cert.testDate))}</span>
                        <span><small>Date of issue</small>${esc(fmtLongDate(cert.issuedAt))}</span>
                    </div>
                    <div class="cert-sign">
                        <span class="cert-sign-name">Easy Japanese</span>
                        <span class="cert-sign-line"></span>
                        <small>Learning Team · 日本語学習チーム</small>
                    </div>
                    <div class="cert-verify">${verifyBlock}</div>
                </footer>

                <p class="cert-disclaimer">Practice result for an Easy Japanese JLPT-style mock test (approximate score). This is not an official JLPT certificate — the Japanese-Language Proficiency Test is administered by the Japan Foundation and JEES.</p>
            </div>
        </div>`;
    }

    function printCertificate(cert) {
        const old = document.getElementById("qzPrintRoot");
        if (old) old.remove();
        const pageStyle = document.createElement("style");
        pageStyle.id = "certPageStyle";
        pageStyle.textContent = "@page { size: A4 landscape; margin: 0; }";
        document.head.appendChild(pageStyle);

        const root = document.createElement("div");
        root.id = "qzPrintRoot";
        root.className = "cert-print";
        root.innerHTML = certificateHtml(cert);
        document.body.appendChild(root);
        document.body.classList.add("qz-printing", "cert-printing");

        const prevTitle = document.title;
        document.title = `EasyJapanese ${cert.passed ? "Certificate" : "Score Report"} - ${cert.fullName} - ${cert.testTitle}`;
        let cleaned = false;
        const cleanup = () => {
            if (cleaned) return;
            cleaned = true;
            document.body.classList.remove("qz-printing", "cert-printing");
            root.remove();
            pageStyle.remove();
            document.title = prevTitle;
            window.removeEventListener("afterprint", cleanup);
        };
        window.addEventListener("afterprint", cleanup);

        // Wait for the logo and the serif font before the print snapshot.
        const imgs = Array.from(root.querySelectorAll("img")).map((img) => img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; })).filter(Boolean);
        const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
        Promise.all([fonts, ...imgs]).then(() => setTimeout(() => window.print(), 80));
    }

    /* ---------------- details dialog ---------------- */

    function fetchMe() {
        return fetch("/api/auth/me", { credentials: "same-origin" })
            .then((res) => (res.ok ? res.json() : null))
            .then((d) => (d && d.user) || null)
            .catch(() => null);
    }

    function dialogHtml(user, guest, pass) {
        const v = user || guest || {};
        const maxDob = (() => { const d = new Date(); d.setFullYear(d.getFullYear() - 3); return d.toISOString().slice(0, 10); })();
        return `<div class="qz-modal cert-modal">
            <button type="button" class="qz-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
            <div class="qz-body">
                <div class="qz-title-row">
                    <span class="qz-badge"><i class="fa-solid fa-award"></i> ${esc(pass ? t("cert.badge.pass") : t("cert.badge.report"))}</span>
                    <h2 class="qz-title">${esc(t("cert.modal.title"))}</h2>
                </div>
                <p class="cert-modal-note ${user ? "ok" : "warn"}"><i class="fa-solid ${user ? "fa-shield-halved" : "fa-circle-info"}"></i>
                    <span>${esc(user ? t("cert.modal.registeredNote") : t("cert.modal.guestNote"))}${user ? "" : ` <a href="login.html">${esc(t("cert.modal.loginLink"))}</a>`}</span></p>
                <form class="cert-form" novalidate>
                    <label>${esc(t("cert.field.name"))}
                        <input type="text" name="fullName" maxlength="80" value="${esc(user ? user.fullName : (v.fullName || ""))}" ${user ? "readonly" : "required"} autocomplete="name">
                        ${user ? `<small>${esc(t("cert.field.nameFromProfile"))} <a href="profile.html">${esc(t("cert.field.editProfile"))}</a></small>` : ""}
                    </label>
                    <label>${esc(t("cert.field.country"))}
                        <input type="text" name="country" maxlength="60" value="${esc(v.country || "")}" list="certCountries" autocomplete="country-name">
                    </label>
                    <label>${esc(t("cert.field.dob"))}
                        <input type="date" name="dateOfBirth" value="${esc(v.dateOfBirth || "")}" min="1900-01-01" max="${maxDob}">
                        <small>${esc(user ? t("cert.field.savedToProfile") : t("cert.field.optional"))}</small>
                    </label>
                    <datalist id="certCountries">${["Bangladesh", "Japan", "India", "Nepal", "Pakistan", "Sri Lanka", "Indonesia", "Vietnam", "Philippines", "Myanmar"].map((c) => `<option value="${c}">`).join("")}</datalist>
                    <p class="cert-form-error" role="alert"></p>
                    <div class="qz-actions qz-actions-center">
                        <button type="button" class="btn btn-outline cert-cancel">${esc(t("cert.cancel"))}</button>
                        <button type="submit" class="btn btn-primary cert-submit"><i class="fa-solid fa-print"></i> ${esc(t("cert.create"))}</button>
                    </div>
                    <p class="qz-print-tip">${esc(t("qz.printTip"))}</p>
                </form>
            </div>
        </div>`;
    }

    // info = { testId, testTitle, testTitleJa, level, attempt, result, sections, passMark }
    function openForAttempt(info) {
        const overlay = document.createElement("div");
        overlay.className = "qz-overlay cert-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.innerHTML = `<div class="qz-modal cert-modal"><div class="qz-body qz-center-body"><i class="fa-solid fa-spinner fa-spin"></i></div></div>`;
        document.body.appendChild(overlay);
        document.body.classList.add("qz-open");

        const close = () => { overlay.remove(); document.body.classList.remove("qz-open"); };
        const onKey = (e) => { if (e.key === "Escape") { close(); document.removeEventListener("keydown", onKey); } };
        document.addEventListener("keydown", onKey);
        overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });

        let guestSaved = null;
        try { guestSaved = JSON.parse(localStorage.getItem(GUEST_KEY) || "null"); } catch (e) { guestSaved = null; }

        fetchMe().then((user) => {
            overlay.innerHTML = dialogHtml(user, guestSaved, info.result.passed);
            const form = overlay.querySelector(".cert-form");
            const err = overlay.querySelector(".cert-form-error");
            const submit = overlay.querySelector(".cert-submit");
            overlay.querySelector(".qz-close").addEventListener("click", close);
            overlay.querySelector(".cert-cancel").addEventListener("click", close);
            form.addEventListener("input", () => { err.textContent = ""; });
            const first = form.querySelector(user ? "[name=country]" : "[name=fullName]");
            if (first) first.focus();

            form.addEventListener("submit", (e) => {
                e.preventDefault();
                err.textContent = "";
                const fullName = form.fullName.value.trim();
                const country = form.country.value.trim();
                const dateOfBirth = form.dateOfBirth.value;
                if (!fullName) { err.textContent = t("cert.error.name"); form.fullName.focus(); return; }
                if (dateOfBirth && (dateOfBirth < "1900-01-01" || dateOfBirth > form.dateOfBirth.max)) {
                    err.textContent = t("cert.error.dob"); form.dateOfBirth.focus(); return;
                }

                if (!user) {
                    localStorage.setItem(GUEST_KEY, JSON.stringify({ fullName, country, dateOfBirth }));
                    close();
                    printCertificate({
                        verified: false,
                        fullName, country, dateOfBirth,
                        testTitle: info.testTitle,
                        level: info.level,
                        score: info.result.total,
                        maxScore: info.result.max,
                        passMark: info.passMark,
                        passed: info.result.passed,
                        sections: info.sections,
                        testDate: info.attempt.at,
                        issuedAt: Date.now()
                    });
                    return;
                }

                submit.disabled = true;
                const profileChanged = country !== (user.country || "") || dateOfBirth !== (user.dateOfBirth || "");
                const fd = new FormData();
                fd.append("country", country);
                fd.append("dateOfBirth", dateOfBirth);
                const saveProfile = profileChanged
                    ? fetch("/api/users/me", { method: "PATCH", credentials: "same-origin", body: fd })
                        .then(async (res) => { const d = await res.json().catch(() => ({})); if (!res.ok) throw new Error(d.error || t("cert.error.server")); })
                    : Promise.resolve();

                saveProfile
                    .then(() => fetch("/api/certificates", {
                        method: "POST",
                        credentials: "same-origin",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ testId: info.testId, answers: info.attempt.answers, attemptAt: info.attempt.at })
                    }))
                    .then(async (res) => {
                        const d = await res.json().catch(() => ({}));
                        if (!res.ok) throw new Error(d.error || t("cert.error.server"));
                        return d.certificate;
                    })
                    .then((c) => {
                        close();
                        printCertificate(Object.assign({ verified: true, testDate: info.attempt.at }, c, { testTitle: info.testTitle }));
                    })
                    .catch((ex) => {
                        err.textContent = ex && ex.message ? ex.message : t("cert.error.server");
                        submit.disabled = false;
                    });
            });
        });
    }

    return { openForAttempt, printCertificate, certificateHtml, verifyUrl };

})();
