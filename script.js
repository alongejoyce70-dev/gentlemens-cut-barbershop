
// MOBILE HAMBURGER MENU

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    hamburger.setAttribute("aria-expanded", isOpen);
    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// CLOSE MENU WHEN A NAVIGATION LINK IS CLICKED

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");
    });
});

// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

// BOOKING FORM

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const appointmentDate = document.getElementById("appointmentDate");

// Prevent customers from selecting a past date
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

appointmentDate.min = localToday;

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const service = document.getElementById("serviceChoice").value;
    const date = appointmentDate.value;
    const time = document.getElementById("appointmentTime").value;

    if (!name || !phone || !service || !date || !time) {
        formMessage.textContent = "Please complete all the required fields.";
        formMessage.style.color = "#ff7777";
        return;
    }

    const booking = {
        name: name,
        phone: phone,
        service: service,
        date: date,
        time: time,
        createdAt: new Date().toISOString()
    };

    try {
        const savedBookings = JSON.parse(
            localStorage.getItem("gentlemensCutBookings") || "[]"
        );

        savedBookings.push(booking);

        localStorage.setItem(
            "gentlemensCutBookings",
            JSON.stringify(savedBookings)
        );

        formMessage.textContent =
            "Your booking details have been saved successfully!";
        formMessage.style.color = "#d4a94e";

        bookingForm.reset();
        appointmentDate.min = localToday;

    } catch (error) {
        formMessage.textContent =
            "Unable to save your booking. Please try again.";
        formMessage.style.color = "#ff7777";
    }
});
