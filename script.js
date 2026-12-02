const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Set the earliest selectable date to today.
const dateInput = document.getElementById("dateInput");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
dateInput.min = localToday;

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  const destination = document.getElementById("destinationInput").value;
  const date = dateInput.value;
  const travellers = document.getElementById("travellerInput").value;
  const formattedDate = new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });
  document.getElementById("searchFeedback").textContent =
    `Your ${destination} escape for ${travellers.toLowerCase()} from ${formattedDate} is ready to explore. This demo does not make real bookings.`;
});

document.querySelectorAll(".filter-chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-chip.active").classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".destination-card").forEach(card => {
      card.hidden = filter !== "All" && card.dataset.category !== filter;
    });
  });
});

document.querySelectorAll(".save-btn").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("saved");
    button.textContent = button.classList.contains("saved") ? "♥" : "♡";
  });
});

document.querySelectorAll(".text-link[data-place]").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("destinationInput").value = link.dataset.place;
  });
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("newsletterFeedback").textContent =
    "Thanks for joining! This demo form does not store email addresses.";
  event.target.reset();
});
