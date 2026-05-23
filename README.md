# 📝 Gestión Dinámica del DOM — Lista de Notas

Proyecto de práctica en JavaScript vanilla que demuestra la **manipulación del DOM**, el manejo de **eventos** y la persistencia de datos con **Local Storage**.

---

## 📁 Estructura del proyecto

```
📦 proyecto
├── manipulacion_dom.html   # Estructura HTML de la app
├── styles.css              # Estilos visuales
├── script.js               # Lógica JavaScript
└── images/                 # Capturas de pantalla
    ├── hu1.png
    ├── hu2.png
    ├── hu3.png
    └── hu4.png
```

---

## 🚀 ¿Qué hace esta aplicación?

Permite al usuario **crear y eliminar notas** de forma dinámica directamente en el navegador. Las notas se guardan en el **Local Storage**, por lo que persisten aunque se recargue la página.

### Funcionalidades principales

- ✅ Agregar notas escribiendo en el input y presionando "Agregar"
- ✅ Eliminar notas individualmente con el botón "Eliminar"
- ✅ Persistencia con `localStorage` (las notas sobreviven recargas)
- ✅ Validación: no permite agregar notas vacías
- ✅ El input vuelve a enfocarse automáticamente tras agregar

---

## 🧠 Conceptos de JavaScript aplicados

| Concepto | Descripción |
|---|---|
| `getElementById` | Selección de elementos del DOM por ID |
| `querySelector` | Selección de elementos con sintaxis CSS |
| `createElement` | Creación dinámica de elementos HTML |
| `appendChild` | Inserción de nodos en el DOM |
| `removeChild` | Eliminación de nodos del DOM |
| `addEventListener` | Escucha de eventos (click, DOMContentLoaded) |
| `localStorage` | Almacenamiento persistente en el navegador |
| `JSON.stringify / parse` | Serialización del arreglo de notas |

---

## 📸 Capturas de pantalla

### 1. Nota guardada en Local Storage
Nota agregada y visible en la pestaña *Application > Local Storage* de DevTools.

![Nota en Local Storage](images/hu1.png)

---

### 2. Consola — carga inicial sin notas
Al abrir por primera vez, la consola muestra `"No hay notas guardadas"` y los elementos del DOM seleccionados.

![Consola carga inicial](images/hu4.png)

---

### 3. Consola — nota agregada
Después de agregar la nota `"sacar al perro"`, la consola refleja el guardado en Local Storage y el arreglo actualizado.

![Consola nota agregada](images/hu3.png)

---

### 4. Consola — nota eliminada
Al eliminar la nota, la consola confirma la operación y muestra el arreglo vacío `[]` guardado nuevamente.

![Consola nota eliminada](images/hu2.png)

---

## ⚠️ Error conocido

En las capturas se observa el siguiente error en consola:

```
Refused to apply style from 'http://127.0.0.1:5500/styles.css'
because its MIME type ('text/html') is not a supported stylesheet MIME type.
```

**Causa:** El HTML referencia `styles.css` pero el archivo real se llama `style.css` (sin la `s`). Para corregirlo, cambiar la línea en el HTML:

```html
<!-- ❌ Incorrecto -->
<link rel="stylesheet" href="styles.css" />

<!-- ✅ Correcto -->
<link rel="stylesheet" href="style.css" />
```

---

## ▶️ Cómo ejecutar

1. Clona o descarga los archivos del proyecto.
2. Abre la carpeta con **Live Server** en VS Code (o cualquier servidor local).
3. Accede a `http://127.0.0.1:5500/manipulacion_dom.html` en tu navegador.

> No abrir el HTML directamente con doble clic (`file://`), ya que Local Storage puede comportarse de forma diferente.

---

## 🛠️ Tecnologías

- HTML5
- CSS3
- JavaScript ES6 (vanilla, sin frameworks)
