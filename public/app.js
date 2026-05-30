// URL base del servidor
const BASE_URL = "http://localhost:3000";

// Arreglo global de productos en memoria
let productos = [];

// Al cargar la pagina, recuperamos los datos guardados en el navegador
window.addEventListener("load", function () {
  const guardados = localStorage.getItem("productos");
  if (guardados) {
    productos = JSON.parse(guardados);
    renderizar();
  }
});

// Lee el formulario, valida y agrega el producto al arreglo y al DOM
function agregarProducto() {
  const nombre = document.getElementById("inputNombre").value.trim();
  const precio = document.getElementById("inputPrecio").value.trim();
  const desc   = document.getElementById("inputDesc").value.trim();

  if (!nombre || !precio || !desc) {
    mostrarMensaje("Completa todos los campos.", "red");
    return;
  }

  const producto = { id: Date.now(), nombre, precio: Number(precio), desc };
  productos.push(producto);
  guardar();
  renderizar();

  document.getElementById("inputNombre").value = "";
  document.getElementById("inputPrecio").value = "";
  document.getElementById("inputDesc").value   = "";

  httpPost(producto);
  mostrarMensaje("Producto agregado.", "green");
}

// Redibuja la lista completa en el DOM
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

// Elimina un producto del arreglo y del DOM
function eliminar(id) {
  productos = productos.filter(function (p) { return p.id !== id; });
  guardar();
  renderizar();
  httpDelete(id);
}

// Edita el nombre de un producto con prompt
function editar(id) {
  const nuevoNombre = prompt("Nuevo nombre:");
  if (!nuevoNombre) return;

  const producto = productos.find(function (p) { return p.id === id; });
  producto.nombre = nuevoNombre;
  guardar();
  renderizar();
  httpPut(producto);
}

// Guarda el arreglo en el navegador como texto
function guardar() {
  localStorage.setItem("productos", JSON.stringify(productos));
}

// GET - trae todos los productos del servidor
async function httpGet() {
  try {
    const res = await fetch(BASE_URL + "/productos");
    if (!res.ok) throw new Error(res.status);
    productos = await res.json();
    guardar();
    renderizar();
    mostrarMensaje("Productos cargados.", "green");
  } catch (e) {
    mostrarMensaje("No se pudo conectar con la API.", "red");
    console.error("GET error:", e.message);
  }
}

// POST - envia un producto nuevo al servidor (sin id, JSON Server lo genera)
async function httpPost(producto) {
  const { id, ...datos } = producto; // separamos el id para no enviarlo
  try {
    const res = await fetch(BASE_URL + "/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    });
    if (!res.ok) throw new Error(res.status);
    console.log("POST ok:", producto.nombre);
  } catch (e) {
    console.error("POST error:", e.message);
  }
}

// PUT - actualiza un producto existente en el servidor
async function httpPut(producto) {
  try {
    const res = await fetch(BASE_URL + "/productos/" + producto.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(producto)
    });
    if (!res.ok) throw new Error(res.status);
    console.log("PUT ok:", producto.nombre);
  } catch (e) {
    console.error("PUT error:", e.message);
  }
}

// DELETE - elimina un producto del servidor por ID
async function httpDelete(id) {
  try {
    const res = await fetch(BASE_URL + "/productos/" + id, {
      method: "DELETE"
    });
    if (!res.ok) throw new Error(res.status);
    console.log("DELETE ok:", id);
  } catch (e) {
    console.error("DELETE error:", e.message);
  }
}


// Muestra un aviso en pantalla y lo borra a los 3 segundos
function mostrarMensaje(texto, color) {
  const m = document.getElementById("mensaje");
  m.textContent = texto;
  m.style.color = color;
  setTimeout(function () { m.textContent = ""; }, 3000);
}