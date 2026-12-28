/* =========================================================
   ZESTA — MAIN JAVASCRIPT
   Mobile navigation, booking form feedback and back-to-top
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const menuClose = document.getElementById("menuClose");

    const closeMenu = () => {
        if (!mobileMenu || !menuToggle) return;
        mobileMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
    };

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        });
    }

    if (menuClose) menuClose.addEventListener("click", closeMenu);

    if (mobileMenu) {
        mobileMenu.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener("click", closeMenu);
        });
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });

    // BOOKING FORM — front-end validation and visible confirmation.
    // Important: this does not transmit the reservation to a restaurant.
    const bookingForm = document.getElementById("bookingForm");
    const formSuccess = document.getElementById("formSuccess");
    const bookingToast = document.getElementById("bookingToast");
    const bookingDate = document.getElementById("bookingDate");
    const phoneInput = document.getElementById("phone");

    const today = new Date();
    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    if (bookingDate) {
        bookingDate.min = localToday;
    }

    if (phoneInput) {
        phoneInput.addEventListener("input", () => {
            phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!bookingForm.reportValidity()) return;

            if (phoneInput && !/^[0-9]{10}$/.test(phoneInput.value.trim())) {
                phoneInput.setCustomValidity("Please enter a valid 10-digit phone number.");
                phoneInput.reportValidity();
                phoneInput.setCustomValidity("");
                return;
            }

            if (bookingDate && bookingDate.value < localToday) {
                bookingDate.setCustomValidity("Please select today or a future date.");
                bookingDate.reportValidity();
                bookingDate.setCustomValidity("");
                return;
            }

            const message = "Thank you! Your reservation request has been prepared. This demo does not send bookings to the restaurant yet.";

            if (formSuccess) {
                formSuccess.style.display = "block";
                formSuccess.focus();
            }

            if (bookingToast) {
                bookingToast.textContent = message;
                bookingToast.classList.add("show");
                window.setTimeout(() => bookingToast.classList.remove("show"), 6000);
            }

            bookingForm.reset();
            if (bookingDate) bookingDate.min = localToday;
        });
    }

    // BACK TO TOP
    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
        const updateBackToTop = () => {
            backToTop.style.display = window.scrollY > 300 ? "flex" : "none";
        };
        window.addEventListener("scroll", updateBackToTop, { passive: true });
        updateBackToTop();

        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});
