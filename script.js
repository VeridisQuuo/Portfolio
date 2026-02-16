// ─────────────────────────────────────────────
// MENÚ HAMBURGUESA
// ─────────────────────────────────────────────
const menuToggle = document.getElementById("menu-toggle");
const navLinks   = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// ─────────────────────────────────────────────
// REVEAL ON SCROLL
// ─────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// ─────────────────────────────────────────────
// BARRAS DE HABILIDADES ANIMADAS
// ─────────────────────────────────────────────
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.level + "%";
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll(".skill-bar-fill").forEach(bar => barObserver.observe(bar));

// ─────────────────────────────────────────────
// SECCIÓN ACTIVA EN NAV
// ─────────────────────────────────────────────
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute("id");
      navItems.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll("section").forEach(s => sectionObserver.observe(s));

// ─────────────────────────────────────────────
// FORMULARIO DE CONTACTO
// ─────────────────────────────────────────────
const form      = document.getElementById("contact-form");
const nombre    = document.getElementById("nombre");
const email     = document.getElementById("email");
const mensaje   = document.getElementById("mensaje");
const statusMsg = document.getElementById("status");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (nombre.value.trim() === "") {
    mostrarMensaje("Por favor ingresá tu nombre", "error"); return;
  }
  if (!validarEmail(email.value)) {
    mostrarMensaje("Ingresá un email válido", "error"); return;
  }
  if (mensaje.value.trim().length < 10) {
    mostrarMensaje("El mensaje debe tener al menos 10 caracteres", "error"); return;
  }

  submitBtn.classList.add("loading");

  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      mostrarMensaje(`Mensaje enviado — gracias, ${nombre.value.split(" ")[0]}.`, "success");
      form.reset();
    } else {
      mostrarMensaje("No se pudo enviar el mensaje.", "error");
    }
  } catch {
    mostrarMensaje("Error de conexión.", "error");
  } finally {
    submitBtn.classList.remove("loading");
  }
});

function mostrarMensaje(texto, tipo) {
  statusMsg.textContent = texto;
  statusMsg.className   = tipo;
}

function validarEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}
