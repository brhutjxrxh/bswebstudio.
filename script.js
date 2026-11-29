// Número de WhatsApp da BS Web Studio (formato internacional, sem + ou espaços)
const WHATSAPP_NUMBER = "5563991163340";

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}`;
document.getElementById("whatsappFloat").href = whatsappLink;

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const business = document.getElementById("business").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  const text = [
    "Olá! Encontrei a BS Web Studio pelo site e gostaria de conversar.",
    "",
    `Meu nome: ${name}`,
    business ? `Meu negócio: ${business}` : "",
    `Tenho interesse em: ${service}`,
    message ? `Minha ideia: ${message}` : ""
  ].filter(Boolean).join("\n");

  window.open(`${whatsappLink}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
