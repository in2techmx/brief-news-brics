# Especificación Funcional (SF) — Brief News: China y BRICS en el Mundo (V1)

## 1. Visión del Producto
Ecosistema editorial y técnico para recopilar, contrastar y publicar noticias geopolíticas y económicas desde tres lentes: **China**, **Bloque BRICS** y **Anglosfera**, sincronizando **Telegram** (pulso diario), **YouTube** (resumen semanal) y **Web** (archivo temático en GitHub Pages).

## 2. Organización Temática (Inspirada en Odisea)
El portal web y los *briefings* se organizan por ejes temáticos claros:
1. **Eje China:** Política industrial, tecnología/semiconductores, comercio exterior y Ruta de la Seda.
2. **Bloque BRICS+:** Energía, materias primas, acuerdos bilaterales, cumbres y expansión.
3. **Contraparte Anglosfera:** Respuesta de EE. UU./Reino Unido/UE, aranceles, sanciones y lectura de mercados.
4. **Macro & Divisas:** Desdolarización, yuan (RMB), reservas, bancos centrales y flujos de capital.

## 3. Historias de Usuario (Criterios Gherkin)

### HU-01: Recolección Automática de Fuentes
- **GIVEN** una lista definida de feeds RSS de China, BRICS y la Anglosfera
- **WHEN** se ejecuta el recolector `rss_collector.py`
- **THEN** genera un archivo JSON determinista con las noticias filtradas por palabras clave y agrupadas por bloque sin duplicados.

### HU-02: Publicación Multi-Canal (YouTube → Web)
- **GIVEN** un episodio semanal redactado para YouTube
- **WHEN** se registra en la capa de datos de la web
- **THEN** el portal muestra el episodio como post interactivo con el contraste *China/BRICS vs. Anglosfera* y enlaces a las fuentes originales.

### HU-03: Navegación Temática en Portal Web
- **GIVEN** un visitante en el portal web
- **WHEN** filtra por eje temático (China, BRICS+, Anglosfera, Macro)
- **THEN** la interfaz actualiza dinámicamente los *briefings* visibles sin recargar la página.
