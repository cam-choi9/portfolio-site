// Jaeseok Choi portfolio: small, dependency-free interactions.
(function () {
    var nav = document.getElementById("topNav");
    var toggle = document.getElementById("navToggle");
    var menu = document.getElementById("navMenu");

    // Mobile menu
    function setOpen(open) {
        document.body.classList.toggle("nav-open", open);
        if (toggle) {
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        }
    }

    if (toggle && menu) {
        toggle.addEventListener("click", function (e) {
            e.stopPropagation();
            setOpen(!document.body.classList.contains("nav-open"));
        });

        document.addEventListener("click", function (e) {
            if (
                document.body.classList.contains("nav-open") &&
                !menu.contains(e.target) &&
                !toggle.contains(e.target)
            ) {
                setOpen(false);
            }
        });

        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                setOpen(false);
            });
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") setOpen(false);
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 860) setOpen(false);
        });
    }

    // Top bar gets a border once the page scrolls
    function onScroll() {
        if (nav) nav.classList.toggle("scrolled", window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Fade sections in as they scroll into view
    var items = document.querySelectorAll(".reveal");
    var reduce =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window) || reduce) {
        items.forEach(function (el) {
            el.classList.add("in");
        });
        return;
    }

    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach(function (el) {
        observer.observe(el);
    });
})();

// Autoplaying videos (case study tour): respect "reduce motion" by pausing
// and showing controls instead.
(function () {
    if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll("video[autoplay]").forEach(function (v) {
        v.removeAttribute("autoplay");
        v.pause();
        v.controls = true;
    });
})();
