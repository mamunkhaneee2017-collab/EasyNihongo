/* ==========================================
   VERIFY A CERTIFICATE (public)
   pages/verify.html?no=EJ-N5-XXXX-XXXX — the URL
   in a certificate's QR code. Looks the number
   up (GET /api/certificates/verify/:no) and shows
   what was issued, with a button to reprint it.
========================================== */

(function () {

    const form = document.getElementById("verifyForm");
    const input = document.getElementById("verifyInput");
    const out = document.getElementById("verifyResult");
    if (!form) return;

    const C = window.EasyNihongoCertificate;
    const FORMAT = /^EJ-N[1-5]-[0-9A-Z]{4}-[0-9A-Z]{4}$/;
    let last = null; // { state, cert }

    function lang() { return localStorage.getItem("lang") || "en"; }

    function t(key) {
        const dict = window[lang().toUpperCase() + "_STRINGS"] || {};
        return dict[key] !== undefined ? dict[key] : ((window.EN_STRINGS || {})[key] || key);
    }

    function esc(s) {
        return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    }

    function fmtDate(d, dateOnly) {
        if (!d) return "—";
        const date = dateOnly ? new Date(d + "T00:00:00Z") : new Date(d);
        if (isNaN(date)) return "—";
        const locale = { en: "en-GB", bn: "bn-BD", ja: "ja-JP", ne: "ne-NP" }[lang()] || "en-GB";
        return date.toLocaleDateString(locale, Object.assign({ year: "numeric", month: "long", day: "numeric" }, dateOnly ? { timeZone: "UTC" } : {}));
    }

    function normalize(v) {
        return String(v || "").trim().toUpperCase().replace(/\s+/g, "").replace(/[–—_]/g, "-");
    }

    function render() {
        if (!last) { out.innerHTML = ""; return; }
        if (last.state === "loading") {
            out.innerHTML = `<div class="vf-result"><i class="fa-solid fa-spinner fa-spin"></i></div>`;
            return;
        }
        if (last.state === "badFormat" || last.state === "error") {
            out.innerHTML = `<div class="vf-result vf-warn"><i class="fa-solid fa-circle-exclamation"></i><p>${esc(t(last.state === "badFormat" ? "verify.badFormat" : "verify.error"))}</p></div>`;
            return;
        }
        if (last.state === "notFound") {
            out.innerHTML = `<div class="vf-result vf-bad">
                <div class="vf-result-head"><i class="fa-solid fa-circle-xmark"></i><div><h2>${esc(t("verify.notFound"))}</h2><p>${esc(t("verify.notFoundSub"))}</p></div></div>
            </div>`;
            return;
        }
        const c = last.cert;
        const rows = [
            ["verify.f.no", `<b class="vf-mono">${esc(c.certNo)}</b>`],
            ["verify.f.name", `<b>${esc(c.fullName)}</b>`],
            ["verify.f.dob", esc(c.dateOfBirth ? fmtDate(c.dateOfBirth, true) : "—")],
            ["verify.f.country", esc(c.country || "—")],
            ["verify.f.test", esc(c.testTitle)],
            ["verify.f.score", `<b>${c.score} / ${c.maxScore}</b> <small>(pass ${c.passMark})</small>`],
            ["verify.f.result", `<span class="vf-pill ${c.passed ? "ok" : "bad"}">${esc(t(c.passed ? "verify.passed" : "verify.notPassed"))}</span>`],
            ["verify.f.testDate", esc(fmtDate(c.testDate))],
            ["verify.f.issued", esc(fmtDate(c.issuedAt))]
        ];
        out.innerHTML = `<div class="vf-result vf-ok">
            <div class="vf-result-head"><i class="fa-solid fa-circle-check"></i><div><h2>${esc(t("verify.valid"))}</h2><p>${esc(t("verify.validSub"))}</p></div></div>
            <dl class="vf-details">${rows.map(([k, v]) => `<div><dt>${esc(t(k))}</dt><dd>${v}</dd></div>`).join("")}</dl>
            <div class="vf-actions"><button type="button" class="btn btn-outline" id="verifyPrint"><i class="fa-solid fa-print"></i> ${esc(t("verify.print"))}</button></div>
        </div>`;
        document.getElementById("verifyPrint").addEventListener("click", () => {
            C.printCertificate(Object.assign({ verified: true }, c));
        });
    }

    function check(raw, updateUrl) {
        const no = normalize(raw);
        input.value = no;
        if (!FORMAT.test(no)) { last = { state: "badFormat" }; render(); return; }
        if (updateUrl) history.replaceState(null, "", `?no=${encodeURIComponent(no)}`);
        last = { state: "loading" };
        render();
        fetch(`/api/certificates/verify/${encodeURIComponent(no)}`)
            .then((res) => {
                if (res.status === 404) return { state: "notFound" };
                if (!res.ok) throw new Error(res.status);
                return res.json().then((d) => ({ state: "valid", cert: d.certificate }));
            })
            .catch(() => ({ state: "error" }))
            .then((r) => { last = r; render(); });
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        check(input.value, true);
    });

    document.addEventListener("i18n:change", render);

    const fromUrl = new URLSearchParams(location.search).get("no");
    if (fromUrl) check(fromUrl, false);

})();
