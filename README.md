# Productos - Modulo 3

Aplicacion para agregar, editar y eliminar productos usando DOM, Local Storage y Fetch API.

## Archivos

```
index.html   -> estructura de la pagina
style.css    -> estilos
app.js       -> toda la logica
db.json      -> base de datos para JSON Server
package.json -> dependencias y scripts
```

## Como correrlo

Instala las dependencias una sola vez:

```
npm install
```

Luego inicia el servidor:

```
npm start
```

Esto levanta la API en http://localhost:3000. Abre index.html en el navegador.

## Metodos HTTP usados

| Funcion     | Metodo | Ruta                    |
|-------------|--------|-------------------------|
| httpGet     | GET    | /productos              |
| httpPost    | POST   | /productos              |
| httpPut     | PUT    | /productos/:id          |
| httpDelete  | DELETE | /productos/:id          |

## Conceptos usados

- DOM: createElement, appendChild
- Local Storage: setItem, getItem
- Fetch con async/await y try/catch
- CRUD completo con JSON Server
