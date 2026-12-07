
/* =========================================
   MEENAKSHI HOSPITAL WEBSITE
   Complete JavaScript
========================================= */


/* 1. HOSPITAL WHATSAPP NUMBER */

// Replace with the hospital's official WhatsApp number.
// India example format: 91XXXXXXXXXX
// Use country code and digits only.
// Do not use +, spaces or hyphens.

const HOSPITAL_WHATSAPP = "917815821454";


/* 2. CREATE WHATSAPP LINK */

function createWhatsAppLink(message) {
    const encodedMessage = encodeURIComponent(message);

    return `https://wa.me/${HOSPITAL_WHATSAPP}?text=${encodedMessage}`;
}


/* 3. CHECK WHATSAPP NUMBER */

function isWhatsAppNumberConfigured() {
    return /^\d{8,15}$/.test(HOSPITAL_WHATSAPP);
}


/* 4. INITIALIZE WEBSITE */

document.addEventListener("DOMContentLoaded", function () {

    /* MOBILE NAVIGATION */

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {

            const isOpen = mainNav.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });


        // Close mobile menu after clicking a navigation link

        const navLinks = mainNav.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                mainNav.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");

            });

        });


        // Close mobile menu when switching to desktop width

        window.addEventListener("resize", function () {

            if (window.innerWidth > 760) {

                mainNav.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    /* GENERAL WHATSAPP MESSAGE */

    const generalMessage =
        "Hello Meenakshi Eye and Test Tube Baby Center. I would like to make an enquiry.";


    /* WHATSAPP BUTTONS */

    // Floating WhatsApp icon redirects to Contact page form
    const floatingWhatsApp = document.getElementById("floatingWhatsApp");

    if (floatingWhatsApp) {
        floatingWhatsApp.href = "contact.html#enquiry";
        floatingWhatsApp.removeAttribute("target");
    }

    whatsappButtonIds.forEach(function (id) {

        const button = document.getElementById(id);

        if (button) {

            if (isWhatsAppNumberConfigured()) {

                button.href = createWhatsAppLink(generalMessage);
                button.target = "_blank";
                button.rel = "noopener noreferrer";

            } else {

                button.addEventListener("click", function (event) {

                    event.preventDefault();

                    alert(
                        "The hospital WhatsApp number has not been configured yet. Please contact the website administrator."
                    );

                });

            }

        }

    });


    /* PATIENT ENQUIRY FORM */

    const enquiryForm = document.getElementById("patientEnquiryForm");

    if (enquiryForm) {

        enquiryForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document
                .getElementById("patientName")
                .value.trim();

            const phone = document
                .getElementById("patientPhone")
                .value.trim();

            const department = document
                .getElementById("enquiryType")
                .value;

            const patientMessage = document
                .getElementById("patientMessage")
                .value.trim();

            const consent = document.getElementById("privacyConsent");

            const status = document.getElementById("formStatus");


            // Validate required fields

            if (!name || !phone || !department || !patientMessage) {

                if (status) {
                    status.textContent = "Please complete all required fields.";
                }

                return;
            }


            // Validate phone number

            const phonePattern = /^[0-9+\-\s()]{7,20}$/;

            if (!phonePattern.test(phone)) {

                if (status) {
                    status.textContent = "Please enter a valid mobile number.";
                }

                return;
            }


            // Validate consent

            if (!consent.checked) {

                if (status) {
                    status.textContent = "Please agree before continuing to WhatsApp.";
                }

                return;
            }


            // Check hospital WhatsApp number

            if (!isWhatsAppNumberConfigured()) {

                if (status) {
                    status.textContent =
                        "Hospital WhatsApp number has not been configured yet.";
                }

                alert(
                    "Please configure the hospital's official WhatsApp number in script.js."
                );

                return;
            }


            // Prepare the message

            const whatsappMessage =
                `Hello Meenakshi Eye and Test Tube Baby Center,

I would like to make an enquiry.

Patient Name: ${name}

Mobile Number: ${phone}

Department / Enquiry: ${department}

My Enquiry:
${patientMessage}

Please contact me regarding this enquiry.

Thank you.`;


            // Open WhatsApp in a new tab

            const whatsappURL = createWhatsAppLink(whatsappMessage);

            const whatsappWindow = window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

            if (status) {

                if (whatsappWindow) {
                    status.textContent =
                        "WhatsApp opened. Please review your message and press Send.";
                } else {
                    status.textContent =
                        "Please allow pop-ups to open WhatsApp, or check your browser's pop-up settings.";
                }

            }

        });

    }

});
