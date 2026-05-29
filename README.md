# Productos - Modulo 3

Aplicacion para agregar, editar y eliminar productos usando DOM, Local Storage y Fetch API.

## Archivos

```
index.html  -> estructura de la pagina
style.css   -> estilos
app.js      -> toda la logica
db.json     -> base de datos para JSON Server
```

## Como correrlo

Abre `index.html` en el navegador. Funciona sin servidor para agregar, editar y eliminar.

Para los botones de API, corre esto en la terminal dentro de la carpeta:

```
npx json-server --watch db.json --port 3000
```

## Conceptos usados

- DOM: createElement, appendChild, innerHTML
- Local Storage: setItem, getItem, JSON.stringify, JSON.parse
- Fetch API con async/await y try/catch
- CRUD: GET, POST, PUT, DELETE
- Validacion de formulario
