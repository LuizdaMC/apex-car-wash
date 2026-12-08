
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

document.querySelectorAll("#nav a").forEach(link => {
        link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});

const WHATSAPP_NUMBER = "27000000000";

document.getElementById("whatsappLink").href =
    `https://wa.me/${WHATSAPP_NUMBER}`;

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const vehicle = document.getElementById("vehicle").value.trim();
    const packageName = document.getElementById("package").value;
    const date = document.getElementById("date").value;
    const notes = document.getElementById("notes").value.trim();

    if (!name || !vehicle || !packageName || !date) {
        alert("Please complete all required fields.");
        return;
    }

    const message = `Hello APEX Auto Spa!

I would like to request a booking.

Name: ${name}
Vehicle: ${vehicle}
Package: ${packageName}
Preferred Date: ${date}
Additional Notes: ${notes || "None"}

Please confirm my appointment. Thank you!`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
});

const dateInput = document.getElementById("date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
dateInput.min = localToday;
