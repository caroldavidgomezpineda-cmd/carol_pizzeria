# 🍕 Pizzería Napoli — Landing Page

Landing page desarrollada para el taller **"Landing Page con Inteligencia Artificial"** (ICD).

## 📋 Contexto del taller

**Reto:** Convertir una idea de negocio en un sitio web publicado en internet, usando
asistentes de IA (ChatGPT, Gemini, OpenCode) para acelerar el desarrollo.

**Requisitos cumplidos en esta landing page:**

- ✅ Secciones obligatorias: Header, Hero, Nosotros, Menú (6 tarjetas con precio),
  Beneficios y promociones, Galería y testimonios (3 ficticios), Contacto, Formulario + WhatsApp, Footer.
- ✅ HTML5 semántico (`header`, `nav`, `main`, `section`, `article`, `footer`, `form`).
- ✅ CSS3 independiente (Grid y Flexbox) y JavaScript independiente (sin frameworks).
- ✅ Diseño **responsive** (móvil, tablet, escritorio).
- ✅ Accesibilidad: skip link, `aria-*`, foco visible, contraste, semántica.
- ✅ SEO básico: `title`, `meta description`, Open Graph, JSON-LD (`Restaurant`).
- ✅ Sin base de datos: formulario validado + mensaje de WhatsApp prellenado.
- ✅ Menú móvil con navegación por teclado, modo claro/oscuro.

## 🚀 Estructura del proyecto

```
landing-page/
├── public/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── script.js
│   └── img/
│       ├── logo.svg
│       ├── hero.svg
│       ├── servicio-01.svg … servicio-06.svg
│       └── galeria-01.svg … galeria-03.svg
├── Caddyfile
├── Dockerfile
├── README.md
└── .gitignore
```

## 💻 Ejecución local

```bash
cd landing-page/public
python -m http.server 8080
# → http://localhost:8080
```

> Nota: el sitio no usa bundlers ni dependencias. Solo HTML, CSS, JS y SVG puros.

## ☁️ Despliegue en Railway

1. Crear repositorio en GitHub con la estructura anterior.
2. En Railway: crear proyecto → deploy desde GitHub → elegir el repositorio.
3. El `Dockerfile` usa la imagen oficial de Caddy y el `Caddyfile` publica el contenido
   de `public/` en el puerto `PORT` inyectado por Railway.

## 🤖 Uso de IA en el desarrollo

- **ChatGPT / Gemini**: generación de prompts, propuesta de identidad visual.
- **OpenCode**: generación y revisión del código frontend.
- Decisiones técnicas y visuales: criterio humano del equipo.

## ✅ Checklist de calidad aplicada

- Imágenes con texto alternativo y optimizadas (SVG vectorial).
- Navegación interna funcional y menú móvil accesible.
- Diseño adaptable a móvil, tablet y escritorio sin scroll horizontal.
- Validación de campos obligatorios y generación de mensaje WhatsApp.
- Contraste de colores y navegación por teclado.
- Sin credenciales ni datos personales reales publicados.

## 🏆 Retos bonus implementados

- [x] Modo claro/oscuro
- [x] Carrusel de imágenes
- [x] Filtros de productos
- [x] Calculadora de cotizaciones

## 🧑‍⚖️ Sustentación

Durante la sustentación se debe explicar:

- La necesidad que resuelve el sitio y por qué se eligió esa identidad visual.
- Las herramientas y modelos de IA utilizados y qué prompt produjo mejores resultados.
- Los errores detectados y cómo se solucionaron.
- Cómo funciona el formulario sin base de datos y el diseño responsive.
- Cómo se desplegó en Railway y cómo se actualizaría la página.
- Las mejoras que se implementarían en una segunda versión.

## 📊 Rúbrica del taller (sobre 100)

| Criterio | Máx. |
|---|---|
| Análisis y planificación | 10 |
| Diseño visual y UX | 15 |
| HTML5 y CSS3 | 15 |
| Funcionalidades JavaScript | 15 |
| Responsive y accesibilidad | 10 |
| Uso de IA y OpenCode | 10 |
| GitHub y control de versiones | 10 |
| Despliegue en Railway | 10 |
| Documentación y sustentación | 5 |
| **TOTAL** | **100** |
