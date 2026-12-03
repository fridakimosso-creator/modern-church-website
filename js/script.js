
/* =========================================
   ZONA INTERNATIONAL PENTECOSTAL CHURCH
   WEBSITE INTERACTIONS
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

function closeMobileMenu() {
    if (!menuToggle || !navigation) return;

    navigation.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
}

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


/* =========================================
   2. DROPDOWN NAVIGATION
========================================= */

const dropdowns = document.querySelectorAll(".nav-dropdown");

function closeAllDropdowns() {

    dropdowns.forEach((dropdown) => {

        dropdown.classList.remove("open");

        const toggle = dropdown.querySelector(".dropdown-toggle");

        if (toggle) {
            toggle.setAttribute("aria-expanded", "false");
        }

    });

}

dropdowns.forEach((dropdown) => {

    const toggle = dropdown.querySelector(".dropdown-toggle");

    if (!toggle) return;

    toggle.addEventListener("click", (event) => {

        event.stopPropagation();

        const isOpen = dropdown.classList.contains("open");

        closeAllDropdowns();

        if (!isOpen) {

            dropdown.classList.add("open");
            toggle.setAttribute("aria-expanded", "true");

        }

    });

});


/* CLOSE DROPDOWNS WHEN CLICKING OUTSIDE */

document.addEventListener("click", (event) => {

    if (!event.target.closest(".nav-dropdown")) {
        closeAllDropdowns();
    }

});


/* CLOSE DROPDOWNS AND MENU WITH ESCAPE */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeAllDropdowns();
        closeMobileMenu();

    }

});


/* CLOSE MENU AFTER SELECTING A LINK */

document.querySelectorAll(".navigation a").forEach((link) => {

    link.addEventListener("click", () => {

        closeAllDropdowns();
        closeMobileMenu();

    });

});


/* =========================================
   3. LANGUAGE SWITCHING
========================================= */

const languageButtons = document.querySelectorAll(".language-btn");

function changeLanguage(language) {

    if (!["en", "sw"].includes(language)) {
        language = "en";
    }

    // Update document language
    document.documentElement.lang = language;

    // Update translated elements
    document.querySelectorAll("[data-en][data-sw]").forEach((element) => {

        const translation = element.getAttribute(`data-${language}`);

        if (translation !== null) {
            element.textContent = translation;
        }

    });

    // Update language buttons
    languageButtons.forEach((button) => {

        const isActive = button.dataset.language === language;

        button.classList.toggle("active", isActive);

        if (isActive) {
            button.setAttribute("aria-pressed", "true");
        } else {
            button.setAttribute("aria-pressed", "false");
        }

    });

    // Save selected language
    try {
        localStorage.setItem("zona-language", language);
    } catch (error) {
        console.warn("Language preference could not be saved.");
    }

}


// Language button events
languageButtons.forEach((button) => {

    button.addEventListener("click", () => {

        changeLanguage(button.dataset.language);

    });

});


// Restore saved language
let savedLanguage = "en";

try {
    savedLanguage = localStorage.getItem("zona-language") || "en";
} catch (error) {
    console.warn("Saved language could not be accessed.");
}

changeLanguage(savedLanguage);


/* =========================================
   4. AUTOMATIC FOOTER YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
