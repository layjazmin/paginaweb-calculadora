
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Abrir y cerrar menú en celulares
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Cerrar menú al seleccionar una sección
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// Marcar la sección activa
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-links a").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});
