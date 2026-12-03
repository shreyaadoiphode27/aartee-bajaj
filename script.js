
/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navbar.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close menu after selecting a section

    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}

/* TESTIMONIAL CAROUSEL */

const testimonialTrack =
    document.getElementById("testimonialTrack");

const testimonialPrev =
    document.getElementById("testimonialPrev");

const testimonialNext =
    document.getElementById("testimonialNext");

const testimonialDots =
    document.querySelectorAll(".testimonial-dot");

if (testimonialTrack) {

    const cards =
        testimonialTrack.querySelectorAll(".testimonial-card");

    let currentIndex = 0;

    function showTestimonial(index) {

        if (!cards.length) return;

        currentIndex =
            (index + cards.length) % cards.length;

        cards[currentIndex].scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "start"
        });

        testimonialDots.forEach(function (dot, i) {

            dot.classList.toggle(
                "active",
                i === currentIndex
            );

        });

    }

    if (testimonialNext) {

        testimonialNext.addEventListener("click", function () {
            showTestimonial(currentIndex + 1);
        });

    }

    if (testimonialPrev) {

        testimonialPrev.addEventListener("click", function () {
            showTestimonial(currentIndex - 1);
        });

    }

    testimonialDots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {
            showTestimonial(index);
        });

    });

}

/* FAQ ACCORDION */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {

    const question = item.querySelector(".faq-question");

    if (!question) return;

    question.setAttribute("aria-expanded", "false");

    question.addEventListener("click", function () {

        const isOpen = item.classList.contains("active");

        faqItems.forEach(function (otherItem) {

            otherItem.classList.remove("active");

            const otherQuestion =
                otherItem.querySelector(".faq-question");

            if (otherQuestion) {
                otherQuestion.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }

        });

        if (!isOpen) {

            item.classList.add("active");

            question.setAttribute("aria-expanded", "true");

        }

    });

});
/* REMOVE EMPTY OR BROKEN INSTAGRAM IMAGES */

document.addEventListener("DOMContentLoaded", function () {

    const instagramGrid = document.querySelector(
        ".instagram-section .instagram-grid"
    );

    if (!instagramGrid) return;

    const galleryItems = instagramGrid.children;

    Array.from(galleryItems).forEach(function (item) {

        const image = item.querySelector("img");

        // Remove tiles without an image
        if (!image) {
            item.style.display = "none";
            return;
        }

        // Remove images that fail to load
        if (image.complete && image.naturalWidth === 0) {
            item.style.display = "none";
        } else {
            image.addEventListener("error", function () {
                item.style.display = "none";
            });
        }

    });

});
