// ================================
// 1. Select HTML Elements
// ================================

const backToTopButton = document.getElementById("backToTop");

const contactForm = document.getElementById("contactForm");

const formFeedback = document.getElementById("formFeedback");

const navigationLinks = document.querySelectorAll(".navbar .nav-link");

const pageSections = document.querySelectorAll("main section");


// Display Current Year

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// ================================
// 2. Back To Top Button
// ================================

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTopButton.classList.add("show");

    } else {

        backToTopButton.classList.remove("show");

    }

    updateActiveNavigation();

});


// Scroll to Top when Button is Clicked

backToTopButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ================================
// 3. Custom ScrollSpy
// ================================

function updateActiveNavigation() {

    let currentSectionId = "";

    pageSections.forEach(function (section) {

        const sectionTop = section.offsetTop - 130;

        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {

            currentSectionId = section.getAttribute("id");

        }

    });


    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSectionId
        ) {

            link.classList.add("active");

        }

    });

}


// ================================
// 4. Contact Form Feedback
// ================================

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    if (
        fullName === "" ||
        email === "" ||
        message === ""
    ) {

        formFeedback.textContent =
            "Please complete all fields.";

        formFeedback.style.color = "#dc3545";

        return;

    }


    formFeedback.textContent =
        "Thank you, " + fullName + "! Your message is ready.";

    formFeedback.style.color = "#198754";


    contactForm.reset();

});