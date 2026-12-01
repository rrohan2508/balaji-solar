const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("quoteForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const property = document.getElementById("property").value;
  const message = document.getElementById("message").value.trim();

  const text = [
    "Namaste Balaji Solar Enterprises,",
    "I would like to enquire about solar panel installation.",
    `Name: ${name}`,
    `Mobile: ${phone}`,
    `Requirement: ${property}`,
    message ? `Message: ${message}` : ""
  ].filter(Boolean).join("\n");

  window.open(`https://wa.me/918058162269?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
