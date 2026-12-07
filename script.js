
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. HOSPITAL WHATSAPP NUMBER
    // =====================================

    const HOSPITAL_WHATSAPP = "917815821454";

    // Replace with the hospital's actual WhatsApp number.
    // Example: 919876543210


    // =====================================
    // 2. WHATSAPP HELPER FUNCTIONS
    // =====================================

    function isWhatsAppNumberConfigured() {
        return /^\d{10,15}$/.test(HOSPITAL_WHATSAPP);
    }

    function createWhatsAppLink(message) {
        return "https://wa.me/" +
            HOSPITAL_WHATSAPP +
            "?text=" +
            encodeURIComponent(message);
    }


    // =====================================
    // 3. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("active");

            const isOpen = mainNav.classList.contains("active");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });
    }


    // =====================================
    // 4. FLOATING WHATSAPP ICON
    // =====================================

    const floatingWhatsApp =
        document.getElementById("floatingWhatsApp");

    if (floatingWhatsApp) {
        floatingWhatsApp.href = "contact.html#enquiry";
        floatingWhatsApp.removeAttribute("target");
    }


    // =====================================
    // 5. CONTACT WHATSAPP LINK
    // =====================================

    const contactWhatsAppLink =
        document.getElementById("contactWhatsAppLink");

    const generalMessage =
        "Hello Vivek Hospitals, I would like to make an enquiry.";

    if (contactWhatsAppLink) {
        if (isWhatsAppNumberConfigured()) {
            contactWhatsAppLink.href =
                createWhatsAppLink(generalMessage);

            contactWhatsAppLink.target = "_blank";
            contactWhatsAppLink.rel = "noopener noreferrer";
        } else {
            contactWhatsAppLink.addEventListener("click", function (event) {
                event.preventDefault();
                alert("Please configure the hospital WhatsApp number in script.js.");
            });
        }
    }


    // =====================================
    // 6. PATIENT ENQUIRY FORM
    // =====================================

    const enquiryForm =
        document.getElementById("patientEnquiryForm");

    if (enquiryForm) {

        enquiryForm.addEventListener("submit", function (event) {

            event.preventDefault();

            // Read exact IDs from your contact.html

            const patientName =
                document.getElementById("patientName").value.trim();

            const patientPhone =
                document.getElementById("patientPhone").value.trim();

            const age =
                document.getElementById("age").value.trim();

            const gender =
                document.getElementById("gender").value;

            const enquiryType =
                document.getElementById("enquiryType").value;

            const patientMessage =
                document.getElementById("patientMessage").value.trim();

            const privacyConsent =
                document.getElementById("privacyConsent");

            const formStatus =
                document.getElementById("formStatus");


            // =====================================
            // 7. VALIDATION
            // =====================================

            if (
                !patientName ||
                !patientPhone ||
                !age ||
                !gender ||
                !enquiryType ||
                !patientMessage
            ) {
                formStatus.textContent =
                    "Please fill in all required fields.";
                return;
            }

            if (!/^[0-9+\-\s()]{7,20}$/.test(patientPhone)) {
                formStatus.textContent =
                    "Please enter a valid mobile number.";
                return;
            }

            if (!privacyConsent.checked) {
                formStatus.textContent =
                    "Please accept the consent checkbox.";
                return;
            }

            if (!isWhatsAppNumberConfigured()) {
                formStatus.textContent =
                    "Please configure the hospital WhatsApp number in script.js.";
                return;
            }


            // =====================================
            // 8. CREATE WHATSAPP MESSAGE
            // =====================================

            const whatsappMessage =
                "Hello Vivek Hospitals,\n" +
                "I would like to make an enquiry.\n\n" +

                "PATIENT DETAILS\n" +
                "------------------------\n" +
                "Name: " + patientName + "\n" +
                "Mobile Number: " + patientPhone + "\n" +
                "Age: " + age + "\n" +
                "Gender: " + gender + "\n\n" +

                "ENQUIRY DETAILS\n" +
                "------------------------\n" +
                "Department: " + enquiryType + "\n" +
                "Message: " + patientMessage + "\n\n" +

                "Thank you.";


            // =====================================
            // 9. OPEN WHATSAPP
            // =====================================

            const whatsappURL =
                createWhatsAppLink(whatsappMessage);

            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

            formStatus.textContent =
                "WhatsApp opened. Please review your details and press Send.";

        });

    }

});
