# SEO técnico

Fecha: 18 de diciembre de 2026. Lo que se ve en los buscadores y al compartir el enlace. No añade textos de marketing ni menciones a "SEO" en la web (spec, apartado 5.8).

## Estado

Lighthouse (rendimiento, accesibilidad, buenas prácticas y SEO): **100 en las tres páginas** (`/`, `/en/`, `/ca/`), con la web construida con `SITE_URL`.

| Qué | Cómo está |
|---|---|
| Título y descripción | Distintos en cada idioma. Título de hasta 60 caracteres y descripción de 70 a 160 (lo comprueba un test) |
| Idioma | `lang` en cada página; `hreflang` entre las tres versiones |
| Compartir el enlace | Open Graph y Twitter, con imagen de 1200×630 (`public/og-image.png`) |
| Datos estructurados | JSON-LD `ProfessionalService` con solo lo que la web ya muestra: nombre, descripción, idiomas, zona (España y Latinoamérica) y los cuatro servicios. Sin teléfono, correo ni dirección |
| `robots.txt` y `sitemap.xml` | Se generan al construir; el mapa incluye las tres versiones con sus alternativas |
| Error 404 | `404.html` real, sin JavaScript, con enlace al inicio en cada idioma y `noindex` |
| Imágenes | Fotos y logos con `width` y `height` (sin saltos de diseño) |
| Iconos | Favicon SVG, `apple-touch-icon.png`, `theme-color` |

## La variable `SITE_URL`

`canonical`, `hreflang`, la imagen para compartir y el mapa del sitio necesitan direcciones completas, y todavía no hay dominio.

- **Sin `SITE_URL`** (pruebas, ramas): todas las páginas llevan `noindex`, así una dirección de pruebas nunca compite con la definitiva. El build avisa en la terminal.
- **Con `SITE_URL=https://tu-dominio.com`** (producción): la web es indexable y lleva todas las etiquetas.

En Cloudflare hay que definirla **solo en el entorno de producción**. Si se olvida, la web queda con `noindex` y no aparecerá en Google: por eso está en la tarea T27 y se comprueba con `view-source`.

## Pendiente

1. Definir `SITE_URL` al publicar (T27) y dar de alta la web en Google Search Console y Bing Webmaster Tools (T29).
2. Si se quiere una imagen para compartir con texto, hacerla por idioma (hoy lleva solo el logo, que vale para los tres).
3. Aviso de privacidad y aviso legal (T18): al existir, enlazarlos desde el pie para que los buscadores los encuentren.
4. Tras publicar, revisar en Search Console que `/en/` y `/ca/` se reconocen como versiones de idioma de `/`.
