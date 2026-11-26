// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

/* =========================================
   DROPDOWN NAVIGATION
========================================= */

const dropdowns = document.querySelectorAll(".nav-dropdown");

dropdowns.forEach((dropdown) => {

    const toggle = dropdown.querySelector(".dropdown-toggle");

    toggle.addEventListener("click", () => {

        const isOpen = dropdown.classList.contains("open");

        // Close other dropdowns
        dropdowns.forEach((otherDropdown) => {
            otherDropdown.classList.remove("open");

            otherDropdown
                .querySelector(".dropdown-toggle")
                .setAttribute("aria-expanded", "false");
        });

        // Toggle the selected dropdown
        if (!isOpen) {
            dropdown.classList.add("open");
            toggle.setAttribute("aria-expanded", "true");
        }

    });

});

// Close dropdowns when a submenu link is selected
document.querySelectorAll(".dropdown-menu a").forEach((link) => {

    link.addEventListener("click", () => {

        dropdowns.forEach((dropdown) => {
            dropdown.classList.remove("open");

            dropdown
                .querySelector(".dropdown-toggle")
                .setAttribute("aria-expanded", "false");
        });

    });

});

    // CLOSE MENU AFTER SELECTING A LINK
    document.querySelectorAll(".navigation a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}
// LANGUAGE SWITCHING
const languageButtons = document.querySelectorAll(".language-btn");

function changeLanguage(language) {
    // Change the document language
    document.documentElement.lang = language;

    // Update all elements with translation attributes
    document.querySelectorAll("[data-en][data-sw]").forEach((element) => {
        element.textContent = element.getAttribute(`data-${language}`);
    });

    // Update the active language button
    languageButtons.forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.language === language
        );
    });

    // Save the selected language in the browser
    localStorage.setItem("zona-language", language);
}

// Listen for language button clicks
languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
        changeLanguage(button.dataset.language);
    });
});

// Restore previously selected language
const savedLanguage = localStorage.getItem("zona-language") || "en";
changeLanguage(savedLanguage);

// AUTOMATIC FOOTER YEAR
document.getElementById("currentYear").textContent =
    new Date().getFullYear();
