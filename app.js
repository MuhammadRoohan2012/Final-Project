var icon = document.getElementById("icon");
var iconText = icon.querySelector("span");

icon.addEventListener("click", function() {
    document.body.classList.toggle("active");

    if (document.body.classList.contains("active")) {
        iconText.textContent = "light_mode";
        icon.setAttribute("aria-label", "Switch to light mode");
    } else {
        iconText.textContent = "bedtime";
        icon.setAttribute("aria-label", "Switch to dark mode");
    }
})