/* ==========================================
   RESOURCES PAGE (student dashboard)
   Lists every resource the admin published
   (admin panel → Resources; GET /api/materials),
   with search, JLPT-level and category filters.
   Each card opens the file in the browser
   (/view — PDF viewer, image, audio/video
   player) or downloads it (/download).
========================================== */

(function () {

    const grid = document.getElementById("resourcesGrid");
    const countEl = document.getElementById("resourcesCount");
    const searchInput = document.getElementById("resourcesSearchInput");
    const levelGroup = document.getElementById("resourcesLevelGroup");
    const categorySelect = document.getElementById("resourcesCategory");
    if (!grid) return;

    let all = [];
    let loadFailed = false;
    let level = "all";
    let category = "all";
    let search = "";

    function lang() {
        return localStorage.getItem("lang") || "en";
    }

    function t(key, vars) {
        const dict = window[lang().toUpperCase() + "_STRINGS"] || {};
        let s = dict[key] !== undefined ? dict[key] : (window.EN_STRINGS || {})[key];
        if (s === undefined) return key;
        if (vars) Object.keys(vars).forEach((k) => { s = s.replace(`{${k}}`, vars[k]); });
        return s;
    }

    function esc(s) {
        return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    }

    // The admin picks categories from an English list (or types a custom
    // one); known ones are shown translated, custom ones as typed.
    function categoryLabel(cat) {
        const key = "resources.cat." + String(cat).toLowerCase().replace(/\s+/g, "-");
        const label = t(key);
        return label === key ? cat : label;
    }

    const TYPES = {
        pdf: { icon: "fa-file-pdf", cls: "pdf", label: "PDF" },
        book: { icon: "fa-book", cls: "doc", label: "EPUB" },
        doc: { icon: "fa-file-word", cls: "doc", label: "Word" },
        ppt: { icon: "fa-file-powerpoint", cls: "ppt", label: "Slides" },
        txt: { icon: "fa-file-lines", cls: "txt", label: "Text" },
        audio: { icon: "fa-file-audio", cls: "audio", label: "Audio" },
        video: { icon: "fa-file-video", cls: "video", label: "Video" },
        image: { icon: "fa-file-image", cls: "image", label: "Image" },
        zip: { icon: "fa-file-zipper", cls: "zip", label: "ZIP" }
    };

    function typeOf(mime) {
        mime = mime || "";
        if (mime === "application/pdf") return "pdf";
        if (mime === "application/epub+zip") return "book";
        if (mime === "application/msword" || mime.includes("wordprocessingml")) return "doc";
        if (mime === "application/vnd.ms-powerpoint" || mime.includes("presentationml")) return "ppt";
        if (mime === "text/plain") return "txt";
        if (mime.startsWith("audio/")) return "audio";
        if (mime.startsWith("video/")) return "video";
        if (mime.startsWith("image/")) return "image";
        if (mime.includes("zip")) return "zip";
        return "txt";
    }

    // Types the browser can show by itself (matches the server's /view list).
    const VIEWABLE = new Set(["pdf", "txt", "audio", "video", "image"]);

    function formatSize(bytes) {
        if (bytes < 1024) return bytes + " B";
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
        return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    }

    function formatDate(sqlDate) {
        // SQLite datetime('now') is UTC without a zone marker.
        const d = new Date(String(sqlDate).replace(" ", "T") + "Z");
        if (isNaN(d)) return "";
        const locale = { en: "en-US", bn: "bn-BD", ja: "ja-JP", ne: "ne-NP" }[lang()] || "en-US";
        return d.toLocaleString(locale, { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
    }

    function matches(m) {
        if (level !== "all" && String(m.level).toUpperCase() !== level) return false;
        if (category !== "all" && m.category !== category) return false;
        if (!search) return true;
        const hay = [m.title, m.original_name, m.description, m.level, m.category, categoryLabel(m.category)].join(" ").toLowerCase();
        return hay.includes(search);
    }

    function renderCategories() {
        const cats = Array.from(new Set(all.map((m) => m.category))).sort((a, b) => a.localeCompare(b));
        if (category !== "all" && !cats.includes(category)) category = "all";
        categorySelect.innerHTML = `<option value="all">${esc(t("resources.allCategories"))}</option>` +
            cats.map((c) => `<option value="${esc(c)}"${c === category ? " selected" : ""}>${esc(categoryLabel(c))}</option>`).join("");
        categorySelect.hidden = cats.length < 2;
    }

    function cardHtml(m) {
        const type = typeOf(m.mime_type);
        const meta = TYPES[type];
        const title = m.title || m.original_name;
        const viewable = VIEWABLE.has(type);
        return `
            <article class="resource-card">
                <div class="resource-top">
                    <div class="resource-icon ${meta.cls}"><i class="fa-solid ${meta.icon}"></i></div>
                    <div class="resource-tags">
                        <span class="resource-tag level">${esc(m.level)}</span>
                        <span class="resource-tag">${esc(categoryLabel(m.category))}</span>
                    </div>
                </div>
                <h3 class="resource-title">${esc(title)}</h3>
                ${m.description ? `<p class="resource-desc">${esc(m.description)}</p>` : ""}
                <p class="resource-meta">${esc(meta.label)} · ${formatSize(m.size_bytes)}</p>
                <p class="resource-uploaded" title="${esc(t("resources.uploadedAt", { date: formatDate(m.created_at) }))}"><i class="fa-regular fa-clock"></i> ${esc(formatDate(m.created_at))}</p>
                <div class="resource-actions">
                    ${viewable ? `<a class="btn btn-outline resource-btn" href="/api/materials/${m.id}/view" target="_blank" rel="noopener"><i class="fa-solid fa-eye"></i> ${esc(t("resources.view"))}</a>` : ""}
                    <a class="btn btn-primary resource-btn" href="/api/materials/${m.id}/download" download><i class="fa-solid fa-download"></i> ${esc(t("resources.download"))}</a>
                </div>
            </article>`;
    }

    function render() {
        if (loadFailed) {
            countEl.textContent = "";
            grid.innerHTML = `<div class="resources-empty"><i class="fa-solid fa-triangle-exclamation"></i><p>${esc(t("resources.loadError"))}</p></div>`;
            return;
        }
        if (!all.length) {
            countEl.textContent = "";
            grid.innerHTML = `<div class="resources-empty"><i class="fa-solid fa-folder-open"></i><h3>${esc(t("resources.emptyTitle"))}</h3><p>${esc(t("resources.empty"))}</p></div>`;
            return;
        }
        const rows = all.filter(matches);
        countEl.textContent = t("resources.count", { n: rows.length });
        grid.innerHTML = rows.length
            ? rows.map(cardHtml).join("")
            : `<div class="resources-empty"><i class="fa-solid fa-magnifying-glass"></i><p>${esc(t("resources.noMatch"))}</p></div>`;
    }

    levelGroup.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-level]");
        if (!btn) return;
        level = btn.dataset.level;
        levelGroup.querySelectorAll("[data-level]").forEach((b) => b.classList.toggle("active", b === btn));
        render();
    });

    categorySelect.addEventListener("change", () => {
        category = categorySelect.value;
        render();
    });

    searchInput.addEventListener("input", () => {
        search = searchInput.value.trim().toLowerCase();
        render();
    });

    document.addEventListener("i18n:change", () => {
        renderCategories();
        render();
    });

    grid.innerHTML = `<div class="resources-empty"><i class="fa-solid fa-spinner fa-spin"></i></div>`;

    fetch("/api/materials", { credentials: "same-origin" })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
        .then((data) => { all = (data && data.materials) || []; })
        .catch(() => { loadFailed = true; })
        .then(() => {
            renderCategories();
            render();
        });

})();
