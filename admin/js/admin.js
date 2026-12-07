/* ==========================================
   ADMIN DASHBOARD — UI logic + real data
   ==========================================
   Every view below is backed by the real
   Express + SQLite API under /api/admin/* —
   no mock arrays remain in this file.
========================================== */

const authCheckPromise = fetch("/api/auth/me", { credentials: "same-origin" })
    .then(async (res) => {
        if (!res.ok) throw new Error("Not logged in");
        const data = await res.json();
        if (data.user.role !== "admin") throw new Error("Not an admin");
        return data.user;
    })
    .catch(() => {
        window.location.href = "login.html";
        return null;
    });

document.addEventListener("DOMContentLoaded", function () {

    /* ---------------- VIEW SWITCHING ---------------- */

    const navLinks = document.querySelectorAll(".admin-nav-link, .view-all-link");
    const views = document.querySelectorAll(".admin-view");

    function switchView(viewName) {
        views.forEach((v) => v.classList.remove("active"));
        const target = document.getElementById("view-" + viewName);
        if (target) target.classList.add("active");

        document.querySelectorAll(".admin-nav-link").forEach((link) => {
            link.classList.toggle("active", link.dataset.view === viewName);
        });

        window.scrollTo({ top: 0, behavior: "smooth" });

        // Close mobile sidebar after navigating
        document.getElementById("adminSidebar").classList.remove("open");
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", function (e) {
            if (!link.dataset.view) return;
            e.preventDefault();
            if (window.location.hash !== "#" + link.dataset.view) {
                history.pushState(null, "", "#" + link.dataset.view);
            }
            switchView(link.dataset.view);
        });
    });

    // Open the view named in the URL hash, on load and whenever it changes
    // (back/forward buttons, links such as #settings).
    function viewFromHash() {
        const name = window.location.hash.replace("#", "") || "dashboard";
        if (document.getElementById("view-" + name)) switchView(name);
    }
    viewFromHash();
    window.addEventListener("hashchange", viewFromHash);

    /* ---------------- SIDEBAR TOGGLE (mobile) ---------------- */

    document.getElementById("sidebarToggle").addEventListener("click", function () {
        document.getElementById("adminSidebar").classList.toggle("open");
    });

    /* ---------------- NOTIFICATIONS DROPDOWN ---------------- */

    const notifBtn = document.getElementById("notifBtn");
    const notifDropdown = document.getElementById("notifDropdown");

    notifBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        notifDropdown.classList.toggle("show");
    });

    document.addEventListener("click", function () {
        notifDropdown.classList.remove("show");
    });

    document.getElementById("notifDropdownList").addEventListener("click", function (e) {
        if (e.target.closest(".notif-item")) switchView("messages");
    });

    /* ---------------- DARK MODE ---------------- */
    // Own localStorage key ("adminTheme"), deliberately not the public
    // site's "theme" key — same-origin localStorage is shared, and an
    // admin's preference for this internal tool shouldn't flip the public
    // pages they might also browse (logged out) in the same browser, or
    // vice versa.

    const adminDarkModeBtn = document.getElementById("adminDarkModeBtn");
    const adminDarkModeIcon = adminDarkModeBtn.querySelector("i");

    function setAdminDarkIcon(isDark) {
        adminDarkModeIcon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }

    if (localStorage.getItem("adminTheme") === "dark") {
        document.body.classList.add("dark");
    }
    setAdminDarkIcon(document.body.classList.contains("dark"));

    adminDarkModeBtn.addEventListener("click", function () {
        const isDark = document.body.classList.toggle("dark");
        localStorage.setItem("adminTheme", isDark ? "dark" : "light");
        setAdminDarkIcon(isDark);
    });

    /* ---------------- LOGOUT ---------------- */

    document.getElementById("adminLogoutBtn").addEventListener("click", function (e) {
        e.preventDefault();
        fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" })
            .finally(() => { window.location.href = "login.html"; });
    });

    /* ---------------- CURRENT ADMIN IDENTITY ---------------- */

    authCheckPromise.then((user) => {
        if (!user) return;
        document.getElementById("adminTopbarName").textContent = user.fullName;
        document.getElementById("adminAvatarInitials").textContent = user.fullName
            .split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    });

    /* ==========================================
       HELPERS
    ========================================== */

    // Topbar search — filters whichever of the Courses & Files / Students /
    // Messages views is currently on screen, by re-running that view's own
    // existing render function (which already reads allMaterials/allStudents/
    // allMessages) against this term. No new fetch, no new endpoint.
    let adminSearchTerm = "";

    // Anything typed by the public (contact form) must go through this
    // before being placed in innerHTML.
    function escapeHtml(str) {
        return String(str ?? "").replace(/[&<>"']/g, (m) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[m]);
    }

    function initials(name) {
        return escapeHtml(String(name || "?").split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase());
    }

    function matchesAdminSearch(...fields) {
        if (!adminSearchTerm) return true;
        const term = adminSearchTerm.toLowerCase();
        return fields.some((f) => String(f || "").toLowerCase().includes(term));
    }

    const adminSearchInput = document.getElementById("adminSearchInput");
    if (adminSearchInput) {
        adminSearchInput.addEventListener("input", () => {
            adminSearchTerm = adminSearchInput.value.trim();
            renderFiles();
            renderStudents();
            renderMessagesList();
        });
    }

    const TYPE_ICON = {
        pdf: { icon: "fa-file-pdf", cls: "icon-pdf" },
        doc: { icon: "fa-file-word", cls: "icon-doc" },
        ppt: { icon: "fa-file-powerpoint", cls: "icon-ppt" },
        txt: { icon: "fa-file-lines", cls: "icon-txt" },
        audio: { icon: "fa-file-audio", cls: "icon-audio" },
        video: { icon: "fa-file-video", cls: "icon-video" }
    };

    function mimeToType(mime) {
        if (mime === "application/pdf") return "pdf";
        if (mime === "application/msword" || mime.includes("wordprocessingml")) return "doc";
        if (mime === "application/vnd.ms-powerpoint" || mime.includes("presentationml")) return "ppt";
        if (mime === "text/plain") return "txt";
        if (mime.startsWith("audio/")) return "audio";
        if (mime.startsWith("video/")) return "video";
        return "txt";
    }

    function formatSize(bytes) {
        if (bytes < 1024) return bytes + " B";
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
        return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    }

    function formatDate(sqliteDateTime) {
        const d = new Date(sqliteDateTime.replace(" ", "T") + "Z");
        return d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
    }

    // Upload time as two parts in the admin's local time zone:
    // { date: "Dec 06, 2026", time: "02:45 AM" }.
    function uploadedParts(sqliteDateTime) {
        const d = new Date(String(sqliteDateTime || "").replace(" ", "T") + "Z");
        if (isNaN(d)) return { date: "", time: "" };
        return {
            date: d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
            time: d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
        };
    }

    function timeAgo(sqliteDateTime) {
        const d = new Date(sqliteDateTime.replace(" ", "T") + "Z");
        const minutes = Math.max(0, Math.round((Date.now() - d.getTime()) / 60000));
        if (minutes < 1) return "Just now";
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.round(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        return `${Math.round(hours / 24)}d ago`;
    }

    /* ==========================================
       DASHBOARD OVERVIEW
    ========================================== */

    // Free hosting (Render free) has no persistent disk: the database is
    // wiped whenever the server sleeps/restarts/redeploys. Say so plainly
    // above the inbox, with the moment the current data starts from, and
    // whether every inquiry is also being emailed as a permanent backup.
    function renderStorageNotice(server) {
        const box = document.getElementById("storageNotice");
        if (!box || !server) return;
        if (server.persistentStorage) { box.hidden = true; return; }

        const since = new Date(server.startedAt).toLocaleString("en-US", {
            month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit"
        });
        box.className = "storage-notice " + (server.emailBackup ? "is-ok" : "is-warn");
        box.innerHTML = `
            <i class="fa-solid ${server.emailBackup ? "fa-circle-check" : "fa-triangle-exclamation"}"></i>
            <div>
                <strong>Temporary storage — data since ${escapeHtml(since)}</strong>
                <p>This free server erases its database (messages, accounts, visits) when it sleeps after ~15 minutes without visitors, restarts, or redeploys.
                ${server.emailBackup
                    ? "Email backup is <b>ON</b> — every new inquiry is also sent to your inbox, so nothing is lost."
                    : "Email backup is <b>OFF</b> — inquiries received before a reset are lost. Set <code>RESEND_API_KEY</code> and <code>NOTIFY_EMAIL</code> on the host to get a copy of each one by email."}</p>
            </div>`;
        box.hidden = false;
    }

    // The seeded admin password is public knowledge (admin123) — nag until it is changed.
    function renderDefaultPasswordWarning(isDefault) {
        let box = document.getElementById("defaultPasswordWarning");
        if (!isDefault) { if (box) box.remove(); return; }
        if (box) return;
        const slot = document.getElementById("securityNoticeSlot");
        if (!slot) return;
        box = document.createElement("div");
        box.id = "defaultPasswordWarning";
        box.className = "storage-notice is-danger";
        box.setAttribute("role", "alert");
        box.innerHTML = `
            <i class="fa-solid fa-shield-halved"></i>
            <div>
                <strong>Your admin account still uses the default password</strong>
                <p>Anyone who knows it can open this panel. Change it now under
                <a href="#settings" data-view-link="settings">Settings → Change password</a>,
                and set <code>ADMIN_SEED_PASSWORD</code> on the host so a reset database does not bring it back.</p>
            </div>`;
        slot.appendChild(box);
    }

    function loadOverview() {
        fetch("/api/admin/overview", { credentials: "same-origin" })
            .then((res) => res.json())
            .then((data) => {
                document.getElementById("statStudents").textContent = data.studentCount.toLocaleString();
                document.getElementById("statMaterials").textContent = data.materialCount.toLocaleString();
                document.getElementById("statUnread").textContent = data.unreadMessages.toLocaleString();
                document.getElementById("statVisitorsToday").textContent = data.visitorsToday.toLocaleString();
                renderStorageNotice(data.server);
                renderDefaultPasswordWarning(data.usingDefaultPassword);
                document.getElementById("messagesBadge").textContent = data.unreadMessages;
                document.getElementById("notifDot").textContent = data.unreadMessages > 0 ? data.unreadMessages : "";

                const chart = document.getElementById("visitorChart");
                if (chart && data.weeklyVisits) {
                    chart.innerHTML = data.weeklyVisits.map((d) => `
                        <div class="bar-col"><div class="bar" style="--h:${d.percent}%"></div><span>${d.day}</span></div>
                    `).join("");
                }
            });
    }

    function loadRecentOverviewLists() {
        fetch("/api/admin/messages", { credentials: "same-origin" })
            .then((res) => res.json())
            .then((data) => {
                const list = document.getElementById("recentMessagesList");
                const recent = data.messages.slice(0, 3);
                list.innerHTML = recent.length
                    ? recent.map((m) => `
                        <li>
                            <div class="recent-avatar">${initials(m.name)}</div>
                            <div class="recent-info">
                                <strong>${escapeHtml(m.name)}</strong>
                                <p>${escapeHtml(m.subject)}: ${escapeHtml(m.message.slice(0, 60))}${m.message.length > 60 ? "…" : ""}</p>
                            </div>
                            <span class="recent-time">${timeAgo(m.created_at)}</span>
                        </li>
                    `).join("")
                    : `<li class="empty-state">No messages yet.</li>`;

                // Same response, second render target — the topbar bell
                // dropdown, showing only unread ("new") messages.
                const dropdownList = document.getElementById("notifDropdownList");
                const unread = data.messages.filter((m) => m.status === "new").slice(0, 5);
                dropdownList.innerHTML = unread.length
                    ? unread.map((m) => `
                        <div class="notif-item">
                            <i class="fa-solid fa-envelope"></i>
                            <div>
                                <p><strong>${escapeHtml(m.name)}</strong> ${escapeHtml(m.subject)}</p>
                                <span>${timeAgo(m.created_at)}</span>
                            </div>
                        </div>
                    `).join("")
                    : `<p class="empty-state">No new messages.</p>`;
            });

        fetch("/api/admin/visitors", { credentials: "same-origin" })
            .then((res) => res.json())
            .then((data) => {
                const list = document.getElementById("recentVisitorsList");
                const recent = data.visitors.slice(0, 3);
                list.innerHTML = recent.length
                    ? recent.map((v) => `
                        <li>
                            <div class="recent-avatar"><i class="fa-solid fa-${v.device === "Mobile" ? "mobile-screen" : v.device === "Tablet" ? "tablet-screen-button" : "desktop"}"></i></div>
                            <div class="recent-info">
                                <strong>${escapeHtml(v.path)}</strong>
                                <p>${escapeHtml(v.device)}</p>
                            </div>
                            <span class="recent-time">${escapeHtml(v.time)}</span>
                        </li>
                    `).join("")
                    : `<li class="empty-state">No visits recorded yet.</li>`;
            });
    }

    /* ==========================================
       RESOURCES (materials table) — students see the
       published ones on pages/resources.html and the
       Courses page.
    ========================================== */

    const filesTableBody = document.getElementById("filesTableBody");
    const filterType = document.getElementById("filterType");
    const filesCount = document.getElementById("filesCount");
    let allMaterials = [];
    let materialsLoadError = "";

    function typeIcon(mime) {
        return TYPE_ICON[mimeToType(mime || "")] || TYPE_ICON.txt;
    }

    function renderFiles() {
        renderRecentUploads();
        if (!filesTableBody) return;

        if (materialsLoadError) {
            if (filesCount) filesCount.textContent = "";
            filesTableBody.innerHTML = `<tr><td colspan="8" class="empty-state">
                Could not load resources (${escapeHtml(materialsLoadError)}).
                <button type="button" class="btn-link" data-action="reload">Try again</button></td></tr>`;
            return;
        }

        const activeFilter = filterType ? filterType.value : "all";
        const rows = allMaterials.filter((f) => {
            const type = mimeToType(f.mime_type);
            if (activeFilter !== "all" && type !== activeFilter) return false;
            return matchesAdminSearch(f.title, f.original_name, f.level, f.category, f.description);
        });

        filesTableBody.innerHTML = rows.map((f) => {
            const type = mimeToType(f.mime_type);
            const t = typeIcon(f.mime_type);
            const up = uploadedParts(f.created_at);
            const statusBadge = f.status === "published"
                ? '<span class="badge badge-published">Published</span>'
                : '<span class="badge badge-draft">Draft</span>';

            return `
                <tr>
                    <td>
                        <div class="file-type-cell">
                            <div class="file-type-icon ${t.cls}"><i class="fa-solid ${t.icon}"></i></div>
                            <div class="file-title-cell">
                                <strong>${escapeHtml(f.title || f.original_name)}</strong>
                                ${f.title && f.title !== f.original_name ? `<small>${escapeHtml(f.original_name)}</small>` : ""}
                            </div>
                        </div>
                    </td>
                    <td>${escapeHtml(f.level)}</td>
                    <td>${escapeHtml(f.category)}</td>
                    <td>${type.toUpperCase()}</td>
                    <td>${formatSize(f.size_bytes)}</td>
                    <td class="uploaded-cell"><span>${up.date}</span><small>${up.time}</small></td>
                    <td>${statusBadge}</td>
                    <td>
                        <div class="row-actions">
                            <i class="fa-solid fa-eye" title="Preview" data-action="preview" data-id="${f.id}"></i>
                            <i class="fa-solid fa-pen" title="Edit title, description, level, category" data-action="edit" data-id="${f.id}"></i>
                            <i class="fa-solid ${f.status === "published" ? "fa-box-archive" : "fa-arrow-up-from-bracket"}"
                               title="${f.status === "published" ? "Unpublish" : "Publish"}"
                               data-action="toggle-status" data-id="${f.id}" data-status="${f.status}"></i>
                            <i class="fa-solid fa-trash" title="Delete" data-action="delete" data-id="${f.id}"></i>
                        </div>
                    </td>
                </tr>
            `;
        }).join("");

        if (filesCount) {
            filesCount.textContent = rows.length === allMaterials.length
                ? `${allMaterials.length} file(s)`
                : `${rows.length} of ${allMaterials.length} file(s)`;
        }

        if (!rows.length) {
            // Say WHY the table is empty: nothing uploaded, or everything
            // hidden by the type filter / topbar search.
            filesTableBody.innerHTML = allMaterials.length
                ? `<tr><td colspan="8" class="empty-state">${allMaterials.length} file(s) uploaded, but none match the current
                    ${adminSearchTerm ? `search “${escapeHtml(adminSearchTerm)}”` : ""}${adminSearchTerm && activeFilter !== "all" ? " and " : ""}${activeFilter !== "all" ? "type filter" : ""}.
                    <button type="button" class="btn-link" data-action="clear-filters">Show all</button></td></tr>`
                : `<tr><td colspan="8" class="empty-state">No resources yet — upload one above.</td></tr>`;
        }
    }

    // Overview → "Recent Uploads": newest files with their exact upload time.
    function renderRecentUploads() {
        const list = document.getElementById("recentUploadsList");
        if (!list) return;
        if (materialsLoadError) {
            list.innerHTML = `<li class="empty-state">Could not load resources.</li>`;
            return;
        }
        const recent = allMaterials.slice(0, 6);
        list.innerHTML = recent.length
            ? recent.map((f) => {
                const t = typeIcon(f.mime_type);
                const up = uploadedParts(f.created_at);
                return `
                    <li>
                        <div class="file-type-icon ${t.cls}"><i class="fa-solid ${t.icon}"></i></div>
                        <div class="recent-info">
                            <strong>${escapeHtml(f.title || f.original_name)}</strong>
                            <p>${escapeHtml(f.level)} · ${escapeHtml(f.category)} · ${formatSize(f.size_bytes)} ·
                               ${f.status === "published" ? "Published" : "Draft"}</p>
                        </div>
                        <span class="recent-time uploaded-cell"><span>${up.date}</span><small>${up.time}</small></span>
                    </li>`;
            }).join("")
            : `<li class="empty-state">No resources uploaded yet.</li>`;
    }

    function loadMaterials() {
        return fetch("/api/admin/materials", { credentials: "same-origin", cache: "no-store" })
            .then(async (res) => {
                const data = await res.json().catch(() => ({}));
                if (!res.ok || !Array.isArray(data.materials)) {
                    throw new Error(data.error || `HTTP ${res.status}`);
                }
                allMaterials = data.materials;
                materialsLoadError = "";
            })
            .catch((err) => {
                materialsLoadError = err.message || "network error";
            })
            .then(renderFiles);
    }

    if (filterType) filterType.addEventListener("change", renderFiles);

    if (filesTableBody) {
        filesTableBody.addEventListener("click", (e) => {
            const target = e.target.closest("[data-action]");
            if (!target) return;

            const id = target.dataset.id;

            if (target.dataset.action === "reload") loadMaterials();

            if (target.dataset.action === "clear-filters") {
                if (filterType) filterType.value = "all";
                adminSearchTerm = "";
                const searchBox = document.getElementById("adminSearchInput");
                if (searchBox) searchBox.value = "";
                renderFiles();
                renderStudents();
                renderMessagesList();
            }

            if (target.dataset.action === "preview") {
                window.open(`/api/materials/${id}/view`, "_blank", "noopener");
            }

            if (target.dataset.action === "edit") {
                openResourceEdit(allMaterials.find((m) => String(m.id) === String(id)));
            }

            if (target.dataset.action === "toggle-status") {
                const newStatus = target.dataset.status === "published" ? "draft" : "published";
                fetch(`/api/admin/materials/${id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    credentials: "same-origin",
                    body: JSON.stringify({ status: newStatus })
                }).then(() => { loadMaterials(); loadOverview(); });
            }

            if (target.dataset.action === "delete") {
                if (!confirm("Delete this file? This cannot be undone.")) return;
                fetch(`/api/admin/materials/${id}`, { method: "DELETE", credentials: "same-origin" })
                    .then(() => { loadMaterials(); loadOverview(); });
            }
        });
    }

    /* ---------------- EDIT DIALOG ---------------- */

    const editDialog = document.getElementById("resourceEditDialog");
    let editingId = null;

    function openResourceEdit(m) {
        if (!m || !editDialog) return;
        editingId = m.id;
        document.getElementById("resourceEditFile").textContent = m.original_name;
        document.getElementById("resourceEditName").value = m.title || m.original_name.replace(/\.[^.]+$/, "");
        document.getElementById("resourceEditDesc").value = m.description || "";
        document.getElementById("resourceEditLevel").value = m.level;
        document.getElementById("resourceEditCategory").value = m.category;
        document.getElementById("resourceEditStatus").textContent = "";
        editDialog.showModal();
    }

    if (editDialog) {
        document.getElementById("resourceEditCancel").addEventListener("click", () => editDialog.close());
        document.getElementById("resourceEditForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const status = document.getElementById("resourceEditStatus");
            const saveBtn = document.getElementById("resourceEditSave");
            saveBtn.disabled = true;
            fetch(`/api/admin/materials/${editingId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({
                    title: document.getElementById("resourceEditName").value,
                    description: document.getElementById("resourceEditDesc").value,
                    level: document.getElementById("resourceEditLevel").value,
                    category: document.getElementById("resourceEditCategory").value
                })
            })
                .then(async (res) => {
                    const data = await res.json().catch(() => ({}));
                    if (!res.ok) throw new Error(data.error || "Could not save.");
                    editDialog.close();
                    loadMaterials();
                })
                .catch((err) => {
                    status.textContent = err.message;
                    status.className = "upload-status error";
                })
                .then(() => { saveBtn.disabled = false; });
        });
    }

    /* ---------------- UPLOAD ZONE ---------------- */

    const uploadZone = document.getElementById("uploadZone");
    const fileInput = document.getElementById("fileInput");
    const browseBtn = document.getElementById("browseBtn");
    const uploadPreviewList = document.getElementById("uploadPreviewList");
    const uploadSubmitBtn = document.getElementById("uploadSubmitBtn");
    const uploadStatus = document.getElementById("uploadStatus");
    const uploadLevel = document.getElementById("uploadLevel");
    const uploadCategory = document.getElementById("uploadCategory");
    const uploadLevelOther = document.getElementById("uploadLevelOther");
    const uploadCategoryOther = document.getElementById("uploadCategoryOther");

    // "Other" reveals a free-text input instead of forcing the fixed list —
    // getUploadValue() below is what actually gets sent to the server.
    function wireOtherToggle(select, otherInput) {
        if (!select || !otherInput) return;
        select.addEventListener("change", () => {
            otherInput.hidden = select.value !== "other";
            if (select.value === "other") otherInput.focus();
        });
    }
    wireOtherToggle(uploadLevel, uploadLevelOther);
    wireOtherToggle(uploadCategory, uploadCategoryOther);

    function getUploadValue(select, otherInput) {
        if (select.value === "other") return otherInput.value.trim();
        return select.value;
    }

    let selectedFiles = [];

    if (uploadZone) {

        browseBtn.addEventListener("click", () => fileInput.click());
        uploadZone.addEventListener("click", (e) => {
            if (e.target === uploadZone) fileInput.click();
        });

        ["dragenter", "dragover"].forEach((evt) => {
            uploadZone.addEventListener(evt, (e) => {
                e.preventDefault();
                uploadZone.classList.add("dragover");
            });
        });

        ["dragleave", "drop"].forEach((evt) => {
            uploadZone.addEventListener(evt, (e) => {
                e.preventDefault();
                uploadZone.classList.remove("dragover");
            });
        });

        uploadZone.addEventListener("drop", (e) => {
            handleFiles(e.dataTransfer.files);
        });

        fileInput.addEventListener("change", (e) => {
            handleFiles(e.target.files);
            fileInput.value = "";
        });

        function getFileTypeMeta(filename) {
            const ext = filename.split(".").pop().toLowerCase();
            if (ext === "pdf") return TYPE_ICON.pdf;
            if (["doc", "docx"].includes(ext)) return TYPE_ICON.doc;
            if (["ppt", "pptx"].includes(ext)) return TYPE_ICON.ppt;
            if (ext === "txt") return TYPE_ICON.txt;
            if (["mp3", "wav"].includes(ext)) return TYPE_ICON.audio;
            if (["mp4", "mov"].includes(ext)) return TYPE_ICON.video;
            if (ext === "epub") return TYPE_ICON.doc;
            return TYPE_ICON.txt;
        }

        function updateUploadSubmitState() {
            uploadSubmitBtn.disabled = selectedFiles.length === 0;
            const hint = document.getElementById("uploadTitleHint");
            if (hint) hint.hidden = selectedFiles.length === 0;
        }

        function handleFiles(fileList) {
            Array.from(fileList).forEach((file) => {
                selectedFiles.push(file);

                const meta = getFileTypeMeta(file.name);
                const row = document.createElement("div");
                row.className = "upload-preview-item";
                row.innerHTML = `
                    <div class="file-type-icon ${meta.cls}"><i class="fa-solid ${meta.icon}"></i></div>
                    <input type="text" class="file-title" maxlength="200" aria-label="Title students will see" placeholder="Title students will see">
                    <span class="file-name" title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</span>
                    <span class="file-size">${formatSize(file.size)}</span>
                    <i class="fa-solid fa-xmark remove-file" title="Remove"></i>
                `;
                const titleInput = row.querySelector(".file-title");
                titleInput.value = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
                file._titleInput = titleInput;
                row.querySelector(".remove-file").addEventListener("click", () => {
                    selectedFiles = selectedFiles.filter((f) => f !== file);
                    row.remove();
                    updateUploadSubmitState();
                });
                uploadPreviewList.appendChild(row);
            });

            updateUploadSubmitState();
        }

        uploadSubmitBtn.addEventListener("click", () => {
            if (!selectedFiles.length) return;

            const level = getUploadValue(uploadLevel, uploadLevelOther);
            const category = getUploadValue(uploadCategory, uploadCategoryOther);

            if (!level || !category) {
                uploadStatus.textContent = "Please enter a custom level/category — it can't be empty.";
                uploadStatus.className = "upload-status error";
                return;
            }

            const formData = new FormData();
            selectedFiles.forEach((file) => formData.append("files", file));
            formData.append("level", level);
            formData.append("category", category);
            formData.append("titles", JSON.stringify(selectedFiles.map((f) => (f._titleInput ? f._titleInput.value.trim() : ""))));
            const descInput = document.getElementById("uploadDescription");
            if (descInput) formData.append("description", descInput.value.trim());
            const publishNow = document.getElementById("uploadPublishNow");
            const published = !publishNow || publishNow.checked;
            formData.append("publish", published ? "true" : "false");

            uploadSubmitBtn.disabled = true;
            uploadStatus.textContent = "Uploading…";
            uploadStatus.className = "upload-status";

            fetch("/api/admin/materials", {
                method: "POST",
                credentials: "same-origin",
                body: formData
            })
                .then(async (res) => {
                    const data = await res.json();
                    if (!res.ok) throw new Error(data.error || "Upload failed.");

                    uploadStatus.textContent = published
                        ? `${data.materials.length} file(s) uploaded and published — students can see them now.`
                        : `${data.materials.length} file(s) uploaded as drafts. Publish them from the table below.`;
                    if (descInput) descInput.value = "";
                    uploadStatus.className = "upload-status success";
                    uploadPreviewList.innerHTML = "";
                    selectedFiles = [];
                    updateUploadSubmitState();
                    loadMaterials();
                    loadOverview();
                })
                .catch((err) => {
                    uploadStatus.textContent = err.message;
                    uploadStatus.className = "upload-status error";
                    uploadSubmitBtn.disabled = false;
                });
        });
    }

    /* ==========================================
       ADVERTISEMENTS
    ========================================== */

    const adTypeInput = document.getElementById("adTypeInput");
    const adContentGroup = document.getElementById("adContentGroup");
    const adMediaGroup = document.getElementById("adMediaGroup");
    const adLinkGroup = document.getElementById("adLinkGroup");
    const adCurrentMediaNote = document.getElementById("adCurrentMediaNote");
    const adsTableBody = document.getElementById("adsTableBody");
    let allAds = [];
    let editingAdId = null;

    function updateAdFormFields() {
        const isBanner = adTypeInput.value === "banner";
        adContentGroup.hidden = isBanner;
        adMediaGroup.hidden = !isBanner;
        adLinkGroup.hidden = !isBanner;
    }

    if (adTypeInput) {
        adTypeInput.addEventListener("change", updateAdFormFields);
        updateAdFormFields();
    }

    function adStatusInfo(ad) {
        const today = new Date().toISOString().slice(0, 10);
        if (!ad.isActive) return { label: "Off", cls: "badge-inactive" };
        if (ad.startDate && ad.startDate > today) return { label: "Scheduled", cls: "badge-scheduled" };
        if (ad.endDate && ad.endDate < today) return { label: "Expired", cls: "badge-expired" };
        return { label: "Live", cls: "badge-active" };
    }

    function renderAdPreview(ad) {
        if (ad.type === "text") {
            return `<div class="ad-preview-cell"><i class="fa-solid fa-quote-right"></i></div>`;
        }
        if (!ad.mediaPath) return `<div class="ad-preview-cell"><i class="fa-solid fa-image"></i></div>`;
        const tag =
            ad.mediaType === "video"
                ? `<video src="${ad.mediaPath}" muted></video>`
                : `<img src="${ad.mediaPath}" alt="">`;
        return `<div class="ad-preview-cell">${tag}</div>`;
    }

    function renderAds() {
        if (!adsTableBody) return;

        adsTableBody.innerHTML =
            allAds
                .map((ad) => {
                    const status = adStatusInfo(ad);
                    return `
                <tr>
                    <td>${escapeHtml(ad.title)}</td>
                    <td>${ad.type === "text" ? "Text Scroll" : "Banner"}</td>
                    <td>${renderAdPreview(ad)}</td>
                    <td><input type="date" class="inline-table-input" data-id="${ad.id}" data-field="startDate" value="${escapeHtml(ad.startDate || "")}"></td>
                    <td><input type="date" class="inline-table-input" data-id="${ad.id}" data-field="endDate" value="${escapeHtml(ad.endDate || "")}"></td>
                    <td><input type="number" class="inline-table-input" data-id="${ad.id}" data-field="priority" value="${ad.priority}" min="0" step="1"></td>
                    <td><span class="badge ${status.cls}">${status.label}</span></td>
                    <td>
                        <label class="switch">
                            <input type="checkbox" class="ad-active-toggle" data-id="${ad.id}" ${ad.isActive ? "checked" : ""}>
                            <span class="slider"></span>
                        </label>
                    </td>
                    <td>
                        <div class="row-actions">
                            <i class="fa-solid fa-pen" title="Edit" data-action="edit-ad" data-id="${ad.id}"></i>
                            <i class="fa-solid fa-trash" title="Delete" data-action="delete-ad" data-id="${ad.id}"></i>
                        </div>
                    </td>
                </tr>
            `;
                })
                .join("") || `<tr><td colspan="9" class="empty-state">No advertisements yet — create one above.</td></tr>`;
    }

    function loadAdvertisements() {
        fetch("/api/admin/advertisements", { credentials: "same-origin" })
            .then((res) => res.json())
            .then((data) => {
                allAds = data.advertisements;
                renderAds();
            });
    }

    function patchAd(id, formData) {
        return fetch(`/api/admin/advertisements/${id}`, {
            method: "PATCH",
            credentials: "same-origin",
            body: formData
        });
    }

    if (adsTableBody) {
        adsTableBody.addEventListener("change", (e) => {
            const target = e.target;
            const id = target.dataset.id;
            if (!id) return;

            if (target.classList.contains("ad-active-toggle")) {
                const fd = new FormData();
                fd.append("isActive", target.checked ? "true" : "false");
                patchAd(id, fd).then(loadAdvertisements);
                return;
            }

            if (target.dataset.field) {
                const fd = new FormData();
                fd.append(target.dataset.field, target.value);
                patchAd(id, fd).then(loadAdvertisements);
            }
        });

        adsTableBody.addEventListener("click", (e) => {
            const target = e.target.closest("[data-action]");
            if (!target) return;

            if (target.dataset.action === "delete-ad") {
                if (!confirm("Delete this advertisement? This cannot be undone.")) return;
                fetch(`/api/admin/advertisements/${target.dataset.id}`, { method: "DELETE", credentials: "same-origin" })
                    .then(loadAdvertisements);
            }

            if (target.dataset.action === "edit-ad") {
                const ad = allAds.find((a) => String(a.id) === target.dataset.id);
                if (ad) enterAdEditMode(ad);
            }
        });
    }

    const adCreateBtn = document.getElementById("adCreateBtn");
    const adCancelEditBtn = document.getElementById("adCancelEditBtn");

    function exitAdEditMode() {
        editingAdId = null;
        adTypeInput.disabled = false;
        adCancelEditBtn.hidden = true;
        adCurrentMediaNote.hidden = true;
        adCreateBtn.textContent = "Create Advertisement";

        document.getElementById("adTitleInput").value = "";
        document.getElementById("adContentInput").value = "";
        document.getElementById("adMediaInput").value = "";
        document.getElementById("adLinkInput").value = "";
        document.getElementById("adStartInput").value = "";
        document.getElementById("adEndInput").value = "";
        document.getElementById("adPriorityInput").value = "0";
        adTypeInput.value = "text";
        updateAdFormFields();
    }

    function enterAdEditMode(ad) {
        editingAdId = ad.id;

        adTypeInput.value = ad.type;
        adTypeInput.disabled = true;
        updateAdFormFields();

        document.getElementById("adTitleInput").value = ad.title;
        document.getElementById("adContentInput").value = ad.content || "";
        document.getElementById("adLinkInput").value = ad.linkUrl || "";
        document.getElementById("adStartInput").value = ad.startDate || "";
        document.getElementById("adEndInput").value = ad.endDate || "";
        document.getElementById("adPriorityInput").value = ad.priority;
        document.getElementById("adMediaInput").value = "";

        if (ad.type === "banner") {
            adCurrentMediaNote.textContent = ad.mediaPath
                ? `Current file: ${ad.mediaPath.split("/").pop()} — choose a new file only if you want to replace it.`
                : "No file uploaded yet.";
            adCurrentMediaNote.hidden = false;
        } else {
            adCurrentMediaNote.hidden = true;
        }

        adCreateBtn.textContent = "Save Changes";
        adCancelEditBtn.hidden = false;

        document.getElementById("adCreateStatus").textContent = "";
        document.getElementById("adTitleInput").scrollIntoView({ behavior: "smooth", block: "center" });
    }

    if (adCancelEditBtn) {
        adCancelEditBtn.addEventListener("click", exitAdEditMode);
    }

    if (adCreateBtn) {
        adCreateBtn.addEventListener("click", () => {
            const status = document.getElementById("adCreateStatus");
            const type = adTypeInput.value;
            const title = document.getElementById("adTitleInput").value.trim();

            if (!title) {
                status.textContent = "Title is required.";
                status.className = "upload-status error";
                return;
            }

            const fd = new FormData();
            if (!editingAdId) fd.append("type", type);
            fd.append("title", title);
            fd.append("startDate", document.getElementById("adStartInput").value);
            fd.append("endDate", document.getElementById("adEndInput").value);
            fd.append("priority", document.getElementById("adPriorityInput").value || "0");

            if (type === "text") {
                fd.append("content", document.getElementById("adContentInput").value.trim());
            } else {
                const file = document.getElementById("adMediaInput").files[0];
                if (file) fd.append("media", file);
                fd.append("linkUrl", document.getElementById("adLinkInput").value.trim());
            }

            adCreateBtn.disabled = true;
            status.textContent = editingAdId ? "Saving…" : "Creating…";
            status.className = "upload-status";

            const request = editingAdId
                ? fetch(`/api/admin/advertisements/${editingAdId}`, { method: "PATCH", credentials: "same-origin", body: fd })
                : fetch("/api/admin/advertisements", { method: "POST", credentials: "same-origin", body: fd });

            request
                .then(async (res) => {
                    const data = await res.json();
                    if (!res.ok) throw new Error(data.error || "Could not save advertisement.");

                    const message = editingAdId ? "Advertisement updated." : "Advertisement created.";
                    exitAdEditMode();
                    status.textContent = message;
                    status.className = "upload-status success";

                    loadAdvertisements();
                })
                .catch((err) => {
                    status.textContent = err.message;
                    status.className = "upload-status error";
                })
                .finally(() => {
                    adCreateBtn.disabled = false;
                });
        });
    }

    /* ==========================================
       HERO PHOTOS
    ========================================== */

    const heroPhotosTableBody = document.getElementById("heroPhotosTableBody");
    let allHeroPhotos = [];

    function renderHeroPhotos() {
        if (!heroPhotosTableBody) return;

        heroPhotosTableBody.innerHTML =
            allHeroPhotos
                .map(
                    (p) => `
                <tr>
                    <td><div class="ad-preview-cell"><img src="${p.imagePath}" alt=""></div></td>
                    <td>
                        <select class="inline-table-input" data-id="${p.id}" data-field="shape">
                            <option value="normal" ${p.shape === "normal" ? "selected" : ""}>Normal (Rounded Rectangle)</option>
                            <option value="circle" ${p.shape === "circle" ? "selected" : ""}>Circle</option>
                            <option value="rounded-square" ${p.shape === "rounded-square" ? "selected" : ""}>Rounded Square</option>
                            <option value="blob" ${p.shape === "blob" ? "selected" : ""}>Blob</option>
                            <option value="hexagon" ${p.shape === "hexagon" ? "selected" : ""}>Hexagon</option>
                        </select>
                    </td>
                    <td><input type="number" class="inline-table-input" data-id="${p.id}" data-field="displayOrder" value="${p.displayOrder}" min="0" step="1"></td>
                    <td>
                        <label class="switch">
                            <input type="checkbox" class="hero-active-toggle" data-id="${p.id}" ${p.isActive ? "checked" : ""}>
                            <span class="slider"></span>
                        </label>
                    </td>
                    <td>
                        <div class="row-actions">
                            <i class="fa-solid fa-trash" title="Delete" data-action="delete-hero" data-id="${p.id}"></i>
                        </div>
                    </td>
                </tr>
            `
                )
                .join("") || `<tr><td colspan="5" class="empty-state">No hero photos yet — upload one above.</td></tr>`;
    }

    function loadHeroPhotos() {
        fetch("/api/admin/hero-photos", { credentials: "same-origin" })
            .then((res) => res.json())
            .then((data) => {
                allHeroPhotos = data.photos;
                renderHeroPhotos();
            });
    }

    function patchHeroPhoto(id, formData) {
        return fetch(`/api/admin/hero-photos/${id}`, {
            method: "PATCH",
            credentials: "same-origin",
            body: formData
        });
    }

    if (heroPhotosTableBody) {
        heroPhotosTableBody.addEventListener("change", (e) => {
            const target = e.target;
            const id = target.dataset.id;
            if (!id) return;

            if (target.classList.contains("hero-active-toggle")) {
                const fd = new FormData();
                fd.append("isActive", target.checked ? "true" : "false");
                patchHeroPhoto(id, fd).then(loadHeroPhotos);
                return;
            }

            if (target.dataset.field) {
                const fd = new FormData();
                fd.append(target.dataset.field, target.value);
                patchHeroPhoto(id, fd).then(loadHeroPhotos);
            }
        });

        heroPhotosTableBody.addEventListener("click", (e) => {
            const target = e.target.closest("[data-action]");
            if (!target) return;

            if (target.dataset.action === "delete-hero") {
                if (!confirm("Delete this hero photo?")) return;
                fetch(`/api/admin/hero-photos/${target.dataset.id}`, { method: "DELETE", credentials: "same-origin" })
                    .then(loadHeroPhotos);
            }
        });
    }

    const heroPhotoCreateBtn = document.getElementById("heroPhotoCreateBtn");
    if (heroPhotoCreateBtn) {
        heroPhotoCreateBtn.addEventListener("click", () => {
            const status = document.getElementById("heroPhotoStatus");
            const file = document.getElementById("heroPhotoInput").files[0];

            if (!file) {
                status.textContent = "Please choose a photo file.";
                status.className = "upload-status error";
                return;
            }

            const fd = new FormData();
            fd.append("photo", file);
            fd.append("shape", document.getElementById("heroShapeInput").value);
            fd.append("displayOrder", document.getElementById("heroOrderInput").value || "0");

            heroPhotoCreateBtn.disabled = true;
            status.textContent = "Uploading…";
            status.className = "upload-status";

            fetch("/api/admin/hero-photos", { method: "POST", credentials: "same-origin", body: fd })
                .then(async (res) => {
                    const data = await res.json();
                    if (!res.ok) throw new Error(data.error || "Could not upload photo.");

                    status.textContent = "Photo uploaded.";
                    status.className = "upload-status success";
                    document.getElementById("heroPhotoInput").value = "";
                    document.getElementById("heroOrderInput").value = "0";

                    loadHeroPhotos();
                })
                .catch((err) => {
                    status.textContent = err.message;
                    status.className = "upload-status error";
                })
                .finally(() => {
                    heroPhotoCreateBtn.disabled = false;
                });
        });
    }

    /* ==========================================
       MESSAGES INBOX (contact-page inquiries)
       Stats, filters, status + internal memo,
       reply, delete, CSV export.
    ========================================== */

    const messagesList = document.getElementById("messagesList");
    const messageDetail = document.getElementById("messageDetail");
    const inqSearch = document.getElementById("inqSearch");
    // Only text the admin typed counts as a search: browsers sometimes
    // auto-fill the saved login email here, which hid every message.
    let inqSearchTyped = false;
    if (inqSearch) {
        ["keydown", "paste", "cut", "drop"].forEach((ev) => inqSearch.addEventListener(ev, () => { inqSearchTyped = true; }));
        inqSearch.addEventListener("search", () => { inqSearchTyped = true; });
    }
    const inqStatusFilter = document.getElementById("inqStatusFilter");
    const inqTypeFilter = document.getElementById("inqTypeFilter");
    const inqSort = document.getElementById("inqSort");
    let allMessages = [];
    let openMessageId = null;

    const STATUS_META = {
        new: { label: "New", cls: "badge-new", icon: "🔴" },
        in_progress: { label: "In progress", cls: "badge-progress", icon: "🟡" },
        replied: { label: "Done", cls: "badge-replied", icon: "✅" }
    };

    const CATEGORY_LABELS = {
        Question: "General Question", Course: "Course / Lesson Help", Account: "Account / Login Issue",
        Bug: "Bug / Site Problem", Feedback: "Feedback / Suggestion",
        Business: "Schools / Business / Partnership", Other: "Other"
    };

    function formatDateTime(sqliteDateTime) {
        if (!sqliteDateTime) return "";
        const iso = sqliteDateTime.includes("T") ? sqliteDateTime : sqliteDateTime.replace(" ", "T") + "Z";
        const d = new Date(iso);
        if (isNaN(d)) return "";
        return d.toLocaleString("en-US", { month: "short", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    }

    function messageAddress(m) {
        return [m.postal_code ? `〒${m.postal_code}` : "", m.prefecture, m.address].filter(Boolean).join(" ");
    }

    function getFilteredMessages() {
        const keyword = inqSearchTyped ? (inqSearch?.value || "").trim().toLowerCase() : "";
        const list = allMessages.filter((m) => {
            if (inqStatusFilter?.value && m.status !== inqStatusFilter.value) return false;
            if (inqTypeFilter?.value && (m.contact_type || "individual") !== inqTypeFilter.value) return false;
            const hay = [m.inquiry_no, m.name, m.name_kana, m.company, m.email, m.phone, m.country, m.category, m.subject, m.message, m.memo]
                .join(" ").toLowerCase();
            if (keyword && !hay.includes(keyword)) return false;
            if (adminSearchTerm && !hay.includes(adminSearchTerm.toLowerCase())) return false;
            return true;
        });
        list.sort((a, b) => {
            const d = a.created_at < b.created_at ? -1 : a.created_at > b.created_at ? 1 : a.id - b.id;
            return inqSort?.value === "asc" ? d : -d;
        });
        return list;
    }

    function renderMessageStats() {
        const counts = { all: allMessages.length, new: 0, in_progress: 0, replied: 0 };
        allMessages.forEach((m) => { if (counts[m.status] !== undefined) counts[m.status]++; });
        Object.entries(counts).forEach(([k, n]) => {
            const el = document.querySelector(`#inqStats [data-count="${k}"]`);
            if (el) el.textContent = n.toLocaleString();
        });
        document.querySelectorAll("#inqStats .inq-stat").forEach((el) => {
            el.classList.toggle("active", el.dataset.status === (inqStatusFilter?.value || ""));
        });
    }

    function renderMessagesList() {
        if (!messagesList) return;
        renderMessageStats();

        const filtered = getFilteredMessages();
        const countEl = document.getElementById("inqResultCount");
        if (countEl) {
            countEl.textContent = filtered.length === allMessages.length
                ? `${allMessages.length}`
                : `${filtered.length} / ${allMessages.length}`;
        }

        messagesList.innerHTML = filtered.map((m) => {
            const meta = STATUS_META[m.status] || STATUS_META.new;
            return `
            <li class="message-item${m.id === openMessageId ? " active" : ""}${m.status === "new" ? " is-unread" : ""}" data-id="${m.id}" tabindex="0">
                <div class="recent-avatar">${initials(m.name)}</div>
                <div class="message-item-info">
                    <div class="message-item-top">
                        <strong>${escapeHtml(m.name)}${m.company ? ` <small>· ${escapeHtml(m.company)}</small>` : ""}</strong>
                        <span title="${meta.label}">${meta.icon}</span>
                    </div>
                    <p>${escapeHtml(m.subject)}: ${escapeHtml(m.message)}</p>
                    <p class="message-item-sub">${escapeHtml(m.inquiry_no || "")} · ${escapeHtml(timeAgo(m.created_at))}</p>
                </div>
            </li>`;
        }).join("") || `<li class="empty-state">${allMessages.length ? "No inquiries match these filters." : "No messages yet."}</li>`;

        messagesList.querySelectorAll(".message-item").forEach((item) => {
            const open = () => openMessage(parseInt(item.dataset.id, 10));
            item.addEventListener("click", open);
            item.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
            });
        });
    }

    function patchMessage(id, body) {
        return fetch(`/api/admin/messages/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify(body)
        })
            .then((res) => res.json().then((data) => {
                if (!res.ok) throw new Error(data.error || "Update failed.");
                return data;
            }))
            .then((data) => {
                const m = allMessages.find((x) => x.id === id);
                if (m) Object.assign(m, data.message);
                loadOverview();
                renderMessagesList();
                openMessage(id);
                return data.message;
            });
    }

    function openMessage(id) {
        const m = allMessages.find((msg) => msg.id === id);
        if (!m) return;
        openMessageId = id;

        messagesList.querySelectorAll(".message-item").forEach((el) => {
            el.classList.toggle("active", parseInt(el.dataset.id, 10) === id);
        });

        const meta = STATUS_META[m.status] || STATUS_META.new;
        const isCorp = m.contact_type === "corporate";

        const rows = [
            ["Receipt no.", m.inquiry_no],
            ["Received", formatDateTime(m.created_at)],
            ["Type", isCorp ? "Organization" : "Individual"],
            ["Company / Dept.", [m.company, m.department].filter(Boolean).join(" / ")],
            ["Name", m.name_kana ? `${m.name}（${m.name_kana}）` : m.name],
            ["Email", m.email],
            ["Phone", m.phone],
            ["Country", m.country],
            ["Address", messageAddress(m)],
            ["Topic", CATEGORY_LABELS[m.category] || m.category],
            ["Subject", m.subject],
            ["Last updated", formatDateTime(m.updated_at)]
        ].filter(([, v]) => v);

        const mailSubject = encodeURIComponent(`Re: ${m.subject} [${m.inquiry_no || ""}]`);
        const mailBody = encodeURIComponent(
            `${m.company ? m.company + "\n" : ""}Dear ${m.name},\n\nThank you for contacting Easy Japanese.\n\n\n----------\n${m.message}`
        );

        messageDetail.innerHTML = `
            <div class="message-detail-header">
                <div>
                    <h3>${escapeHtml(m.name)} <span class="badge ${meta.cls}">${meta.label}</span></h3>
                    <div class="message-detail-meta">
                        <span><i class="fa-solid fa-hashtag"></i> ${escapeHtml(m.inquiry_no || "—")}</span>
                        <span><i class="fa-solid fa-envelope"></i> ${escapeHtml(m.email)}</span>
                        <span><i class="fa-regular fa-clock"></i> ${escapeHtml(formatDateTime(m.created_at))}</span>
                    </div>
                </div>
                <a class="btn btn-outline" href="mailto:${encodeURIComponent(m.email)}?subject=${mailSubject}&body=${mailBody}">
                    <i class="fa-solid fa-envelope-open-text"></i> Reply by email
                </a>
            </div>

            <dl class="inq-detail-list">
                ${rows.map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join("")}
            </dl>

            <div class="message-detail-body">${escapeHtml(m.message)}</div>

            <div class="inq-manage">
                <div class="inq-manage-row">
                    <label for="inqStatusSelect">Status</label>
                    <select id="inqStatusSelect">
                        ${Object.entries(STATUS_META).map(([k, s]) => `<option value="${k}"${k === m.status ? " selected" : ""}>${s.label}</option>`).join("")}
                    </select>
                </div>
                <label for="inqMemo">Internal memo <small>(never shown to the sender)</small></label>
                <textarea id="inqMemo" placeholder="Notes for the team…">${escapeHtml(m.memo || "")}</textarea>
                <div class="reply-actions">
                    <button class="btn btn-primary" id="inqSaveBtn"><i class="fa-solid fa-floppy-disk"></i> Save status &amp; memo</button>
                    <span class="inq-save-status" id="inqSaveStatus" role="status"></span>
                </div>
            </div>

            <div class="reply-box">
                <label style="font-size:13px;font-weight:600;display:block;margin-bottom:8px;">Reply to ${escapeHtml(m.name)}</label>
                <textarea id="replyText" placeholder="Type your reply here...">${escapeHtml(m.reply_text || "")}</textarea>
                <div class="reply-actions">
                    <button class="btn btn-primary" id="sendReplyBtn"><i class="fa-solid fa-paper-plane"></i> Save Reply</button>
                    <button class="btn btn-outline" id="markRepliedBtn">Mark as Done</button>
                    <button class="btn btn-outline inq-delete-btn" id="inqDeleteBtn"><i class="fa-solid fa-trash"></i> Delete</button>
                </div>
            </div>
        `;

        document.getElementById("inqSaveBtn").addEventListener("click", () => {
            const status = document.getElementById("inqStatusSelect").value;
            const memo = document.getElementById("inqMemo").value;
            patchMessage(id, { status, memo })
                .then(() => {
                    const s = document.getElementById("inqSaveStatus");
                    if (s) s.textContent = "Saved.";
                })
                .catch((err) => alert(err.message));
        });

        document.getElementById("markRepliedBtn").addEventListener("click", () => {
            patchMessage(id, { markReplied: true }).catch((err) => alert(err.message));
        });

        document.getElementById("sendReplyBtn").addEventListener("click", () => {
            const replyText = document.getElementById("replyText").value.trim();
            if (!replyText) return;
            patchMessage(id, { replyText })
                .then(() => alert(
                    "Reply saved. Note: no SMTP email service is configured yet, so " +
                    m.name + " will not automatically receive this by email — use \"Reply by email\" to send it yourself for now."
                ))
                .catch((err) => alert(err.message));
        });

        document.getElementById("inqDeleteBtn").addEventListener("click", () => {
            if (!confirm(`Delete the inquiry from ${m.name} (${m.inquiry_no || "#" + m.id})?\nThis cannot be undone.`)) return;
            fetch(`/api/admin/messages/${id}`, { method: "DELETE", credentials: "same-origin" })
                .then((res) => {
                    if (!res.ok) throw new Error("Delete failed.");
                    allMessages = allMessages.filter((x) => x.id !== id);
                    openMessageId = null;
                    messageDetail.innerHTML = `<p class="empty-state">Select a message from the inbox to read and reply.</p>`;
                    loadOverview();
                    renderMessagesList();
                })
                .catch((err) => alert(err.message));
        });
    }

    // Exports exactly what the current filters show.
    function exportMessagesCsv() {
        const list = getFilteredMessages();
        if (!list.length) { alert("Nothing to export."); return; }

        const headers = ["Receipt no.", "Received", "Status", "Type", "Company", "Department", "Name", "Furigana",
            "Email", "Phone", "Country", "Postal code", "Prefecture", "Address", "Topic", "Subject", "Message", "Internal memo", "Reply"];
        const rows = list.map((m) => [
            m.inquiry_no, formatDateTime(m.created_at), (STATUS_META[m.status] || {}).label || m.status,
            m.contact_type === "corporate" ? "Organization" : "Individual", m.company, m.department, m.name, m.name_kana,
            m.email, m.phone, m.country, m.postal_code, m.prefecture, m.address, CATEGORY_LABELS[m.category] || m.category,
            m.subject, m.message, m.memo, m.reply_text
        ]);

        // Neutralise spreadsheet formula injection (= + - @ at the start of a cell).
        const cell = (v) => {
            let s = String(v ?? "");
            if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
            return `"${s.replace(/"/g, '""')}"`;
        };
        const csv = [headers, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");

        const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const d = new Date();
        a.href = url;
        a.download = `inquiries_${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}.csv`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    }

    [inqSearch, inqStatusFilter, inqTypeFilter, inqSort].forEach((el) => {
        if (el) el.addEventListener("input", renderMessagesList);
    });

    document.getElementById("inqStats")?.addEventListener("click", (e) => {
        const card = e.target.closest(".inq-stat");
        if (!card || !inqStatusFilter) return;
        inqStatusFilter.value = card.dataset.status;
        renderMessagesList();
    });

    document.getElementById("inqCsvBtn")?.addEventListener("click", exportMessagesCsv);

    function loadMessages() {
        fetch("/api/admin/messages", { credentials: "same-origin" })
            .then((res) => res.json())
            .then((data) => {
                allMessages = data.messages;
                renderMessagesList();
            });
    }

    /* ==========================================
       STUDENTS
    ========================================== */

    const studentsTableBody = document.getElementById("studentsTableBody");
    const filterLevel = document.getElementById("filterLevel");
    let allStudents = [];

    function renderStudents() {
        if (!studentsTableBody) return;

        const activeFilter = filterLevel ? filterLevel.value : "all";
        const rows = allStudents.filter((s) => {
            if (activeFilter !== "all" && s.level !== activeFilter) return false;
            return matchesAdminSearch(s.name, s.email);
        });

        studentsTableBody.innerHTML = rows.map((s) => {
            const statusBadge = s.status === "active"
                ? '<span class="badge badge-active">Active</span>'
                : '<span class="badge badge-inactive">Inactive</span>';

            return `
                <tr>
                    <td>${escapeHtml(s.name)}</td>
                    <td>${escapeHtml(s.email)}</td>
                    <td>${escapeHtml(s.country || "—")}</td>
                    <td>${escapeHtml(s.level)}</td>
                    <td>${formatDate(s.joined)}</td>
                    <td>${statusBadge}</td>
                    <td>
                        <div class="row-actions">
                            <i class="fa-solid ${s.status === "active" ? "fa-ban" : "fa-check"}"
                               title="${s.status === "active" ? "Suspend" : "Reactivate"}"
                               data-action="toggle-status" data-id="${s.id}" data-status="${s.status}"></i>
                            <i class="fa-solid fa-key" title="Reset password"
                               data-action="reset-password" data-id="${s.id}" data-name="${escapeHtml(s.name)}"></i>
                        </div>
                    </td>
                </tr>
            `;
        }).join("") || `<tr><td colspan="7" class="empty-state">No students registered yet.</td></tr>`;
    }

    function loadStudents() {
        fetch("/api/admin/students", { credentials: "same-origin" })
            .then((res) => res.json())
            .then((data) => {
                allStudents = data.students;
                renderStudents();
            });
    }

    if (filterLevel) filterLevel.addEventListener("change", renderStudents);

    if (studentsTableBody) {
        studentsTableBody.addEventListener("click", (e) => {
            const resetBtn = e.target.closest("[data-action='reset-password']");
            if (resetBtn) {
                if (!confirm(`Reset the password for ${resetBtn.dataset.name}? They will be signed out everywhere.`)) return;
                fetch(`/api/admin/students/${resetBtn.dataset.id}/reset-password`, {
                    method: "POST",
                    credentials: "same-origin"
                })
                    .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
                    .then(({ ok, data }) => {
                        if (!ok) throw new Error(data.error || "Could not reset the password.");
                        prompt(`New temporary password for ${resetBtn.dataset.name}. Copy it and send it to the student — it will not be shown again:`, data.password);
                    })
                    .catch((err) => alert(err.message));
                return;
            }

            const target = e.target.closest("[data-action='toggle-status']");
            if (!target) return;

            const isActive = target.dataset.status !== "active";
            fetch(`/api/admin/students/${target.dataset.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({ isActive })
            }).then(() => loadStudents());
        });
    }

    /* ==========================================
       VISITORS
    ========================================== */

    function loadVisitors() {
        fetch("/api/admin/visitors", { credentials: "same-origin" })
            .then((res) => res.json())
            .then((data) => {
                const tbody = document.getElementById("visitorsTableBody");
                if (tbody) {
                    tbody.innerHTML = data.visitors.map((v) => `
                        <tr>
                            <td>${escapeHtml(v.path)}</td>
                            <td>${escapeHtml(v.device)}</td>
                            <td>${escapeHtml(v.time)}</td>
                        </tr>
                    `).join("") || `<tr><td colspan="3" class="empty-state">No visits recorded yet.</td></tr>`;
                }

                const totalEl = document.getElementById("statTotalVisits");
                if (totalEl) totalEl.textContent = data.summary.totalCount.toLocaleString();
                const todayEl = document.getElementById("statVisitsToday");
                if (todayEl) todayEl.textContent = data.summary.todayCount.toLocaleString();
                const weekEl = document.getElementById("statVisitsWeek");
                if (weekEl) weekEl.textContent = data.summary.weekCount.toLocaleString();

                const deviceEntries = data.deviceBreakdown || [];
                const total = deviceEntries.reduce((sum, d) => sum + d.count, 0) || 1;

                const topDeviceEl = document.getElementById("statTopDevice");
                if (topDeviceEl) topDeviceEl.textContent = deviceEntries.length ? deviceEntries[0].device : "—";

                const breakdown = document.getElementById("deviceBreakdown");
                if (breakdown) {
                    breakdown.innerHTML = deviceEntries.length
                        ? deviceEntries.map((d) => {
                            const pct = Math.round((d.count / total) * 100);
                            return `<div class="country-row"><span>${escapeHtml(d.device)}</span><div class="country-bar"><div style="width:${pct}%"></div></div><b>${pct}%</b></div>`;
                        }).join("")
                        : `<p class="empty-state">No visits recorded yet.</p>`;
                }
            });
    }

    /* ==========================================
       SETTINGS
    ========================================== */

    function loadSettings() {
        fetch("/api/admin/settings", { credentials: "same-origin" })
            .then((res) => res.json())
            .then((data) => {
                const s = data.settings;
                document.getElementById("siteNameInput").value = s.site_name || "";
                document.getElementById("contactEmailInput").value = s.contact_email || "";
                document.getElementById("supportPhoneInput").value = s.support_phone || "";
                document.getElementById("socialFacebookInput").value = s.social_facebook || "";
                document.getElementById("socialInstagramInput").value = s.social_instagram || "";
                document.getElementById("socialYoutubeInput").value = s.social_youtube || "";
                document.getElementById("socialLinkedinInput").value = s.social_linkedin || "";
            });

        authCheckPromise.then((user) => {
            if (user) document.getElementById("adminNameInput").value = user.fullName;
        });
    }

    const saveSiteInfoBtn = document.getElementById("saveSiteInfoBtn");
    if (saveSiteInfoBtn) {
        saveSiteInfoBtn.addEventListener("click", () => {
            const status = document.getElementById("siteSettingsStatus");
            saveSiteInfoBtn.disabled = true;

            fetch("/api/admin/settings", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({
                    siteName: document.getElementById("siteNameInput").value.trim(),
                    contactEmail: document.getElementById("contactEmailInput").value.trim(),
                    supportPhone: document.getElementById("supportPhoneInput").value.trim(),
                    socialFacebook: document.getElementById("socialFacebookInput").value.trim(),
                    socialInstagram: document.getElementById("socialInstagramInput").value.trim(),
                    socialYoutube: document.getElementById("socialYoutubeInput").value.trim(),
                    socialLinkedin: document.getElementById("socialLinkedinInput").value.trim()
                })
            })
                .then(async (res) => {
                    if (!res.ok) throw new Error((await res.json()).error || "Could not save.");
                    status.textContent = "Site information saved.";
                    status.className = "settings-save-status success";
                })
                .catch((err) => {
                    status.textContent = err.message;
                    status.className = "settings-save-status error";
                })
                .finally(() => { saveSiteInfoBtn.disabled = false; });
        });
    }

    const updateAccountBtn = document.getElementById("updateAccountBtn");
    if (updateAccountBtn) {
        updateAccountBtn.addEventListener("click", () => {
            const status = document.getElementById("accountSettingsStatus");
            const currentPassword = document.getElementById("adminCurrentPasswordInput").value;
            const newPassword = document.getElementById("adminNewPasswordInput").value;

            updateAccountBtn.disabled = true;

            fetch("/api/admin/settings/me", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({
                    fullName: document.getElementById("adminNameInput").value.trim(),
                    currentPassword: currentPassword || undefined,
                    newPassword: newPassword || undefined
                })
            })
                .then(async (accountRes) => {
                    const accountData = await accountRes.json();
                    if (!accountRes.ok) throw new Error(accountData.error || "Could not update account.");

                    document.getElementById("adminTopbarName").textContent = accountData.fullName;
                    document.getElementById("adminCurrentPasswordInput").value = "";
                    document.getElementById("adminNewPasswordInput").value = "";
                    status.textContent = "Account updated.";
                    status.className = "settings-save-status success";
                })
                .catch((err) => {
                    status.textContent = err.message;
                    status.className = "settings-save-status error";
                })
                .finally(() => { updateAccountBtn.disabled = false; });
        });
    }

    /* ==========================================
       INITIAL LOAD
    ========================================== */

    loadOverview();
    loadRecentOverviewLists();
    loadAdvertisements();
    loadHeroPhotos();
    loadMaterials();
    loadMessages();
    loadStudents();
    loadVisitors();
    loadSettings();

});
