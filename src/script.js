// Migración de la lógica de script.js para Vite Vanilla JS

document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  const faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".faq-item");
      parent.classList.toggle("active");
    });
  });
});

function animarContadores() {
  const contadores = document.querySelectorAll(".contador-numero");
  contadores.forEach(contador => {
    const valorFinal = parseInt(contador.getAttribute("data-numero"), 10);
    let contadorActual = 0;
    const incremento = Math.ceil(valorFinal / 40);
    const actualizar = setInterval(() => {
      contadorActual += incremento;
      if (contadorActual >= valorFinal) {
        contador.textContent = valorFinal;
        clearInterval(actualizar);
      } else {
        contador.textContent = contadorActual;
      }
    }, 50);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animarContadores();
      observer.disconnect();
    }
  });
  const seccion = document.querySelector("#contador");
  if (seccion) observer.observe(seccion);
});
