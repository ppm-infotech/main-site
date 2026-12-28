
/* =========================================
   EMAILJS CONFIGURATION
========================================= */

emailjs.init({
    publicKey: "1NGBx9jfq_2q4pffw"
});

// Handle both registration forms
document.querySelectorAll(".contactForm").forEach(function (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const submitBtn = form.querySelector(".submitBtn");
        const successMsg = form.querySelector(".successMsg");
        const errorMsg = form.querySelector(".errorMsg");

        if (!submitBtn) return;

        submitBtn.disabled = true;
        submitBtn.innerText = "Submitting...";

        successMsg?.classList.add("d-none");
        errorMsg?.classList.add("d-none");

        emailjs.sendForm(
            "service_tsqq5fv",
            "template_yyp5y91",
            form
        )
            .then(function () {

                successMsg?.classList.remove("d-none");
                errorMsg?.classList.add("d-none");

                form.reset();

            })
            .catch(function (error) {

                errorMsg?.classList.remove("d-none");
                successMsg?.classList.add("d-none");

                console.error("EmailJS Error:", error);

            })
            .finally(function () {

                submitBtn.disabled = false;
                submitBtn.innerText = "Submit";

            });

    });

});


/* =========================================
   STICKY HEADER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const header = document.getElementById("mainHeader");

    if (!header) {
        console.error("Header element not found!");
        return;
    }

    const placeholder = document.createElement("div");

    placeholder.className = "header-placeholder";
    placeholder.style.height = header.offsetHeight + "px";

    header.parentNode.insertBefore(placeholder, header);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 80) {

            header.classList.add("sticky");
            placeholder.classList.add("active");

        } else {

            header.classList.remove("sticky");
            placeholder.classList.remove("active");

        }

    });

});


/* =========================================
   DOWNLOAD SYLLABUS POPUP
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const openBtn = document.getElementById("downloadSyllabusBtn");
    const popup = document.getElementById("syllabusPopup");
    const closeBtn = document.getElementById("closeSyllabusPopup");
    const registerBtn = document.getElementById("syllabusRegisterBtn");

    if (!openBtn || !popup || !closeBtn) return;

    // Open popup
    openBtn.addEventListener("click", function (e) {

        e.preventDefault();

        popup.classList.add("active");
        document.body.style.overflow = "hidden";

    });

    // Close popup
    function closePopup() {

        popup.classList.remove("active");
        document.body.style.overflow = "";

    }

    closeBtn.addEventListener("click", closePopup);

    // Close when clicking outside popup
    popup.addEventListener("click", function (e) {

        if (e.target === popup) {
            closePopup();
        }

    });

    // Close using Escape key
    document.addEventListener("keydown", function (e) {

        if (e.key === "Escape" && popup.classList.contains("active")) {
            closePopup();
        }

    });

    // Register button
    if (registerBtn) {

        registerBtn.addEventListener("click", function () {
            closePopup();
        });

    }

});


console.log("PPM Infotech scripts loaded successfully.");
