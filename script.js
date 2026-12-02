
/* Welcome message */
console.log("Welcome to Vyshu's Portfolio!");

/* Update footer year automatically */
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML +=
        "<p>Made with HTML, CSS and JavaScript</p>";
}

/* Smooth navigation */
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        console.log("Navigation clicked:", this.textContent);
    });
});
