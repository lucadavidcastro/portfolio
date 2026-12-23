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

## Cómo mostrar archivos y material multimedia

Hay dos caminos:

### 1. Archivos guardados dentro del repositorio

Para imágenes livianas, miniaturas o documentos pequeños:

1. Abre el repositorio en GitHub.
2. Entra en la carpeta `media/` (puedes crearla al subir el primer archivo).
3. Selecciona **Add file → Upload files**.
4. Sube los archivos y confirma el commit.
5. Usa su ruta en `projects.json`, por ejemplo `media/proyecto/fotograma-01.jpg`.

No conviene guardar originales pesados ni videos largos en GitHub Pages. El sitio publicado tiene límites de tamaño y ancho de banda.

### 2. Archivos alojados en un servicio externo

Para imágenes y clips que deban servirse desde una CDN, se puede usar Cloudinary. Su plan gratuito actual incluye Upload Widget, entrega CDN y herramientas de imagen/video con un límite de 25 créditos mensuales; no es almacenamiento ilimitado. Revisa el consumo antes de subir grandes cantidades de material.

1. Crea una cuenta en [Cloudinary](https://cloudinary.com/users/register_free).
2. En la Media Library, sube tus imágenes o videos.
3. Copia la URL HTTPS de entrega del archivo.
4. Pega esa URL en `image` para la portada o dentro de `media` para el material que se muestra en la ficha.
5. Comparte conmigo la URL y el nombre del proyecto para incorporarlo a la web.

Para videos completos también puedes usar YouTube o Vimeo. En ese caso agrega un elemento `youtube` o `vimeo` y proporciona el enlace normal del video. Para documentos, añade un elemento `file` o un enlace externo. En Google Drive, configura el acceso como **Cualquier persona con el enlace — Lector** si el material debe ser público.

### Formato para incorporar archivos a una ficha

Añade un array `media` al proyecto. Puedes mezclar imágenes, videos, audios, reproductores externos y documentos:

```json
"media": [
  {
    "type": "image",
    "url": "https://res.cloudinary.com/tu-cuenta/image/upload/foto.jpg",
    "alt": "Fotograma del proyecto",
    "caption": "Fotograma de rodaje"
  },
  {
    "type": "video",
    "url": "https://res.cloudinary.com/tu-cuenta/video/upload/clip.mp4",
    "poster": "https://res.cloudinary.com/tu-cuenta/image/upload/clip-poster.jpg",
    "caption": "Fragmento del montaje"
  },
  {
    "type": "youtube",
    "url": "https://www.youtube.com/watch?v=ID_DEL_VIDEO",
    "title": "Videoclip completo"
  },
  {
    "type": "audio",
    "url": "https://res.cloudinary.com/tu-cuenta/video/upload/audio.mp3",
    "title": "Diseño sonoro"
  },
  {
    "type": "file",
    "url": "https://ejemplo.com/presskit.pdf",
    "title": "Press kit",
    "format": "PDF"
  }
]
```

Tipos admitidos: `image`, `video`, `audio`, `youtube`, `vimeo`, `soundcloud`, `embed` y `file`. Para `embed`, usa únicamente una URL de inserción de un proveedor compatible.

La portada del proyecto acepta una URL local o HTTPS. El material multimedia aparece dentro de la ficha del proyecto.

**Seguridad:** no publiques un formulario de subida anónima en la web. GitHub Pages no tiene servidor propio para autenticar subidas. Los widgets de subida sin firma pueden ser utilizados por terceros si conocen su configuración. Para cargar desde un panel privado hace falta autenticación y un endpoint seguro de firma.

## Cómo agregar una disciplina

Agrega un objeto en el array `disciplines` con un `id` único, un título y una descripción. Usa ese mismo `id` dentro de los proyectos relacionados.

## Publicación

El sitio no requiere instalación, compilación ni dependencias de servidor. GitHub Pages sirve los archivos estáticos de la rama configurada.

## Criterio editorial

No agregar cargos, créditos, métricas, fechas ni resultados que no estén verificados. Diferenciar siempre la contribución de Luca de la de otros colaboradores.
