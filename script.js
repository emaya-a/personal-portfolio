
document.addEventListener("DOMContentLoaded", function () {

    // Welcome Message
    console.log("Welcome to Emaya's Portfolio!");

    // Navigation Active Effect
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");

        });

    });

    // Project Card Animation
    const cards = document.querySelectorAll(".card");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    }, {
        threshold: 0.15
    });

    cards.forEach(function (card) {
        observer.observe(card);
    });

    // Automatic Footer Year
    const footer = document.querySelector("footer p");

    footer.textContent =
        "© " + new Date().getFullYear() +
        " Emaya A. All Rights Reserved.";

});

/* Project Card Animation */

.card {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
}

.card.show {
    opacity: 1;
    transform: translateY(0);
}
