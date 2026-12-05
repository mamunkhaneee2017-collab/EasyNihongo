/* ==========================================
   HOMEPAGE — HERO PHOTO CAROUSEL
   Slides right -> left through whichever photo
   set applies: admin-managed photos (Hero Photos
   section in the admin panel) if any are active
   and actually load, otherwise the static photos
   already in index.html.

   Photos are loaded one at a time, just ahead of
   when they're shown. index.html gives only the
   first photo a real src; the rest carry data-src.
   Loading all ~38 up front (~10 MB) used to leave
   the hero empty for ~45 s on a phone connection,
   because the first photo shared bandwidth with
   every other one.
========================================== */

(function () {
    const container = document.getElementById("heroImageContainer");
    if (!container) return;

    const SLIDE_INTERVAL_MS = 4000;
    const SLIDE_TRANSITION_MS = 900;

    // Showcase style (class "hero-showcase" on the container): photos sit
    // in a larger framed card with a place label, a counter and a progress
    // bar. Removing that one class from index.html restores the old small
    // square carousel; the caption is then hidden by CSS.
    const stage = container.querySelector(".hero-frame") || container;
    const placeText = document.getElementById("heroPlaceText");
    const counter = document.getElementById("heroCounter");
    const progressBar = document.getElementById("heroProgressBar");
    const caption = container.querySelector(".hero-caption");
    const backdrop = container.querySelector(".hero-backdrop");

    // Tall photos get "is-portrait" (shown whole, not cropped) and the
    // blurred backdrop behind them shows the same photo.
    function markPortrait(img) {
        if (isReady(img)) img.classList.toggle("is-portrait", img.naturalHeight > img.naturalWidth);
    }

    function showBackdrop(slide) {
        if (!backdrop) return;
        markPortrait(slide);
        if (slide.classList.contains("is-portrait")) {
            backdrop.style.backgroundImage = `url("${slide.currentSrc || slide.src}")`;
            backdrop.classList.add("show");
        } else {
            backdrop.classList.remove("show");
        }
    }

    function showCaption(slides, index) {
        if (!caption) return;
        const slide = slides[index];
        showBackdrop(slide);
        if (!isReady(slide)) {
            slide.addEventListener("load", () => {
                if (slide.classList.contains("active")) showBackdrop(slide);
            }, { once: true });
        }
        const place = slide.dataset.place || "";
        if (placeText) placeText.textContent = place;
        caption.classList.toggle("no-place", !place);
        if (counter) {
            const pad = (n) => String(n).padStart(2, "0");
            counter.textContent = `${pad(index + 1)} / ${pad(slides.length)}`;
        }
        if (progressBar) {
            progressBar.style.transition = "none";
            progressBar.style.width = "0%";
            void progressBar.offsetWidth;
            if (slides.length > 1) {
                progressBar.style.transition = `width ${SLIDE_INTERVAL_MS}ms linear`;
                progressBar.style.width = "100%";
            }
        }
    }

    // Start fetching a slide's photo (no-op if already started).
    function load(img) {
        if (!img || img.getAttribute("src")) return;
        const src = img.dataset.src;
        if (src) img.src = src;
    }

    function isReady(img) {
        return img.complete && img.naturalWidth > 0;
    }

    function startSlider(slides) {
        if (!slides.length) return;

        let current = slides.findIndex((img) => img.classList.contains("active"));
        if (current === -1) {
            current = 0;
            slides[0].classList.add("active");
        }
        load(slides[current]);
        showCaption(slides, current);
        if (slides.length < 2) return;

        // Only the photo after the current one is fetched in advance.
        const preloadNext = () => load(slides[(current + 1) % slides.length]);
        if (isReady(slides[current])) preloadNext();
        else slides[current].addEventListener("load", preloadNext, { once: true });

        setInterval(() => {
            let next = (current + 1) % slides.length;

            // A photo that failed to load is skipped rather than shown blank.
            let guard = slides.length;
            while (guard-- > 0 && slides[next].dataset.failed) next = (next + 1) % slides.length;
            if (next === current) return;

            const entering = slides[next];
            // Still downloading (slow connection): keep the current photo
            // up and try again on the next tick instead of sliding in an
            // empty frame.
            if (!isReady(entering)) {
                load(entering);
                return;
            }

            const leaving = slides[current];
            leaving.classList.remove("active");
            leaving.classList.add("leaving");
            entering.classList.add("active");

            // Once the leaving photo has finished sliding off to the left,
            // snap it (no transition) back to its off-right waiting spot
            // so it's ready to slide in again on a later lap.
            setTimeout(() => {
                leaving.style.transition = "none";
                leaving.classList.remove("leaving");
                void leaving.offsetWidth;
                leaving.style.transition = "";
            }, SLIDE_TRANSITION_MS);

            current = next;
            showCaption(slides, current);
            preloadNext();
        }, SLIDE_INTERVAL_MS);
    }

    const staticSlides = Array.from(container.querySelectorAll(".hero-photo"));
    staticSlides.forEach((img) => {
        img.addEventListener("error", () => { img.dataset.failed = "1"; }, { once: true });
    });

    function useStaticSlides() {
        staticSlides.forEach((img) => { img.hidden = false; });
        startSlider(staticSlides);
    }

    fetch("/api/hero-photos")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
            const photos = data && Array.isArray(data.photos) ? data.photos : [];
            if (!photos.length) {
                useStaticSlides();
                return;
            }

            // Admin photos live on the server's upload disk, which the free
            // host wipes on restart. Only switch over once the first one has
            // really loaded, so a missing file never replaces the working
            // static photos with an empty frame.
            const adminSlides = photos.map((photo) => {
                const img = document.createElement("img");
                img.dataset.src = photo.imagePath;
                img.alt = "Easy Japanese student photo";
                img.decoding = "async";
                img.className = `hero-photo shape-${photo.shape}`;
                img.addEventListener("error", () => { img.dataset.failed = "1"; }, { once: true });
                return img;
            });

            const first = adminSlides[0];
            first.addEventListener("load", () => {
                staticSlides.forEach((img) => {
                    img.classList.remove("active");
                    img.hidden = true;
                });
                adminSlides.forEach((img) => stage.insertBefore(img, caption && caption.parentNode === stage ? caption : null));
                first.classList.add("active");
                startSlider(adminSlides.filter((img) => !img.dataset.failed));
            }, { once: true });
            first.addEventListener("error", useStaticSlides, { once: true });
            load(first);
        })
        .catch(useStaticSlides);
})();
