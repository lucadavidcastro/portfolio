# Luca David Castro — Portfolio

Portfolio estático publicado desde GitHub Pages.

## Estructura

- `index.html`: estructura semántica y contenido de las secciones.
- `styles.css`: sistema visual, responsive y estados de interacción.
- `app.js`: navegación, filtros y fichas de proyectos.
- `projects.json`: fuente central de disciplinas y proyectos.
- Recursos multimedia existentes en la raíz: imágenes, video y PDF.

## Cómo agregar un proyecto

Edita `projects.json` y agrega un objeto dentro de `projects`:

```json
{
  "id": "identificador-unico",
  "title": "Nombre del proyecto",
  "kind": "Tipo de proyecto",
  "image": "ruta-a-la-imagen.jpg",
  "imageAlt": "Descripción objetiva de la imagen",
  "excerpt": "Descripción breve para la grilla.",
  "description": "Descripción completa del proyecto.",
  "disciplines": ["edicion", "sonido"],
  "roles": ["Edición y montaje", "Diseño sonoro"],
  "links": [
    { "label": "Ver proyecto", "url": "https://ejemplo.com" }
  ]
}
```

Un proyecto puede incluir varias disciplinas. No lo dupliques: agrega todos los identificadores correspondientes al array `disciplines`. La web lo mostrará en los filtros de cada disciplina y conservará una sola ficha.

## Cómo agregar una disciplina

Agrega un objeto en el array `disciplines` con un `id` único, un título y una descripción. Usa ese mismo `id` dentro de los proyectos relacionados.

## Publicación

El sitio no requiere instalación, compilación ni dependencias de servidor. GitHub Pages sirve los archivos estáticos de la rama configurada.

## Criterio editorial

No agregar cargos, créditos, métricas, fechas ni resultados que no estén verificados. Diferenciar siempre la contribución de Luca de la de otros colaboradores.
