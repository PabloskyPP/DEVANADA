# Devanada — Portafolio de festival de cómic

Sitio estático (HTML + CSS + JS, sin frameworks ni librerías externas),
listo para publicarse en GitHub Pages.

El sitio incluye etiquetas externas de Google Tag Manager y Meta Pixel.

## Estructura

```
/
├── index.html                  → página principal
├── styles.css                  → ÚNICA hoja de estilos (compartida por todo el sitio)
├── script.js                   → ÚNICO script (compartido por todo el sitio)
├── .nojekyll                   → evita que GitHub Pages procese el sitio con Jekyll
│
├── galeria-stickers/
│   └── index.html               → galería de pegatinas
│
├── galeria-fanzines/
│   └── index.html               → galería de fanzines
│
├── galeria-prints/
│   └── index.html               → galería de impresiones
│
└── otras-actividades/
    └── index.html               → caricaturas, tablón colaborativo, etc.
```

`styles.css` y `script.js` viven solo en la raíz. Todas las páginas los
enlazan por ruta relativa (`styles.css` desde la raíz, `../styles.css`
desde cada subcarpeta), así que **nunca hace falta copiarlos ni
mantener varias versiones**.

## Dónde colocar las imágenes y el vídeo

Cada archivo multimedia va en la **misma carpeta que el `index.html`
que lo usa**:

| Carpeta | Archivos que debes añadir |
|---|---|
| `/` (raíz) | `DEVANADA.png`, las imágenes de portada de pegatinas, fanzines, impresiones y pizarra |
| `/galeria-stickers/` | `DEVANADA.png` y las imágenes enumeradas en `STICKERS` |
| `/galeria-fanzines/` | `DEVANADA.png`, `sonic.mp4` y las imágenes enumeradas en `FANZINE_PAGES` |
| `/galeria-prints/` | `DEVANADA.png` y las imágenes enumeradas en `PRINTS` |
| `/otras-actividades/` | `DEVANADA.png`, las imágenes enumeradas en `CARICATURAS` y `tablon.png` |

## Cómo añadir o quitar imágenes

No toques el HTML. Abre `script.js` y edita el array correspondiente:

```js
const STICKERS = [
  'sticker01.png',
  'sticker02.png',
  // añade o borra líneas aquí
];
```

Lo mismo aplica a `FANZINE_PAGES` (el distintivo "n/total" se
recalcula solo según el número de elementos del array) y a
`PRINTS` y `CARICATURAS`. Respeta el nombre y la extensión reales de cada archivo.

Las imágenes de las galerías se cargan de forma diferida y se decodifican
de forma asíncrona; el vídeo solo precarga metadatos. Algunas imágenes
originales son grandes: optimizarlas conservando una calidad adecuada
puede reducir considerablemente la descarga de las galerías.

## Cómo funciona el "hover" de Pegatinas y Fanzines en el index

Es **CSS puro** (dos `<img>` superpuestas con una transición de
opacidad), sin JavaScript: más robusto y con mejor rendimiento.

## Publicar en GitHub Pages

1. Sube todo el contenido de esta carpeta a la raíz de tu repositorio
   (o a la rama/carpeta que uses para Pages).
2. En **Settings → Pages**, selecciona la rama y la carpeta raíz (`/`).
3. Guarda los cambios; la URL pública tardará uno o dos minutos en
   activarse.

No se requiere ningún paso de compilación (build): es HTML/CSS/JS
servido tal cual.
