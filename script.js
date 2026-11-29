const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isExpanded));
        menuButton.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
        navigation.classList.toggle("is-open", !isExpanded);
    });

    navigation.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
            navigation.classList.remove("is-open");
        }
    });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

const subjectFilters = document.querySelectorAll(".subject-filter");
const providerFilter = document.querySelector("#provider-filter");
const catalogCards = document.querySelectorAll(".catalog-card");
const catalogResultCount = document.querySelector(".catalog-result-count");
const catalogEmptyState = document.querySelector(".catalog-empty-state");

if (subjectFilters.length && providerFilter && catalogCards.length && catalogResultCount && catalogEmptyState) {
    let activeSubject = "all";

    const updateCatalog = () => {
        let visibleCount = 0;
        catalogCards.forEach((card) => {
            const matchesSubject = activeSubject === "all" || card.dataset.subject.split(" ").includes(activeSubject);
            const matchesProvider = providerFilter.value === "all" || card.dataset.provider === providerFilter.value;
            const isVisible = matchesSubject && matchesProvider;
            card.hidden = !isVisible;
            visibleCount += Number(isVisible);
        });

        catalogResultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "learning path" : "learning paths"}`;
        catalogEmptyState.hidden = visibleCount > 0;
    };

    subjectFilters.forEach((filter) => {
        filter.addEventListener("click", () => {
            activeSubject = filter.dataset.subject;
            subjectFilters.forEach((item) => {
                const isActive = item === filter;
                item.classList.toggle("is-active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });
            updateCatalog();
        });
    });

    providerFilter.addEventListener("change", updateCatalog);
}

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js")
            .catch((error) => {
                console.error("Service worker registration failed:", error);
            });
    });
}
