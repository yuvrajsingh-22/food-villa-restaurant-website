document.addEventListener("DOMContentLoaded", function () {

    // ----------------------------------------
    // Helper Functions
    // ----------------------------------------

    function showStatus(element, message, type) {
        element.textContent = message;
        element.classList.remove("success", "error");
        element.classList.add(type);
    }


    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }


    function getTodayDate() {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }


    // ----------------------------------------
    // Reservation Form
    // ----------------------------------------

    const reservationForm =
        document.getElementById("reservation-form");

    const reservationDate =
        document.getElementById("reservation-date");


    // Prevent users from selecting a past date
    if (reservationDate) {
        reservationDate.min = getTodayDate();
    }


    if (reservationForm) {

        reservationForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const firstName =
                    document
                        .getElementById("reservation-first-name")
                        .value
                        .trim();

                const lastName =
                    document
                        .getElementById("reservation-last-name")
                        .value
                        .trim();

                const email =
                    document
                        .getElementById("reservation-email")
                        .value
                        .trim();

                const phone =
                    document
                        .getElementById("reservation-phone")
                        .value
                        .trim();

                const date =
                    document
                        .getElementById("reservation-date")
                        .value;

                const time =
                    document
                        .getElementById("reservation-time")
                        .value;

                const guests =
                    document
                        .getElementById("reservation-guests")
                        .value;

                const status =
                    document
                        .getElementById("reservation-status");


                // Check required fields
                if (
                    firstName === "" ||
                    lastName === "" ||
                    email === "" ||
                    phone === "" ||
                    date === "" ||
                    time === "" ||
                    guests === ""
                ) {
                    showStatus(
                        status,
                        "Please complete all required fields.",
                        "error"
                    );

                    return;
                }


                // Check email format
                if (!isValidEmail(email)) {
                    showStatus(
                        status,
                        "Please enter a valid email address.",
                        "error"
                    );

                    return;
                }


                // Check reservation date
                if (date < getTodayDate()) {
                    showStatus(
                        status,
                        "Please select today or a future date.",
                        "error"
                    );

                    return;
                }


                // Check number of guests
                if (guests < 1 || guests > 20) {
                    showStatus(
                        status,
                        "Number of guests must be between 1 and 20.",
                        "error"
                    );

                    return;
                }


                // Successful demonstration reservation
                showStatus(
                    status,
                    `Thank you, ${firstName}! Your demonstration reservation is set for ${date} at ${time} for ${guests} guest(s).`,
                    "success"
                );
            }
        );
    }


    // ----------------------------------------
    // Contact Form
    // ----------------------------------------

    const contactForm =
        document.getElementById("contact-form");


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const firstName =
                    document
                        .getElementById("contact-first-name")
                        .value
                        .trim();

                const lastName =
                    document
                        .getElementById("contact-last-name")
                        .value
                        .trim();

                const email =
                    document
                        .getElementById("contact-email")
                        .value
                        .trim();

                const phone =
                    document
                        .getElementById("contact-phone")
                        .value
                        .trim();

                const message =
                    document
                        .getElementById("contact-message")
                        .value
                        .trim();

                const status =
                    document
                        .getElementById("contact-status");


                // Check required fields
                if (
                    firstName === "" ||
                    lastName === "" ||
                    email === "" ||
                    phone === "" ||
                    message === ""
                ) {
                    showStatus(
                        status,
                        "Please complete all required fields.",
                        "error"
                    );

                    return;
                }


                // Check email format
                if (!isValidEmail(email)) {
                    showStatus(
                        status,
                        "Please enter a valid email address.",
                        "error"
                    );

                    return;
                }


                // Check message length
                if (message.length < 10) {
                    showStatus(
                        status,
                        "Please enter a message of at least 10 characters.",
                        "error"
                    );

                    return;
                }


                // Successful demonstration submission
                showStatus(
                    status,
                    `Thank you, ${firstName}! Your demonstration message has been successfully validated.`,
                    "success"
                );
            }
        );
    }

});