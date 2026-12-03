# Brief News: China y BRICS en el Mundo

Sistema modular para recopilar noticias de **China**, países **BRICS** y su contraparte en la **Anglosfera**, y distribuirlas en tres canales:

## Estructura del Proyecto

- `collector/` — Script en Python (`rss_collector.py`) que consulta feeds RSS de los tres bloques y genera un resumen estructurado en JSON/Markdown.
- `telegram/` — Plantillas y borradores diarios/semanales para el canal de Telegram.
- `youtube/` — Guiones y estructura de presentación semanal para YouTube (*Brief News: China y BRICS en el Mundo*).
- `web/` — Sitio estático listo para desplegar en **GitHub Pages** (o Cloudflare Pages / Vercel), donde cada episodio semanal de YouTube queda publicado como post.

## Flujo Semanal

1. Ejecutar el recolector (`python collector/rss_collector.py`) para obtener las noticias recientes agrupadas por bloque.
2. Redactar los *briefings* diarios en `telegram/` y seleccionar los 4–5 temas de mayor impacto.
3. Generar el guion y presentación de la semana en `youtube/`.
4. Publicar el mismo análisis como post en `web/` y desplegar en GitHub Pages.
