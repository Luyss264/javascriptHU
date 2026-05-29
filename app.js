// URL del servidor local (JSON Server)
const API_URL = "http://localhost:3000/productos";

// Arreglo global donde vivem los productos en memoria
let productos = [];

// Al cargar la pagina, recuperamos lo que haya en el navegador
window.addEventListener("load", function () {
  const guardados = localStorage.getItem("productos");
  if (guardados) {
    productos = JSON.parse(guardados); // texto guardado -> arreglo de objetos
    renderizar();
  }
});

// Lee el formulario, valida y agrega el producto
function agregarProducto() {
  const nombre = document.getElementById("inputNombre").value.trim();
  const precio = document.getElementById("inputPrecio").value.trim();
  const desc   = document.getElementById("inputDesc").value.trim();

  if (!nombre || !precio || !desc) {
    mostrarMensaje("Completa todos los campos.", "red");
    return;
  }
  if (Number(precio) <= 0) {
    mostrarMensaje("El precio debe ser mayor a 0.", "red");
    return;
  }

  const producto = { id: Date.now(), nombre, precio: Number(precio), desc };
  productos.push(producto);
  guardar();
  renderizar();

  // Limpia los campos
  document.getElementById("inputNombre").value = "";
  document.getElementById("inputPrecio").value = "";
  document.getElementById("inputDesc").value   = "";

  mostrarMensaje("Producto agregado.", "green");
}

// Dibuja la lista completa en el DOM desde el arreglo
function renderizar() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  productos.forEach(function (p) {
    const li = document.createElement("li");
    li.textContent = p.nombre + " - $" + p.precio + " - " + p.desc;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.onclick = function () { eliminar(p.id); };

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.onclick = function () { editar(p.id); };

    li.appendChild(btnEliminar);
    li.appendChild(btnEditar);
    lista.appendChild(li);
  });
}

// Quita el producto del arreglo y del DOM
function eliminar(id) {
  productos = productos.filter(function (p) { return p.id !== id; });
  guardar();
  renderizar();
  eliminarEnAPI(id);
}

// Cambia el nombre del producto con prompt
function editar(id) {
  const producto = productos.find(function (p) { return p.id === id; });
  const nuevoNombre = prompt("Nuevo nombre:", producto.nombre);
  if (!nuevoNombre || nuevoNombre.trim() === "") return;

  producto.nombre = nuevoNombre.trim();
  guardar();
  renderizar();
  actualizarEnAPI(producto);
}

// Guarda el arreglo en el navegador como texto
function guardar() {
  localStorage.setItem("productos", JSON.stringify(productos));
}

// GET: trae los productos del servidor
async function obtenerDeAPI() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(res.status);
    productos = await res.json();
    guardar();
    renderizar();
    mostrarMensaje("Productos cargados.", "green");
  } catch (e) {
    mostrarMensaje("No se pudo conectar con la API.", "red");
    console.error("GET:", e.message);
  }
}

// POST: envia todos los productos al servidor
async function enviarAAPI() {
  for (const p of productos) {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(p)
      });
      if (!res.ok) throw new Error(res.status);
      console.log("POST ok:", p.nombre);
    } catch (e) {
      console.error("POST:", e.message);
    }
  }
  mostrarMensaje("Productos enviados.", "green");
}

// PUT: actualiza un producto en el servidor
async function actualizarEnAPI(p) {
  try {
    const res = await fetch(API_URL + "/" + p.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(p)
    });
    if (!res.ok) throw new Error(res.status);
    console.log("PUT ok:", p.nombre);
  } catch (e) {
    console.warn("PUT:", e.message);
  }
}

// DELETE: elimina un producto del servidor por ID
async function eliminarEnAPI(id) {
  try {
    const res = await fetch(API_URL + "/" + id, { method: "DELETE" });
    if (!res.ok) throw new Error(res.status);
    console.log("DELETE ok:", id);
  } catch (e) {
    console.warn("DELETE:", e.message);
  }
}

// Muestra un aviso en pantalla y lo borra a los 3 segundos
function mostrarMensaje(texto, color) {
  const m = document.getElementById("mensaje");
  m.textContent = texto;
  m.style.color = color;
  setTimeout(function () { m.textContent = ""; }, 3000);
}
