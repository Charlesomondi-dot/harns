const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const serviceSelect = document.querySelector('#quote-form select[name="service"]');

document.querySelectorAll(".service-continue").forEach((link) => {
  link.addEventListener("click", () => {
    const service = link.dataset.service;
    if (serviceSelect) {
      serviceSelect.value = service;
    }
  });
});

document.getElementById("quote-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const message = encodeURIComponent(
    `Hello HarnS, I would like to make an inquiry.\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nOrganisation: ${data.get("organisation") || "Not provided"}\nService: ${data.get("service")}\n\nProject details:\n${data.get("details")}`
  );
  document.getElementById("form-status").textContent = "Opening WhatsApp...";
  window.open(`https://wa.me/254721533429?text=${message}`, "_blank", "noopener,noreferrer");
});
