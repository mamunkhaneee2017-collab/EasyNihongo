/* ==========================================
   SHARED FOOTER
   Single source of truth for the public-site
   footer. See components/header.js for why
   this is plain JS injection instead of fetch(),
   and for how it detects root vs pages/ depth.

   Usage:
     <div id="site-footer"></div>
     <script src="components/footer.js"></script>       (from the site root)
     <script src="../components/footer.js"></script>     (from pages/*.html)
========================================== */

function activateSocialLink(id, url) {
    const link = document.getElementById(id);
    if (!link || !url || !/^https?:\/\//i.test(String(url))) return;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.classList.remove("is-placeholder");
    link.removeAttribute("title");
}

(function () {

    // See components/header.js for why this reads the actual browser URL
    // rather than this script's own src path (fixes footer links on the
    // 404 fallback page, which is served from root for any unmatched URL).
    const inPagesFolder = window.location.pathname.includes("/pages/");

    const toRoot = inPagesFolder ? "../" : "";
    const toPages = inPagesFolder ? "" : "pages/";

    const mount = document.getElementById("site-footer");
    if (!mount) return;

    mount.innerHTML = `
<footer class="footer">
    <div class="container footer-container">

        <div class="footer-column">
            <h2 class="footer-logo" id="footerLogoText">Easy<span>Japanese</span></h2>
            <p data-i18n="footer.tagline">
                Structured Japanese learning from N5 to N1 —
                lessons, vocabulary, grammar, Kanji and JLPT
                practice in one place.
            </p>
        </div>

        <div class="footer-column">
            <h3 data-i18n="footer.quicklinks">Quick Links</h3>
            <ul>
                <li><a href="${toRoot}index.html" data-i18n="nav.home">Home</a></li>
                <li><a href="${toPages}courses.html" data-i18n="nav.courses">Courses</a></li>
                <li><a href="${toPages}vocabulary.html" data-i18n="nav.vocabulary">Vocabulary</a></li>
                <li><a href="${toPages}grammar.html" data-i18n="nav.grammar">Grammar</a></li>
                <li><a href="${toPages}kanji.html" data-i18n="nav.kanji">Kanji</a></li>
            </ul>
        </div>

        <div class="footer-column">
            <h3 data-i18n="footer.jlpt">JLPT</h3>
            <ul>
                <li><a href="${toPages}courses.html">N5</a></li>
                <li><a href="${toPages}courses.html">N4</a></li>
                <li><a href="${toPages}courses.html">N3</a></li>
                <li><a href="${toPages}courses.html">N2</a></li>
                <li><a href="${toPages}courses.html">N1</a></li>
            </ul>
        </div>

        <div class="footer-column">
            <a href="${toPages}contact.html" class="contact-btn">
                <span data-i18n="footer.contact">Contact</span> <i class="fa-solid fa-envelope"></i>
            </a>

            <p>Email:</p>
            <p id="footerEmail">info@easyjapanese.com</p>

            <br>
            <h4 data-i18n="footer.followUs">Follow us for more updates</h4>

            <div class="social-icons">
                <a id="socialFacebook" href="#" class="is-placeholder" aria-label="Facebook" title="Coming soon"><i class="fab fa-facebook-f"></i></a>
                <a id="socialInstagram" href="#" class="is-placeholder" aria-label="Instagram" title="Coming soon"><i class="fab fa-instagram"></i></a>
                <a id="socialYoutube" href="#" class="is-placeholder" aria-label="YouTube" title="Coming soon"><i class="fab fa-youtube"></i></a>
                <a id="socialLinkedin" href="#" class="is-placeholder" aria-label="LinkedIn" title="Coming soon"><i class="fab fa-linkedin-in"></i></a>
            </div>
        </div>

    </div>

    <div class="footer-bottom">
        &copy; 2026 Easy Japanese. <span data-i18n="footer.rights">All Rights Reserved.</span>
        <span class="footer-credit" data-i18n="footer.credit">Kana &amp; Kanji stroke-order data &copy; animCJK contributors.</span>
    </div>
</footer>

<button id="topBtn" title="Back to top" aria-label="Back to top">
    <i class="fa-solid fa-arrow-up"></i>
</button>`;

    // Reflects the admin panel's Site Info / social link settings (falls
    // back to the hardcoded markup above if the API isn't reachable, e.g.
    // a page opened via file:// without the server running).
    fetch("/api/settings")
        .then((res) => (res.ok ? res.json() : null))
        .then((settings) => {
            if (!settings) return;

            if (settings.siteName) {
                const logoText = document.getElementById("footerLogoText");
                if (logoText) {
                    const words = settings.siteName.trim().split(" ");
                    const lastWord = words.pop();
                    logoText.textContent = words.join(" ");
                    const accent = document.createElement("span");
                    accent.textContent = lastWord;
                    logoText.appendChild(accent);
                }
            }

            if (settings.contactEmail) {
                const emailEl = document.getElementById("footerEmail");
                if (emailEl) emailEl.textContent = settings.contactEmail;
            }

            const social = settings.social || {};
            activateSocialLink("socialFacebook", social.facebook);
            activateSocialLink("socialInstagram", social.instagram);
            activateSocialLink("socialYoutube", social.youtube);
            activateSocialLink("socialLinkedin", social.linkedin);
        })
        .catch(() => {});

    // Social icons are placeholders ("Coming soon", click does nothing)
    // until a real URL is saved in the admin panel's Site Info settings.
    document.addEventListener("click", (e) => {
        if (e.target.closest(".social-icons a.is-placeholder")) e.preventDefault();
    });

})();
