// ======================================
// CONFIGURACIÓN Y DATOS DE PERSONAJES
// ======================================
const personajes = [
    {
        id: 1,
        nombre: "PERSONAJE 1",
        imagen: "img/personajes/personaje1.png",
        icono: "img/iconos/icono1.png"
    },
    {
        id: 2,
        nombre: "PERSONAJE 2",
        imagen: "img/personajes/personaje2.png",
        icono: "img/iconos/icono2.png"
    },
    {
        id: 3,
        nombre: "PERSONAJE 3",
        imagen: "img/personajes/personaje3.png",
        icono: "img/iconos/icono3.png"
    },
    {
        id: 4,
        nombre: "PERSONAJE 4",
        imagen: "img/personajes/personaje4.png",
        icono: "img/iconos/icono4.png"
    }
];

// ======================================
// ESTADO GLOBAL DE LA APLICACIÓN
// ======================================
let actual = 0;
let estaBloqueado = false; // Evita spam de clics durante animaciones clave

// ======================================
// REFERENCIAS AL DOM
// ======================================
const elementos = {
    imagenCentral: document.getElementById("imagenCentral"),
    nombrePersonaje: document.getElementById("nombrePersonaje"),
    numeroPersonaje: document.getElementById("numeroPersonaje"),
    iconoIzquierda: document.getElementById("iconoIzquierda"),
    iconoDerecha: document.getElementById("iconoDerecha"),
    casillaIzquierda: document.getElementById("casillaIzquierda"),
    casillaDerecha: document.getElementById("casillaDerecha"),
    casillaCentral: document.getElementById("casillaCentral"),
    estado: document.getElementById("estado"),
    botonSeleccionar: document.getElementById("botonSeleccionar"),
    botonAnterior: document.getElementById("anterior"),
    botonSiguiente: document.getElementById("siguiente")
};

// ======================================
// FUNCIONES AUXILIARES
// ======================================

/**
 * Calcula el índice circular seguro para el array de personajes.
 * @param {number} indice 
 * @returns {number}
 */
const obtenerIndice = (indice) => (indice + personajes.length) % personajes.length;

// ======================================
// ACTUALIZACIÓN DE INTERFAZ & ANIMACIONES
// ======================================

/**
 * Actualiza los elementos del DOM y dispara la animación de dirección.
 * @param {number} direccion - 1 para derecha, -1 para izquierda, 0 para carga inicial.
 */
function actualizarSelector(direccion = 0) {
    if (personajes.length === 0) return;

    const personaje = personajes[actual];
    const anterior = personajes[obtenerIndice(actual - 1)];
    const siguiente = personajes[obtenerIndice(actual + 1)];

    // Actualización de datos e imágenes
    elementos.imagenCentral.src = personaje.imagen;
    elementos.imagenCentral.alt = `Vista principal de ${personaje.nombre}`;

    elementos.nombrePersonaje.textContent = personaje.nombre;
    elementos.numeroPersonaje.textContent = String(actual + 1).padStart(2, "0");

    elementos.iconoIzquierda.src = anterior.icono;
    elementos.iconoIzquierda.alt = anterior.nombre;

    elementos.iconoDerecha.src = siguiente.icono;
    elementos.iconoDerecha.alt = siguiente.nombre;

    // Disparar animación de transición direccional
    const claseAnimacion = direccion >= 0 ? "animar-cambio-der" : "animar-cambio-izq";
    
    elementos.casillaCentral.classList.remove("animar-cambio-der", "animar-cambio-izq");
    // Reflow forzado para reiniciar la animación CSS
    void elementos.casillaCentral.offsetWidth; 
    elementos.casillaCentral.classList.add(claseAnimacion);

    // Resetear mensaje de estado
    elementos.estado.textContent = "SELECCIONÁ TU PERSONAJE";
}

/**
 * Cambia el personaje activo según la dirección especificada.
 * @param {number} direccion - (+1 siguiente, -1 anterior)
 */
function cambiarPersonaje(direccion) {
    if (estaBloqueado) return;
    
    actual = obtenerIndice(actual + direccion);
    actualizarSelector(direccion);
}

/**
 * Maneja la selección final del personaje con feedback visual.
 */
function seleccionarPersonaje() {
    if (estaBloqueado) return;

    const elegido = personajes[actual];

    estaBloqueado = true;

    elementos.estado.textContent =
        `¡PERSONAJE SELECCIONADO: ${elegido.nombre}!`;

    elementos.imagenCentral.classList.add("personaje-confirmado");

    setTimeout(() => {
        window.location.href = elegido.pagina;
    }, 700);
}

// ======================================
// EVENT LISTENERS & CONTROLES
// ======================================

function inicializarEventos() {
    // Botones laterales y de navegación por clic
    elementos.botonAnterior.addEventListener("click", () => cambiarPersonaje(-1));
    elementos.botonSiguiente.addEventListener("click", () => cambiarPersonaje(1));
    elementos.casillaIzquierda.addEventListener("click", () => cambiarPersonaje(-1));
    elementos.casillaDerecha.addEventListener("click", () => cambiarPersonaje(1));

    // Botón de selección
    elementos.botonSeleccionar.addEventListener("click", seleccionarPersonaje);

    // Soporte para Navegación por Teclado
    document.addEventListener("keydown", (evento) => {
        switch (evento.key) {
            case "ArrowLeft":
            case "a":
            case "A":
                cambiarPersonaje(-1);
                break;
            case "ArrowRight":
            case "d":
            case "D":
                cambiarPersonaje(1);
                break;
            case "Enter":
            case " ":
                // Si el foco no está ya activando el botón por defecto de HTML
                if (document.activeElement !== elementos.botonSeleccionar) {
                    evento.preventDefault();
                    seleccionarPersonaje();
                }
                break;
        }
    });
}

// ======================================
// INICIALIZACIÓN DE LA APP
// ======================================
document.addEventListener("DOMContentLoaded", () => {
    actualizarSelector(0);
    inicializarEventos();
});