/* ============================================================
   Pizzería Napoli — Landing Page
   JavaScript independiente: menú móvil, modo claro/oscuro,
   validación del formulario y generación de mensaje WhatsApp
   ============================================================ */

/* ---------- Tema claro / oscuro ---------- */
const themeToggle = document.getElementById("theme-toggle");
const rootElement = document.documentElement;

function applyTheme(theme) {
  rootElement.setAttribute("data-theme", theme);
  themeToggle.setAttribute("aria-pressed", theme === "dark");
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Cambiar al modo claro" : "Cambiar al modo oscuro");
}

const savedTheme = localStorage.getItem("pizzeria-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const current = rootElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("pizzeria-theme", next);
});

/* ---------- Menú móvil ---------- */
const navToggle = document.getElementById("nav-toggle");
const nav = document.getElementById("site-nav");

function closeNav() {
  nav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Abrir menú de navegación");
}

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación");
});

nav.addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#']");
  if (!link) return;
  closeNav();
});

/* ---------- Cabecera con sombra al hacer scroll ---------- */
const header = document.getElementById("site-header");
const handleScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
handleScroll();
window.addEventListener("scroll", handleScroll, { passive: true });

/* ---------- Año dinámico en el footer ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Validación del formulario y mensaje de WhatsApp ---------- */
const form = document.getElementById("pedido-form");
const successBox = document.getElementById("form-success");
const resetBtn = document.getElementById("btn-reset-form");
const WHATSAPP_NUMBER = "5215587654321"; // +52 55 8123 4567

const fields = {
  nombre: { input: document.getElementById("nombre"), error: document.getElementById("error-nombre"), pattern: /^[A-Za-zÀ-ÿ\s]{3,}$/ },
  telefono: { input: document.getElementById("telefono"), error: document.getElementById("error-telefono"), pattern: /^\+?[0-9][0-9\s()-]{6,14}$/, },
  pizza: { input: document.getElementById("pizza"), error: document.getElementById("error-pizza"), required: true },
  cantidad: { input: document.getElementById("cantidad"), error: document.getElementById("error-cantidad"), required: true },
};

function showError(fieldKey, message) {
  const field = fields[fieldKey];
  field.error.textContent = message;
  field.error.hidden = message === "";
  field.input.classList.toggle("invalid", message !== "");
  field.input.setAttribute("aria-invalid", String(message !== ""));
}

function validateField(fieldKey) {
  const field = fields[fieldKey];
  const value = field.input.value.trim();
  let message = "";

  if (field.required && !value) {
    message = fieldKey === "nombre" ? "El nombre es obligatorio." : "Este campo es obligatorio.";
  } else if (field.required && value) {
    if (fieldKey === "nombre" && !field.pattern.test(value)) message = "El nombre debe tener al menos 3 letras.";
    if (fieldKey === "telefono" && !field.pattern.test(value)) message = "Ingresa un teléfono válido (mínimo 7 dígitos).";
    if (fieldKey === "cantidad") {
      const n = Number(value);
      if (!Number.isInteger(n) || n < 1 || n > 20) message = "La cantidad debe estar entre 1 y 20.";
    }
  }

  showError(fieldKey, message);
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let valid = true;
  Object.keys(fields).forEach((key) => {
    if (key === "notas") return;
    if (!validateField(key)) valid = false;
  });

  if (!valid) {
    const firstInvalid = form.querySelector("[aria-invalid='true']");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const data = new FormData(form);
  const nombre = data.get("nombre").trim();
  const telefono = data.get("telefono").trim();
  const pizza = document.getElementById("pizza");
  const pizzaLabel = pizza.options[pizza.selectedIndex].text.replace(/ — .*$/, "");
  const cantidad = data.get("cantidad");
  const notas = data.get("notas").trim();

  const mensaje =
    "¡Hola! Quiero hacer un pedido en Pizzería Napoli 🍕\n" +
    `Nombre: ${nombre}\n` +
    `Teléfono: ${telefono}\n` +
    `Pizza: ${pizzaLabel} (x${cantidad})\n` +
    (notas ? `Notas: ${notas}` : "");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank", "noopener,noreferrer");

  form.hidden = true;
  successBox.hidden = false;
});

