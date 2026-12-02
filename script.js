
// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeText = document.getElementById("theme-text");

const htmlElement = document.documentElement;


// =====================================
// 2. APPLY THE SELECTED THEME
// =====================================

function applyTheme(theme) {

    htmlElement.setAttribute("data-theme", theme);

    if (theme === "dark") {

        themeIcon.textContent = "☀️";
        themeText.textContent = "Light Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

        themeToggle.setAttribute("aria-pressed", "true");

    } else {

        themeIcon.textContent = "🌙";
        themeText.textContent = "Dark Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

        themeToggle.setAttribute("aria-pressed", "false");
    }

    localStorage.setItem("campus-theme", theme);
}


// =====================================
// 3. LOAD SAVED THEME
// =====================================

const savedTheme = localStorage.getItem("campus-theme");

if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
} else {
    applyTheme("light");
}


// =====================================
// 4. THEME TOGGLE BUTTON
// =====================================

themeToggle.addEventListener("click", function () {

    const currentTheme =
        htmlElement.getAttribute("data-theme");

    if (currentTheme === "light") {
        applyTheme("dark");
    } else {
        applyTheme("light");
    }

});


// =====================================
// 5. AUTOMATIC COPYRIGHT YEAR
// =====================================

document.getElementById("year").textContent =
    new Date().getFullYear();
