// ===============================
// SELECCIÓN DE ELEMENTOS DEL DOM
// ===============================

// Selección usando getElementById
const inputNota = document.getElementById("inputNota");

// Selección usando querySelector
const btnAgregar = document.querySelector("#btnAgregar");
const listaNotas = document.querySelector("#listaNotas");

// Verificar en consola que existen
console.log("Input:", inputNota);
console.log("Botón:", btnAgregar);
console.log("Lista:", listaNotas);

// ===============================
// ARREGLO DE NOTAS
// ===============================

let notas = [];

// ===============================
// FUNCIÓN PARA GUARDAR EN LOCAL STORAGE
// ===============================

function guardarNotas() {
    localStorage.setItem("notas", JSON.stringify(notas));

    console.log("Notas guardadas en Local Storage");
    console.log(notas);
}

// ===============================
// FUNCIÓN PARA CREAR NOTA EN EL DOM
// ===============================

function crearNotaEnDOM(textoNota) {

    // Crear elemento <li>
    const li = document.createElement("li");

    // Crear texto de la nota
    const texto = document.createElement("span");
    texto.textContent = textoNota;

    // Crear botón eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";

    // Clase para estilos
    btnEliminar.classList.add("btn-eliminar");

    // Evento para eliminar nota
    btnEliminar.addEventListener("click", function () {

        // Eliminar del DOM usando removeChild
        listaNotas.removeChild(li);

        console.log("Nota eliminada:", textoNota);

        // Eliminar del arreglo
        notas = notas.filter(nota => nota !== textoNota);

        // Guardar cambios
        guardarNotas();
    });

    // Agregar texto y botón al <li>
    li.appendChild(texto);
    li.appendChild(btnEliminar);

    // Insertar <li> en la lista
    listaNotas.appendChild(li);
}

// ===============================
// EVENTO AGREGAR NOTA
// ===============================

btnAgregar.addEventListener("click", function () {

    // Obtener valor del input
    const textoNota = inputNota.value.trim();

    // Validar que no esté vacío
    if (textoNota === "") {
        alert("Por favor escribe una nota");
        return;
    }

    // Crear nota en el DOM
    crearNotaEnDOM(textoNota);

    // Agregar al arreglo
    notas.push(textoNota);

    // Guardar en Local Storage
    guardarNotas();

    console.log("Nota agregada:", textoNota);

    // Limpiar input
    inputNota.value = "";

    // Volver a enfocar el input
    inputNota.focus();
});

// ===============================
// CARGAR NOTAS AL INICIAR
// ===============================

window.addEventListener("DOMContentLoaded", function () {

    // Recuperar datos de Local Storage
    const notasGuardadas = localStorage.getItem("notas");

    // Verificar si existen notas
    if (notasGuardadas) {

        // Convertir JSON a arreglo
        notas = JSON.parse(notasGuardadas);

        // Renderizar notas
        notas.forEach(function (nota) {
            crearNotaEnDOM(nota);
        });

        console.log(`Se cargaron ${notas.length} notas`);
    } else {
        console.log("No hay notas guardadas");
    }
});