resetBtn.addEventListener("click", () => {
  form.reset();
  form.hidden = false;
  successBox.hidden = true;
  Object.keys(fields).forEach((key) => validateField(key));
});

/* Limpiar errores mientras el usuario escribe */
Object.values(fields).forEach((field) => {
  field.input.addEventListener("input", () => {
    field.input.classList.remove("invalid");
    field.input.removeAttribute("aria-invalid");
    field.error.hidden = true;
    field.error.textContent = "";
  });
});

/* ---------- Carrusel de galería ---------- */
const carouselTrack = document.getElementById("carousel-track");
const carouselSlides = Array.from(carouselTrack.querySelectorAll(".carousel-slide"));
const carouselPrev = document.getElementById("carousel-prev");
const carouselNext = document.getElementById("carousel-next");

let slideIndex = 0;

function goToSlide(index) {
  slideIndex = Math.max(0, Math.min(carouselSlides.length - 1, index));
  carouselTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
  document.querySelectorAll(".carousel-dot").forEach((dot, i) => {
    dot.classList.toggle("is-active", i === slideIndex);
    dot.setAttribute("aria-selected", String(i === slideIndex));
  });
}

carouselNext.addEventListener("click", () => goToSlide(slideIndex + 1));
carouselPrev.addEventListener("click", () => goToSlide(slideIndex - 1));

document.getElementById("carousel-dots").addEventListener("click", (event) => {
  const dot = event.target.closest(".carousel-dot");
  if (dot) goToSlide(Number(dot.dataset.slide));
});

/* ---------- Filtros de productos ---------- */
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");
    const filtro = button.dataset.filtro;
    document.querySelectorAll(".menu-card").forEach((card) => {
      const categoria = card.dataset.categoria;
      const visible = filtro === "todas" || categoria === filtro;
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

/* ---------- Calculadora de cotizaciones ---------- */
const cotPrecio = document.getElementById("cot-pizza");
const cotCantidad = document.getElementById("cot-cantidad");
const cotEnvio = document.getElementById("cot-envio");
const cotPromo = document.getElementById("cot-promo");

function formatPrecio(valor) {
  return `$${Number(valor).toLocaleString("es-MX")}`;
}

function actualizarCotizacion() {
  const opcion = cotPrecio.options[cotPrecio.selectedIndex];
  const precio = Number(opcion?.dataset.precio) || Number(opcion?.value) || 0;
  const cantidad = Math.max(1, Math.min(20, Number(cotCantidad.value) || 1));
  const conEnvio = cotEnvio.checked;
  const conPromo = cotPromo.checked;

  const subtotal = precio * cantidad;
  const descuento = conPromo ? Math.floor(cantidad / 2) * precio : 0;
  const subtotalFinal = subtotal - descuento;
  const envioCosto = conEnvio ? (subtotalFinal >= 399 ? 0 : 49) : 0;
  const total = subtotalFinal + envioCosto;

  document.getElementById("cot-subtotal").textContent = formatPrecio(subtotal);
  document.getElementById("cot-descuento").textContent = `-$${descuento.toLocaleString("es-MX")}`;
  document.getElementById("cot-envio").textContent = formatPrecio(envioCosto);
  document.getElementById("cot-total").textContent = formatPrecio(total);
}

cotPrecio.addEventListener("change", actualizarCotizacion);
cotCantidad.addEventListener("input", actualizarCotizacion);
cotEnvio.addEventListener("change", actualizarCotizacion);
cotPromo.addEventListener("change", actualizarCotizacion);
actualizarCotizacion();
