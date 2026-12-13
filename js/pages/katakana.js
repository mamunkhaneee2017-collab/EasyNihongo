/*==================================
        LESSON PROGRESS
==================================*/

/* Share of characters the student has completed or mastered
   (practice-writing scores, same rule as the dashboard). Shown only
   to a logged-in student — a guest has no saved progress, so the bar
   stays hidden rather than showing a made-up number. */

(function paintLessonProgress(){
    const section = document.getElementById("lessonProgress");
    const fill = document.querySelector(".progress-fill");
    const label = document.getElementById("lessonProgressPercent");
    if (!section || !fill || typeof katakanaData === "undefined") return;

    fetch("/api/progress/character-status?contentType=katakana", { credentials: "same-origin" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
            if (!data || !Array.isArray(data.statuses)) return;
            const done = data.statuses.filter((s) => s.status === "completed" || s.status === "mastered").length;
            const percent = Math.round((done / katakanaData.length) * 100);
            const paint = () => {
                label.textContent = (window.localDigits ? window.localDigits(percent) : percent) + "%";
            };
            paint();
            document.addEventListener("i18n:change", paint);
            fill.style.width = percent + "%";
            section.hidden = false;
        })
        .catch(() => {});
})();

/*==========================
    SEARCH + CATEGORY FILTER
    (Basic / Dakuten / Handakuten / Yōon —
    see data/kana-rows.js for the index ranges
    these thresholds mirror)
==========================*/

const search =
document.getElementById("searchCharacter");

let currentCategory = "all";

function categoryForIndex(index){
    if(index <= 45) return "base";
    if(index <= 65) return "dakuten";
    if(index <= 70) return "handakuten";
    return "youon";
}

const CATEGORY_TITLES = {
    base: "基本かな（きほんかな）— Basic Kana",
    dakuten: "濁音（だくおん）— Dakuten",
    handakuten: "半濁音（はんだくおん）— Handakuten",
    youon: "拗音（ようおん）— Yōon"
};

function applyFilters(){

const value = search.value.toLowerCase();

// While searching, the chart collapses to just the matches (no empty
// slots / row labels) — see .kana-chart.searching in hiragana.css.
document.getElementById("katakanaGrid")?.classList.toggle("searching", value.trim() !== "");

document.querySelectorAll(".card").forEach(card=>{

const matchesSearch = card.innerText.toLowerCase().includes(value);
const matchesCategory = currentCategory === "all" || card.dataset.category === currentCategory;

card.style.display = (matchesSearch && matchesCategory) ? "" : "none";

});

document.querySelectorAll("#katakanaGrid .kana-section-title, #katakanaGrid .kana-table").forEach(title=>{

title.style.display = (currentCategory === "all" || title.dataset.category === currentCategory) ? "" : "none";

});

}

search.addEventListener("keyup", applyFilters);

const categoryTabs = document.getElementById("kanaCategoryTabs");
if(categoryTabs){
    categoryTabs.querySelectorAll(".kana-category-tab").forEach(tab=>{
        tab.addEventListener("click", () => {
            categoryTabs.querySelector(".kana-category-tab.active")?.classList.remove("active");
            tab.classList.add("active");
            currentCategory = tab.dataset.category;
            applyFilters();
        });
    });
}

/*===============================
        RENDER CHARACTERS
   katakanaData comes from data/katakana-data.js
   (loaded as a <script> tag before this file).
   This works even when the page is opened
   directly via file://, unlike fetch(), which
   browsers block for local files.
================================*/

(function renderKatakana(){

const grid=document.getElementById("katakanaGrid");
if(!grid || typeof katakanaData==="undefined") return;

// Textbook 五十音図 layout (js/kana-table.js): 5 columns a-i-u-e-o, や/わ
// rows aligned under their vowels, yōon in 3 columns (ya-yu-yo).
const cardHtml = (item, index, category) => `

<div class="card" data-category="${category}" data-href="character.html?type=katakana&char=${encodeURIComponent(item.character)}">

    <button class="favorite" data-index="${index}" title="Favorite" data-i18n-title="learn.favorite">

        <i class="fa-regular fa-star"></i>

    </button>

    <h2>${item.character}</h2>

    <h3>${item.romaji}</h3>

    <button
        class="play-btn"
        data-speak="${item.character}"
        title="Listen" data-i18n-title="learn.listen">

        <i class="fa-solid fa-volume-high"></i>

    </button>

</div>

`;

if(!(window.EasyNihongoKanaTable && window.EasyNihongoKanaTable.render(grid, katakanaData, { type: "katakana", titles: CATEGORY_TITLES, cardHtml }))){
    grid.innerHTML = katakanaData.map((item, index) => cardHtml(item, index, categoryForIndex(index))).join("");
}

initializeButtons();
loadFavorites();

})();

function initializeButtons(){

// Whole card is clickable -> the character's detail page (stroke order,
// audio, practice writing). The favorite/play buttons inside it stop
// propagation so clicking them doesn't also navigate.
document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("click",()=>{

window.location.href = card.dataset.href;

});

});

const playButtons=
document.querySelectorAll(".play-btn");

const speechSupported = window.EasyNihongoSpeech && window.EasyNihongoSpeech.isSupported();

playButtons.forEach(button=>{

if(!speechSupported){
    button.disabled = true;
    button.title = "Audio not supported in this browser";
    return;
}

button.addEventListener("click",(e)=>{

e.stopPropagation();

window.EasyNihongoSpeech.speak(button.dataset.speak);

});

});

const favorites=

document.querySelectorAll(".favorite");

favorites.forEach(button=>{

button.addEventListener("click",(e)=>{

e.stopPropagation();

const itemIndex = button.dataset.index;

fetch("/api/progress/favorite", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify({ contentType: "katakana", itemIndex })
})
    .then(async (res) => {
        if (!res.ok) throw new Error("not logged in");
        const data = await res.json();
        button.classList.toggle("active", data.favorited);
    })
    .catch(() => {
        button.classList.toggle("active");
        button.title = window.EasyNihongoI18n
            ? window.EasyNihongoI18n.t("learn.loginFavoritesHint")
            : "Log in to save favorites across visits";
        button.removeAttribute("data-i18n-title");
    });

});

});

}

/*==========================
    LOAD SAVED FAVORITES
    (only marks stars for logged-in users;
    anonymous visitors just get the local-only
    toggle above)
==========================*/

function loadFavorites(){

    fetch("/api/progress/favorites?contentType=katakana", { credentials: "same-origin" })
        .then((res) => {
            if (!res.ok) throw new Error("not logged in");
            return res.json();
        })
        .then((data) => {
            data.itemIndexes.forEach((index) => {
                const button = document.querySelector(`.favorite[data-index="${index}"]`);
                if (button) button.classList.add("active");
            });
        })
        .catch(() => {});

}

/*==========================
    KANA NOTES AUDIO
    (Sokuon/Chōon/Special Kana example
    cards are static markup already in the
    page, not data-rendered, so they're
    wired up separately from initializeButtons())
==========================*/

document.querySelectorAll(".kana-notes .audio-btn").forEach(button=>{

    const speechSupported = window.EasyNihongoSpeech && window.EasyNihongoSpeech.isSupported();

    if(!speechSupported){
        button.disabled = true;
        button.title = "Audio not supported in this browser";
        return;
    }

    button.addEventListener("click", () => {
        window.EasyNihongoSpeech.speak(button.dataset.speak);
    });

});
